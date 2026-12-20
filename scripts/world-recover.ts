import {setTimeout as wait} from 'node:timers/promises'
import {appendFileSync,readFileSync} from 'node:fs'
import {origin,release,cache} from './world-collect.ts'
import {listing} from './romania-discography.ts'
const domains=new Map([['gracebarbe','https://music.gracebarbe.com'],['buddhamachine','https://buddhamachine.art'],['consecration','https://consecration.band'],['god-is-an-astronaut','https://godisanastronaut.com']])
const pages=cache()
const file='tmp/world-bandcamp.jsonl'
const list=readFileSync('tmp/world-redirects.jsonl','utf8').trim().split('\n').map(l=>JSON.parse(l))
let fail=0,n=0
async function get(host:string,path:string){
  const base=origin(host)
  const url=(domains.get(host)??base)+path
  if(!/^[a-z0-9-]+$/.test(host)||!/^\/(?:music|(?:album|track)\/[\w-]+)$/.test(path))throw Error('Invalid public path')
  if(fail>=3||n>=Number(process.argv[2]??15))return
  n++
  try{
    const options={headers:{'User-Agent':'MusikValues/0.1 (public discography metadata)'},credentials:'omit',signal:AbortSignal.timeout(14000),redirect:'manual'} as const
    let r=await fetch(url,options)
    if(r.status===303&&path==='/music'&&r.headers.has('location')){
      const location=new URL(r.headers.get('location')!,url)
      await r.body?.cancel()
      console.log(host,'redirect',location.origin+location.pathname)
      if(location.origin!==new URL(url).origin||!/^\/(?:(?:album|track)\/[\w-]+)?$/.test(location.pathname))return
      await wait(1200)
      r=await fetch(location.origin+location.pathname,options)
    }
    if(!r.ok){
      await r.body?.cancel()
      if([403,429].includes(r.status)){console.warn('Paused on HTTP',r.status);process.exitCode=2;fail=3;return}
      throw Error('HTTP '+r.status)
    }
    const html=await r.text()
    fail=0
    if(path==='/music'){
      try{
        const m=listing(html,base)
        console.log(host,m.artist,m.location,m.releases.length)
        appendFileSync(file,JSON.stringify([base+path,m])+'\n')
      }catch{
        const names=[...new Set(Array.from(html.matchAll(/href="((?:https:\/\/[\w-]+\.bandcamp\.com)?\/(?:album|track)\/[\w-]+)"/g),s=>s[1]))]
        const local=names.filter(s=>s.startsWith('/')).map(s=>base+s)
        const artist=html.match(/<title>Music \| ([^<]+)<\/title>/)?.[1]?.trim()
        if(artist&&local.length){
          appendFileSync(file,JSON.stringify([base+path,{artist,location:'',releases:local}])+'\n')
        }
        console.log(host,html.match(/<title>(.*?)<\/title>/s)?.[1]?.trim().slice(0,100),html.length,names.length,names.slice(0,2),html.includes('data-tralbum='))
        if(names.length)appendFileSync('tmp/world-empty-listings.jsonl',JSON.stringify({host,names})+'\n')
      }
    }else{
      const meta=release(html,base+path)
      console.log(host,meta.artist,meta.tracks.length,meta.album)
      appendFileSync(file,JSON.stringify([base+path,meta])+'\n')
    }
  }catch(e){console.warn(host,String(e).slice(0,110));fail++}
  await wait(1100)
}
for(const {host} of list){
  if(process.argv.includes('--releases')){
    if(!domains.has(host))continue
    const l=pages.get(origin(host)+'/music')
    if(l&&'releases' in l)for(const u of l.releases)if(!pages.has(u))await get(host,new URL(u).pathname)
  }else if(host==='postcode'||domains.has(host))await get(host,'/music')
}
