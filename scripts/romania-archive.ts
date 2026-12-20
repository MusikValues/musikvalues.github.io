// Public discographies are larger than the recent sidebar used by daily release checks.
// Keep a persistent queue, so older releases can be filled in without rescanning the entire catalog.
import {existsSync,readFileSync,writeFileSync,renameSync} from 'node:fs'
import {sources,caches,owned,listing,requestQueue,clean,type Listing,type CatalogArtist} from './romania-discography.ts'
import {bandcampTracks,parseBandcamp,productionPack,nonRecording,type Meta} from './romania-bandcamp.ts'
import {reviewCredit} from './romania-credit-review.ts'
import {separateCredit} from '../src/lib/romania-reviews.ts'
import type {DatedRecording} from '../src/lib/recording-dates.ts'

const output='src/data/romania-discography.json'
type Discography={artist:string;scene:string;checked:string;total:number;pending:string[];unlinked:string[];seen:string[]}
type Archive={listings?:Record<string,string>;profiles:Record<string,Discography>;additions:DatedRecording[]
  excluded?:Record<string,{artist:string;title:string;url:string;reason:'credit'|'format'|'guest'}[]>
  upcoming?:Record<string,string>;unavailable?:Record<string,NonNullable<Meta['unavailable']>>;packs?:Record<string,number>}
