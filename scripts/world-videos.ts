import {readFileSync,appendFileSync,existsSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
import {cache} from './world-collect.ts'
type Item={host:string;page:string;position:number;artist:string;album:string;title:string}
const pages=cache()
const items:Item[]=[]
for(const e of JSON.parse(readFileSync('tmp/world-review-start.json','utf8'))){
  if(!e.unavailable)continue
  const page=pages.get(e.url)
  if(!page||!('tracks' in page))continue
  for(const t of e.unavailable)items.push({host:new URL(e.url).hostname.split('.')[0],page:e.url,artist:t.artist||page.artist,title:t.title,album:page.album??'',position:t.position})
}
const file='tmp/world-videos.jsonl'
const previous=existsSync(file)?readFileSync(file,'utf8').trim().split('\n').filter(Boolean).map(s=>JSON.parse(s)):[]
function readText(t:any){return t?.simpleText||t?.runs?.map((t:any)=>t.text).join('')||''}
function collect(html:string){
  const block=html.match(/(?:var ytInitialData = |window\["ytInitialData"\] = )(\{.*?\});<\/script>/s)?.[1]
  if(!block)throw Error('Missing results '+html.match(/<title>(.*?)<\/title>/)?.[1])
  const found:{id:string,title:string,channel:string,length:string}[]=[]
  const visit=(v:any)=>{
    if(!v||typeof v!=='object')return
    const a=v.videoRenderer
    if(a&&/^[\w-]{11}$/.test(a.videoId))found.push({id:a.videoId,title:readText(a.title),channel:readText(a.ownerText),length:readText(a.lengthText)})
    else for(const child of Object.values(v))visit(child)
  }
  visit(JSON.parse(block))
  if(!found.length)throw Error('No videos on results page')
  return found
}
const limit=Number(process.argv.find(a=>a.startsWith('--limit='))?.slice(8)??1)
let n=0,fails=0
const queue=items.toSorted((a,b)=>Number(b.host==='summoning')-Number(a.host==='summoning'))
for(const item of queue){
  if(n>=limit||fails>=3)break
  if(previous.some(x=>x.page===item.page&&x.position===item.position))continue
  const q=item.artist+' '+item.title
  const url='https://www.youtube.com/results?search_query='+encodeURIComponent(q)
  n++
  try{
    const r=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(14000),redirect:'manual'})
    if(!r.ok){
      await r.body?.cancel()
      if([403,429].includes(r.status)){console.warn('Paused on HTTP',r.status);process.exitCode=2;break}
      throw Error('HTTP '+r.status)
    }
    const videos=collect(await r.text()).slice(0,12)
    if(limit<=3)console.log(q,videos.slice(0,3))
    appendFileSync(file,JSON.stringify({...item,videos})+'\n')
    fails=0
  }catch(e){console.warn(q,String(e).slice(0,110));fails++}
  if(n%40===0)console.log(n,'searches checked')
  await wait(1400)
}
console.log(n,'searches attempted')
