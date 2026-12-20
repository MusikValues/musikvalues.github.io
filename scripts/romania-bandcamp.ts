import {readFileSync,appendFileSync,existsSync,mkdirSync,writeFileSync,renameSync} from 'node:fs'
import {setTimeout as pause} from 'node:timers/promises'
import {articleImage} from './resource-images.ts'

const seeds:Seed[]=['tekno','electronic','roots','bands','discoveries','scenes-expansion','tekno-expansion'].flatMap(name=>{
  const file='src/data/romania-'+name+'.json'
  return existsSync(file)?JSON.parse(readFileSync(file,'utf8')):[]
}).filter(r=>/^https:\/\/[a-z\d-]+\.bandcamp\.com\/track\/[\w-]+$/.test(r.url))
const cache='tmp/music-romania-bandcamp.jsonl'
const output='src/data/romania-bandcamp.json'
export type Meta={artist:string;album?:string;date:string;dateType:'release'|'upload';image?:string;listed?:number;
  tracks:{title:string;url:string;artist?:string;position?:number}[];recent:string[]
  unavailable?:{title:string;artist?:string;position:number}[]}

export function parseBandcamp(html:string,url:string):Meta{
  const data=html.match(/data-tralbum="([^"]+)"/)?.[1]
  if(!data)throw Error('Missing track metadata')
  const tr=JSON.parse(data.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&'))
  const release=tr.current.release_date||tr.album_release_date
  const stamp=release||tr.current.publish_date
  if(!stamp)throw Error('Missing publication date')
  const date=new Date(stamp).toISOString().slice(0,10)
  const album=tr.current.type==='album'?tr.current.title:
    html.match(/<div class="tralbumData tralbum-credits">[\s\S]{1,140}?<a href="\/album\/[^"]+">([^<]+)<\/a>/)?.[1]?.replaceAll('&amp;','&')
  const tracks:Meta['tracks']=[]
  const unavailable:NonNullable<Meta['unavailable']>=[]
  for(const [i,t] of (tr.trackinfo??[]).entries()){
    const position=i+1
    const artist=t.artist||tr.current.artist||tr.artist
    const link=tr.current.type==='track'?url:t.title_link
    if(!t.file||!t.title||!t.duration||!link||!(/^\/track\/[\w-]+$/.test(link)||link===url&&url.includes('/track/'))){
      unavailable.push({title:t.title??'',artist,position})
      continue
    }
    tracks.push({title:t.title,url:new URL(link,url).href,artist,position})
  }
  const sidebar=html.match(/<div id="discography"[^>]*>([\s\S]*?)<\/ul>/)?.[1]??''
  const recent=[...new Set(Array.from(sidebar.matchAll(/href="(\/(?:album|track)\/[\w-]+)"/g),m=>new URL(m[1],url).href))]
  return {artist:tr.artist,album,date,dateType:release?'release':'upload',image:articleImage(html,url),tracks,listed:tr.trackinfo?.length,recent,
    unavailable:unavailable.length?unavailable:undefined}
}
type Seed={artist:string;scene:string;city?:string;genre:string;url:string}
type Dated={date:string;dateType:'release'|'upload'}
type Addition=Seed&Dated&{title:string;format:'Track'|'Live'|'DJ set';image?:string;source:string;note:string}
type Snapshot={
  checked:string;dates:Record<string,Dated>;additions:Addition[]
  profiles:Record<string,{checked:string;recent:string[]}>
}
const normalize=(s:string)=>s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]/gu,'')
export function productionPack(source:string,meta:Meta){
  if(source==='https://protonkid.bandcamp.com/album/proton-kids-phase-plant-presets-1')return true
  if(/^https:\/\/lascumusic\.bandcamp\.com\/album\/(?:glitched-percussive-loops|construction-kit)$/.test(source))return true
  return /\b(?:samples?|preset|stems?|loop)[\s_-]*packs?\b|\bdrum[\s_-]*kit\b/i.test((meta.album??'')+' '+source.split('/').pop())
}
export function nonRecording(source:string,title:string){
  return source==='https://nelulazar.bandcamp.com/album/live-podcast-acoustic-prosodies-with-nelu-lazar'
    || /^(?:snippet|preview|trailer|teaser)\b|\b(?:full album|promo mix|out now|free download link)\b|\[snippet\]$|\(intro & preview\)$|\bsnippets \(vinyl bundle only\)$/i.test(title.trim())
}
export function bandcampTracks(source:string,meta:Meta,artists:Seed[]):Addition[]{
  const results:Addition[]=[]
  if(productionPack(source,meta))return results
  for(const track of meta.tracks){
    // A label page may release music by many artists. Match the track credit, never the host alone.
    let name=track.artist||meta.artist
    if(!name)continue
    if(source.startsWith('https://solisastronautkru.bandcamp.com/')&&name==='Solis Astronaut Kru')name='Solis'
    if(source.startsWith('https://kzm-barbarcrew.bandcamp.com/')&&/^kzm\s*-\s*barbar soundsystem$/i.test(name))name='KZM'
    if(source.startsWith('https://golemtek23.bandcamp.com/')&&name==='golem')name='GolemTek_23'
    if(source.startsWith('https://daveroket23.bandcamp.com/')&&name==='Dave')name='Dave Roket'
    if(source.startsWith('https://ganiofficial.bandcamp.com/')&&name==='Gani Official')name='Gani'
    if(source.startsWith('https://romanecredinciosu.bandcamp.com/')&&/^(#romaN \/ #romaNecredinciosu|romaNecredinciosu)$/.test(name))name='romaN'
    const seed=artists.find(a=>normalize(a.artist)===normalize(name))
    if(!seed)continue
    let title=track.title.trim()
    if(seed.artist==='romaN')title=title.replace(/^#romaN \/ #romaNecredinciosu - /,'')
    if(seed.artist==='Dréa Yang')title=title.replace(/^Dréa - /i,'')
    if(seed.artist==='TrollTekk')title=title.replace('Illutstrations','Illustrations')
    if(seed.artist==='vremir')title=title.replace(/^(?:AA|Kaotek|MT|KT) \d{3} - (?:Vremir - )?/i,'')
    if(seed.artist==='Dave Roket')title=title.replace(/^(?:Dave\s*[-–—]\s*)+/i,'')
    const prefix=title.match(/^(.+?)\s+[-–—]\s+(.+)$/)
    let artist=seed.artist
    if(artist==='Dave Roket'&&prefix&&/^Dave x /i.test(prefix[1])){
      artist+=' & '+prefix[1].slice(7)
      title=prefix[2]
    }
    if(prefix&&normalize(prefix[1])===normalize(name))title=prefix[2].trim()
    else if(prefix&&seed.scene==='tekno'){
      const joint=prefix[1].split(/ & | vs /i)
      if(joint.length>1&&joint.some(a=>normalize(a)===normalize(name))){
        artist=joint.map(a=>normalize(a)===normalize(name)?seed.artist:a).join(' & ')
        title=prefix[2].trim()
      }
    }
    const guest=title.match(/^(.+?) with (.+)$/i)
    if(artist==='Pneumatix'&&guest&&!/Eminem|feat\.|Ms\. Lovette|Allen Constantine/.test(guest[2])){
      const partner=guest[2].trim().replace(/Kukilla/gi,'KuKilla').replace(/Trolltekk/gi,'TrollTekk')
        .replace(/^Madmatik$/i,'MadmatiK').replace(/^Uzi$/i,'UZI')
      artist='Pneumatix'+(partner.includes(' & ')?', ':' & ')+partner
      title=guest[1]
      if(partner==='UZI'&&title==='Not A Love Song')artist='UZI vs Pneumatix'
    }
    // The title "H3F - Ibuprofen 102" is credited to Pneumatix on its own track page.
    if(seed.artist==='Pneumatix'&&/^(INJEKTAH|Tao) - .+\(Pneumatix & Kukilla (?:Instrumental )?Remix\)$/i.test(title)){
      artist=/^Tao/i.test(title)?'Tao':'Injektah'
      title=title.slice(title.indexOf(' - ')+3).replace(/Kukilla/gi,'KuKilla')
    }
    if(!title||nonRecording(source,title))continue
    const {scene,city}=seed
    const album=meta.album?.trim()
    const genre=seed.artist==='GROBIAN'&&track.url!==seed.url?'experimental':
      seed.artist==='Alba Ecstasy'&&track.url!==seed.url?(/berlin school/i.test(album??'')?'berlin-school':'ambient'):
      album?.includes('THE 4th DIMENSION (DnB)')?'drum-and-bass':
      /\(Electro\)$/i.test(title)?'electro':/\(Ambient Version\)$/i.test(title)?'ambient':
      seed.artist==='Pneumatix'?'free-tekno':seed.genre
    results.push({artist,title,genre,scene,city,url:track.url,source:album?source:new URL('/music',source).href,
      note:album?'From '+album+'.':'Single by '+artist+'.',image:meta.image,
      date:meta.date,dateType:meta.dateType,format:/\bdj set\b/i.test(title)?'DJ set':
        (/\blive\b/i.test(title)&&title!=='Live Wire'||artist==="As'teka Nahuatl"&&title.startsWith('Jampter '))?'Live':'Track'})
  }
  return results
}

async function run(){
  const initial:Snapshot=existsSync(output)?JSON.parse(readFileSync(output,'utf8')):{checked:'',dates:{},additions:[],profiles:{}}
  const dates=initial.dates,profiles=initial.profiles
  const additions=new Map(initial.additions.map(r=>[r.url,r]))
  const known=new Set(seeds.map(r=>r.url))
  const now=new Date().toISOString()
  const resume=process.argv.includes('--resume')
  const seen=new Map<string,Meta>()
  if(resume){
    mkdirSync('tmp',{recursive:true})
    if(existsSync(cache))for(const line of readFileSync(cache,'utf8').trim().split('\n')){
      if(line){const [url,meta]=JSON.parse(line);seen.set(url,meta)}
    }
  }
  let errors=0,checked=0,stopped=false
  async function visit(url:string){
    if(seen.has(url))return seen.get(url)
    if(stopped||!/^https:\/\/[a-z\d-]+\.bandcamp\.com\/(?:track|album)\/[\w-]+$/.test(url))return
    const start=Date.now()
    try{
      const response=await fetch(url,{headers:{'User-Agent':'MusikValues/0.1 (public recording dates)'},redirect:'manual',signal:AbortSignal.timeout(14000)})
      if(!response.ok){
        await response.body?.cancel()
        if([403,429].includes(response.status))stopped=true
        throw Error('HTTP '+response.status)
      }
      const meta=parseBandcamp(await response.text(),url)
      seen.set(url,meta)
      if(resume)appendFileSync(cache,JSON.stringify([url,meta])+'\n')
      if(++checked%40===0)console.log(checked,'pages checked')
      return meta
    }catch(error){
      if(++errors<6||stopped)console.warn(url,String(error).slice(0,110))
      if(errors>=12)stopped=true
    }finally{
      await pause(Math.max(100,1050-(Date.now()-start)))
    }
  }
  const byHost=Object.groupBy(seeds,r=>new URL(r.url).origin)
  // Rotate through the oldest profile checks first. Revisit tekno accounts on each cycle.
  const hosts=Object.keys(byHost).sort((a,b)=>(profiles[a]?.checked??'').localeCompare(profiles[b]?.checked??''))
  let budget=process.argv.includes('--rotate')?Math.ceil(hosts.length/4):hosts.length
  for(const host of hosts){
    const artists=byHost[host]!
    const tekno=artists.some(r=>r.scene==='tekno')
    const last=profiles[host]
    const missing=artists.filter(r=>!dates[r.url])
    if(!missing.length&&!tekno&&budget--<=0)continue
    let page:Meta|undefined
    for(const {url} of resume?artists:missing.length?missing:[artists[0]]){
      const meta=await visit(url)
      if(!meta)continue
      dates[url]={date:meta.date,dateType:meta.dateType}
      page=meta
    }
    if(!page)continue
    const recent=page.recent.slice(0,tekno?12:4)
    // On first contact follow the latest release, with a deeper backfill for tekno.
    // Later runs follow every newly listed release including multiple singles in a day.
    const pending=last&&!resume?recent.filter(url=>!last.recent.includes(url)):recent.slice(0,tekno?12:1)
    const completed=new Set(recent)
    for(const url of pending){
      if(known.has(url))continue
      const release=await visit(url)
      if(!release||release.date>now.slice(0,10)){completed.delete(url);continue}
      for(const row of bandcampTracks(url,release,artists))if(!known.has(row.url))additions.set(row.url,row)
    }
    profiles[host]={checked:now,recent:[...completed]}
  }
  if(seen.size){
    for(const url in dates)if(!known.has(url))delete dates[url]
    for(const host in profiles)if(!byHost[host])delete profiles[host]
    const active=[...additions.values()].filter(r=>!known.has(r.url)&&byHost[new URL(r.url).origin])
    active.sort((a,b)=>b.date.localeCompare(a.date)||a.url.localeCompare(b.url))
    const snapshot:Snapshot={checked:now,profiles,dates,additions:active}
    writeFileSync(output+'.tmp',JSON.stringify(snapshot,null,2)+'\n')
    renameSync(output+'.tmp',output)
  }
  console.log('Bandcamp:',checked,'pages checked,',errors,'failed,',Object.keys(dates).length,'dates,',additions.size,'additional tracks')
  if(stopped)console.warn('Bandcamp checks paused')
}
if(import.meta.main)await run()
