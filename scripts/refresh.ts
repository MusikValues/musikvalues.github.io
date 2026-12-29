import { appendFile, readFile, writeFile, rename } from 'node:fs/promises'
import { resolve } from 'node:path'
import { feeds } from '../src/lib/feeds.ts'
import { collect, type Snapshot } from './feeds.ts'
import {newsImages} from './news-images.ts'

const path = resolve('src/data/news.json')
export const interval = 6 * 60 * 60 * 1000
async function cached():Promise<Snapshot> {
  try { return JSON.parse(await readFile(path,'utf8')) }
  catch(e) { if ((e as NodeJS.ErrnoException).code === 'ENOENT') return {channels:[]}; throw e }
}
export async function refresh(ifDue = false) {
  const previous = await cached()
  const now = new Date()
  const last = previous.channels[0]?.checked
  if (ifDue && last && (now.getTime() - Date.parse(last)) < interval) return
  const snapshot: Snapshot = {channels:[]}
  for(let i=0;i<feeds.length;i+=8){
    const batch = await Promise.all(feeds.slice(i,i+8).map(feed =>
      collect(feed,previous.channels.find(channel=>channel.source===feed.source),now)))
    snapshot.channels.push(...batch)
  }
  const fresh = snapshot.channels.filter(c=>c.success===c.checked)
  console.log(fresh.length + '/' + feeds.length + ' feeds refreshed. ' + snapshot.channels.flatMap(c=>c.items).length + ' news items.')
  const report = [
    '## News feed checks',
    '',
    `**${fresh.length} of ${feeds.length} feeds refreshed** · ${now.toISOString()}`,
    '',
    '| Source | Status | Most recent successful issue |',
    '| --- | --- | --- |'
  ]
  for (const channel of snapshot.channels) {
    const updated = channel.success === channel.checked
    const state = updated ? 'Updated' : channel.empty ? 'Valid empty feed' : channel.success ? 'Cached' : 'Unavailable'
    report.push(`| ${channel.source} | ${state} | ${channel.success ?? 'None'} |`)
    if (!updated) console.log(`${channel.source}: ${state}. Last successful issue: ${channel.success ?? 'none'}`)
  }
  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, report.join('\n') + '\n')
      .catch(error => console.warn('Could not write news feed summary', error.message))
  }
  if (!fresh.length) throw Error('No sources available. Keeping the last snapshot.')
  await newsImages(snapshot,previous,import.meta.main&&process.argv.includes('--backfill-images')?12:3)
  console.log(snapshot.channels.flatMap(c=>c.items).filter(i=>i.image).length+' article image URLs available.')
  const temp = path + '.' + process.pid + '.tmp'
  await writeFile(temp, JSON.stringify(snapshot,null,2) + '\n')
  await rename(temp, path)
}
if (import.meta.main) await refresh()
