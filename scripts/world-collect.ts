// Public metadata only. One queue for all scenes. Persist every response so
// a later pass can resume after a failed request or an interrupted run.
import {existsSync,appendFileSync,mkdirSync,readFileSync} from 'node:fs'
import {listing,requestQueue,clean,type Listing} from './romania-discography.ts'
import {parseBandcamp,type Meta} from './romania-bandcamp.ts'
import catalogs from '../src/data/scene-catalogs.json' with {type:'json'}
export type Candidate={code:string;artist:string;host:string;genre?:string;source?:string;note?:string;release?:string;selected?:boolean}
type Release=Meta & {tags:string[];location:string;owner?:string}
type Failure={error:true}
type Response=Release|Listing|Failure
const file='tmp/world-bandcamp.jsonl'
export const outsideSelection=new Set(['Buena Vista Social Club','Sigur Rós','Sauti Sol','Rodrigo y Gabriela','Bomba Estéreo','December Avenue',
  'Zdob și Zdub','Hadag Nahash','Royal Hunt','RubberBand','The Skatalites','Os Mutantes','Fat Freddy’s Drop',"Fat Freddy's Drop"])
export function cache(){
  const pages=new Map<string,Response>()
  if(existsSync(file))for(const line of readFileSync(file,'utf8').trim().split('\n')){
    if(line){const [url,page]=JSON.parse(line);pages.delete(url);pages.set(url,page)}
  }
  return pages
}
export function read<T>(name:string):T[]{
  const file='src/data/world-'+name+'.json'
  return existsSync(file)?JSON.parse(readFileSync(file,'utf8')):[]
}
export const origin=(host:string)=>'https://'+host+'.bandcamp.com'
// Keep the old URL and its history in the recovery report, but do not poll a
// retired handle after its replacement was identified.
const retired=new Set(['witchtrap666','necromantia','evocation666','senyawa','bhayanak-maut','gusgus','delabmusic','larvamx','heavenwood','509234457',
  'god-is-an-astronaut','consecration','buddhamachine','gracebarbe','ginellynakaminda','osmodeloz','kintueniyombe','legendmaker','ziskakan',
  'klak','blackbriarmusic','katarsisgyvas','lllolll','kroda','possessionproductions','nokturnalmortum1'])
