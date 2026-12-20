// Build a small verified crosswalk. Keep discovery output local. A replacement
// must match the missing position, credited artist, title and edition.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {cache} from './world-collect.ts'
import {normalize} from '../src/lib/world-archive.ts'
import reissues from '../src/data/world-reissues.json' with {type:'json'}
import {foreignTrack} from './world-slots.ts'
const read=(path:string)=>JSON.parse(readFileSync(path,'utf8'))
const data=cache()
const wave=process.argv.includes('--wave')
const rows=read(wave?'tmp/world-666.json':'tmp/world-review-start.json').flatMap((e:any)=>e.unavailable?.map((t:any)=>({page:e.url,...t}))??[])
const videos=new Map<string,any>(readFileSync('tmp/world-albums.jsonl','utf8').trim().split('\n').filter(Boolean).map(s=>JSON.parse(s)))
const altSources=wave?[]:read('tmp/world-label-links.json')
const alternatives:any[]=[],unverified:any[]=[]
// These promo videos and remixes were separately checked against official channels.
// The original album position is still required, especially for the Skálmöld live album.
const verified=new Map([
  ['Clarinet Factory - 5 Steps (Hidden Orchestra Remix)','9NEQ0ncZGjc'],
  ['Poppy Ackroyd - Lyre Grounds (Hidden Orchestra Remix)','Sim6EVaqg-s'],
  ['Macmaster / Hay - Thograinn Thograinn (Hidden Orchestra Remix)','zic76coAoyQ'],
  ['Hidden Orchestra - The Revival','tepvHKTgdTM'],
  ['Narfi','02sroZqq12I'],['Gleipnir','NspqUmnMzRA'],['Múspell','fTUeeyrb4_Q'],['Vanaheimur','QztKQPV7wuo'],
  ['PANDEMONIUM','gPIzJRcKFoA'],['Rain (Live)','0ZlJnGGPA3Y'],['Dictate of Transparency','eg8n5iPjv9w']
])
const music=(s:string)=>normalize(s.replace(/\s*\(deluxe digital edition\)/i,''))
const dated=(s:string)=>/^\d{4}-\d\d-\d\d$/.test(s)&&s<=new Date().toISOString().slice(0,10)
for(const row of rows){
  const m=data.get(row.page)
  if(!m||!('tracks' in m))throw Error('Missing original page')
  const host=new URL(row.page).hostname.split('.')[0]
  if(foreignTrack(row.page,row))continue
  if(reissues.some(t=>t.page===row.page&&t.position===row.position))continue
  const hits:any[]=[]
  const clip=wave?undefined:verified.get(row.title)
  const video=clip?videos.get('/watch?v='+clip):undefined
  if(clip&&video?.stamp&&Number(video.duration)>100&&
     (host==='hiddenorchestra'&&m.album==='Reorchestrations'||
      host==='skalmold'&&['Börn Loka','Vögguvísur Yggdrasils'].includes(m.album??'')||
      host==='infectedrain'&&m.album==='TIME'||host==='samael'&&['Passage - Live','Hegemony'].includes(m.album??''))){
    const parts=row.title.split(' - ')
    hits.push({...row,url:'https://www.youtube.com/watch?v='+clip,...(parts.length===2?{displayArtist:parts[0],displayTitle:parts[1]}:{})})
  }
  for(const s of altSources.filter((v:any)=>v.page===row.page)){
    const release=data.get(s.url)
    if(!release||!('tracks' in release))continue
    for(const t of release.tracks){
      if(!t.artist)continue
      const exact=normalize(t.artist)===normalize(row.artist)&&normalize(t.title)===normalize(row.title)
      const remix=host==='hiddenorchestra'&&t.artist==='Long Arm'&&row.title===t.artist+' - '+t.title&&t.title.includes('Hidden Orchestra Remix')
      if(exact||remix)hits.push({...row,url:t.url,displayArtist:t.artist,displayTitle:t.title.replace(/^Wonka - /,'')})
    }
  }
  for(const [path,v] of videos){
    if(!v.author?.endsWith(' - Topic')||!v.stamp||!dated(v.stamp.date)||Number(v.duration)<5)continue
    const author=v.author.slice(0,-8)
    if(normalize(row.artist)!==normalize(author)||normalize(row.title)!==normalize(v.title))continue
    const album=m.album??''
    const sameAlbum=!!album&&music(album)===music(v.album??'')
    const sameDay=v.stamp.dateType==='release'&&v.stamp.date===m.date
    const version=/live|remaster|instrumental|acoustic|alternate|remix/i
    const qualifier=/(?:\blive\b|\binstrumental\b)/i.exec(album)?.[0]
    const qualified=qualifier&&row.title.toLowerCase().includes(qualifier.toLowerCase())&&
      music(album.replace(/\s*(?:-\s*live|\[instrumental\])$/i,''))===music(v.album??'')
    // Some releases put the edition in each title instead of the album name.
    const namedEdition=qualified&&sameDay
    const longCredit=host==='skalmold'&&path==='/watch?v=CQErKYnX79A'&&sameDay&&album==='Ydalir'&&
      row.title==='Níðhöggur feat. Baldvin Kristinn Baldvinsson'&&v.credit?.includes(' · Skálmöld · Baldvin Kristinn Baldvinsson')
    if(!sameAlbum&&!namedEdition&&!longCredit&&(wave||!sameDay||!qualified&&(version.test(album)||version.test(v.album??'')))){
      unverified.push([row.artist,row.title,album,m.date,v.album,v.stamp.date,path])
      continue
    }
    hits.push({...row,url:'https://www.youtube.com'+path})
  }
  if(hits.length)alternatives.push(hits[0])
}
const unique=new Set<string>()
const out=alternatives.filter(t=>{if(unique.has(t.url))return false;unique.add(t.url);return true})
writeFileSync(wave?'tmp/world-possible-wave.json':'tmp/world-possible.json',JSON.stringify(unverified,null,2))
console.log(out.length,'alternate links',out.filter(t=>t.url.includes('youtube.com')).length,'from YouTube',unverified.length,'ambiguous versions')
if(process.argv.includes('--write')){
  const path=wave?'src/data/world-topic-links.json':'src/data/world-alternates.json'
  const prior=existsSync(path)?read(path):[]
  const keys=new Set(out.map(t=>t.page+'#'+t.position))
  const previous=prior.filter((t:any)=>!keys.has(t.page+'#'+t.position)&&!unique.has(t.url))
  writeFileSync(path,JSON.stringify([...previous,...out],null,2)+'\n')
}
