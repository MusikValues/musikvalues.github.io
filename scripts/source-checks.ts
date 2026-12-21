import {lookup} from 'node:dns/promises'
import {request} from 'node:https'
import {isIP} from 'node:net'
import {readFile,rename,writeFile} from 'node:fs/promises'
import {linkKey,status,type Check} from '../src/lib/source-status.ts'

// Check only the reviewed directory, never a URL from a browser or a submitted form.
// Use a pinned public IPv4 result, no credentials, no cookies, no redirect following.
export function publicIP(ip:string){
  if(isIP(ip)!==4)return false
  const [a,b,c]=ip.split('.').map(Number)
  return !(a===0||a===10||a===127||a>=224||a===169&&b===254||a===172&&b>=16&&b<=31||
    a===100&&b>=64&&b<=127||a===192&&(b===168||b===0||b===88&&c===99)||
    a===198&&(b===18||b===19||b===51&&c===100)||a===203&&b===0&&c===113)
}
export function service(href:string){
  const u=new URL(href)
  if(u.protocol!=='https:'||u.port||u.username||u.password||isIP(u.hostname)||
    !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(u.hostname))return ''
  const base=u.hostname.split('.')
  return base.slice(base.at(-1)!.length===2&&base.at(-2)!.length<=3?-3:-2).join('.')
}
export function batch(urls:string[],history:Check[],limit:number,now:number,skip=new Set<string>()){
  const used=new Set(skip)
  const last=new Map(history.map(c=>[c.url,Date.parse(c.checked)]))
  const day=86400000
  for(const c of history){
    if((c.code===403||c.code===429)&&now-Date.parse(c.checked)<7*day)used.add(service(c.url))
  }
  const picked:string[]=[]
  for(const url of [...new Set(urls.map(linkKey))].sort((a,b)=>(last.get(a)??0)-(last.get(b)??0))){
    const host=service(url)
    if(!host||used.has(host)||now-(last.get(url)??0)<14*day)continue
    used.add(host)
    picked.push(url)
    if(picked.length>=limit)break
  }
  return picked
}
async function probe(url:string){
  try{
    const {address}=await lookup(new URL(url).hostname,{family:4})
    if(!publicIP(address))return 0
    return await new Promise<number>((resolve,reject)=>{
      // These catalogues route HEAD to an error page but serve GET correctly.
      const method=['aktasmuzikmarket.com','angelharpsgrenada.com'].includes(new URL(url).hostname)?'GET':'HEAD'
      const req=request(url,{method,family:4,agent:false,signal:AbortSignal.timeout(7000),
        lookup:(_host,_options,done)=>done(null,address,4),
        headers:{'User-Agent':'MusikValues/1.0 (+https://musikvalues.github.io/sources/)'}
      },res=>{resolve(res.statusCode??0);res.destroy()})
      req.on('error',reject)
      req.end()
    })
  }catch{return 0}
}
export function update(previous:Check|undefined,url:string,code:number,checked:string):Check{
  const reached=status(code)==='Responded'?checked:previous?.reached
  return {url,code,checked,...reached?{reached}:{}}
}
export function mergeChecks(committed:Check[],cached:Check[]){
  const rows=new Map<string,Check>()
  for(const entry of [...committed,...cached]){
    const old=rows.get(entry.url)
    if(!old){rows.set(entry.url,entry);continue}
    const latest=Date.parse(entry.checked)>Date.parse(old.checked)?entry:old
    const reached=[entry.reached,old.reached].filter((s):s is string=>!!s)
      .sort((a,b)=>Date.parse(b)-Date.parse(a))[0]
    rows.set(entry.url,{...latest,...reached?{reached}:{}})
  }
  return [...rows.values()]
}
if(import.meta.main){
  const {sources}=await import('../src/lib/source-list.ts')
  const {feeds}=await import('../src/lib/feeds.ts')
  const file='src/data/source-checks.json'
  const snapshot:Check[]=JSON.parse(await readFile(file,'utf8'))
  const merge=process.argv[2]==='--merge'
  const prev=merge?mergeChecks(JSON.parse(await readFile(process.argv[3],'utf8')),snapshot):snapshot
  const active=new Set(sources.map(s=>linkKey(s.url)))
  const checks=new Map(prev.filter(c=>active.has(c.url)).map(c=>[c.url,c]))
  const limit=merge?1:Number(process.argv[2]??72)
  if(!Number.isInteger(limit)||limit<1||limit>200)throw Error('Use 1–200 URLs per batch')
  const skip=new Set([...feeds.map(f=>service(f.url)),'bandcamp.com','youtube.com','youtu.be','soundcloud.com','mixcloud.com'])
  const queue=merge?[]:batch([...active],prev,limit,Date.now(),skip)
  console.log(active.size,'source URLs, checking',queue.length,'distinct services')
  const counts:Record<string,number>={}
  async function worker(){
    while(queue.length){
      const url=queue.shift()!
      const code=await probe(url)
      checks.set(url,update(checks.get(url),url,code,new Date().toISOString()))
      const state=status(code)
      counts[state]=(counts[state]??0)+1
    }
  }
  await Promise.all(Array.from({length:6},worker))
  console.log(counts)
  const tmp=file+'.tmp'
  await writeFile(tmp,JSON.stringify([...checks.values()].sort((a,b)=>a.url.localeCompare(b.url,'en')),null,2)+'\n')
  await rename(tmp,file)
}
