// Read the public MusicRecording cards, never a player, private API or audio file.
import {readFile, writeFile, rename} from 'node:fs/promises'
import {setTimeout as pause} from 'node:timers/promises'
import bands from '../src/data/romania-bands.json' with {type:'json'}
import electronic from '../src/data/romania-electronic.json' with {type:'json'}
import roots from '../src/data/romania-roots.json' with {type:'json'}
import tekno from '../src/data/romania-tekno.json' with {type:'json'}
import producers from '../src/data/romania-producers.json' with {type:'json'}
import expansion from '../src/data/romania-tekno-expansion.json' with {type:'json'}
import {articleImage} from './resource-images.ts'

const origin='https://soundcloud.com'
const file=new URL('../src/data/romania-soundcloud.json', import.meta.url)
const sources=[...tekno,...electronic,...bands,...roots,...expansion]
const seeds=sources.filter(r=>/^https:\/\/soundcloud\.com\/[\w-]+\/[\w-]+$/.test(r.url))
type Upload={date:string,dateType:'upload'}
export type Card=Upload & {url:string,account:string,uploader:string,title:string,tag:string,seconds:number}
type Addition=Upload & {
  artist:string,title:string,genre:string,scene:string,source:string,url:string,
  city?:string,note:string,format:'Track'|'Live',image?:string
}
type Snapshot={
  checked:string,dates:Record<string,Upload>,additions:Addition[],profiles:string[],unavailable:string[],
  images:Record<string,string>
}

function decode(text:string){
  return text.replace(/&(?:amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);/gi,entity=>{
    const named:Record<string,string>={'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&apos;':"'"}
    if(named[entity])return named[entity]
    const n=Number(entity.slice(2,-1).replace(/^x/i,'0x'))
    return n>0&&n<=0x10ffff?String.fromCodePoint(n):entity
  }).replace(/\s+/gu,' ').trim()
}

// The same markup is present on a profile and on individual songs. Only the
// publication time directly below the title belongs to the track, not comments.
export function soundCloudCards(html:string,account:string,now=new Date()):Card[]{
  const cards:Card[]=[]
  const page=html.match(/<noscript>([\s\S]*?)<\/noscript>/i)?.[1]??''
  for(const block of page.split(/<article\b[^>]*itemtype="https?:\/\/schema.org\/MusicRecording"[^>]*>/i).slice(1)){
    const header=block.split(/<\/header>|<\/article>|<section\b/i,1)[0]
    const match=header.match(/<a itemprop="url" href="\/(\w[\w-]*)\/([\w-]+)">([^<]+)<\/a>\s*by <a href="\/([\w-]+)">([^<]+)<\/a>/i)
    if(!match||match[1]!==account||match[4]!==account)continue
    const timestamp=header.match(/published on\s+<time pubdate>([^<]+)<\/time>/i)?.[1]
    if(!timestamp||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(timestamp))continue
    const time=Date.parse(timestamp)
    if(!Number.isFinite(time)||time>now.getTime()||new Date(time).toISOString().slice(0,19)!==timestamp.slice(0,19))continue
    const duration=header.match(/itemprop="duration" content="PT(\d+)H(\d+)M(\d+)S"/)
    const seconds=duration?+duration[1]*3600 + +duration[2]*60 + +duration[3]:0
    const tag=decode(header.match(/itemprop="genre" content="([^"]*)"/)?.[1]??'')
    cards.push({url:origin+'/'+account+'/'+match[2],account,uploader:decode(match[5]),title:decode(match[3]),
      tag,seconds,date:timestamp.slice(0,10),dateType:'upload'})
  }
  return cards.sort((a,b)=>b.date.localeCompare(a.date))
}

