// Check the public embed metadata for clips without watch-page credits.
import {readFileSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
import direct from '../src/data/world-recovered-direct.json' with {type:'json'}
const seen=new Set(readFileSync('tmp/world-albums.jsonl','utf8').trim().split('\n').filter(Boolean).map(s=>'https://www.youtube.com'+JSON.parse(s)[0]))
for(const t of direct){
  if(seen.has(t.url)||!/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(t.url))continue
  const url='https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(t.url)
  const r=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(14000),redirect:'manual'})
  if(!r.ok){
    console.log(t.title,r.status)
    await r.body?.cancel()
    if([403,429].includes(r.status)){process.exitCode=2;break}
  }else{
    const video=await r.json()
    console.log(t.title,r.status,video.title,video.author_name)
  }
  await wait(1800)
}
