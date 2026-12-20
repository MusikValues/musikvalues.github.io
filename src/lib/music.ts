import bands from '../data/picks-bands.json' with {type:'json'}
import electronic from '../data/picks-electronic.json' with {type:'json'}
import regional from '../data/picks-regional.json' with {type:'json'}
import traditions from '../data/picks-traditions.json' with {type:'json'}
import performances from '../data/picks-live.json' with {type:'json'}
import sessions from '../data/picks-sessions.json' with {type:'json'}
import recordings from '../data/recordings.json' with {type:'json'}
import artwork from '../data/recording-images.json' with {type:'json'}
import linked from '../data/linked-credits.json' with {type:'json'}
import cuts from '../data/album-tracks.json' with {type:'json'}
import {recordings as romanian} from './romania.ts'
import {catalogTracks,normalize} from './world-archive.ts'
import {links} from './catalog.ts'
import {fullIndex} from './genre-index.ts'

export const shelves={
  scene:{label:'Underground',slug:'underground',note:'Independent artists, small labels and local scenes.'},
  commercial:{label:'Commercial',slug:'commercial',note:'Major artists, crossover releases and popular favourites.'},
  roots:{label:'Repertoire',slug:'repertoire',note:'Traditions, field recordings, historical works and scene origins.'}
}
export type Shelf=keyof typeof shelves
export interface Pick {
  artist:string
  title?:string
  direct?:{url:string; id?:string; image?:string}
  reference?:string
}
export type Picks=Record<Shelf,Pick[]>
const images=new Map<string,string>(Object.entries(artwork))
const resources=new Map(links.map(l=>[l.id,l]))
const picks=new Map<string,Picks>()
const rows=[...bands,...electronic,...regional,...traditions]
const mode=new Map(rows.map(([id,shelf])=>[id,shelf as Shelf]))

const lookups=new WeakMap<Pick[],Map<string,{first:Pick;untitled?:Pick;titles:Map<string,Pick>}>>()
function add(id:string,shelf:Shelf,name:string,direct?:Pick['direct']){
  const [artist,...parts]=name.split(' — ')
  const title=parts.join(' — ')||undefined
  const group=picks.get(id)
  if(!group||!artist.trim()||!Object.hasOwn(shelves,shelf))throw Error('Invalid music pick '+id+' / '+name)
  const target=group[shelf]
  let artists=lookups.get(target)
  if(!artists){artists=new Map();lookups.set(target,artists)}
  const key=normalize(artist)
  const entry=artists.get(key)
  const song=normalize(title??'')
  const previous=title?entry?.untitled??entry?.titles.get(song):entry?.first
  if(previous){
    if(direct)previous.direct=direct
    if(title){
      previous.title=title
      entry!.untitled=undefined
      entry!.titles.set(song,previous)
    }
    return
  }
  const pick={artist,title,direct}
  target.push(pick)
  if(entry)entry.titles.set(song,pick)
  else artists.set(key,{first:pick,untitled:title?undefined:pick,titles:new Map(title?[[song,pick]]:[])})
}
for(const [id,shelf,first,...others] of rows){
  if(picks.has(id))throw Error('Duplicate listening selection '+id)
  picks.set(id,{scene:[],commercial:[],roots:[]})
  add(id,shelf as Shelf,first)
  for(const name of others){
    if(name.startsWith('+'))add(id,'scene',name.slice(1))
    else if(name.startsWith('='))add(id,'roots',name.slice(1))
    else add(id,'commercial',name)
  }
}

for(const [id,shelf,name,url] of recordings){
  add(id,shelf as Shelf,name,{url,image:images.get(url)})
}
for(const {genre,artist,title,url,image} of romanian){
  add(genre,'scene',artist+' — '+title,{url,image})
}
// Only include explicitly selected independent sessions from the guides.
for(const [sourceId,label] of sessions){
  const resource=resources.get(sourceId)
  if(!resource?.genres.length)throw Error('Missing independent session '+sourceId)
  for(const id of resource.genres)add(id,'scene',label,{url:resource.url,id:sourceId})
}
for(const [id,shelf,name] of performances) {
  const source=resources.get('stage-'+id)
  if(!source?.genres.includes(id))throw Error('Missing live recording for '+id)
  add(id,shelf as Shelf,name,{url:source.url,id:source.id})
}
// Keep existing editorial links and avoid rescanning long recording lists
// for every release in a large discography.
const indexed=new Map<string,Set<string>>()
for(const {genres,artist,title,url,image,repertoire} of catalogTracks){
  for(const id of genres){
    const shelf=repertoire?'roots':'scene'
    const group=picks.get(id)![shelf]
    let seen=indexed.get(id+shelf)
    if(!seen){
      // Album and artist references may resolve to a different song below.
      seen=new Set(group.flatMap(p=>p.direct&&platform(p.direct.url)
        ?[p.direct.url,normalize(p.artist)+'/'+normalize(p.title??'')]:[]))
      indexed.set(id+shelf,seen)
    }
    const key=normalize(artist)+'/'+normalize(title)
    if(seen.has(key)||seen.has(url))continue
    group.push({artist,title,direct:{url,image}})
    seen.add(url);seen.add(key)
  }
}

