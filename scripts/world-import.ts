import {writeFileSync,renameSync,mkdirSync} from 'node:fs'
import {cache,candidates,origin,ownedList,listingFor,same,outsideSelection,type Candidate} from './world-collect.ts'
import {nonRecording,productionPack,type Meta} from './romania-bandcamp.ts'
import {archive,combineTracks,normalizeTag as normalize,type WorldTrack,type WorldProfile} from '../src/lib/world-archive.ts'
import {fullIndex} from '../src/lib/genre-index.ts'
import {countries} from '../src/lib/countries.ts'
import selected from '../src/data/world-wave-picks.json' with {type:'json'}
import artistAliases from '../src/data/world-artist-aliases.json' with {type:'json'}
import jointCredits from '../src/data/world-guest-byline.json' with {type:'json'}
import {reviewed} from './world-reviewed.ts'
import {byline} from './world-byline.ts'
import {teknoReview} from './world-tekno-review.ts'
import {resolveA} from './world-resolution-a.ts'
import {resolveB} from './world-resolution-b.ts'
import {alternatives as matches} from './world-slots.ts'
import reissues from '../src/data/world-reissues.json' with {type:'json'}
import {foreignTrack,matchSlot} from './world-slots.ts'

const selections=Object.groupBy(selected,p=>p.code+p.url)
const styles=new Map<string,string>()
for(const g of fullIndex)for(const tag of [g.id,g.name])styles.set(normalize(tag),g.id)
const aliases:Record<string,string>={hiphoprap:'hip-hop',rap:'hip-hop',punkrock:'punk',postrock:'post-rock',
  electronicmusic:'electronic',dnb:'drum-and-bass',electronica:'electronic',indie:'indie-rock',psymusic:'psytrance'}
const general=new Set(['metal','alternative','pop','hip-hop','electronic','experimental','punk','jazz','rock','folk','heavy-metal','classical',
  'dance','instrumental','african','psychedelic','alternative-rock','indie-rock'])
const region=new Map(countries.map(c=>[c.code,c.name]))
const fallback=new Map([['khunnarin','psychedelic-folk'],['divanhana','sevdalinka'],
  ['baba-zula','anatolian-rock'],['oratnitza','world-fusion'],['cadaverexquisito','latin-rock'],['circusmircus','experimental-rock'],
  ['wearevillagers','indie-folk'],['brudbbb','alternative-rock'],
  ['theplasticpeopleoftheuniverse','experimental-rock'],['aulietnotranss','folk']])
