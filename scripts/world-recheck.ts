// Read public listing status without automatically following redirected domains.
import {appendFileSync,readFileSync,existsSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'
import {listing} from './romania-discography.ts'
import {origin} from './world-collect.ts'
import data from '../src/data/world-recordings.json' with {type:'json'}
const output='tmp/world-redirects.jsonl'
const seen=new Set<string>(existsSync(output)?readFileSync(output,'utf8').trim().split('\n').filter(Boolean).map(l=>JSON.parse(l).host):[])
let errors=0
for(const p of data.profiles){
  if(p.status!=='Listing unavailable'||seen.has(p.host)||!/^[a-z0-9-]+$/.test(p.host))continue
  const url=origin(p.host)+'/music'
  const result={host:p.host,status:0,target:'',note:''}
  try{
    const r=await fetch(url,{headers:{'User-Agent':'MusikValues/0.1 (public discography metadata)'},credentials:'omit',signal:AbortSignal.timeout(14000),redirect:'manual'})
    result.status=r.status
    if(!r.ok){
      await r.body?.cancel()
      if([403,429].includes(r.status)){console.warn('Paused',r.status,url);process.exitCode=2;break}
      if(r.status>=300&&r.status<400&&r.headers.has('location')){
        const loc=new URL(r.headers.get('location')!,url)
        result.target=loc.origin+loc.pathname
      }
    }else{
      const meta=listing(await r.text(),origin(p.host))
      result.note=meta.artist+' '+meta.releases.length
      appendFileSync('tmp/world-bandcamp.jsonl',JSON.stringify([url,meta])+'\n')
    }
  }catch(e){result.note=String(e).slice(0,100)}
  console.log(result.host,result.status,result.target,result.note)
  appendFileSync(output,JSON.stringify(result)+'\n')
  errors=result.status===0||result.status>=500?errors+1:0
  if(errors>=3)break
  await wait(1100)
}
