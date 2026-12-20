// Compare the original editorial queue with what the user can actually play.
import {readFileSync,writeFileSync} from 'node:fs'
import {worldTracks} from '../src/lib/world.ts'
import {countries} from '../src/lib/countries.ts'
import {archive} from '../src/lib/world-archive.ts'
import {alternatives,matchSlot} from './world-slots.ts'
import {cache} from './world-collect.ts'
type Style={id:string;name:string;family:string}
type Position={title:string;artist:string;position:number}
type Review={url:string;unavailable?:Position[]}
const read=(file:string)=>JSON.parse(readFileSync('tmp/world-'+file+'.json','utf8'))
const first:Review[]=read('666'),styles:Style[]=read('1543')
const previous:typeof archive=read('pre-wave')
const links=new Set(worldTracks.flatMap(t=>[t.url,...t.alternates??[]]))
const profileKey=(p:typeof archive.profiles[number])=>p.code+'/'+(p.release??p.host)
const old=new Set<string>(previous.profiles.map(profileKey))
const fresh=archive.profiles.filter(p=>!old.has(profileKey(p)))
const local=new Map(countries.map(c=>[c.code,c]))
const pages=cache()
const safe=(s:string)=>s.replace(/[\[\]|]/g,'').replace(/\s+/g,' ')
const link=(s:string,url:string)=>'['+safe(s)+']('+url.replaceAll(')','%29')+')'
const original=first.flatMap(e=>(e.unavailable??[]).map(t=>({page:e.url,...t})))
const missing=new Set<string>(read('review').flatMap((e:Review)=>e.unavailable?.map(t=>e.url+'#'+t.position)??[]))
const matches=original.map(t=>{
  const hit=matchSlot(alternatives,t.page,t)
  const verified=hit&&links.has(hit.url)
  const m=pages.get(t.page)
  const album=m&&'tracks' in m&&m.album||'Release'
  return {verified,url:verified?hit.url:'',open:missing.has(t.page+'#'+t.position),
    row:'| '+safe(t.artist)+' | '+link(album,t.page)+' | '+t.position+' | '+safe(t.title)+' | '+
      (verified?link(hit.url.includes('youtube.com')?'YouTube':'Bandcamp',hit.url):'Open')+' |'}
})
const live=matches.filter(t=>t.verified)
const newlyMissing=missing.size-matches.filter(t=>t.open).length
const catalog=new Map<string,Map<string,Set<string>>>()
for(const t of worldTracks){
  if(t.repertoire)continue
  for(const g of t.genres){
    if(!catalog.has(g))catalog.set(g,new Map())
    const scene=catalog.get(g)!
    if(!scene.has(t.code))scene.set(t.code,new Set())
    scene.get(t.code)!.add(t.member)
  }
}
const placed=styles.filter(s=>catalog.has(s.id))
const list=styles.toSorted((a,b)=>a.family.localeCompare(b.family)||a.name.localeCompare(b.name)).map(g=>{
  const scene=catalog.get(g.id)
  const countries=[...scene??[]].sort().map(([code,acts])=>{
    const route=local.get(code)!.route
    return link(code+' ('+acts.size+')','http://127.0.0.1:4386/'+route+'?genre='+encodeURIComponent(g.id)+'#recordings')
  })
  return '| '+g.family+' | '+safe(g.name)+' | '+(countries.join(', ')||'Open')+' |'
})
if(matches.length!==666||styles.length!==1543)throw Error('Missing starting snapshot')
const summary=[
  '# Independent recordings by style and country','',
  'These counts follow a fixed starting list. Romania has a separate [catalog](ROMANIA.md). The [world inventory](WORLD.md) gives individual artist links, release checks, dates and remaining credits.',
  '',
  '- '+live.length+' of 666 previously missing positions now have direct playback links. '+live.filter(t=>t.url.includes('youtube.com')).length+' on YouTube and '+live.filter(t=>t.url.includes('.bandcamp.com')).length+' on Bandcamp. '+(matches.length-live.length)+' remain open.',
  '- '+newlyMissing+' further unavailable positions came from newly checked sources. These are separate from the original 666.',
  '- '+placed.length+' of 1,543 previously unrepresented styles now have a documented country and an independent recording. '+(styles.length-placed.length)+' remain open. A style counts once even if multiple countries are represented.',
  '- '+fresh.length+' new catalog or release sources. '+fresh.filter(p=>p.status==='Checked'&&!p.release).length+' full public listings checked, '+fresh.filter(p=>p.status==='Checked'&&p.release).length+' individually scoped sources checked. '+fresh.reduce((n,p)=>n+p.checked,0)+' of '+fresh.reduce((n,p)=>n+p.listed,0)+' listed release pages checked.',
  '- '+matches.filter(t=>t.open===!!t.verified).length+' discrepancies between the original playback queue and the current index.',
  '',
  'A direct link has public playback metadata. Availability may vary by territory. The site keeps live recordings, remixes and alternate masters separate. A complete public listing does not establish that an artist has published their entire discography online.',
]
writeFileSync('WORLD-WAVE.md',[...summary,'','## Original playback queue','','| Artist | Release | Position | Title | Recording |','| --- | --- | ---: | --- | --- |',...matches.map(r=>r.row),'','## Original style queue','','Country links open the filtered local preview. Numbers in parentheses count artist or project names within each country.','',
  '| Family | Style | Countries and territories |','| --- | --- | --- |',...list,''].join('\n'))
console.log(summary.slice(4,9).join('\n'))