const preferred:Record<string,string[]>={
  desordenpublico:['ska','reggae'],domamolchat:['post-punk','new-wave'],superbesse:['coldwave','post-punk'],
  cambodianspaceproject:['surf-rock','garage-rock'],rootsradics:['reggae','dub'],theblackseeds:['reggae','dub'],
  haemorrhage:['goregrind','deathgrind'],carachangren:['symphonic-black-metal','black-metal'],
  ulcerate:['technical-death-metal','death-metal'],persefone1:['progressive-metal','melodic-death-metal'],
  astralprojection:['psytrance','goa-trance'],wonkactk:['acidcore','techno']
}
export function genresFor(tags:string[],p:Candidate,album=''){
  if(p.host==='uuhai'&&album==='Human Herds')return ['folk-metal']
  const pair=preferred[p.host]
  if(Array.isArray(pair)&&pair.every(id=>tags.some(tag=>normalize(tag)===normalize(id))))return pair
  if(p.host==='oratnitza'&&tags.includes('drum & bass'))return ['drum-and-bass','bulgarian-folk']
  // The duo distinguishes theatre scores from studio albums at https://www.silence-zone.org/discography
  if(p.host==='silencezone'){
    if(/^(The Passion of the Cold|Maison des rendez-vous|Veronika|Love Unto Death)/.test(album))return ['soundtrack']
    if(/^(Vain |Unlike a Virgin)/.test(album))return ['electronic']
    if(album.startsWith('Musical Accompaniment for the End of the World'))return ['chamber-pop']
  }
  if(p.host==='westjavasyndicate'&&tags.includes('jazz rock'))return ['jazz-fusion']
  if(p.host==='can-can'&&tags.includes('latin rock & pop'))return ['latin-rock']
  if(p.host==='norfolkislanderssoundheritage'||p.host==='hugolacchia')return [p.genre!]
  if(p.host==='lesfillesdeillighadad')return ['desert-blues']
  if(p.host==='whispers2027')return ['hardcore-punk','metalcore']
  if(p.host==='omination')return ['funeral-doom-metal','death-metal']
  if(p.host==='astralprojection')return ['psytrance']
  const found=tags.flatMap(tag=>{
    const key=normalize(tag)
    const id=styles.get(key)??(Object.hasOwn(aliases,key)?aliases[key]:undefined)
    return id&&styles.has(normalize(id))?[id]:[]
  })
  if(p.genre&&!fullIndex.some(g=>g.id===p.genre))throw Error('Unknown genre for '+p.host+' '+p.genre)
  // Release tags include influences and locations. Prefer specific music
  // styles over broad platform categories. Never match partial place names.
  const specific=[...new Set(found.filter(id=>!general.has(id)))]
  if(!found.length&&fallback.has(p.host))return [fallback.get(p.host)!]
  if(p.genre&&p.source)return [p.genre,...specific.filter(g=>g!==p.genre).slice(0,1)]
  return specific.length?specific.slice(0,2):[...new Set(found)].slice(0,1)
}
export function identify(p:Candidate,m:Meta,t:Meta['tracks'][number]){
  let artist=(t.artist||m.artist).trim()
  let title=t.title.trim()
  const match=(s:string)=>same(s,p.artist)||p.host==='flameakaspainsfinest'&&s==='FLAME'||
    p.host==='makaoceania'&&s==='Maka 3.0'||p.host==='nivenielsen'&&s==='nive & the deer children'||
    p.host==='rafeythecreative'&&s==='RAF - Rafey The Creative'||p.host==='cambodianspaceproject'&&s==='The Cambodian Space Project'
  while(true){
    const pair=title.match(/^(.+?)\s+[-–—]\s+(.+)$/)
    if(!pair||!same(pair[1],artist))break
    title=pair[2]
  }
  if(!artist||!title||nonRecording('',title))return
  const exact=(r:{host:string;artist:string;alias:string})=>p.host===r.host&&p.artist===r.artist&&artist===r.alias
  if(artistAliases.some(exact)||jointCredits.some(r=>r.url===t.url&&exact(r)))return {artist,title}
  if(t.url==='https://colddungeonrecords.bandcamp.com/track/pragnavit-akavita')return {artist:p.artist,title:'Akavita'}
  if(p.host==='heavenwoodmusic'&&same(artist,'Heavenwoodmusic'))return {artist:p.artist,title}
  if(p.host==='senyawaofficial'&&same(artist,'Senyawa (Official)'))return {artist:p.artist,title}
  if(t.url==='https://sinisterpathpromotions.bandcamp.com/track/bhayanak-maut-ungentle')return {artist:p.artist,title:'Ungentle'}
  if(t.url==='https://globalmetalapocalypse.bandcamp.com/track/hong-kong-evocation-hk-tin-ling-ling-dei-ling-ling-abracadabra')
    return {artist:p.artist,title:'天靈靈地靈靈 Tin Ling Ling Dei Ling Ling (Abracadabra)'}
  if(artist==='Mohamed'&&t.url==='https://fifangaroa.bandcamp.com/track/mohamed-voay-mitely-vato')return {artist:p.artist,title}
  if(p.host==='rootsradics'&&!m.album)title=title.replace(/^10[1-8]\.\s+/,'')
  if(p.host==='andystherapper'&&['Andy S & Marla','Andy S & Omo Frenchie'].includes(artist))
    return {artist,title:title.replace(/ \(feat\. (Marla|Omo Frenchie)\)$/,'')}
  if(p.host==='thehu'&&artist==='The HU, Serj Tankian and Bad Wolves'&&title.startsWith('Black Thunder (feat. Serj Tankian and DL '))
    return {artist:'The HU, Serj Tankian and DL of Bad Wolves',title:'Black Thunder'}
  const decision=teknoReview(p,m,t,artist,title)??reviewed(p,m,t,artist,title)??byline(p,m,t,artist,title)
  if(decision!==undefined)return decision||undefined
  if(p.host==='aztillaz'&&m.album==='V.A - Freddy, Marcelo y Juan ¡A la calle!'&&!t.url.endsWith('/aztillaz-asesino-es-tu-dios'))return
  if(p.host==='fromtheabysscuba'&&same(artist,'From The Abyss'))return {artist:p.artist,title}
  if(p.host==='90-bpm'&&['Anti-Kahraman (Farazi x Sorgu)','Farazi V Kayra','Kayra & Sorgu'].includes(artist))return {artist,title}
  if(p.host==='blackkirin1'&&m.album==='哀郢 National Trauma'&&artist.startsWith('Zhang, Wang, Wu, Du, Hwai,'))return {artist,title}
  if(p.host==='chaboproductions'&&m.album==='Different Riddim by Chabo'||p.host==='hokube'&&m.album==='Rare Edition Tape'){
    const split=title.match(/^(.+?) - (.+)$/)
    if(split)return {artist:split[1],title:split[2]}
  }
  if(p.host==='hiperson'&&artist==='Hiperson/海朋森')return {artist:p.artist,title}
  if(p.host==='blackcandle666'&&m.album==='Black Winter Of Wrath ´96 - ´97'&&
    (artist==='Winter Of Wrath ( 1997 )'&&t.position!<=6||artist==='My Black Sky ( 1996 )'&&t.position!>=7&&t.position!<=11))
    return {artist:p.artist,title}
  if(p.host==='worldsupontheland'&&artist==='Worlds Upon The Land')return {artist:'Snovi',title}
  if(p.host==='eriksumoband'&&same(artist,'Erik Sumo Band'))return {artist,title}
  if(t.url==='https://thesupersonicos.bandcamp.com/track/mis-cenizas')return {artist:'Leo y sus Supersónicos',title}
  if(p.host==='vandal-kaotik'&&['Vandal','Vandal Kaotik'].includes(artist))return {artist,title}
  if(t.url==='https://hiddenorchestra.bandcamp.com/track/disintegrating-in-your-soul-hidden-orchestra-remix'&&/Hidden Orchestra Remix/i.test(title))return {artist,title}
  if(t.url==='https://dearreadermusic.bandcamp.com/track/so-much-deadly'&&artist==='Dear Sender')return {artist,title}
  if(p.host==='zalvarinis'&&m.album?.startsWith('Šventaragis')&&artist.startsWith('feat. '))return {artist:p.artist+' '+artist,title}
  if(p.host==='amorf'&&artist==='Amorf Ördögök km. Bozót Vonósok')return {artist,title}
  if(p.host==='astralprojection'&&artist==='Avi Nissim & Lior Perlmutter'&&m.album==='Astral Projection : : For All Mankind')
    return {artist:p.artist,title:title.replace(/^Astral Projection : : /,'')}
  if(p.host==='shanbehzadeh-music'&&artist==='Saeid & Naghib Shanbehzadeh'&&t.url.endsWith('/ma-mastim'))return {artist,title}
  if(p.host==='sid-sound'&&m.artist==='S.I.D-Sound'&&m.album==='Will (S.I.D-Sound the Acoustica Vol.1)')return {artist,title}
  if(t.url==='https://eschatoslv.bandcamp.com/track/sest-diena'&&artist==='+K+M+B, eschatos')artist='Eschatos & +K+M+B'
  if(t.url==='https://vexo.bandcamp.com/track/vexo-senile-sky-vomiting-pus-2')return {artist:'Vexo',title:'Senile Sky Vomiting Pus'}
  if(p.host==='fantomislandstudios'&&/^Reading\s*:/i.test(title))return
  if(p.host==='utulive')title=title.replace(/^\d+\.\s*/,'')
  if(p.host==='norfolkislanderssoundheritage'&&p.release?.endsWith('/1954-male-choir-singing-hymns-at-government-house'))return {artist:p.artist,title}
  if(p.host==='minorislands'&&m.album==='Grief & Gratitude'&&artist==='The VPC Collective')return {artist,title}
  const joint=(s:string)=>s.split(/\s+(?:&|x|feat\.?|ft\.?|featuring|with|vs\.?)\s+|,\s+/i).some(match)
  const producer=p.host==='chaboproductions'&&/\bprod(?:uced)?\.?\s+(?:by\s+)?Chabo\b/i.test(title)
  if(p.host==='tashigyalpo'&&artist==='Tashi Gyalpo')return {artist,title}
  if(p.host==='dedecco'&&['Dedecco','DDCCO'].includes(artist))return {artist,title}
  if(match(artist)){
    artist=p.artist
    const duet=title.match(/^(.+?)\s+[-–—]\s+(.+)$/)
    if(duet&&joint(duet[1])){artist=duet[1];title=duet[2]}
    else if(duet&&p.host==='utulive'){
      if(!/UTU (?:remix|edit)/i.test(title)&&!/^Utu \[feat\./i.test(title))return
      artist=duet[1];title=duet[2]
    }else if(duet&&p.artist==='GLEN JXN JACKSON'){
      if(duet[1]!=='JXN'){
        if(m.album!=='NIUE 1976'||!['ADORRA MAVAETANGI','ALBERT HEKESI','MYAH','NIUPILA BILLY HUNUKI'].includes(duet[1]))return
        artist=duet[1]
      }
      title=duet[2]
    }
  }else if(!joint(artist)&&!producer)return
  return {artist,title}
}
export function versionTitle(host:string,m:Meta,t:Meta['tracks'][number],title:string){
  const album=m.album??''
  if(!album)return title
  if(album==='Acústico 2002')return title+' ('+album+')'
  if(host==='bratmobile'&&album==='The Real Janelle + The Peel Session'&&(t.position??0)>=7)return title+' (Peel Session)'
  const live=/^(?:Live (?:at|in|from|on|@|-|Through The Eras) |En vivo (?:en|desde|teatro) |Vivo en |En direkto en |Live (?:Sessions|Hot Clube|Eleven am|Asylum|Occult Rituals|& Direct)$)|\sLive$|\(Live(?:\)| (?:at|in) )| - Live in | Live an der Kufa| en Vivo \.wav/i
  if(live.test(album)&&!/(?:\blive\b|en vivo|en direkto)/i.test(title))return title+' ('+album+')'
  if(/\b(?:demo|rehearsal|acoustic sessions)\b/i.test(album)&&!/\b(?:demo|rehearsal|acoustic|live)\b/i.test(title))return title+' ('+album+')'
  if(host==='messgram'&&album==='Acoustiverse'&&!/acoustic/i.test(title))return title+' (Acoustiverse)'
  const edition=album.match(/\((Remastered(?: \d{4})?)\)$/i)
  return edition&&!/remaster/i.test(title)?title+' ('+edition[1]+')':title
}
const output='src/data/world-recordings.json'
export function ingest(write=process.argv.includes('--write')){
  const pages=cache(),day=new Date().toISOString().slice(0,10)
  const tracks:WorldTrack[]=[],profiles:WorldProfile[]=[]
  const exceptions:unknown[]=[]
  const decisions:unknown[]=[]
  const previous=new Map(archive.profiles.map(p=>[p.code+(p.release??p.host),p]))
  const old=Object.groupBy(archive.tracks,t=>t.code+new URL(t.source).hostname.split('.')[0])
  for(const p of candidates()){
    if(!region.has(p.code))throw Error('Unknown country '+p.code)
    const home=origin(p.host)+'/music',profile=listingFor(p,pages)
    const status:WorldProfile={code:p.code,artist:p.artist,host:p.host,release:p.release,source:p.source??home,
      note:p.note??'Wikidata associates this group with '+region.get(p.code)+'. The release credits and genre tags come from its Bandcamp catalog.',
      status:'Pending',listed:0,checked:0,held:0,unavailable:0,upcoming:0,failures:0}
    profiles.push(status)
    if(outsideSelection.has(p.artist)){status.status='Outside selection';continue}
    const prior=previous.get(p.code+(p.release??p.host))??archive.profiles.find(r=>!r.release&&r.code===p.code&&r.host===p.host&&r.artist===p.artist)
    const saved=(old[p.code+p.host]??[]).filter(t=>!p.release||t.source===p.release)
    if(!ownedList(p,profile)){
      status.status=!profile?'Pending':'error' in profile?'Listing unavailable':'Check profile identity'
      if(prior?.checked){Object.assign(status,prior,{status:'Saved snapshot'});tracks.push(...saved)}
      if(profile)exceptions.push({home,status:status.status,owner:'artist' in profile?profile.artist:null})
      continue
    }
    status.listed=profile.releases.length
    const found:WorldTrack[]=[]
    for(const url of profile.releases){
      const m=pages.get(url)
      if(!m)continue
      if(!('tracks' in m)){status.failures++;exceptions.push({url,reason:'Unavailable page'});continue}
      status.checked++
      if(m.date>day){status.upcoming++;exceptions.push({url,reason:'Future release',date:m.date});continue}
      if(productionPack(url,m)||m.tags.some(tag=>normalize(tag)==='samplepack')||
        url==='https://teknoizer.bandcamp.com/track/t3kn01z3r-0rgy-4mpl3-f1l3')continue
      const genres=p.host==='minorislands'&&(m.album==='Grief & Gratitude'||m.artist==='The VPC Collective')?['gospel']:p.host==='vexo'&&url.endsWith('/funeral-psalms-of-forgotten-despair')?['funeral-doom-metal']:genresFor(m.tags,p,m.album)
      const missing=[]
      for(const row of m.unavailable??[]){
        if(foreignTrack(url,row))continue
        const duplicate=matchSlot(reissues,url,row)
        if(duplicate&&profile.releases.some(u=>{
          const release=pages.get(u)
          return release&&'tracks' in release&&release.tracks.some(t=>t.url===duplicate.url&&!!identify(p,release,t))
        }))continue
        const alt=matchSlot(matches,url,row)
        if(!alt||!genres.length){missing.push(row);continue}
        const artist='displayArtist' in alt&&alt.displayArtist||alt.artist
        const title='displayTitle' in alt&&alt.displayTitle||alt.title
        found.push({artist,title:versionTitle(p.host,m,{...row,url:alt.url},title),code:p.code,member:p.artist,url:alt.url,alternateEdition:true,
          genres,date:m.date,dateType:m.dateType,image:m.image,album:m.album,source:url})
      }
      status.unavailable+=missing.length
      if(missing.length)exceptions.push({url,unavailable:missing})
      for(const t of m.tracks){
        const base=identify(p,m,t)
        const review=base?undefined:resolveA(p,m,t)??resolveB(p,m,t)
        if(review)decisions.push({url:t.url,owner:p.artist,...review})
        if(review&&'exclude' in review)continue
        const credit=base??review
        const exact=selections[p.code+t.url]?.filter(r=>r.member===p.artist)??[]
        const trackGenres=exact.length?[...new Set([...exact.map(r=>r.genre),...genres])]:genres
        if(!credit||!trackGenres.length){
          status.held++
          exceptions.push({url:t.url,owner:p.artist,artist:t.artist||m.artist,title:t.title,reason:!credit?'Review credit':'Review style',tags:m.tags})
          continue
        }
        if(!t.url.startsWith(origin(p.host)+'/track/'))throw Error('Invalid track '+t.url)
        const creditSource=review&&review.evidence.startsWith('https://')&&review.evidence!==t.url&&review.evidence!==url?review.evidence:undefined
        found.push({artist:credit.artist,title:versionTitle(p.host,m,t,credit.title),code:p.code,member:p.artist,url:t.url,
          genres:trackGenres,date:m.date,dateType:m.dateType,image:m.image,album:m.album,source:url,creditSource})
      }
    }
    if(prior&&prior.checked>status.checked){
      tracks.push(...saved)
      Object.assign(status,prior,{status:'Saved snapshot'})
      continue
    }
    status.status=status.listed===status.checked?'Checked':'Partial'
    tracks.push(...found)
  }
  const out={profiles,tracks:combineTracks(tracks)}
  mkdirSync('tmp',{recursive:true})
  writeFileSync('tmp/world-review.json',JSON.stringify(exceptions,null,2))
  writeFileSync('tmp/world-decisions.json',JSON.stringify(decisions,null,2))
  writeFileSync('tmp/world-check.json',JSON.stringify(out))
  if(write){
    if(!pages.size)throw Error('No review cache')
    writeFileSync(output+'.tmp',JSON.stringify(out,null,2)+'\n')
    renameSync(output+'.tmp',output)
  }
  console.log(profiles.length,'profiles,',profiles.reduce((n,p)=>p.checked+n,0),'releases,',out.tracks.length,'recordings,',
    new Set(out.tracks.map(t=>t.code)).size,'countries,',new Set(out.tracks.flatMap(t=>t.genres)).size,'styles')
}
if(import.meta.main)ingest()
