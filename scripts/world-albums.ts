// Public distributor album and channel pages, never media streams.
import {readFileSync,appendFileSync,existsSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
import {videoDate} from './romania-youtube.ts'
import {normalize} from '../src/lib/world-archive.ts'
const file='tmp/world-albums.jsonl'
const seen=new Map<string,any>(existsSync(file)?readFileSync(file,'utf8').trim().split('\n').filter(Boolean).map(s=>JSON.parse(s)):[])
const opts=process.argv.slice(2)
let fails=0,total=0
async function get(path:string){
  if(seen.has(path))return seen.get(path)
  if(fails>=3||total>=Number(opts[1]??1))return
  if(!/^\/(?:watch\?v=[\w-]{11}|channel\/UC[\w-]{22}(?:\/releases)?|playlist\?list=[\w-]{12,90})$/.test(path))throw Error('Unknown path')
  total++
  try{
    const r=await fetch('https://www.youtube.com'+path,{credentials:'omit',signal:AbortSignal.timeout(14000),redirect:'manual'})
    if(!r.ok){
      await r.body?.cancel()
      if([403,429].includes(r.status)){console.warn('Paused on HTTP',r.status);process.exitCode=2;fails=3;return}
      throw Error('HTTP '+r.status)
    }
    const html=await r.text()
    const result:any={}
    if(path.startsWith('/watch')){
      const data=html.match(/var ytInitialPlayerResponse = (\{.+?\});(?:var |<\/script>)/s)?.[1]
      const raw=data&&JSON.parse(data)
      const d=raw?.videoDetails
      if(!d||!d.title)throw Error('Missing public title')
      const related:{id:string,title:string,author:string}[]=[]
      const initial=html.match(/(?:var ytInitialData = |window\["ytInitialData"\] = )(\{.*?\});<\/script>/s)?.[1]
      const visit=(o:any)=>{
        if(!o||typeof o!=='object')return
        const info=o.lockupViewModel
        const a=o.compactVideoRenderer
        if(info?.contentId?.length===11||a?.videoId){
          const meta=info?.metadata?.lockupMetadataViewModel
          const title=meta?.title?.content??a?.title?.simpleText
          const author=meta?.metadata?.contentMetadataViewModel?.metadataRows?.[0]?.metadataParts?.[0]?.text?.content??a?.shortBylineText?.runs?.[0]?.text
          if(title&&author&&normalize(author.replace(/ - Topic$/i,''))===normalize(d.author.replace(/ - Topic$/i,'')))related.push({id:info?.contentId??a.videoId,title,author})
          return
        }
        for(const v of Object.values(o))visit(v)
      }
      if(initial)visit(JSON.parse(initial).contents?.twoColumnWatchNextResults?.secondaryResults)
      result.related=related
      result.credit=d.shortDescription?.split('\n').filter((s:string)=>s.includes(' · ')).at(0)?.slice(0,200)
      const after=result.credit&&d.shortDescription.split('\n').map((s:string)=>s.trim()).filter(Boolean)
      if(after)result.album=after[after.indexOf(result.credit)+1]?.slice(0,125)
      Object.assign(result,{channel:d.channelId,author:d.author,title:d.title,duration:d.lengthSeconds,stamp:videoDate(html,new Date()),albumIds:[...new Set(html.match(/OLAK5uy_[\w-]{20,60}/g)??[])].slice(0,5)})
    }else{
      const data=html.match(/(?:var ytInitialData = |window\["ytInitialData"\] = )(\{.*?\});<\/script>/s)?.[1]
      if(!data)throw Error('Missing public listing')
      const detail=JSON.parse(data)
      const ids=new Map<string,string>()
      const videos:any[]=[]
      function visit(o:any){
        if(!o||typeof o!=='object')return
        if(o.playlistVideoRenderer){
          const v=o.playlistVideoRenderer
          videos.push({id:v.videoId,title:v.title?.runs?.[0]?.text,author:v.shortBylineText?.runs?.[0]?.text,duration:v.lengthSeconds,playable:v.isPlayable})
          return
        }
        if(o.playlistId&&typeof o.playlistId==='string'&&o.playlistId.startsWith('OLAK5uy_'))ids.set(o.playlistId,o.title?.simpleText||o.title?.runs?.[0]?.text||ids.get(o.playlistId)||'')
        if(o.lockupViewModel?.contentId?.startsWith('OLAK5uy_'))ids.set(o.lockupViewModel.contentId,o.lockupViewModel.metadata?.lockupMetadataViewModel?.title?.content??'')
        for(const v of Object.values(o))visit(v)
      }
      visit(detail.contents)
      Object.assign(result,{name:detail.metadata?.channelMetadataRenderer?.title??detail.metadata?.playlistMetadataRenderer?.title,albums:[...ids],videos})
    }
    appendFileSync(file,JSON.stringify([path,result])+'\n')
    seen.set(path,result)
    fails=0
    return result
  }catch(e){console.warn(path,String(e).slice(0,100));fails++}
  finally{await wait(1800)}
}
if(opts[0]==='channels'){
  const artists=new Set<string>(JSON.parse(readFileSync('tmp/world-666.json','utf8')).flatMap((e:any)=>e.unavailable?.map((t:any)=>normalize(t.artist))??[]))
  const ids=new Set<string>()
  for(const entry of seen.values()){
    if(entry.author?.endsWith(' - Topic')&&artists.has(normalize(entry.author.slice(0,-8)))&&/^UC[\w-]{22}$/.test(entry.channel))ids.add(entry.channel)
  }
  for(const id of ids){
    if(fails>=3||total>=Number(opts[1]))break
    const row=await get('/channel/'+id+'/releases')
    if(row)console.log(row.name,row.albums.length,'releases')
  }
}
if(opts[0]==='official'){
  for(const v of JSON.parse(readFileSync('tmp/world-official.json','utf8'))){
    if(fails>=3)break
    const r=await get('/watch?v='+v.id)
    if(r)console.log(v.index,r.author,r.title,r.duration,r.stamp?.date)
  }
}
if(opts[0]==='check'){
  const rows=JSON.parse(readFileSync('src/data/world-recovered-direct.json','utf8'))
  for(const t of rows){
    if(fails>=3)break
    const r=await get(new URL(t.url).pathname+new URL(t.url).search)
    if(r)console.log(t.code,r.author,r.title,r.duration,r.stamp?.date)
  }
}
if(opts[0]==='tracks'||opts[0]==='wave'){
  const rows=JSON.parse(readFileSync(opts[0]==='wave'?'tmp/world-666.json':'tmp/world-review-start.json','utf8')).flatMap((e:any)=>e.unavailable??[])
  const key=(a:string,t:string)=>normalize(a.replace(/ - Topic$/i,''))+'/'+normalize(t)
  const wanted=new Set(rows.map((t:any)=>key(t.artist,t.title)))
  const artists=new Set(rows.map((t:any)=>normalize(t.artist)))
  const seeded=new Set<string>()
  for(const entry of seen.values())if(entry.author?.endsWith(' - Topic'))seeded.add(normalize(entry.author.replace(/ - Topic$/,'')))
  const urls=new Set<string>()
  function offer(v:{author:string,title:string,id:string}){
    if(v.author&&v.title&&wanted.has(key(v.author.replace(/^(Manntra|múm)TV$/i,'$1'),v.title))&&/^[\w-]{11}$/.test(v.id))urls.add('/watch?v='+v.id)
  }
  for(const entry of seen.values())for(const v of entry.related??[])offer(v)
  if(opts[0]==='wave'){
    for(const file of ['src/data/world-found-666.json','tmp/world-extra-video.json','src/data/world-latin-direct.json']){
      if(!existsSync(file))continue
      for(const row of JSON.parse(readFileSync(file,'utf8'))){
        if(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(row.url))urls.add(row.url.slice('https://www.youtube.com'.length))
      }
    }
    for(const line of readFileSync('tmp/world-album-links.jsonl','utf8').trim().split('\n')){
      const entries=JSON.parse(line)[1]
      for(const v of entries)offer(v)
    }
  }
  for(const l of readFileSync('tmp/world-videos.jsonl','utf8').trim().split('\n')){
    const row=JSON.parse(l)
    for(const v of row.videos)if(v.channel.endsWith(' - Topic'))offer({...v,author:v.channel})
  }
  const source='tmp/world-search.json'
  if(existsSync('tmp/world-topic-seeds.json'))for(const v of JSON.parse(readFileSync('tmp/world-topic-seeds.json','utf8'))){
    if(artists.has(normalize(v.artist))&&/^[\w-]{11}$/.test(v.id))urls.add('/watch?v='+v.id)
  }
  if(existsSync(source))for(const v of JSON.parse(readFileSync(source,'utf8'))){
    if(!v.info?.includes(' · '))continue
    const author=v.info.split(' · ')[1]
    offer({id:v.id,author,title:v.tit})
    if(artists.has(normalize(author))&&!seeded.has(normalize(author))&&/^[\w-]{11}$/.test(v.id)){
      urls.add('/watch?v='+v.id)
      seeded.add(normalize(author))
    }
  }
  for(const url of urls){
    if(fails>=3||total>=Number(opts[1]))break
    const r=await get(url)
    if(r?.author?.endsWith(' - Topic')&&artists.has(normalize(r.author.replace(/ - Topic$/,'')))){
      for(const row of r.related??[])offer(row)
    }
    if(total&&total%30===0)console.log(total,'public video pages checked,',urls.size,'exact candidates')
  }
  console.log(total,'pages requested,',urls.size,'distinct candidates')
}
