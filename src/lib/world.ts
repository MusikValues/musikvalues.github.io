import latin from '../data/world-latin-direct.json' with {type:'json'}
import picks from '../data/world-wave-picks.json' with {type:'json'}
import scoped from '../data/world-scene-credits.json' with {type:'json'}
import linked from '../data/world-credits.json' with {type:'json'}
import extra from '../data/world-extra-credits.json' with {type:'json'}
import recovered from '../data/world-recovered-direct.json' with {type:'json'}
import {archive,catalogTracks,combineTracks,type WorldTrack} from './world-archive.ts'
import direct from '../data/world-direct.json' with {type:'json'}
import dates from '../data/world-dates.json' with {type:'json'}
import {fullIndex} from './genre-index.ts'
import {musicFor,platform} from './music.ts'
import {countries} from './countries.ts'
import {recordings} from './romania.ts'

const confirmed=[...linked,...extra]
const selected=Object.groupBy(confirmed,r=>r.artist)
const scopedByUrl=Object.groupBy(scoped,r=>r.url)
const original=new Set([...catalogTracks,...recordings].map(t=>t.url))
const located:WorldTrack[]=[]
// A documented second location points to the same songs and release checks.
for(const row of linked){
  if(!row.alsoHost)continue
  for(const t of catalogTracks){
    if(t.member===row.artist&&new URL(t.url).hostname===row.alsoHost+'.bandcamp.com'){
      located.push({...t,code:row.code})
    }
  }
}
for(const {id} of fullIndex){
  for(const pick of musicFor(id).scene){
    if(!pick.direct||!pick.title||original.has(pick.direct.url)||!platform(pick.direct.url))continue
    const exact=scopedByUrl[pick.direct.url]?.filter(r=>r.genre===id&&r.artist===pick.artist)??[]
    for(const row of [...selected[pick.artist]??[],...exact]){
      const {url,image}=pick.direct
      const stamp=(dates as Record<string,{date:string;dateType:string}>)[url]
      located.push({code:row.code,artist:row.artist,member:row.artist,title:pick.title,genres:[id],url,image,source:row.source,...stamp})
    }
  }
}
export const worldTracks=combineTracks([...catalogTracks,...located])
const byCountry=Object.groupBy(worldTracks,r=>r.code)
const byProfile=Object.groupBy(archive.profiles,r=>r.code)
const byCredit=Object.groupBy([...confirmed,...direct,...recovered,...latin,...picks,...scoped],r=>r.code)
export function sceneFor(code:string){
  const tracks=byCountry[code]??[]
  const profiles=byProfile[code]??[]
  const artists=Object.entries(Object.groupBy(tracks,t=>t.member)).map(([artist,rows])=>{
    const sources=profiles.filter(r=>r.artist===artist)
    const p=sources.length?{...sources[0]}:undefined
    if(p)for(const r of sources.slice(1)){
      for(const field of ['listed','checked','held','unavailable','failures','upcoming'] as const)p[field]+=r[field]
    }
    const evidence=byCredit[code]?.find(r=>r.artist===artist)??p
    if(!evidence)throw Error('Missing local source for '+artist)
    return {artist,note:evidence.note,source:evidence.source,count:rows!.length,profile:p}
  }).sort((a,b)=>a.artist.localeCompare(b.artist,'en'))
  const genres=new Set(tracks.flatMap(t=>t.genres))
  return {tracks,profiles,artists,genres}
}
export const scenesForGenre=new Map<string,typeof countries>()
for(const c of countries){
  if(c.code==='RO')continue
  const keys=new Set(sceneFor(c.code).tracks.flatMap(t=>t.genres.map(id=>(t.repertoire?'roots':'scene')+'/'+id)))
  for(const key of keys){
    const scenes=scenesForGenre.get(key)??[]
    scenes.push(c)
    scenesForGenre.set(key,scenes)
  }
}