const knownArtists=new Map([...sources().values()].flat().map(r=>[r.artist,r]))
export function archiveTracks(url:string,meta:Meta,artists:CatalogArtist[]){
  const seeds=artists.map(r=>({...r,url:r.url??url}))
  const owner=seeds[0]
  if(!owner)return []
  const corrections=new Map<string,NonNullable<ReturnType<typeof reviewCredit>>>()
  const experiments=url==='https://asteka-nahuatl.bandcamp.com/album/shm-experimente-mentale-lp-smr01-spilt-minds-records'
  const ingnoth=url==='https://lilumusic8.bandcamp.com/album/ingnoth-ep'
  // Label or split releases can credit a different artist on each side.
  // Add joint credits only when an exact known artist is present.
  const tracks=meta.tracks.filter(t=>{
    // The other side of a split release can be an unrelated original.
    if(url==='https://venterofc.bandcamp.com/album/anhel-vladyslav-get-high'&&t.title==='Anhel Vladyslav - Get High')return false
    if(url==='https://treptat.bandcamp.com/album/aurora-refracta-ep'&&t.title==="Antonio Rizzo - L'Aurora")return false
    if(url==='https://gammonro.bandcamp.com/album/underfreq-ep'&&t.title.startsWith('Tigran Sound - '))return false
    return true
  }).map((track,i)=>{
    let artist=track.artist??meta.artist
    let title=track.title
    if(url.startsWith('https://madmatik.bandcamp.com/')&&artist==='MadMatiK, M.I.N.D.S.'){
      const split=title.split(' - ')
      if(split.length===2)[artist,title]=split
    }
    if(!artist)return track
    if(experiments&&artist==='SHMИ'&&owner.artist==="As'teka Nahuatl"){
      seeds.push({...owner,artist,scene:'techno',genre:'techno'})
      return track
    }
    if(ingnoth&&artist==='Vibrazione Perpetua'&&owner.artist==='Lilū'){
      seeds.push({...owner,artist})
      return {...track,title:title==='Untitled'?'Untitled (Ingnoth EP, track '+(track.position??i+1)+')':title}
    }
    const reviewed=reviewCredit(url,artist,title,owner.artist)
    if(reviewed){
      const credited=knownArtists.get(reviewed.artist)??owner
      seeds.push({...credited,url,artist:reviewed.artist})
      corrections.set(track.url,reviewed)
      return {...track,...reviewed}
    }
    if(['https://asteka-nahuatl.bandcamp.com','https://lilumusic8.bandcamp.com'].includes(new URL(url).origin)){
      // These catalog pages credit the duo under both their project name and
      // their individual aliases. Do not assign unrelated side projects.
      if(title.startsWith(artist+' - '))title=title.slice(artist.length+3)
      artist=artist.normalize('NFC').replace(/Lil' Nahūatl/g,"As'teka Nahuatl & Lilū")
        .replace(/^As'teka & /,"As'teka Nahuatl & ").replace('Dihhel','Dihhël')
      if(url.endsWith('/the-sum-of-parts-01-ep')&&['Audibil Vizibil','Proiectil Digestibil','Civil Coruptibil'].includes(title)){
        artist="As'teka Nahuatl"
      }
      if(url.includes('/under-my-darkness-ep-')&&title.endsWith(' Remix)'))artist="As'teka Nahuatl"
      if(title==='Mōd:ulár: 1 (with Lilū)'){
        title='Mōd:ulár: 1'
        artist="As'teka Nahuatl & Lilū"
      }
    }
    if(/\bVarious Artists\b/i.test(artist))return track
    const participants=artist.split(/, | & | vs /i)
    if(participants.length>1){
      const match=seeds.find(a=>participants.some(n=>clean(n)===clean(a.artist)))
      if(match){
        const credit=participants.map(n=>clean(n)===clean(match.artist)?match.artist:n).join(' & ')
        while(title.startsWith(artist+' - '))title=title.slice(artist.length+3)
        seeds.push({...match,artist:credit})
        artist=credit
      }
    }
    return {...track,artist,title}
  })
  const results=bandcampTracks(url,{...meta,tracks},seeds)
  const titles=Object.groupBy(results,r=>clean(r.artist)+'/'+clean(r.title))
  for(const row of results){
    const adjusted=corrections.get(row.url)
    if(adjusted)Object.assign(row,adjusted)
    // Two identically named entries on a single record are separate cuts.
    // Preserve the publisher's numbering even when an earlier cut is hidden.
    const repeats=titles[clean(row.artist)+'/'+clean(row.title)]
    if(repeats&&repeats.length>1){
      const ix=meta.tracks.findIndex(t=>t.url===row.url)
      const position=meta.tracks[ix].position??ix+1
      if(row!==repeats[0]){
        row.title+=' ('+(meta.album??'Release')+', track '+position+')'
      }
    }
    if(experiments&&row.artist==='SHMИ'){
      row.date='2020-05-08'
      row.source='https://systoliclabel.bandcamp.com/album/experimente-mentale'
      row.note="As'teka Nahuatl recorded Experimente Mentale as SHMИ. Systolic Label released it in 2020 and the artist reissued it in 2023."
    }
    if(ingnoth&&row.artist==='Vibrazione Perpetua'){
      row.note='From Ingnoth EP on Lilū’s Bandcamp. All four tracks share the title “Untitled”.'
    }
  }
  return results
}

export async function expandArchive(limit=0){
  const archive:Archive=existsSync(output)?JSON.parse(readFileSync(output,'utf8')):{profiles:{},additions:[]}
  const cache=limit?undefined:caches()
  const queue=requestQueue(limit)
  const now=new Date().toISOString()
  const groups=sources()
  const cards=new Map(archive.additions.map(r=>[r.url,r]))
  const profiles=archive.profiles
  const upcoming=archive.upcoming??={}
  const unavailable=archive.unavailable??={}
  const packs=archive.packs??={}
  const excluded=archive.excluded??={}
  const day=now.slice(0,10)
  for(const [url,date] of Object.entries(upcoming)){
    const p=profiles[new URL(url).origin]
    if(!p?.seen.includes(url)){delete upcoming[url];continue}
    if(date<=day&&!p.pending.includes(url))p.pending.unshift(url)
  }
  const toScan=new Map<string,string[]>()
  function absorb(host:string,url:string,meta:Meta,artists:CatalogArtist[]){
    const entry=profiles[host]
    entry.pending=entry.pending.filter(s=>s!==url)
    delete excluded[url]
    if(meta.date>day){
      upcoming[url]=meta.date
      return
    }
    delete upcoming[url]
    if(productionPack(url,meta)){
      packs[url]=meta.listed??meta.tracks.length
      for(const t of meta.tracks)cards.delete(t.url)
      entry.unlinked=entry.unlinked.filter(u=>u!==url)
      delete unavailable[url]
      return
    }
    delete packs[url]
    // Some releases list the same version twice with one stream disabled.
    // A playable copy must match both the full title and the artist.
    const disabled=meta.unavailable?.filter(t=>!meta.tracks.some(s=>
      s.artist===t.artist&&s.title===t.title&&s.title.trim()!==''&&!/^untitled$/i.test(t.title)))
    if(disabled?.length)unavailable[url]=disabled
    else delete unavailable[url]
    const credits=artists.toSorted((a,b)=>Number(b.artist===entry.artist)-Number(a.artist===entry.artist))
    const tracks=archiveTracks(url,meta,credits)
    const accepted=new Set(tracks.map(t=>t.url))
    const skipped=meta.tracks.filter(t=>!accepted.has(t.url)).map(t=>({
      artist:t.artist||meta.artist,title:t.title,url:t.url,
      reason:nonRecording(url,t.title)?'format' as const:
        separateCredit(url,t.artist||meta.artist,t.title)?'guest' as const:'credit' as const
    }))
    if(skipped.length)excluded[url]=skipped
    for(const t of meta.tracks)cards.delete(t.url)
    for(const track of tracks)cards.set(track.url,track)
    const mirrors=(meta.unavailable?.length??0)-(disabled?.length??0)
    const omitted=skipped.filter(t=>t.reason!=='credit').length
    if(tracks.length+mirrors+omitted<(meta.listed??meta.tracks.length)||!tracks.length&&!omitted){
      if(!entry.unlinked.includes(url))entry.unlinked.push(url)
    }else entry.unlinked=entry.unlinked.filter(s=>s!==url)
  }
  function include(host:string,page:Listing,artists:CatalogArtist[]){
    const owner=owned(host,page,artists)
    if(!owner){
      delete profiles[host]
      return
    }
    const old=profiles[host]
    // Revisit a listing periodically to catch additions that skipped the recent sidebar.
    // Previously linked tracks remain in the archive if an artist reorders the catalog.
    const pending=page.releases.filter(u=>!old||old.pending.includes(u)||!old.seen?.includes(u))
    profiles[host]={artist:owner.artist,scene:owner.scene,checked:old?.checked??now,total:page.releases.length,pending,
      unlinked:old?.unlinked.filter(url=>page.releases.includes(url))??[],seen:page.releases}
    if(cache){
      for(const url of page.releases){
        const meta=cache.music.get(url)
        if(meta)absorb(host,url,meta,artists)
      }
    }
  }
  if(cache){
    for(const [host,artists] of groups){
      const page=cache.index.get(host)
      if(page){(archive.listings??={})[host]??=now;include(host,page,artists)}
    }
  }else{
    const previous=archive.listings??={}
    const due=[...groups].filter(([host])=>!previous[host]||Date.parse(now)-Date.parse(previous[host])>7*86400000)
      .sort(([a],[b])=>(previous[a]??'').localeCompare(previous[b]??''))
    for(const [host,artists] of due.slice(0,Math.ceil(limit/4))){
      if(!queue.active())break
      const page=await queue.get(host+'/music',html=>listing(html,host),url=>({artist:'',location:'',releases:[url]}))
      if(!page)continue
      if(!page.artist&&page.releases.length===1&&queue.active()){
        const url=page.releases[0]
        const meta=await queue.get(url,html=>parseBandcamp(html,url))
        if(!meta)continue
        page.artist=meta.artist
        include(host,page,artists)
        if(profiles[host])absorb(host,url,meta,artists)
        previous[host]=now
        continue
      }
      if(!page.artist)continue
      previous[host]=now
      include(host,page,artists)
    }
    const ordered=Object.entries(profiles).filter(([host,p])=>groups.has(host)&&p.pending.length)
      .sort(([,a],[,b])=>Number(b.scene==='tekno')-Number(a.scene==='tekno')||a.checked.localeCompare(b.checked))
    for(const [host,p] of ordered)toScan.set(host,[...p.pending])
    for(let i=0;i<Math.max(0,...Array.from(toScan.values(),q=>q.length))&&queue.active();i++){
      for(const [host,releases] of toScan){
        const url=releases[i]
        if(!queue.active()||!url)continue
        const meta=await queue.get(url,html=>parseBandcamp(html,url))
        if(!meta)continue
        absorb(host,url,meta,groups.get(host)!)
        profiles[host].checked=now
      }
    }
    queue.summary()
  }
  archive.additions=[...cards.values()].filter(r=>groups.has(new URL(r.url).origin)&&profiles[new URL(r.url).origin])
    .sort((a,b)=>b.date!.localeCompare(a.date!)||a.url.localeCompare(b.url))
  const json=JSON.stringify(archive,null,2)+'\n'
  writeFileSync(output+'.tmp',json)
  renameSync(output+'.tmp',output)
  const counts=Object.values(profiles)
  console.log(counts.length,'artist catalogs,',archive.additions.length,'linked tracks,',
    counts.reduce((n,p)=>n+p.pending.length,0),'releases to check')
}
if(import.meta.main)await expandArchive(process.argv.includes('--scheduled')?80:0)