export function candidates(){
  const curated=['islands','africa','europe','backfill','artists','tekno','recovered','styles','wave-electronic','wave-latin','wave-local','wave-more','wave-shortlist'].flatMap(s=>read<Candidate>(s))
  for(const entry of read<{code:string;artist:string;source:string;note:string}>('scene-credits')){
    const {code,artist,source,note}=entry
    const host=new URL(source).hostname.match(/^([a-z0-9-]+)\.bandcamp\.com$/)?.[1]
    if(!host||['s3firerecords','nataliecressman'].includes(host)||curated.some(p=>p.host===host))continue
    curated.push({code,artist,host,source,note})
  }
  const rows=Object.entries(catalogs).flatMap(([code,list])=>list.filter(p=>!p.label&&p.host!=='willowtip').map(({host,name},i)=>({host,code,artist:name,i})))
    .sort((a,b)=>a.i-b.i)
  const hosts=new Set<string>()
  const corrected:Record<string,string>={eimic:'EIMIC',konono1:'Konono N°1',tmbataorchestra:'TmbaTa Orchestra',
    mythosband:'Mythos band',poemaarcanvs:'Poema Arcanvs',blackkirin1:'Black Kirin 黒麒',
    eriksumoband:'Erik Sumo',massacre68:'Massacre 68','mau-music':'MAU',bcuc:'BCUC',hualun:'Hualun（花伦）',
    astralprojection:'Astral Projection',ovmegacvrse:'ovmegacvrse',monomono:'Joni "Monomono" Haastrup'}
  return [...curated,...rows].map(p=>Object.hasOwn(corrected,p.host)?{...p,artist:corrected[p.host]}:p).filter(p=>{
    const key='release' in p&&p.release?p.release:p.host
    if('i' in p&&curated.some(r=>r.host===p.host))return false
    if(retired.has(p.host))return false
    if(!/^[a-z0-9-]+$/.test(p.host)||p.code==='RO'||hosts.has(key))return false
    hosts.add(key)
    return true
  }) as Candidate[]
}
export function release(html:string,url:string):Release{
  const page=parseBandcamp(html,url)
  const tags=Array.from(html.matchAll(/<a\b[^>]*class="tag"[^>]*>([^<]+)<\/a>/gi),m=>m[1].trim().replaceAll('&amp;','&'))
  const raw=html.match(/\bdata-band="([^"]+)"/)?.[1]
  const band=raw?JSON.parse(raw.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&')):{}
  const location=(band.location||html.match(/<[^>]*\bclass="[^"]*\blocation\b[^"]*"[^>]*>\s*([^<]+)</i)?.[1]||'').trim().replaceAll('&amp;','&')
  return {...page,tags,location,owner:band.name}
}
export const same=(a:string,b:string)=>!!a&&(clean(a)?clean(a)===clean(b):a===b)
export function artistListing(html:string,base:string){
  // Postcode's catalog mixes their own records with external compilation links.
  if(base===origin('postcode')&&/<title>Music \| Postcode<\/title>/i.test(html)){
    const releases=[...new Set(Array.from(html.matchAll(/href="(\/(?:album|track)\/[\w-]+)"/g),m=>base+m[1]))]
    if(releases.length)return {artist:'Postcode',location:'',releases}
  }
  return listing(html,base)
}
export function listingFor(p:Candidate,pages:ReturnType<typeof cache>){
  if(p.release){
    if(!p.release.startsWith(origin(p.host)+'/'))throw Error('Release host mismatch '+p.host)
    return {artist:p.artist,location:'',releases:[p.release]}
  }
  return pages.get(origin(p.host)+'/music')
}
export function ownedList(p:Candidate,page?:Response):page is Listing{
  return !!page&&'releases' in page&&(!page.artist||same(p.artist,page.artist)||
    p.host==='heavenwoodmusic'&&page.artist==='Heavenwoodmusic'||
    p.host==='senyawaofficial'&&page.artist==='Senyawa (Official)'||
    p.host==='worldsupontheland'&&page.artist==='Worlds Upon The Land'&&page.releases.every(u=>/\/album\/ep-vol-[123]$/.test(u)))
}
export async function collect(scheduled=false){
  const pages=cache()
  const limit=scheduled?48:Number(process.argv.find(a=>a.startsWith('--limit='))?.slice(8)??100)
  if(!Number.isSafeInteger(limit)||limit<=0)throw Error('Use a positive integer limit')
  const q=requestQueue(limit)
  mkdirSync('tmp',{recursive:true})
  const visited=new Set<string>()
  const retry=process.argv.includes('--retry')
  const releasesOnly=process.argv.includes('--releases-only')
  const refresh=process.argv.includes('--refresh')
  const only=process.argv.find(a=>a.startsWith('--only='))?.slice(7)?.split(',')
  const listings=process.argv.includes('--listings-only')
  const selected=candidates().filter(p=>!outsideSelection.has(p.artist)&&(!only||only.includes(p.code)||only.includes(p.host)))
  const order=[...pages.keys()].filter(u=>u.endsWith('/music')&&selected.some(p=>!p.release&&origin(p.host)+'/music'===u))
  const rotate=new Set(scheduled?order.slice(0,8):[])
  async function get(url:string,host?:string){
    const old=pages.get(url)
    if(visited.has(url)||old&&!(retry&&'error' in old||(refresh||rotate.has(url))&&host)||!q.active())return
    visited.add(url)
    const page=host?await q.get(url,html=>artistListing(html,host),target=>({artist:'',location:'',releases:[target]})):
      await q.get(url,html=>release(html,url))
    if(!page&&q.blocked())return
    const saved=page??old??{error:true as const}
    pages.set(url,saved)
    appendFileSync(file,JSON.stringify([url,saved])+'\n')
  }
  const done=new Set<string>()
  if(process.argv.includes('--dates')||process.argv.includes('--alternate')||process.argv.includes('--verify-links')){
    const urls:string[]=process.argv.includes('--verify-links')?JSON.parse(readFileSync('tmp/world-links.json','utf8')):process.argv.includes('--alternate')
      ?JSON.parse(readFileSync('tmp/world-label-links.json','utf8')).map((record:{url:string})=>record.url)
      :JSON.parse(readFileSync('tmp/world-dates.json','utf8'))
    for(const url of urls){
      if(!q.active())break
      await get(url)
    }
    q.summary()
    if(q.blocked())process.exitCode=2
    return
  }
  for(const p of selected){
    if(!q.active())break
    done.add(p.release??p.host)
    const host=origin(p.host),url=host+'/music'
    if(!p.release&&!releasesOnly)await get(url,host)
    const list=listingFor(p,pages)
    if(!ownedList(p,list))continue
    if(!releasesOnly&&!listings)for(const entry of list.releases.slice(0,1))await get(entry)
  }
  const queue=selected.filter(p=>done.has(p.release??p.host)).flatMap(p=>{
    const list=listingFor(p,pages)
    if(!ownedList(p,list))return []
    const todo=list.releases.filter(u=>!pages.has(u)||retry&&'error' in pages.get(u)!)
    return todo.length?[todo]:[]
  }).sort((a,b)=>a.length-b.length)
  console.log(queue.length,'catalogs,',queue.reduce((n,list)=>n+list.length,0),'release pages pending')
  if(!listings)for(const releases of queue){
    if(!q.active())break
    for(const url of releases){if(!q.active())break;await get(url)}
  }
  q.summary()
  if(q.blocked())process.exitCode=2
}
if(import.meta.main)await collect()
