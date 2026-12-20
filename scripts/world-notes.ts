import {setTimeout as wait} from 'node:timers/promises'
import {readFileSync} from 'node:fs'
const seen=new Set<string>()
let fails=0
for(const x of JSON.parse(readFileSync('tmp/world-review.json','utf8'))){
  if(x.reason!=='Review credit'||!/^https:\/\/(?:blacktyechi|alpha|giovannifromspotts|wonkactk|23celestek|senyawaofficial)\.bandcamp\.com\/track\/[\w-]+$/.test(x.url)||seen.has(x.url))continue
  seen.add(x.url)
  try{
    const r=await fetch(x.url,{headers:{'User-Agent':'MusikValues/0.1 (public track credits)'},signal:AbortSignal.timeout(12000),credentials:'omit',redirect:'manual'})
    if(!r.ok){
      await r.body?.cancel()
      if([403,429].includes(r.status)){console.warn('Paused on HTTP',r.status);process.exitCode=2;break}
      throw Error('HTTP '+r.status)
    }
    const html=await r.text()
    const tr=JSON.parse(html.match(/data-tralbum="([^"]+)"/)![1].replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&'))
    console.log(x.url,[tr.current.artist,tr.current.about?.slice(0,320),tr.current.credits?.slice(0,390),html.match(/<p class="bio-text[^"]*">([^<]+)/)?.[1]?.trim().slice(0,240)])
    fails=0
  }catch(e){console.warn(String(e).slice(0,90));if(++fails>=3)break}
  await wait(1100)
}
