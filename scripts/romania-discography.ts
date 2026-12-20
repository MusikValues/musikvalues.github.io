import {existsSync, readFileSync, appendFileSync, mkdirSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
import {parseBandcamp} from './romania-bandcamp.ts'

export type CatalogArtist={artist:string;genre:string;scene:string;city?:string;profile?:string;url?:string;source:string}
export type Listing={artist:string;location:string;releases:string[]}
const hostPattern=/^https:\/\/[a-z\d-]+\.bandcamp\.com$/
const releasePattern=/^\/(?:track|album)\/[\w-]+$/
export function sources(){
  const rows:CatalogArtist[]=['tekno','discoveries','catalogs','producers','tekno-expansion','scenes-expansion','electronic','roots','bands'].flatMap(name=>{
    const f='src/data/romania-'+name+'.json'
    return existsSync(f)?JSON.parse(readFileSync(f,'utf8')):[]
  })
  const groups=new Map<string,CatalogArtist[]>()
  for(const entry of rows){
    const url=new URL(entry.profile??entry.url!)
    if(!hostPattern.test(url.origin))continue
    const list=groups.get(url.origin)??[]
    if(!list.some(a=>a.artist===entry.artist))list.push(entry)
    groups.set(url.origin,list)
  }
  return groups
}
function attribute(html:string,key:string){
  const raw=html.match(new RegExp('\\b'+key+'="([^"]*)"'))?.[1]
  if(raw)return JSON.parse(raw.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&'))
}
export function listing(html:string,host:string):Listing{
  const owner=attribute(html,'data-band')
  const releases=new Set<string>()
  function add(path:string){if(releasePattern.test(path))releases.add(host+path)}
  for(const m of html.matchAll(/<li\b[^>]*class="music-grid-item[^"]*"[^>]*>[\s\S]*?<a\s+href="([^"]+)"/g))add(m[1])
  for(const r of attribute(html,'data-client-items')??[])add(r.page_url)
  if(!releases.size)throw Error('Missing public discography')
  return {artist:owner?.name??'',location:owner?.location??'',releases:[...releases]}
}
const indexFile='tmp/music-romania-profiles.jsonl',musicFile='tmp/music-romania-bandcamp.jsonl'
function readCache<T>(file:string){
  const map=new Map<string,T>()
  if(existsSync(file))for(const line of readFileSync(file,'utf8').trim().split('\n')){
    if(line){const [url,meta]=JSON.parse(line);map.set(url,meta)}
  }
  return map
}
export function caches(){
  return {index:readCache<Listing>(indexFile),music:readCache<ReturnType<typeof parseBandcamp>>(musicFile)}
}
export const clean=(s:string)=>s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\d]/gu,'')
export const names:Record<string,string>={
  corinasirghi:'Corina Sîrghi',
  'kzm-barbarcrew':'KZM',golemtek23:'GolemTek_23',solisastronautkru:'Solis',
  ganiofficial:'Gani',romanecredinciosu:'romaN'
}
export function owned(host:string,page:Listing,artists:CatalogArtist[]){
  if(host==='https://dreamtimerec.bandcamp.com'||host==='https://cronomoniumrecords.bandcamp.com')return
  const name=names[new URL(host).hostname.split('.')[0]]??page.artist
  return artists.find(r=>clean(r.artist)===clean(name))
}
export function requestQueue(limit:number){
  let count=0,stopped=false,errors=0,outages=0
  let blocked:number|undefined
  return {
    active:()=>!stopped&&count<limit,
    blocked:()=>blocked,
    async get<T>(url:string,parse:(html:string)=>T,redirect?:(target:string)=>T){
      if(stopped||count>=limit)return
      const {origin,pathname}=new URL(url)
      if(!hostPattern.test(origin)||url!==origin+pathname||!(pathname==='/music'||releasePattern.test(pathname)))throw Error('Unexpected public catalog URL')
      const start=Date.now()
      count++
      try{
        const r=await fetch(url,{headers:{'User-Agent':'MusikValues/0.1 (public discography metadata)'},credentials:'omit',signal:AbortSignal.timeout(16000),redirect:'manual'})
        if(r.status<500)outages=0
        if(!r.ok){
          await r.body?.cancel()
          if(r.status===303&&redirect){
            const target=new URL(r.headers.get('location')??'',origin)
            if(target.origin===origin&&releasePattern.test(target.pathname))return redirect(origin+target.pathname)
          }
            if(r.status===301&&r.headers.has('location')){
              const target=new URL(r.headers.get('location')!,origin)
              console.warn('Catalog moved to',target.origin+target.pathname)
            }
          if([403,429].includes(r.status)){blocked=r.status;stopped=true}
          throw Error('HTTP '+r.status)
        }
        if(!r.headers.get('content-type')?.includes('text/html'))throw Error('Expected HTML')
        const html=await r.text()
        return parse(html)
      }catch(e){
        errors++
        console.warn(url,String(e).slice(0,120))
        if(/HTTP 5\d\d|TimeoutError|fetch failed/.test(String(e))&&++outages>=3)stopped=true
        if(errors>=20)stopped=true
      }finally{
        if(count%50===0)console.log(count,'pages checked')
        await wait(Math.max(100,1050-(Date.now()-start)))
      }
    },
    summary:()=>console.log(count,'requests,',errors,'errors',blocked?'paused on HTTP '+blocked:outages>=3?'paused after service failures':stopped?'paused at error limit':'')
  }
}
async function collect(){
  const {index,music}=caches()
  const queue=requestQueue(Number(process.argv.find(a=>a.startsWith('--limit='))?.slice(8)??400))
  mkdirSync('tmp',{recursive:true})
  const only=process.argv.find(a=>a.startsWith('--only='))?.slice(7)
  const tried=new Set<string>()
  const review=process.argv.includes('--review')
  const archive:Record<string,{unlinked:string[]}>=review?
    JSON.parse(readFileSync('src/data/romania-discography.json','utf8')).profiles:{}
  async function check(url:string){
    if(!queue.active()||tried.has(url)||!review&&music.has(url))return
    tried.add(url)
    const page=await queue.get(url,html=>parseBandcamp(html,url))
    if(page){music.set(url,page);appendFileSync(musicFile,JSON.stringify([url,page])+'\n')}
  }
  for(const tekno of [true,false]){
    if(only==='tekno'&&!tekno||only==='others'&&tekno)continue
    const groups=[...sources()].filter(([,artists])=>artists.some(a=>a.scene==='tekno')===tekno&&
      (!only||only==='others'||artists.some(a=>a.scene===only)))
    if(!tekno&&process.argv.includes('--verify')){
      for(const [,artists] of groups)for(const {url} of artists)if(url)await check(url)
    }
    for(const [host,artists] of groups){
      if(!queue.active()||process.argv.includes('--indexed'))break
      const cached=index.get(host)
      if(cached){
        if(!process.argv.includes('--refresh-listings'))continue
        const shared=!owned(host,cached,artists)
        if(shared!==process.argv.includes('--labels'))continue
      }
      const page=await queue.get(host+'/music',html=>listing(html,host),url=>({artist:music.get(url)?.artist??'',location:'',releases:[url]}))
      if(page){index.set(host,page);appendFileSync(indexFile,JSON.stringify([host,page])+'\n')}
    }
    if(process.argv.includes('--profiles'))continue
    const tasks=groups.flatMap(([host,artists])=>{
      const page=index.get(host)
      // Label credits stay in the local review cache and never enter the
      // automatic artist import. Run this pass separately for each scene.
      if(!page)return []
      const label=!owned(host,page,artists)
      if(label!==process.argv.includes('--labels'))return []
      const todo=page.releases.filter(u=>review?archive[host]?.unlinked.includes(u):!music.has(u))
      if(process.argv.includes('--albums-first'))todo.sort((a,b)=>Number(b.includes('/album/'))-Number(a.includes('/album/')))
      return [{todo,checked:page.releases.length-todo.length}]
    }).sort((a,b)=>a.checked-b.checked).map(t=>t.todo)
    console.log(tekno?'Tekno':'Other scenes',tasks.length,'catalogs,',tasks.flat().length,'remaining')
    for(let i=0;i<Math.max(0,...tasks.map(q=>q.length))&&queue.active();i++){
      for(const row of tasks){
        const url=row[i]
        if(url)await check(url)
      }
    }
  }
  queue.summary()
}
if(import.meta.main)await collect()
