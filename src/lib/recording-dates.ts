import {recordingVersion} from './romania-versions.ts'

export type DatedRecording={
  artist:string;title:string;url:string;source:string;note:string;genre:string;scene:string
  city?:string;image?:string;date?:string;dateType?:string;format?:string;alternates?:string[]
}
export type RecordingSnapshot={
  checked:string;dates:Record<string,{date:string;dateType:string}>;additions:DatedRecording[]
  unavailable?:string[];images?:Record<string,string>
}
const normalize=(value:string)=>value.normalize('NFKD').toLowerCase().replaceAll('&','and').replace(/[^\p{L}\p{N}]/gu,'')
// Only collapse catalog numbers and title variants for the releases checked
// on both platforms. Generic number stripping loses distinct takes and sets.
function titleKey(r:DatedRecording){
  let title=r.title
  if(r.artist==='Aruxia')title=title.replace(/^Phylosophy Of The Unknown$/i,'Philosophy Of The Unknown')
  if(r.artist==='He Did')title=title.replace("(Adrianho's Re-Constructed Mix)","(Adrianho's Re-Constructed remix)")
  if(r.artist==='TrollTekk'&&r.date==='2020-08-11')title=title.replace(/^(0[1-9]|1[0-3]) /,'')
  if(r.artist==='TrollTekk')title=title.replace('Illutstrations','Illustrations')
  if(r.artist==='Dréa Yang')title=title.replace(/^Dréa - /i,'').replace(/ \[IDM\]$/i,'')
  if(r.artist==='Dave Roket'&&title==='The Computer Teknology')title='Computer Teknology'
  if(r.artist==='KZM')title=title.replace(/^(?:Paraphonatic|KZM) - /i,'').replace(/ \((?:tribecore|tribe)\)$/i,'')
  if(r.artist==='Pneumatix')title=title.replace(' (Violent Cases 34)','').replace(' (The Outlawry Song)','')
  if(r.artist==='Hiperdiya')title=title.replace(/^HDA001 - /i,'')
  if(r.artist==='Lilū')title=title.replace(/ \(out on 3672 \*1 343434\)$/i,'')
  if(r.artist==='Dave Roket & Hu23er')title=title.replace(/ \(Pnxmaster\)$/i,'')
  return normalize(title.replace(/\s*[\[(](?:official video|official audio|original mix)[\])]/ig,'')
    .replace(/\(the remake\)/i,'(remake)'))
}
export function recordingKey(r:DatedRecording){
  const artist=r.scene==='tekno'?r.artist.split(/, | & | vs /i).map(n=>normalize(n))
    .map(n=>n==='rekon23'?'rekondoitrei':n==='wizard'?'wizardac':n).sort().join('+'):normalize(r.artist)
  if(r.scene==='tekno'&&r.title.includes('Tekno Drops (Lilū Void Edit)'))return 'asteka+lilu/teknodropsvoidedit'
  return artist+'/'+titleKey(r)
}
function validDay(day:string){
  return /^\d{4}-\d\d-\d\d$/.test(day)&&Number.isFinite(Date.parse(day))&&new Date(day).toISOString().slice(0,10)===day
}
// A few early uploads only identify the uploader. Use the subsequent
// artist-issued release credits when matching those exact versions.
function alignCredits(r:DatedRecording):DatedRecording{
  if(r.artist==='Lilū'&&/Notlayōhuacpan|Teotlatzacuilli Omeyolloa/.test(r.title)&&r.title.endsWith('(Lilū Remix)')){
    return {...r,artist:"As'teka Nahuatl",title:r.title.replace(/^As'teka Nahuatl - /,'')}
  }
  if(!r.artist.startsWith("As'teka Nahuatl"))return r
  const title=r.title.replace(/ \[(?:Locked|Nova Era Benefit Album|Forthcoming on Day of Protest 01|3672 31|Cerbervs01)\]$/,'')
  const guests:Record<string,string>={'Live Wire':'CSKN','Le Monstre':'Dihhël & Lilū','Delir de Teknival':'Lilū','Breath of The Wood':'Lilū & Eynsof'}
  const artist=r.artist==="As'teka Nahuatl"&&Object.hasOwn(guests,title)?r.artist+' & '+guests[title]:r.artist
  return {...r,artist,title}
}

// A release date takes priority over a video or SoundCloud upload.
// Preserve the editorial card and its links when a second platform lists it too.
export function timeline(seeds:DatedRecording[],snapshots:RecordingSnapshot[],today=new Date().toISOString().slice(0,10)){
  const stamps=new Map(snapshots.flatMap(s=>Object.entries(s.dates)))
  const unavailable=new Set(snapshots.flatMap(s=>s.unavailable??[]))
  const urls=new Set<string>()
  const byCredit=new Map<string,DatedRecording>()
  for(const item of [...seeds,...snapshots.flatMap(s=>s.additions)]){
    const record=recordingVersion(alignCredits(item))
    if(unavailable.has(record.url)||urls.has(record.url))continue
    const stamp=stamps.get(record.url)??record
    const {date,dateType}=stamp
    const dated=date&&validDay(date)&&(dateType==='release'||dateType==='upload')
    if(dated&&date>today)continue
    urls.add(record.url)
    const key=recordingKey(record)
    const previous=byCredit.get(key)
    if(previous){
      const domain=(s:string)=>new URL(s).hostname.split('.').slice(-2).join('.')
      if([previous.url,...previous.alternates??[]].every(s=>domain(s)!==domain(record.url))){
        (previous.alternates??=[]).push(record.url)
      }
      previous.image??=record.image
      if(record.format==='Live'||record.format==='DJ set')previous.format=record.format
      if(previous.genre==='free-tekno'&&['idm','experimental-electronic','breakcore','tech-trance','hardtek','frenchcore'].includes(record.genre)){
        previous.genre=record.genre
      }
      if(dated&&(!previous.date||dateType===previous.dateType&&date<previous.date||
        dateType==='release'&&previous.dateType==='upload')){
        previous.date=date
        previous.dateType=dateType
        if(dateType==='release')previous.source=record.url
      }
      continue
    }
    let title=record.title
    if(record.artist==='TrollTekk')title=title.replace('Illutstrations','Illustrations')
    if(record.artist==='Dréa Yang')title=title.replace(/^Dréa - /i,'')
    if(record.artist==='KZM')title=title.replace(/^KZM - /,'')
    byCredit.set(key,{...record,title,date:dated?date:undefined,dateType:dated?dateType:undefined})
  }
  return [...byCredit.values()].sort((a,b)=>(b.date??'').localeCompare(a.date??'')||
    a.artist.localeCompare(b.artist,'ro')||a.title.localeCompare(b.title,'ro'))
}
