import tekno from '../data/romania-tekno.json' with {type:'json'}
import electronic from '../data/romania-electronic.json' with {type:'json'}
import bands from '../data/romania-bands.json' with {type:'json'}
import roots from '../data/romania-roots.json' with {type:'json'}
import covers from '../data/romania-images.json' with {type:'json'}
import discoveries from '../data/romania-discoveries.json' with {type:'json'}
import moreTekno from '../data/romania-tekno-expansion.json' with {type:'json'}
import labelTracks from '../data/romania-labels.json' with {type:'json'}
import shared from '../data/romania-shared.json' with {type:'json'}
import recovered from '../data/romania-review-labels.json' with {type:'json'}
import moreScenes from '../data/romania-scenes-expansion.json' with {type:'json'}
import archive from '../data/romania-discography.json' with {type:'json'}
import uploads from '../data/romania-soundcloud-archive.json' with {type:'json'}
import alternatives from '../data/romania-review-soundcloud.json' with {type:'json'}
import {reviewedReleases,firstReleases} from './romania-reviews.ts'
import producers from '../data/romania-producers.json' with {type:'json'}
import catalogs from '../data/romania-catalogs.json' with {type:'json'}
import bandcamp from '../data/romania-bandcamp.json' with {type:'json'}
import soundcloud from '../data/romania-soundcloud.json' with {type:'json'}
import youtube from '../data/romania-youtube.json' with {type:'json'}
import {timeline,recordingKey} from './recording-dates.ts'
import {recordingVersion} from './romania-versions.ts'
import {fullIndex} from './genre-index.ts'

export const scenes:Record<string,string>={
  tekno:'Free tekno, hardcore & sound systems',minimal:'Romanian minimal & house',techno:'Techno',
  bass:'Drum & bass, dubstep, jungle & breaks',psy:'Trance & psytrance',experimental:'Ambient & experimental',
  'hip-hop':'Hip-hop',dub:'Dub & reggae',punk:'Punk & hardcore',heavy:'Metal',
  indie:'Independent rock & pop',jazz:'Jazz & improvisation',roots:'Folk, lăutărească & manele'
}
const images=new Map<string,string>(Object.entries({...covers,...soundcloud.images}))
for(const r of archive.additions)if(r.image&&!images.has(r.url))images.set(r.url,r.image)
const names=new Map(fullIndex.map(g=>[g.id,g.name]))
const snapshots=[bandcamp,soundcloud,youtube]
const earlier=[...archive.additions,...bandcamp.additions,...uploads].flatMap(r=>{
  const release=firstReleases.get(r.url)
  // Resolve the album credit before replacing a reissue URL with the original source.
  return release?[{...recordingVersion(r),...release,dateType:'release'}]:[]
})
// A label reissue may supply a remixer credit missing from the first upload.
// Keep that credit even if the timeline uses the earlier Bandcamp link.
const labelMembers=new Map<string,string[]>()
for(const r of shared.additions){
  const key=recordingKey(recordingVersion(r))
  labelMembers.set(key,[...labelMembers.get(key)??[],...r.members])
}
const rows=timeline([...tekno,...electronic,...roots,...bands,...discoveries,...moreTekno,...moreScenes,...labelTracks,...recovered,...earlier],
  [...snapshots,{checked:'',dates:{},additions:archive.additions},{checked:'',dates:{},additions:[...uploads,...alternatives]},
    {checked:'',dates:{},additions:shared.additions},
    {checked:'',dates:Object.fromEntries(earlier.map(r=>[r.url,{date:r.date,dateType:r.dateType}])),additions:[]}])
export const profiles=[...producers,...catalogs]
export const discographies=Object.entries(archive.profiles).map(([url,p])=>({
  artist:p.artist,scene:p.scene,url:url+'/music',total:p.total,checked:p.total-p.pending.length,
  unlinked:p.unlinked.filter(u=>!reviewedReleases.has(u)).length
}))
export const checks=[
  {label:'Bandcamp',checked:bandcamp.checked},
  {label:'SoundCloud',checked:soundcloud.checked},
  {label:'YouTube',checked:youtube.checked}
]
// The credit line is the primary source. Remixers may only appear in the title.
function contributors(artist:string,title:string){
  const remix=title.match(/\(([^()]+?) (?:(?:Instrumental|Extended) )?Remix\)/i)?.[1]
  const aliases:Record<string,string>={'mental reaper':'mental REAPER',kukilla:'KuKilla',trolltekk:'TrollTekk',
    madmatik:'MadmatiK',uzi:'UZI',rekon23:'Rekon DOITREÏ',"as'teka":"As'teka Nahuatl",wizard:'Wizardac'}
  const credits=[artist]
  if(artist==='Lilū'&&title==='Scytale (Lilū & Dihhël)')credits.push('Dihhël')
  const featured=title.match(/\bfeat\.\s+([^()]+?)\)?$/i)?.[1]
  if(featured&&['Zabbo','Orbeone','Giorgio Presti'].includes(featured))credits.push(featured)
  if(title.startsWith('Despre Brancusi with CORBU'))credits.push('CORBU')
  if(remix&&!/^(album version|147-re-pitch|v23pnx)$/i.test(remix))credits.push(remix)
  return [...new Set(credits.flatMap(name=>name.split(/, | & | vs /)).map(name=>name.trim())
    .map(name=>aliases[name.toLowerCase()]??name))]
}
const sets=new Set(['Bucharest Tekno Unit 064','BTU072 DJ Set','Synteknosize (Oradea, Mental Bass SS)',
  'ROTEK23 (SleepNot! Soundsystem)','Tuzla Beach Party (12-year anniversary)','The Tribecore Imperator (Hardtek/Hardcore Mix)'])