// A channel can post guest productions. Only verified artist accounts with a
// matching display name and an unambiguous genre tag qualify for auto-discovery.
const solo:Record<string,string>={
  ...Object.fromEntries(producers.filter(p=>/^https:\/\/soundcloud\.com\/[\w-]+$/.test(p.profile))
    .map(p=>[p.profile.split('/')[3],p.artist])),
  'bence-vremir':'vremir','pnx-snk':'Pneumatix',bombastek:'Bombastek',fit23hz:'FIT23Hz',
  'casi-kzm':'KZM',projectmorpheus:'Project Morpheus',widivo:'Widivo',choof_snk:'Choof SNK',
  amekka314:'A-mekka','qwentek-1312':'QwenTek',rekon23:'Rekon DOITREÏ',
  soliskru:'Solis','tinu-cova':'TNTEK',noktribe:'Noktribe','as-teka':"As'teka Nahuatl",
  mystik23:'Mystik','zsolt-kedei':'MR.Cryptik',arketcraft:'Arket',amkteknomode:'A-mekka',bagatek23:'Bagă Tek (BTK23)'
}
const styles=new Map(Object.entries({
  tekno:'free-tekno','free tekno':'free-tekno','acid tekno':'free-tekno','mental tekno':'free-tekno',
  'acid-tribe':'free-tekno',tribe:'free-tekno','tekno #tribe':'free-tekno',hardtek:'hardtek',
  'mental tribe':'free-tekno','tribe tekno':'free-tekno','tekno tribe':'free-tekno','mental tek':'free-tekno','dub techno':'dub-techno',
  acidcore:'acidcore',rawstyle:'rawstyle','xtra raw':'rawstyle',frenchcore:'frenchcore'
}))
const normalize=(text:string)=>text.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'')
const key=(r:{artist:string,title:string})=>normalize(r.artist)+'/'+normalize(r.title)
const listedURLs=new Set(sources.map(r=>r.url))
const listed=new Set(sources.map(key))
const exclude=/\b(mix|mixes|set|dj|djset|live|extract|jam|excerpt|remix|rework|remake|remaster(?:ed)?|edit|flip|bootleg|mashup|feat|ft|featuring|with|vs|x|b2b|compilation|podcast|preview|snippet|unfinished|premiere|guest|cover|demo|beta|wip)\b|[&@+\/|]|\s[-–—]\s/i
export function soloTrack(card:Card){
  // These shared accounts also host guest performances. A channel credit
  // cannot identify the artist reliably.
  if(['astronautkru','roket23','bagatek23','barbarcrew'].includes(card.account))return
  const artist=solo[card.account]
  const genre=styles.get(card.tag.toLowerCase())
  if(!artist||!genre||normalize(artist)!==normalize(card.uploader))return
  const prefix=card.title.match(/^(.+?)\s+[-–—]\s+(.+)$/)
  const title=prefix&&normalize(prefix[1])===normalize(artist)?prefix[2]:card.title
  if(card.seconds<90||card.seconds>12*60||!title||title.length>110||exclude.test(title))return
  if(listed.has(key({artist,title}))||listedURLs.has(card.url))return
  return {artist,title,genre,scene:'tekno',format:'Track' as const}
}

// Explicit credit decisions for collaborations, versions and crew uploads.
// The public title must still match. Do not silently credit a replacement file.
type Review=[string,string,string,string,string,string?,('Track'|'Live')?]
const reviewed:Record<string,Review>={
  'bence-vremir/ocb':['OCB','vremir','OCB','free-tekno','The Cluj-Napoca producer posted this nine-minute tekno track in December 2026.'],
  'bence-vremir/rhytmic-tribe':['How me Tribe','vremir','How me Tribe','free-tekno','vremir tags this November recording as acid tribe.'],
  'bence-vremir/14-min-system-music-raw-no':['14 min system music ~raw no master','vremir','14 min system music ~raw no master','free-tekno','A nearly fourteen-minute piece that vremir shared before mastering.'],
  'pnx-snk/anticoruptie-raw':['Anticoruptie! (RAW)','Pneumatix','Anticoruptie! (RAW)','free-tekno','The SleepNot! founder marked this seven-minute cut as a raw version.'],
  'pnx-snk/finsterwalde':['Finsterwalde','Pneumatix','Finsterwalde','free-tekno','A standalone tekno recording from the Bucharest producer’s March 2025 uploads.'],
  'bombastek/defunkd':["Defunk'd",'Bombastek',"Defunk'd",'free-tekno','Bombastek posted this ten-minute piece under the tekno tag on his SleepNot! profile.'],
  'bombastek/rollin-back':["Rollin' Back",'Bombastek',"Rollin' Back",'free-tekno','The SleepNot! member files this track under mental, one of the styles listed on the project’s page.'],
  'fit23hz/as-above-so-below':['As above, so below','FIT23Hz','As above, so below','free-tekno','A seven-minute tekno track from the project associated with Necaz Collective and Roket Soundsystem.'],
  'choof_snk/makeitsharp':['Make it Sharp (unfinished)','Choof SNK','Make it Sharp (unfinished)','acidcore','Choof SNK shared this acidcore work in progress in February 2023.'],
  'choof_snk/seizurev14':['Choof SNK - Seizure (Slower Version)','Choof SNK','Seizure (Slower Version)','hardtek','The SleepNot! producer calls this hardtek recording the slower version of Seizure.'],
  'widivo/wuhan-original-mastered':['Wuhan','Widivo','Wuhan','free-tekno','Widivo labels this May 2020 recording with both tekno and tribe.'],
  'rekon23/rekon-23-cocalari-remastered-2021-free-download':['Cocalari (remastered 2021) ...Free Download!','Rekon DOITREÏ','Cocalari (Remastered 2021)','free-tekno','Rekon shared the new master on the same day as Romanian Dark Woods.'],
  'rekon23/pneumatix-rekon-mental-resistance-analog-live-rec':['Pneumatix & Rekon - Mental Resistance (Analog live rec)','Pneumatix & Rekon DOITREÏ','Mental Resistance (Analog live rec)','free-tekno','Rekon credits both producers on this live recording and tags it as mental tribe.','tekno','Live'],
  'barbarcrew/kzm-barbar-bass-session-dnb-promotrack-freedownload':['KZM - BARBAR BASS SESSION (DNB PromoTrack - FreeDownload)','KZM','Barbar Bass Session','drum-and-bass','Barbar SoundSystem credits KZM on this drum and bass promo track.','bass'],
  'casi-kzm/wanna-be-goa-live-extract':['Wanna be GOA (Live Extract)','KZM','Wanna be GOA (Live Extract)','trance','A short live excerpt from the founder of Timișoara’s Barbar SoundSystem, tagged as trance.','psy','Live'],
  'projectmorpheus/mym-reloaded':['MEET YOUR MAKER RELOADED [ASRC002]','Project Morpheus','MEET YOUR MAKER RELOADED [ASRC002]','rawstyle','The second ASRC entry on the Bucharest producer’s page carries a rawstyle tag.'],
  'projectmorpheus/faround':['F#CK AROUND [ASRC001]','Project Morpheus','F#CK AROUND [ASRC001]','rawstyle','Project Morpheus marked this two-minute recording as Xtra Raw.']
}

