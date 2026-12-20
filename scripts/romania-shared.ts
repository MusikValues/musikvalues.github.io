// An offline review pass. Reading a label page never grants a credit to the
// owner. Only reviewed artist names, track credits and remixes can match.
import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs'
import {sources,caches,clean,owned,type CatalogArtist} from './romania-discography.ts'
import {nonRecording,productionPack,type Meta} from './romania-bandcamp.ts'
import {recordingKey,type DatedRecording} from '../src/lib/recording-dates.ts'
import {recordingVersion} from '../src/lib/romania-versions.ts'
import {fullIndex} from '../src/lib/genre-index.ts'
import roster from '../src/data/romania-label-identities.json' with {type:'json'}
import curated from '../src/data/romania-labels.json' with {type:'json'}
import productions from '../src/data/romania-label-production.json' with {type:'json'}

type Artist={artist:string;genre:string;scene:string;city?:string}
type Evidence=Artist & {hosts:string[];note:string;source:string}
type Credit={artist:string;title:string;members:string[];profile:Artist}
type Shared=DatedRecording & {members:string[]}
type Page={host:string;label:string;listed:number;checked:number;playable:number;accepted:number;unavailable:number;future:string[];empty:string[]}
const profiles=sources()
const seeds=[...profiles.values()].flat()
const extras:Evidence[]=[]
for(const key of ['minimal','artists','bass','regional']){
  const file='src/data/romania-label-'+key+'.json'
  if(existsSync(file))extras.push(...JSON.parse(readFileSync(file,'utf8')))
}
const styles=new Set(fullIndex.map(g=>g.id))
for(const row of extras){
  if(!styles.has(row.genre)||!row.source.startsWith('https://')||!row.hosts.every(h=>Object.hasOwn(roster,h)))throw Error('Check evidence for '+row.artist)
}
const known=new Set([...seeds,...curated].map(r=>r.url))
const production=new Map(productions.map(r=>[r.url,r]))
const minimal=new Set(['amphiarecords','de-dormitor','dragutesku','tzinahrecords','zebrarec','playedbywav'])
const byName=(s:string)=>s==='E/Mi'?'e/mi':clean(s.trim())
const people=(s:string)=>s.split(/\s+(?:&|x|❌|vs\.?|ft\.?|feat\.?|featuring|și|si|\/|with|meets)\s+|,\s*/i).filter(Boolean)
const separator=/^(.+?)\s+[-–—]\s+(.+)$/
const simple=(s:string)=>s.trim().replace(/\s+/g,' ')
const named=new Map(seeds.map(s=>[byName(s.artist),s]))
export function scopeFor(key:keyof typeof roster,group:CatalogArtist[]){
  const artists=new Map<string,Artist>()
  function add(name:string,profile:Artist){
    const {scene,genre,city}=profile
    artists.set(byName(name),{artist:name,scene,genre,city})
  }
  for(const name of roster[key].artists){
    const exact=group.find(s=>byName(s.artist)===byName(name))
    const local=group.find(s=>people(s.artist).some(p=>byName(p)===byName(name)))
    const match=named.get(byName(name))
    const same=match?.scene===group[0].scene?match:undefined
    const basis=exact??same??local??{...group[0],city:undefined}
    add(name,basis)
  }
  if(key==='asphalttango'){
    add('Fanfare Ciocărlia',{artist:'Fanfare Ciocărlia',genre:'brass-band',scene:'roots'})
    for(const name of ['Mădălina Pavăl','Oana Cătălina Chițu','Pancirel Constandache','Mahala Rai Banda']){
      add(name,{artist:name,genre:'romanian-folk',scene:'roots'})
    }
  }
  if(minimal.has(key)){
    for(const host of minimal)for(const name of roster[host as keyof typeof roster].artists){
      if(!artists.has(byName(name)))add(name,{artist:name,scene:'minimal',genre:'romanian-minimal'})
    }
    for(const row of seeds)if(row.scene==='minimal'&&row.artist.length>=4&&people(row.artist).length===1&&!['Felix','remus','mathei'].includes(row.artist))add(row.artist,row)
  }
  if(key==='rockpepaine'||key==='slowlywerotzine')for(const s of seeds){
    if(['heavy','punk','indie'].includes(s.scene)&&s.artist.length>=5&&people(s.artist).length===1)add(s.artist,s)
  }
  for(const s of extras)if(s.hosts.includes(key))add(s.artist,s)
  if(key==='zmoalacazan'){
    add('Sfoarăfazan',group[0])
    add('Smoalăcazan',group[0])
  }
  if(key==='zebrarec')for(const name of ['77hz','VIAR'])add(name,group[0])
  if(key==='rockpepaine')add('Rock pe pâine',group[0])
  return artists
}
function asph(title:string){
  const found=title.match(/^(.+?) \((.+?) - (?:Canada(?: & | and |\/))?Romania(?: feat\. (.+?) - [^/)]+)?(?: \/\/ (.+?) - [^)]+)?\)$/i)
  if(!found)return
  let [,song,artist,guest,mix]=found
  artist=artist.replace('Mahal Rai Banda','Mahala Rai Banda').replace('Adrian Raso feat.','Adrian Raso &')
  song=song.replace(/ - ([^-]+ Remix)$/i,' ($1)').replace('Birelis Waltz',"Bireli's Waltz")
  if(guest)artist+=' feat. '+guest
  if(mix)song+=' ('+mix+')'
  return {artist,title:song}
}
const labelCredit=new Set(['Liquid Series','Liqüid Series','Dreamtime Recordings','Cronomonium Records','Playedby.wav','VA Ruffinaments',
  'Tzinah Records','Ruffinaments','Soundalize it! Records','Rock pe pâine','Slowly We Rot Magazine','Asphalt Tango Records','Zebra Rec.',
  'V/Owlripper/A','Various Artists','Various artists','VA','V.A.','Various','Unknown Artist','Dragutesku • DRG Series/Limited'])