const live=new Set(['Electribe 2 Live Jam','LiveExtract #002','Live 1','A live at Platforma Wolff','Interludiu pe țambal mic',
  'Blood Chapel – Live at Control','Recycle','Drum’n BassArab Bridge','Ai Hai (Doru Stănculescu)',
  'Ploaia (Live at Sunflower Fields)','HIBERNALIA - LIVE AT STUDIO148'])
// Artist accounts often cross scenes. Keep the credited people even when
// the track's explicit genre belongs in another part of the directory.
const sceneByStyle:Record<string,string>={
  'drum-and-bass':'bass',neurofunk:'bass',breakbeat:'bass',dubstep:'bass','jungle-techno':'bass',
  'goa-trance':'psy',psytrance:'psy',trance:'psy','tech-trance':'psy',
  'hip-hop':'hip-hop',phonk:'hip-hop',dub:'dub','alternative-rock':'indie',
  'minimal-techno':'minimal','romanian-minimal':'minimal','deep-house':'minimal',house:'minimal',
  'dub-techno':'techno','industrial-techno':'techno',techno:'techno',
  ambient:'experimental',downtempo:'experimental',idm:'experimental','experimental-electronic':'experimental'
}
// Keep the full credit selectable, including bands whose names contain “&”.
// Also surface collaborations under the exact solo names already in the directory.
const nameKey=(name:string)=>name.toLowerCase().replaceAll('’',"'").replace(/\s*\(ro\)$/,'').trim()
const knownCredits=new Map(rows.map(r=>[nameKey(r.artist),r.artist]))
knownCredits.set('lil obeah','OBEAH')
knownCredits.set('petru bîrlădeanu','Petru Birladeanu')
// Preserve the project name and make the specific releases discoverable under
// the participating artist. A group credit is not an alias for every member.
const projects=new Map<string,string[]>([
  ['ck',['Cristi Klebleev']],['G76',['Gojnea76']],['Aloe Văru',['Dan Andrei']],
  ['Discret Popescu',['Crihan']],['Ritmico',['Suciu','Emi']],['Colorhadoo',['Rhadoo']],
  ['Verico',['Raresh','Vlad Caia','Cristi Cons']],['77hz',['Vid','M-Phunk']],['VIAR',['Vid','Vlad Arapașu']],
  ['Floatpoint',['Handrabur']],['Vuemorph',['Handrabur']],
  ['Xhale',['XHL']],['LionRiddims',['One Lion']],['Smoalăcazan',['Zmoalăcazan']],['Sfoarăfazan',['Zmoalăcazan']],
  ['Midi 2 Wave',['Attila Kárpáthy','Attila Blága','Mr. Pan[k]sament']],
  ['SIT',['Cristi Cons','Vlad Caia']],['Amorf',['Cristi Cons','Vlad Caia','Mischa Blanos']],
  ['Scenicroot',['Sublee','Mole']],
  ['Benchers',['Seesif','Etc.u']],
  ['Adi Stoenescu Trio',['Adi Stoenescu']],['Adi Stoenescu Group',['Adi Stoenescu']],['KRiSPER',['Adi Stoenescu']],
  ['Antigona',['Zmoalăcazan','Scârbă']],['Ion Cadav',['Zmoalăcazan']],
  ['E-Mantra / Mystic Mantra',['E-Mantra']],
  ['Nuerck',['Nu Zau','Herck']],['Adrian Niculae',['Priku']],['1Leu',['One Lion']],
  ["You're Terribly Late",['The Ghost Of 3.13']],["Three's a Crowd",['Iordache']],
  ['Kriotek',['ProtonKid']],['Uncontested Sin',['NeuroN KiLLa']],
  ['Identitate',['Ovidiu Zimcea']],['Armies',['Ovidiu Zimcea']],
  ['Făt Frumos',['Ovidiu Zimcea']],['doz',['Ovidiu Zimcea']]
])
function peopleFor(artist:string,title:string,scene:string){
  if(artist==='SHMИ')return [artist,"As'teka Nahuatl"]
  if(artist==='Vibrazione Perpetua')return [artist,'Lilū']
  if(artist==='Super Moon')return [artist,'Arapu','Priku']
  if(artist==='Anam Nesis')return [artist,'Ada Kaleh']
  if(scene==='tekno')return contributors(artist,title)
  const people=new Set([artist,...projects.get(artist)??[]])
  if(artist==='Algiers & Zach de la Rocha'&&title==='Irreversible Damage Version'){
    people.add('Petru Birladeanu')
    people.add('OBEAH')
  }
  if(artist==='Makunouchi Bento'&&(title.startsWith('Adapt - ')||title.includes('(Adapt Switch Stich Mix)')))people.add('Adapt')
  for(const name of artist.split(/\s+(?:&|vs\.?|meets?|feat(?:uring)?\.?|ft\.?|x|aka|with|si|și)\s+|\s+ft\.(?=\S)|,\s+/i)){
    const key=nameKey(name)
    const existing=knownCredits.get(key)
    if(existing)people.add(existing)
  }
  return [...people]
}
export const recordings=rows.map(r=>({
  ...r,scene:r.scene==='tekno'?sceneByStyle[r.genre]??r.scene:r.scene,
  style:names.get(r.genre)!,image:r.image??images.get(r.url),
  format:r.format??(sets.has(r.title)?'DJ set':live.has(r.title)?'Live':'Track'),
  people:[...new Set([...peopleFor(r.artist,r.title,r.scene),
    ...(labelMembers.get(recordingKey(r))??[]).flatMap(name=>[name,...projects.get(name)??[]])])]
}))
export const artists=[...new Set(recordings.flatMap(r=>r.people))].sort((a,b)=>a.localeCompare(b,'ro'))
export const teknoArtists=[...new Set(recordings.filter(r=>r.scene==='tekno').flatMap(r=>r.people))]
  .sort((a,b)=>a.localeCompare(b,'ro')).map(name=>({
    name,credits:recordings.filter(r=>r.scene==='tekno'&&r.people.includes(name))
  }))