type Credit={artist:string,title:string,url:string,source:string,city?:string,image?:string}
function candidate(card:Card,credits:Credit[],lastCheck:string):Addition|undefined{
  const review=reviewed[card.url.slice(origin.length+1)]
  const seed=credits.find(r=>r.url.startsWith(origin+'/'+card.account+'/'))??
    credits.find(r=>r.source===origin+'/'+card.account)
  if(!seed||!card.seconds||listedURLs.has(card.url))return
  const base={date:card.date,dateType:card.dateType,url:card.url,source:seed.source,city:seed.city}
  if(review){
    const [expected,artist,title,genre,note,scene='tekno',format='Track']=review
    if(normalize(expected)!==normalize(card.title))return
    return {...base,artist,title,genre,note,scene,format}
  }
  const track=soloTrack(card)
  if(!track||!lastCheck||card.date<lastCheck)return
  return {...base,...track,note:`${track.artist} tagged this recording as ${card.tag} on SoundCloud.`}
}

export async function publicPage(url:string){
  if(!/^https:\/\/soundcloud\.com\/[\w-]+\/(?:sets\/)?[\w-]+$/.test(url))throw Error('Unexpected public URL')
  const response=await fetch(url,{headers:{Accept:'text/html','User-Agent':'MusikValues/0.1 (public song credits)'},
    signal:AbortSignal.timeout(14000),redirect:'manual',credentials:'omit'})
  if(!response.ok||!response.headers.get('content-type')?.includes('text/html')){
    await response.body?.cancel()
    if(response.status===404)return ''
    throw Error('Stopped on HTTP '+response.status+' for '+url)
  }
  const reader=response.body!.getReader(),decoder=new TextDecoder()
  let html=''
  try{
    // A separate noscript error notice can precede the actual music cards.
    while(html.length<350_000&&!/<noscript>[\s\S]*?<\/noscript>/i.test(html)){
      const {done,value}=await reader.read()
      if(done)break
      html+=decoder.decode(value,{stream:true})
    }
    return html
  }finally{await reader.cancel().catch(()=>{})}
}

// Missing HTML alone can mean a markup change. Suppress a recording only
// after its public oEmbed entry also reports that the URL is gone.
async function unavailableTrack(url:string){
  await pause(1250)
  const response=await fetch(origin+'/oembed?format=json&url='+encodeURIComponent(url),{
    headers:{'User-Agent':'MusikValues/0.1 (public song credits)'},signal:AbortSignal.timeout(14000),
    redirect:'manual',credentials:'omit'
  })
  await response.body?.cancel()
  if([403,429].includes(response.status)||response.status>=500)throw Error('Stopped on HTTP '+response.status)
  return response.status===404||response.status===410
}

