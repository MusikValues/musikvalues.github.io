// Compare the saved international backlog with the current public index.
import {readFileSync,writeFileSync} from 'node:fs'
import {normalize,archive} from '../src/lib/world-archive.ts'
import {worldTracks} from '../src/lib/world.ts'
import {foreignTrack,matchSlot} from './world-slots.ts'
import reissues from '../src/data/world-reissues.json' with {type:'json'}
import alternatives from '../src/data/world-alternates.json' with {type:'json'}
const read=(p:string)=>JSON.parse(readFileSync('tmp/world-'+p+'.json','utf8'))
const before=read('before'),initial=read('review-start')
const redirects=readFileSync('tmp/world-redirects.jsonl','utf8').trim().split('\n').map(l=>JSON.parse(l))
const decisions=read('decisions')
const live=new Set(worldTracks.flatMap(t=>[t.url,...t.alternates??[]]))
const clean=(s:string)=>s.replace(/[\[\]|]/g,'').replace(/\s+/g,' ')
const link=(s:string,url:string)=>'['+clean(s)+']('+url.replaceAll(')','%29')+')'
const lines=['# International catalog review','','This report follows the original 30 catalog pages, 583 artist decisions and 731 missing playback positions. New releases and their open questions are counted separately in [the current inventory](WORLD.md).','']
const catalogRows:string[]=[]
let catalogs=0,selected=0
for(const old of before.profiles.filter((p:any)=>p.status==='Listing unavailable')){
  const redirect=redirects.find(r=>r.host===old.host)
  const artist=normalize(old.artist)
  const rows=worldTracks.filter(t=>t.code===old.code&&(normalize(t.member)===artist||
    ['evocation666','gracebarbe','osmodeloz','kintueniyombe'].includes(old.host)&&normalize(t.member).startsWith(artist)))
  const checked=archive.profiles.some(p=>p.code===old.code&&normalize(p.artist)===artist&&p.checked&&!p.release&&p.status==='Checked')
  const outcome=checked?'Public catalog checked':rows.length?'Selected recordings':'Open'
  if(checked)catalogs++
  else if(rows.length)selected++
  const status=redirect.status===200?'No standard listing':redirect.status===301?'Redirect':'HTTP '+redirect.status
  catalogRows.push('| '+old.code+' | '+link(old.artist,'https://'+old.host+'.bandcamp.com/music')+' | '+status+' | '+outcome+' | '+(rows.length?link(String(rows.length),rows[0].url):'—')+' |')
}
const over='- '+catalogs+' public catalogs checked, '+selected+' additional artists with specific recordings, '+(catalogRows.length-catalogs-selected)+' open.'
const credits:string[]=[],missing:string[]=[]
let yes=0,no=0,hold=0,found=0,prior=0,unrelated=0,needs=0
for(const r of initial){
  if(r.reason==='Review credit'||r.reason==='Review style'){
    const d=decisions.find((t:any)=>t.url===r.url&&t.owner===r.owner)
    const result=d?.exclude?'Excluded':d?.evidence&&live.has(r.url)?'Verified':'Open'
    if(result==='Verified')yes++
    else if(result==='Excluded')no++
    else hold++
    const why=d?.exclude??d?.evidence??'The public byline differs from the profile. A collaboration or alias could not be established.'
    credits.push('| '+result+' | '+clean(r.owner)+' | '+link((d?.artist||r.artist)+' — '+(d?.title||r.title),r.url)+' | '+(/^https:/.test(why)?link('Source',why):clean(why))+' |')
  }
  for(const t of r.unavailable??[]){
    const alt=matchSlot(alternatives,r.url,t),duplicate=matchSlot(reissues,r.url,t)
    let target='Open'
    if(foreignTrack(r.url,t)){unrelated++;target='Different artist'}
    else if(alt&&live.has(alt.url)){found++;target=link('New link',alt.url)}
    else if(duplicate&&live.has(duplicate.url)){prior++;target=link('Already listed',duplicate.url)}
    else {
      needs++
      const alternate=worldTracks.find(a=>a.artist===t.artist&&a.title.startsWith(t.title+' (')&&/\(20\d\d video\)$/.test(a.title))
      if(alternate)target='Open · '+link('Earlier video',alternate.url)
    }
    missing.push('| '+target+' | '+clean(t.artist)+' | '+clean(t.title)+' | '+link('Track '+t.position,r.url)+' |')
  }
}
if(credits.length!==583||missing.length!==731||catalogRows.length!==30)throw Error('Use the original backlog snapshot')
lines.push(over,'- '+yes+' verified credit positions before deduplication, '+no+' excluded and '+hold+' open.',
  '- '+found+' new playback links, '+prior+' positions matched to existing recordings, '+unrelated+' credited to other artists and '+needs+' without a confirmed match.',
  '','## Catalog checks','','The original URLs document the places checked. Recording counts link to an example. The Tabs Ug and the solo work of violinist Allan Watson Waswa are tracked separately. Two links for Riverwood returned no public title and their embed metadata returned HTTP 404. Audax Musica could not be connected to the credited act on the former profile.',
  '','| Country | Original profile | Initial response | Result | Recordings |','| --- | --- | --- | --- | ---: |',...catalogRows,
  '','## Artist credits','','An exclusion applies to the selected catalog. It does not rule out a separate listing for the credited act.','','| Decision | Catalog | Track credit | Evidence |','| --- | --- | --- | --- |',...credits.sort(),
  '','## Playback review','','Original album positions include unstreamable tracks on shared accounts. Live takes, alternate versions and remasters are kept distinct. Matching is based on public credits and edition metadata. No audio files were downloaded.','','| Match | Artist | Title | Original listing |','| --- | --- | --- | --- |',...missing.sort(),'')
writeFileSync('WORLD-REVIEW.md',lines.join('\n'))
console.log(lines.slice(4,7).join('\n'))