export const shelfKeys=Object.keys(shelves) as Shelf[]
export const musicFor=(id:string)=>picks.get(id)!
const albums=new Map(cuts.map(([album,title,url,image,artist])=>[album,{title,url,image,artist}]))
// Resolve a specific credit, never just a matching artist name in another genre.
const creditKey=(...parts:string[])=>JSON.stringify(parts)
const videos=new Map(linked.map(([id,s,artist,work,title,video])=>[
  creditKey(id,s,artist,work),{title,url:'https://www.youtube.com/watch?v='+video}
]))
export function platform(url:string){
  const {protocol,hostname,pathname,searchParams,username,password,port}=new URL(url)
  if(protocol!=='https:'||username||password||port)return
  if(hostname.endsWith('.bandcamp.com')&&/^\/track\/[\w-]+\/?$/.test(pathname))return 'Bandcamp'
  if(hostname==='soundcloud.com'&&/^\/(?!search\/|discover\/|charts\/)[\w-]+\/[\w-]+\/?$/.test(pathname))return 'SoundCloud'
  if(/^(www\.)?youtube\.com$/.test(hostname)&&pathname==='/watch'&&/^[\w-]{11}$/.test(searchParams.get('v')??''))return 'YouTube'
}
for(const [id,group] of picks){
  for(const key of shelfKeys){
    // Prefer the editor's direct URL when the catalog resolves to the same song.
    group[key].sort((a,b)=>Number(!!b.direct)-Number(!!a.direct))
    for(const pick of group[key]){
      const url=pick.direct?.url
      if(url&&!platform(url)){
        const track=albums.get(url)
        if(track){
          pick.artist=track.artist||pick.artist
          pick.title=track.title
          pick.direct={url:track.url,image:track.image||pick.direct?.image}
        }else{
          pick.reference=url
          pick.direct=undefined
        }
      }
      if(!pick.direct){
        const match=videos.get(creditKey(id,key,pick.artist,pick.title??''))
        if(match){
          pick.title=match.title
          pick.direct={url:match.url}
        }
      }
    }
  }
  // Keep the independent selection when a credit appears in multiple categories.
  for(const key of ['commercial','roots'] as const){
    group[key]=group[key].filter(p=>!group.scene.some(s=>normalize(p.artist)===normalize(s.artist)&&
      (key==='commercial'||!p.title||normalize(p.title)===normalize(s.title??''))))
  }
  const seen=new Set<string>()
  for(const key of shelfKeys){
    group[key].sort((a,b)=>Number(!!b.direct)-Number(!!a.direct))
    const credits=new Set<string>()
    group[key]=group[key].filter(p=>{
      if(!p.direct&&group[key].some(other=>other.direct&&normalize(other.artist)===normalize(p.artist)))return false
      const identity=creditKey(normalize(p.artist),normalize(p.title??''))
      if(credits.has(identity)||p.direct&&seen.has(p.direct.url))return false
      credits.add(identity)
      if(p.direct)seen.add(p.direct.url)
      return true
    })
  }
}
export function availableShelves(id:string){
  const group=musicFor(id)
  const order:Shelf[]=mode.get(id)==='commercial'?['commercial','scene','roots']:['scene','roots','commercial']
  return order.filter(key=>group[key].length)
}
export function featuredRecording(id:string){
  const group=musicFor(id)
  return [group.scene,group.roots,group.commercial].flat().find(p=>p.direct)
}
export function listeningIndex(id:string){
  return availableShelves(id).map(key=>({
    slug:shelves[key].slug,label:shelves[key].label,
    credits:musicFor(id)[key].map(p=>[p.artist,p.title].filter(Boolean).join(' — '))
  }))
}
export function listenLink(pick:Pick){
  if(!pick.direct)return
  const label=platform(pick.direct.url)
  if(!label)throw Error('Unsupported recording link '+pick.direct.url)
  return {url:pick.direct.url,label}
}
for(const g of fullIndex){
  if(!picks.has(g.id)||!availableShelves(g.id).length)throw Error('Missing listening selection for '+g.id)
}
if(picks.size!==fullIndex.length)throw Error('Unmatched listening selections')