export function cover(html:string,url:string){
  const image=articleImage(html,url)
  // SoundCloud also uses artist avatars as fallbacks. Only publish cover art.
  if(image&&/^https:\/\/i\d+\.sndcdn\.com\/artworks-[\w.-]+$/.test(image))return image
}

async function main(){
  const previous:Snapshot=await readFile(file,'utf8').then(JSON.parse).catch(e=>{
    if(e.code!=='ENOENT')throw e
    return {dates:{},additions:[]}
  })
  const discoveries:Credit[]=await readFile(new URL('../src/data/romania-discoveries.json',import.meta.url),'utf8')
    .then(JSON.parse).catch(e=>{if(e.code!=='ENOENT')throw e;return []})
  const archive:Credit[]=await readFile(new URL('../src/data/romania-soundcloud-archive.json',import.meta.url),'utf8')
    .then(JSON.parse).catch(e=>{if(e.code!=='ENOENT')throw e;return []})
  const credits=[...sources,...discoveries]
  const attribution=[...credits,...archive]
  const images:Snapshot['images']={...previous.images}
  for(const row of attribution){listedURLs.add(row.url);listed.add(key(row))}
  const dates:Snapshot['dates']={},unavailable:string[]=[]
  const additions=new Map(previous.additions.filter(r=>!listedURLs.has(r.url)&&!listed.has(key(r))).map(r=>[r.url,r]))
  const known=new Set([...listed,...Array.from(additions.values(),key)])
  const profiles=new Set(Object.keys(solo).map(id=>origin+'/'+id))
  for(const r of credits)for(const url of [r.url,r.source]){
    const profile=url.match(/^https:\/\/soundcloud\.com\/[\w-]+(?=\/|\?|$)/)?.[0]
    if(profile&&profile!==origin+'/black-rhino-radio')profiles.add(profile)
  }
  const today=new Date()
  const read=async(url:string)=>{
    await pause(1250)
    const html=await publicPage(url)
    return {cards:soundCloudCards(html,url.split('/')[3],today),html}
  }
  // Optional backfill for hand-curated rows. It never advances the date scan.
  if(process.argv.includes('--covers')){
    if(!previous.checked)throw Error('Refresh the SoundCloud listing before backfilling covers.')
    for(const row of [...seeds,...discoveries] as Credit[]){
      const {url}=row
      if(images[url]||row.image||previous.unavailable.includes(url)||!url.startsWith(origin+'/'))continue
      const {html,cards}=await read(url)
      const image=cover(html,url)
      if(image&&cards.some(c=>c.url===url))images[url]=image
    }
    await writeFile(file,JSON.stringify({...previous,images},null,2)+'\n')
    console.log(Object.keys(images).length,'public cover URLs')
    return
  }
  let verified=0
  for(const profile of profiles){
    const {cards}=await read(profile+'/tracks')
    if(!cards.length)console.warn('No public tracks on',profile)
    for(const seed of seeds.filter(r=>r.url.startsWith(profile+'/'))){
      const card=cards.find(c=>c.url===seed.url)??(await read(seed.url)).cards.find(c=>c.url===seed.url)
      const date=card?.date??previous.dates[seed.url]?.date
      if(card)verified++
      if(date)dates[seed.url]={date,dateType:'upload'}
      if(!card&&await unavailableTrack(seed.url))unavailable.push(seed.url)
      if(!card)console.warn(date?'Kept previously verified date':'Missing upload date',seed.url)
    }
    for(const card of cards){
      const track=candidate(card,attribution,previous.checked?.slice(0,10))
      if(!track||known.has(key(track))||additions.has(card.url))continue
      const page=await read(card.url)
      const song=page.cards.find(c=>c.url===card.url)
      if(!song||song.title!==card.title||song.date!==card.date||song.uploader!==card.uploader){
        console.warn('Skipped unconfirmed song',card.url)
        continue
      }
      track.image=cover(page.html,card.url)
      additions.set(card.url,track)
      known.add(key(track))
    }
  }
  if(!verified)throw Error('No verified SoundCloud dates. Keeping the last snapshot.')
  const data:Snapshot={checked:today.toISOString(),dates,profiles:[...profiles].sort(),unavailable,images,
    additions:[...additions.values()].sort((a,b)=>b.date.localeCompare(a.date)||a.url.localeCompare(b.url))}
  const temp=new URL(file.href+'.tmp')
  await writeFile(temp,JSON.stringify(data,null,2)+'\n')
  await rename(temp,file)
  console.log(Object.keys(dates).length,'of',seeds.length,'uploads dated,',data.additions.length,'additional recordings')
}
if(import.meta.main)await main()
