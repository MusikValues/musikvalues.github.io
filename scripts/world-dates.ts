import {writeFileSync,renameSync,readFileSync,existsSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
import {worldTracks} from '../src/lib/world.ts'
import {videoDate} from './romania-youtube.ts'
import {cache} from './world-collect.ts'
import prior from '../src/data/world-dates.json' with {type:'json'}
const stamps:Record<string,{date:string;dateType:string}>=prior
const now=new Date()
const saved=cache()
const videos=new Map<string,{stamp?:{date:string;dateType:string}}>()
if(existsSync('tmp/world-albums.jsonl')){
  for(const line of readFileSync('tmp/world-albums.jsonl','utf8').trim().split('\n').filter(Boolean)){
    const [path,meta]=JSON.parse(line)
    videos.set('https://www.youtube.com'+path,meta)
  }
}
const pages:string[]=[]
let errors=0,checked=0
for(const t of worldTracks){
  if(t.date||stamps[t.url])continue
  if(/^https:\/\/[a-z\d-]+\.bandcamp\.com\/track\/[\w-]+$/.test(t.url)){
    const page=saved.get(t.url)
    if(page&&'tracks' in page&&page.tracks.some(r=>r.url===t.url)&&page.date<=now.toISOString().slice(0,10)){
      stamps[t.url]={date:page.date,dateType:page.dateType}
    }else if(!page)pages.push(t.url)
  }
  const known=videos.get(t.url)?.stamp
  if(known&&known.date<=now.toISOString().slice(0,10)){stamps[t.url]=known;continue}
  if(!process.argv.includes('--youtube')||errors>=3||!/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(t.url))continue
  try{
    const r=await fetch(t.url,{signal:AbortSignal.timeout(10000),credentials:'omit',redirect:'manual'})
    if(!r.ok){
      await r.body?.cancel()
      if([403,429].includes(r.status))errors=3
      throw Error('HTTP '+r.status)
    }
    const stamp=videoDate(await r.text(),now)
    if(stamp)stamps[t.url]=stamp
    else errors++
    checked++
  }catch(e){console.warn(t.url,String(e).slice(0,80));errors++}
  await wait(1100)
}
const f='src/data/world-dates.json'
writeFileSync(f+'.tmp',JSON.stringify(stamps,null,2)+'\n')
renameSync(f+'.tmp',f)
writeFileSync('tmp/world-dates.json',JSON.stringify(pages,null,2))
console.log(checked,'video pages,',errors,'date failures,',Object.keys(stamps).length,'dated links,',pages.length,'Bandcamp pages remaining')
