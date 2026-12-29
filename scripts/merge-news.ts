import { readFile, writeFile } from 'node:fs/promises'
import type { Channel, Snapshot } from './feeds.ts'

// A newer check can fail even when another copy contains more recent stories.
// Preserve the actual outcome of the last attempt independently of the stories.
export function mergeNews(committed: Snapshot, cached: Snapshot): Snapshot {
  const rows = new Map<string, Channel>()
  for (const channel of [...committed.channels, ...cached.channels]) {
    const saved = rows.get(channel.source)
    if (!saved) {
      rows.set(channel.source, channel)
      continue
    }
    const latest = channel.checked >= saved.checked ? channel : saved
    const edition = (channel.success ?? '') >= (saved.success ?? '') ? channel : saved
    rows.set(channel.source, { ...latest, success: edition.success, items: edition.items })
  }
  return { channels: [...rows.values()] }
}

if (import.meta.main) {
  const path = 'src/data/news.json'
  const committed = JSON.parse(await readFile(process.argv[2], 'utf8'))
  const cached = JSON.parse(await readFile(path, 'utf8'))
  const merged = mergeNews(committed, cached)
  await writeFile(path, JSON.stringify(merged, null, 2) + '\n')
}