export const cities=[...new Set(recordings.flatMap(r=>r.city?[r.city]:[]))].sort((a,b)=>a.localeCompare(b,'ro'))
export const inRomania=new Set(recordings.map(r=>r.genre))
export const crews=[
  {name:'SleepNot!',city:'Bucharest',source:tekno.find(r=>r.artist==='Pneumatix')!.source,
    text:'Founder Pneumatix traces the sound system’s history in a Romanian interview. Hear Bombastek’s Electribe jam and Angel_One’s set from Bucharest Tekno Unit.',label:'Read the interview'},
  {name:'Barbar SoundSystem',city:'Timișoara',source:'https://soundcloud.com/barbarcrew',
    text:'Start with founder KZM’s remix of Tek of Persia by Direct Din Dormitor. For a different take on the city’s sound, try DigiModz’s Sârba la soundsystem.',label:'Crew recordings'},
  {name:'Astronaut Kru',city:'Deva',source:'https://www.mixcloud.com/astronautkru/',profile:'https://soundcloud.com/astronautkru',
    text:'Hear Solis turn guitar sounds into the textures of Frequency March, then try Maică-ta’s BAMF sessions on Black Rhino Radio. The crew’s archive includes KuKilla’s set at Tm TÆKovEr XXI.',label:'Live archive'},
  {name:'SZPDK',city:'Cluj-Napoca',source:'https://soundcloud.com/bence-vremir',
    text:'Producer vremir named a track after the sound system. On elnöktitkár, he and SAVATa’R split production duties between the low and high frequencies.',label:'Artist profile'},
  {name:'Mental Bass',city:'Oradea',source:'https://soundcloud.com/djonixsnk/synteknosizeoradeamental-bass-ssdjsetrec',
    text:'DJ Onix recorded a set with Mental Bass at Synteknosize in Oradea. His Tuzla Beach recording connects SleepNot!, Astronaut Kru and Snail Soundsystem.',label:'Listen to the set'},
  {name:'Necaz & Roket',city:'Romania',source:'https://soundcloud.com/fit23hz',
    text:'FIT23Hz links Necaz Collective and Roket Soundsystem in the project’s credits. Nordic Exodus is a starting point for its experimental side of free tekno.',label:'Artist profile'}
]
