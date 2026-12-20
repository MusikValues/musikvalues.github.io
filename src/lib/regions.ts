import {countries} from './countries.ts'
import {sceneFor} from './world.ts'
import {recordings,artists} from './romania.ts'
import {fullIndex} from './genre-index.ts'
import {thumbnail} from './thumbnails.ts'

const styles=new Map(fullIndex.map(g=>[g.id,g]))
export function regionFor(code:string){
  const c=countries.find(c=>c.code===code)!
  const catalog=sceneFor(code)
  const names=code==='RO'?artists:catalog.artists.map(a=>a.artist)
  const tracks=code==='RO'?recordings.map(r=>({...r,genres:[r.genre]})):catalog.tracks
  const ids=new Set([...c.ids,...tracks.flatMap(t=>t.genres)].filter(id=>styles.has(id)))
  const samples:Record<string,Clip[]>={}
  const recent:Clip[]=[]
  const credits=new Set<string>()
  for(const t of [...tracks].sort((a,b)=>(b.date??'').localeCompare(a.date??''))){
    const genreIds=t.genres.filter(id=>styles.has(id))
    const artistDay=t.artist+'/'+t.date
    const fresh=t.date&&recent.length<12&&!credits.has(artistDay)
    if(!fresh&&genreIds.every(id=>samples[id]?.length>=4))continue
    const clip={artist:t.artist,title:t.title,url:t.url,genres:genreIds,
      date:t.date,kind:t.dateType==='release'?'Released':'Uploaded',...thumbnail(t)}
    if(fresh){recent.push(clip);credits.add(artistDay)}
    for(const id of genreIds){
      const picks=samples[id]??=[]
      if(picks.length<4)picks.push(clip)
    }
  }
  return {code,name:c.name,ids:[...ids],families:[...new Set([...ids].map(id=>styles.get(id)!.family))],
    count:tracks.length,names,samples,recent}
}
type Clip={artist:string;title:string;url:string;genres:string[];date?:string;kind:string;photo?:string;icon?:string}
export type Region=ReturnType<typeof regionFor>
