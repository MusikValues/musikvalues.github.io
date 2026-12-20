import reviewedGenres from '../data/world-reviewed-genres.json' with {type:'json'}
import albumPicks from '../data/world-cached-cuts.json' with {type:'json'}
import data from '../data/world-recordings.json' with {type:'json'}
import direct from '../data/world-direct.json' with {type:'json'}
import recovered from '../data/world-recovered-direct.json' with {type:'json'}
import latin from '../data/world-latin-direct.json' with {type:'json'}
import picks from '../data/world-wave-picks.json' with {type:'json'}
import tekno from '../data/world-tekno.json' with {type:'json'}
import cuts from '../data/world-tekno-picks.json' with {type:'json'}

export type WorldTrack={
  code:string;artist:string;member:string;title:string;genres:string[];url:string;source:string
  date?:string;dateType?:string;image?:string;album?:string;repertoire?:boolean;alternates?:string[]
  creditSource?:string;alternateEdition?:boolean
}
export type WorldProfile={
  release?:string
  code:string;artist:string;host:string;source:string;note:string;status:string;listed:number;checked:number
  held:number;unavailable:number;upcoming:number;failures:number
}
export const archive:{profiles:WorldProfile[];tracks:WorldTrack[]}=data
export const normalizeTag=(s:string)=>s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'')
export const normalize=(s:string)=>normalizeTag(s.replaceAll('&',' and '))
export const songKey=(r:WorldTrack)=>[r.code,normalize(r.artist),normalize(r.title)].join('/')
export function combineTracks(rows:WorldTrack[]){
  const tracks=new Map<string,WorldTrack>(),urls=new Set<string>()
  for(const row of rows){
    const key=songKey(row),prior=tracks.get(key)
    if(prior){
      const preferred=row.date&&(!prior.date||row.dateType==='release'&&prior.dateType==='upload'||
        row.dateType===prior.dateType&&row.date<prior.date)?row:prior
      const links=new Set([prior.url,...prior.alternates??[],row.url,...row.alternates??[]])
      links.delete(preferred.url)
      tracks.set(key,{...preferred,genres:[...new Set([...prior.genres,...row.genres])],alternates:links.size?[...links]:undefined})
    }else if(!urls.has(row.code+row.url))tracks.set(key,row)
    urls.add(row.code+row.url)
  }
  return [...tracks.values()].sort((a,b)=>(b.date??'').localeCompare(a.date??'')||a.artist.localeCompare(b.artist,'en')||a.title.localeCompare(b.title,'en'))
}
const selectedGenres=Object.groupBy(picks,t=>t.code+t.url)
const reviewedAlbums=new Set(archive.tracks.map(t=>t.source))
const finished=new Set(archive.profiles.filter(p=>!p.release&&p.status==='Checked').map(p=>p.host))
const reviewedByTrack=Object.groupBy(reviewedGenres,p=>p.url)
export const catalogTracks:WorldTrack[]=combineTracks([
  ...archive.tracks.map(t=>({...t,genres:[...new Set([...t.genres,...(selectedGenres[t.code+t.url]??[]).map(r=>r.genre)])],repertoire:['NF','FK','SJ','VA','KP'].includes(t.code)})),
  ...cuts.map(t=>{
    const profile=tekno.find(p=>p.code===t.code&&new URL(t.url).hostname===p.host+'.bandcamp.com')
    if(!profile)throw Error('Missing local credit '+t.url)
    return {...t,member:profile.artist,genres:[t.genre]}
  }),
  ...direct.map(t=>({...t,member:t.artist,genres:[t.genre],repertoire:true})),
  // Supersede early, undated track lists once the full album has been reviewed.
  ...albumPicks.filter(t=>!reviewedAlbums.has(t.source)&&!finished.has(new URL(t.source).hostname.split('.')[0])),
  ...picks.map(t=>({...t,genres:[t.genre]})),
  ...[...recovered,...latin].map(t=>({...t,member:t.artist,genres:[t.genre]}))
]).map(t=>{
  const selected=reviewedByTrack[t.url]?.filter(row=>row.source===t.source)
  if(!selected?.length)return t
  return {...t,genres:[...new Set([...t.genres,...selected.map(r=>r.genre)])]}
})
