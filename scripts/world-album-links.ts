// Public track lists attached to an official YouTube album. Candidate URLs only.
import {readFileSync,appendFileSync,existsSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
import {normalize} from '../src/lib/world-archive.ts'
const rows=JSON.parse(readFileSync('tmp/world-666.json','utf8')).flatMap((e:any)=>e.unavailable??[])
const artists=new Set(rows.map((t:any)=>normalize(t.artist)))
const path='tmp/world-album-links.jsonl'
const seen=new Set<string>(existsSync(path)?readFileSync(path,'utf8').trim().split('\n').filter(Boolean).map(s=>JSON.parse(s)[0]):[])
const sources=new Map<string,string>()
for(const line of readFileSync('tmp/world-albums.jsonl','utf8').trim().split('\n')){
  const [url,v]=JSON.parse(line)
  if(!v.author?.endsWith(' - Topic')||!artists.has(normalize(v.author.slice(0,-8))))continue
  for(const list of v.albumIds??[]){
    if(!/^OLAK5uy_[\w-]{30,50}$/.test(list)||!/^\/watch\?v=[\w-]{11}$/.test(url))continue
    if(!sources.has(list)&&!seen.has(list))sources.set(list,url)
  }
}
let fails=0,total=0
for(const [list,url] of sources){
  if(total>=Number(process.argv[2]??1)||fails>=3)break
  total++
  try{
    const r=await fetch('https://www.youtube.com'+url+'&list='+list,{credentials:'omit',signal:AbortSignal.timeout(14000),redirect:'manual'})
    if(!r.ok){
      await r.body?.cancel()
      if([403,429].includes(r.status)){console.warn('Paused on HTTP',r.status);process.exitCode=2;break}
      throw Error('HTTP '+r.status)
    }
    const html=await r.text()
    const initial=html.match(/(?:var ytInitialData = |window\["ytInitialData"\] = )(\{.*?\});<\/script>/s)?.[1]
    if(!initial)throw Error('Missing public listing')
    const album=JSON.parse(initial).contents?.twoColumnWatchNextResults?.playlist?.playlist
    const tracks=album?.contents?.flatMap((item:any)=>{
      const row=item.playlistPanelVideoRenderer
      if(!row?.videoId||row.unplayableText)return []
      return [{id:row.videoId,title:row.title?.simpleText??row.title?.runs?.[0]?.text,author:row.shortBylineText?.runs?.[0]?.text}]
    })??[]
    if(!tracks.length)throw Error('No track listing')
    appendFileSync(path,JSON.stringify([list,tracks])+'\n')
    console.log(album.title,tracks.length)
    fails=0
  }catch(e){console.warn(String(e).slice(0,100));fails++}
  finally{await wait(1800)}
}
console.log(total,'of',sources.size,'public album references checked')
