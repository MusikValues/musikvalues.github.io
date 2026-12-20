import {writeFileSync} from 'node:fs'
import {sceneFor,worldTracks} from '../src/lib/world.ts'
import {archive} from '../src/lib/world-archive.ts'
import {countries} from '../src/lib/countries.ts'
import {fullIndex} from '../src/lib/genre-index.ts'

const scope=countries.filter(c=>c.code!=='RO').map(c=>({...c,...sceneFor(c.code)}))
const active=scope.filter(c=>c.tracks.length)
const independent=scope.filter(c=>c.tracks.some(t=>!t.repertoire))
const underground=worldTracks.filter(t=>!t.repertoire)
const projects=new Set(underground.map(t=>t.member))
const styles=new Set(underground.flatMap(t=>t.genres))
const links=new Set(underground.flatMap(t=>[t.url,...t.alternates??[]]))
const playback=new Set(worldTracks.flatMap(t=>[t.url,...t.alternates??[]]))
const genres=new Set(worldTracks.flatMap(t=>t.genres))
const clean=(s:string)=>s.replace(/[[\]|]/g,'')
const link=(text:string,url:string)=>'['+clean(text)+']('+url.replaceAll(')','%29')+')'
const local=(route:string)=>'http://127.0.0.1:4386/'+route
const prof=archive.profiles
const sum=(k:'listed'|'checked'|'held'|'unavailable'|'upcoming'|'failures')=>prof.reduce((n,p)=>p[k]+n,0)
const first=[
  '# Independent music by country and territory','',
  'Romania has a [separate report](ROMANIA.md). Counts include documented collaborations and recording locations. A local connection is not a nationality claim.','',
  '- '+active.length+' of '+scope.length+' countries and territories have recordings. '+worldTracks.length+' country entries, '+playback.size+' distinct playback links and '+genres.size+' of '+fullIndex.length+' styles.',
  '- '+independent.length+' pages have underground selections. '+(active.length-independent.length)+' currently have only community or archival recordings. '+worldTracks.filter(t=>!t.repertoire).length+' underground entries and '+worldTracks.filter(t=>t.repertoire).length+' repertoire entries.',
  '- The underground selection has '+projects.size+' distinct artist and project names, '+styles.size+' styles and '+links.size+' distinct direct links including alternate releases.',
  '- '+sum('checked')+' of '+sum('listed')+' known release pages checked. '+prof.filter(p=>p.status==='Checked').length+' of '+prof.length+' candidate profiles or scoped sources checked through their current public listings.',
  '- '+sum('held')+' positions held for credit, format or genre review, '+sum('unavailable')+' without a stream, '+sum('upcoming')+' future releases, '+sum('failures')+' unavailable release pages.',
  '- '+prof.filter(p=>p.status==='Listing unavailable').length+' unavailable listings, '+prof.filter(p=>p.status==='Check profile identity').length+' unmatched owners. '+worldTracks.filter(t=>!t.date).length+' recordings without a verified date.','',
  '## Country queue','',
  'Countries and territories without a direct recording include '+scope.filter(c=>!c.tracks.length).map(c=>link(c.name,local(c.route))).join(', ')+'.','',
  'Community and archival recordings are the only selections for '+active.filter(c=>c.tracks.every(t=>t.repertoire)).map(c=>link(c.name,local(c.route))).join(', ')+'.','',
  '| Country or territory | Artists | Styles | Tracks | Related styles still missing local examples |',
  '| --- | ---: | ---: | ---: | --- |',
  ...scope.map(c=>'| '+link(c.name,local(c.route))+' | '+c.artists.length+' | '+c.genres.size+' | '+c.tracks.length+' | '+c.ids.filter(id=>!c.genres.has(id)).join(', ')+' |'),
  '','## Artist and catalog checks','',
  'Checked counts refer to the public listings or to a specifically identified release on a shared account. They cannot establish that an entire discography has been released online. Held tracks and missing streams are excluded. Selected recordings have separate source evidence.',''
]
const details=scope.flatMap(c=>{
  const rows:{p?:typeof prof[number];artist:string;source:string}[]=c.artists.map(a=>({p:a.profile,artist:a.artist,source:a.source}))
  for(const p of c.profiles)if(!rows.some(a=>a.artist===p.artist))rows.push({p,artist:p.artist,source:p.source})
  if(!rows.length)return []
  return ['### '+c.name,'','| Artist or project | Source | Status | Releases | Held | No stream | Tracks | Earliest | Latest |',
    '| --- | --- | --- | ---: | ---: | ---: | ---: | --- | --- |',
    ...rows.map(({artist,source,p})=>{
      const tracks=c.tracks.filter(t=>t.member===artist)
      const dated=tracks.filter(t=>t.date)
      const name=tracks.length?link(artist,local(c.route+'?artist='+encodeURIComponent(artist)+'#recordings')):clean(artist)
      return '| '+name+' | '+link('Evidence',source)+' | '+(p?.status??'Selection')+' | '+(p?p.checked+' / '+p.listed:'—')+' | '+(p?.held??'—')+' | '+(p?.unavailable??'—')+' | '+tracks.length+' | '+(dated.at(-1)?.date??'—')+' | '+(dated[0]?.date??'—')+' |'
    }),'']
})
writeFileSync('WORLD.md',[...first,...details].join('\n'))
console.log(first.slice(4,10).join('\n'))
