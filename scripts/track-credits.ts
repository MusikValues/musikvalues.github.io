import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs'
import {musicFor} from '../src/lib/music.ts'
import {indexEntries} from '../src/lib/genre-index.ts'
import {links} from '../src/lib/catalog.ts'

// Public credit fields only. An album name containing "Remastered", a video
// producer or a remix title cannot identify the engineer of the recording.
const aliases:Record<string,[string,string]>={
  'recording second engineer':['recording','Second recording engineer'],
  'mixing second engineer':['mixing','Second mixing engineer'],
  'assistant recording engineer':['recording','Assistant recording engineer'],
  'assistant mixing engineer':['mixing','Assistant mixing engineer'],
  'assistant producer':['production','Assistant producer'],
  'associate producer':['production','Associate producer'],
  'co- producer':['production','Co-production'],'co producer':['production','Co-production'],
  'additional production':['production','Additional production'],
  'song writer':['composition','Songwriting'], 'written by':['composition','Writing'],
  'author':['composition','Author'],
  composer:['composition','Composition'],'composer lyricist':['composition','Composition and lyrics'],
  writer:['composition','Writing'],songwriter:['composition','Songwriting'],
  arranger:['composition','Arrangement'],arrangement:['composition','Arrangement'],
  'arranged by':['composition','Arrangement'],'composição':['composition','Composition'],
  'composer/ author':['composition','Composition'],'composed by':['composition','Composition'],
  producer:['production','Production'],'record producer':['production','Production'],
  'produced by':['production','Production'],'studio producer':['production','Studio production'],
  'music producer':['production','Music production'],'co-producer':['production','Co-production'],
  'additional producer':['production','Additional production'],
  'recording engineer':['recording','Recording'],'audio recording engineer':['recording','Recording'],
  'recording technician':['recording','Recording'],'recorded by':['recording','Recording'],
  'mixing engineer':['mixing','Mixing'],'mix engineer':['mixing','Mixing'],
  'mixer':['mixing','Mixing'],'mixing':['mixing','Mixing'],'mixed by':['mixing','Mixing'],
  'mastering engineer':['mastering','Mastering'],'mastering':['mastering','Mastering'],
  masterer:['mastering','Mastering'],'re- mastering engineer':['mastering','Remastering'],
  'remastering engineer':['mastering','Remastering'],'mastered by':['mastering','Mastering'],
  'sound design':['sound-design','Sound design'],'sound designer':['sound-design','Sound design'],
  'synthesizer':['synths','Synthesizer'],'synthesizers':['synths','Synthesizers'],
  'synthesiser':['synths','Synthesiser'],'synths':['synths','Synths']
}

export function creditFields(notes:string[]){
  const found=new Map<string,{topic:string,label:string,people:string[]}>()
  for(const raw of notes){
    const row=raw.trim().replace(/\s+/g,' ')
    const m=/^([\p{L} ,&/-]{3,110}):\s*(.{2,85})$/u.exec(row)
      ?? /^(mixed(?: & mastered)? by|recorded by|mastered by|written by) ([\p{L}\p{M} .&’'-]{3,70})$/iu.exec(row)
    if(!m||/\b(video|clip|animation|film|camera|executive|visual|artwork|graphic|remix|cover art|directed)\b/i.test(m[1]))continue
    const name=m[2].trim()
    if(!/\p{L}/u.test(name)||/[<>℗©@#]|https?:|www\.|^d\.?r\.?$|\b(?:various artists|traditional|tradizionale|traditionell|unknown|public domain|copyright control|not (?:applicable|documented|available|listed)|n\/a|uncredited|anonymous|none|pending|unspecified|non music|no data)\b/i.test(name))continue
    if(/^(?:rr|n[.]?n[.]?)$/i.test(name))continue
    const jobs=m[1].trim().toLowerCase().replace(/^mixed (?:&|and) mastered by$/,'mixed by, mastered by')
      .replace(/^mix \/ master$/,'mixed by, mastered by')
    for(const job of jobs.split(/,\s*/)){
      if(!Object.hasOwn(aliases,job))continue
      const [topic,label]=aliases[job]
      const entry=found.get(label)??{topic,label,people:[]}
      if(!entry.people.includes(name))entry.people.push(name)
      found.set(label,entry)
    }
  }
  return [...found.values()]
}
type Video={title:string,work:string,genres:string[],artist:string,notes:string[]}
const norm=(s:string)=>s.toLowerCase().normalize('NFKD').replace(/&amp;/g,'and').replace(/[^\p{L}\d]/gu,'')
export function creditRow(url:string,v:Video){
  if(!/^https:\/\/www\.youtube\.com\/watch\?v=[-\w]{11}$/.test(url)||!norm(v.work)||!norm(v.title.replace(/ - YouTube$/,'')).includes(norm(v.work)))return
  const roles=creditFields(v.notes)
  if(!roles.length)return
  const genres=v.genres.filter(id=>{
    if(id==='djanba'||!styles.has(id))return false
    const {roots,scene,commercial}=musicFor(id)
    return [...scene,...roots,...commercial].some(p=>p.direct?.url===url&&p.title===v.work&&p.artist===v.artist)
  })
  if(!genres.length)return
  const note=roles.map(({label,people})=>label+' · '+people.join(' / ')).join(' • ')
  return {genres,topics:[...new Set(roles.map(r=>r.topic))],title:v.artist+' — '+v.work,url,source:'YouTube · Track credits',note}
}
const styles=new Set(indexEntries.map(g=>g.id))
if(import.meta.main){
  const block=new Set(links.map(l=>l.url))
  for(const file of readdirSync('src/data').filter(f=>/^style-(evidence-.*|credits)\.json$/.test(f))){
    for(const row of JSON.parse(read('src/data/'+file,'utf8')))if(row.url)block.add(row.url)
  }
  // The cache is split by collection pass. Keep earlier verified credits
  // when processing additional recordings from the same listening lists.
  const passes=['tmp/round-video.jsonl','tmp/next-video.jsonl','tmp/tide-video.jsonl']
  const clips=passes.flatMap(path=>read(path,'utf8').trim().split('\n').filter(Boolean))
  const rows=[]
  for(const line of clips){
    const [url,data]=JSON.parse(line)
    if(block.has(url))continue
    const item=creditRow(url,data)
    if(item){rows.push(item);block.add(url)}
  }
  write('src/data/style-youtube-credits.json','[\n'+rows.map(r=>JSON.stringify(r)).join(',\n')+'\n]\n')
  console.log(clips.length,'tracks,',rows.length,'with matched credits for',rows.flatMap(r=>r.genres).length,'styles')
}