export function credit(key:string,meta:Meta,track:Meta['tracks'][number],allowed:Map<string,Artist>):Credit|undefined{
  let artist=simple(track.artist||meta.artist)
  let title=simple(track.title).replace('Men-D feat. Zamolxis- Take 1','Men-D feat. Zamolxis - Take 1')
  const producer=production.get(track.url)
  if(producer)return {artist:producer.artist,title:producer.title,members:[producer.producer],profile:producer}
  if(key==='zebrarec'){
    title=title.replace(/^77hz\(Vid & M-phunk\)/i,'77hz').replace(/ from \[.*$/i,'').replace(/^\[T\d+\]\s*/,'')
      .replace(/^Sepp & Asenn -Vorfreude$/,'Sepp & Asenn - Vorfreude')
      .replace(/^HRISQ- Resistance/,'HRISQ - Resistance')
    artist=artist.replace(/^\[T\d+\]\s*/,'')
    if(track.url.endsWith('/track/exp')&&artist.startsWith('VIAR (')){
      title='exp.'
      artist='VIAR'
    }
  }
  if(key==='tangentro'&&artist==='tangent anaid'){
    artist='Tangent feat. Anaid'
    title='Oare'
  }
  if(key==='tangentro'&&artist==='tangent balaur 3ca1'){
    artist='Balaur & Tangent'
    title='Utopia'
  }
  if(key==='zmoalacazan'&&meta.album==='Pace Antigona (Zmoalăcazan și Scârbă)')artist='Antigona'
  if(key==='newromanianweird'&&track.url.endsWith('/praf-stelar-feat-ermetic-nu-ma-uita')){
    artist='praf stelar feat. ermetic'
    title='nu ma uita'
  }
  if(nonRecording('',title)||/^(?:song examples|snippets?|full release|full ep|album preview|out now)\b/i.test(title))return
  const prefix=title.match(separator)
  if(key==='owlripperrecordings'&&/42 seconds/i.test(meta.album??''))return
  if(prefix&&byName(prefix[1])===byName(artist))title=prefix[2]
  else if(key!=='asphalttango'&&prefix&&(labelCredit.has(artist)||/^(?:VA_)?NRW_\d+$/i.test(artist)||
      ['tangentro','gltchtrp','miusounds'].includes(key)||artist==='Maramuresul')){
    artist=prefix[1]
    title=prefix[2]
  }
  if(key==='asphalttango'){
    const parsed=asph(title)
    if(parsed)({artist,title}=parsed)
  }
  if(key==='tangentro'){
    const sub=title.match(separator)
    if(sub&&['Tangent','Balaur & Tangent','X Brazas','Alan Junior'].includes(sub[1])){
      artist=sub[1]
      title=sub[2]
    }
  }
  if(key==='linia1'&&track.url.endsWith('/regina-cuielor')){
    artist='Mara de la Timișoara & Alex Bittman & Bombardior'
    title='Regina Cuielor'
  }
  if(key==='linia1'&&track.url.endsWith('/linia-1-gold-c-t-lin-m-simt-prod-sosu')){
    const profile=allowed.get(byName('Sosu'))
    if(profile)return {artist:'Cătălin',title:'Mă simt (prod. Sosu)',members:['Cătălin','Sosu'],profile}
  }
  if((key==='playedbywav'&&artist==='Playedby.wav')||(key==='ruffinaments'&&artist==='Ruffinaments')||
    (key==='zebrarec'&&artist==='Zebra Rec.'&&/ • Zebra Rec/.test(meta.album??''))){
    const album=meta.album?.match(separator)
    if(album)artist=album[1]
  }
  const aliases:string[]=[]
  if(key==='zebrarec'){
    if(artist==='Primarie and CAlinie')artist='Primărie & CAlinie'
    if(artist==='ARUXIA SPD'&&title==='Philosophy Of The Unknown')artist='Aruxia'
    if(artist==='Benchers (Seesif and Etc.u)')artist='Benchers'
    if(artist==='VIAR (Vid and Vlad Arapasu)')artist='VIAR'
  }
  if(key==='dragutesku'&&meta.album==='Sinistru EP'&&['Sinistru','Zig Zag','Sinistru (Herck Remix)'].includes(title))artist='Dragutesku'
  if(key==='crlstudios'&&title==='Rothko (Melted Wires remix by Datacrashrobot)'&&artist==='Static Logic')aliases.push('Datacrashrobot')
  if(key==='tzinahrecords'){
    artist=artist.replace(/^Octave \(RO\)(?=,|$)/,'Octave')
    if(title==='Switch (Primarie Remix')title+=')'
    if(title.endsWith('(Andu Simion Reconstruction Mix)'))aliases.push('Andu Simion')
    if(title.endsWith("(Herck 'Meloodia' Remix)"))aliases.push('Herck')
    if(title.endsWith("(Guy From Downstairs 'Broth' Remix)"))aliases.push('Guy From Downstairs')
    if(/\(Adrianho's (Re-Constructed|Gentle Interpretation) (?:re)?mix\)$/i.test(title))aliases.push('Adrianho')
  }
  if(key==='playedbywav'){
    if(title==='Breathe (ck Tool Edit)'&&artist==='The Prodigy')aliases.push('ck')
    if(track.url.endsWith('/emi-wiredweird')){artist='Emi';title='Wiredweird'}
    if(track.url.endsWith('/ritmico-emi-suciu-rundover')){artist='Ritmico';title='Rundover'}
    title=title.replace(/^Aloe Varu \(aka Dan Andrei\) - /,'').replace(/ \[Playedby01[45]\]$/,'')
    if(track.url.endsWith('/bursting-lights-sublee-remix-2'))artist='Ohm Hourani feat. Do Mi'
    if(artist==='Aloe Varu (aka Dan Andrei)'){
      artist='Aloe Văru'
    }
    if(artist==='Discret Popescu aka Crihan')artist='Discret Popescu'
    if(artist==='Scenicroot (Sublee & Mole)')artist='Scenicroot'
    if(artist==='ck (Cristi Klebleev)'||artist==='Playedby.wav'&&/^tracks by Cristi Klebleev \(ck\) \/ Part [12]$/.test(meta.album??''))artist='ck'
    if(artist==='G76 (Gojnea76)')artist='G76'
    if(meta.album==='Funk E (Edit Piaf / Yogi Bear) | Unreleased Tracks | In Memoriam Album'){
      if(['Edit Piaf','Yogi Bear'].includes(artist))aliases.push('Funk E')
      if(title==='Unfinished Funk (w. Unisson)')artist='Funk E & Unisson'
    }
  }
  const liveJam=key==='rockpepaine'&&meta.album?.startsWith('Jam pe pâine live ')
  const repeated=title.match(separator)
  if(repeated&&byName(repeated[1])===byName(artist))title=repeated[2]
  if(labelCredit.has(artist)&&!liveJam||!artist||!title)return
  const credited=people(artist)
  const whole=allowed.get(byName(artist))
  const remix=title.match(/[\[(]([^[\]()]+?)\s+(?:remix|rework|reinterpretation|edit|dub mix|rmx|re-dub)[\])]/i)?.[1]
  if(key==='linia1'&&track.url.endsWith('/toate-deodat')&&artist==='FRAGA x NANY')aliases.push('Suce Fraga')
  if(key==='zebrarec'&&artist==='Rhadoo (Nea Marin)')aliases.push('Rhadoo')
  if(key==='tzinahrecords'&&remix==="Primarie 'L'Infinito'")aliases.push('Primarie')
  const members=[...new Set([artist,...credited,...people(remix??''),...aliases].flatMap(a=>{
    const verified=allowed.get(byName(a))
    return verified?[verified.artist]:[]
  }))]
  if(!members.length)return
  const profile=allowed.get(byName(members[0]))!
  if(whole)artist=whole.artist
  else artist=artist.split(/(\s+(?:&|x|vs\.?|ft\.?|feat\.?|featuring|și|si|\/|with|meets)\s+|,\s*)/i)
    .map((s,i)=>i%2?s:allowed.get(byName(s))?.artist??s).join('')
  if(key==='zmoalacazan'&&meta.album==='PLAYMAKER')title=title.replace(/^\d\d\.\s*/,'')
  if(key==='newromanianweird'&&artist==='Makunouchi Bento'&&meta.album?.toLowerCase().includes('x/imental')){
    title=title.replace(/^chapter_(I{1,2})$/i,'Live at X/imental #5: Chapter $1')
  }
  if(key==='lucianban'&&meta.album==='Blutopia'&&title==='Hymn')title+=' (Blutopia version)'
  if(key==='lucianban'&&['The Athenaeum Concert','Cantica Profana'].includes(meta.album??'')&&['Up There','Violin Song'].includes(title)){
    title+=' ('+meta.album+')'
  }
  if(key==='tangentro'&&artist==='Felix, Tangent')artist='Felix & Tangent'
  if(artist==='Kåli Raiz & DJ STP')artist='Kali Raiz & DJ STP'
  return {artist,title,members,profile}
}
export function reviewShared(){
  const {index,music}=caches()
  const day=new Date().toISOString().slice(0,10)
  const pages:Page[]=[]
  const records=new Map<string,Shared>()
  const omitted:{key:string;url:string;artist:string;title:string;source:string}[]=[]
  const unavailable:{key:string;url:string;artist:string;title:string}[]=[]
  for(const [key] of Object.entries(roster)){
    const host='https://'+key+'.bandcamp.com'
    const list=index.get(host),group=profiles.get(host)
    if(!group||!list||owned(host,list,group))throw Error('Check shared profile '+host)
    const allowed=scopeFor(key as keyof typeof roster,group)
    const page:Page={host,label:list.artist,listed:list.releases.length,checked:0,playable:0,accepted:0,unavailable:0,future:[],empty:[]}
    pages.push(page)
    for(const url of list.releases){
      const m=music.get(url)
      if(!m)continue
      page.checked++
      if(m.date>day){page.future.push(url);continue}
      if(productionPack(url,m))continue
      if(!m.tracks.length)page.empty.push(url)
      page.unavailable+=(m.unavailable?.length??0)
      for(const row of m.unavailable??[])unavailable.push({key,url,artist:row.artist??m.artist,title:row.title})
      page.playable+=m.tracks.length
      for(const t of m.tracks){
        if(known.has(t.url)){page.accepted++;continue}
        const c=credit(key,m,t,allowed)
        if(!c){
          omitted.push({key,url:t.url,source:url,artist:t.artist||m.artist,title:t.title})
          continue
        }
        const {artist,title,members,profile:{scene,genre,city}}=c
        const album=m.album?.trim()
        const live=/\blive (?:at|in|în|from|Leonida Hub)\b/i.test((album??'')+' '+title)||url==='https://amphiarecords.bandcamp.com/album/numiris-ep'||
          key==='lucianban'&&['The Athenaeum Concert','Cantica Profana'].includes(album??'')
        const note=production.get(t.url)?.note??(album?'From '+album+' on '+list.artist+'’s Bandcamp.':'Single on '+list.artist+'’s Bandcamp.')
        const row:Shared={artist,title,genre,scene,city,url:t.url,source:url,date:m.date,dateType:m.dateType,image:m.image,note,format:live?'Live':'Track',members}
        const prev=records.get(t.url)
        if(!prev||prev.date!>m.date)records.set(t.url,row)
        page.accepted++
      }
    }
  }
  const additions=[...records.values()].sort((a,b)=>a.date!.localeCompare(b.date!)||a.url.localeCompare(b.url))
  const grouped=Object.groupBy(additions,r=>recordingKey(recordingVersion(r)))
  const repeat=Object.values(grouped).filter(a=>a&&a.length>1)
  mkdirSync('tmp',{recursive:true})
  const out={pages,additions}
  writeFileSync('tmp/romania-shared-check.json',JSON.stringify({omitted,unavailable,repeat,...out}))
  const pending=pages.reduce((n,p)=>n+p.listed-p.checked,0)
  console.log(pages.length,'shared profiles,',pending,'release pages pending,',additions.length,'candidate links,',repeat.length,'repeated credits,',unavailable.length,'unavailable positions')
  // Only the explicit review step writes the site snapshot. Never let a
  // partial or missing local cache replace a previous full review.
  if(process.argv.includes('--write')){
    if(pending)throw Error('Incomplete review cache')
    writeFileSync('src/data/romania-shared.json',JSON.stringify(out,null,2)+'\n')
  }
}
if(import.meta.main)reviewShared()
