import {countries} from './countries.ts'
import {fullIndex} from './genre-index.ts'
import {sceneFor} from './world.ts'
import {recordings} from './romania.ts'
import {marketByCountry} from './market.ts'

const genres=new Map(fullIndex.map(g=>[g.id,g.name]))
const count=(values:string[])=>{
  const counts=new Map<string,number>()
  for(const key of values)counts.set(key,1+(counts.get(key)??0))
  return Array.from(counts).sort(([a,x],[b,y])=>y-x||a.localeCompare(b,'en'))
}
export const coverageBand=(n:number)=>n>=1000?4:n>=100?3:n>=10?2:n>0?1:0

// Keep the map light. Each place carries a few paths into its full archive.
export const atlas=countries.map(({name,code,route})=>{
  const world=sceneFor(code).tracks
  const romanian=code==='RO'
  const artists=count(romanian?recordings.flatMap(t=>t.people):world.map(t=>t.member))
  const styles=count(romanian?recordings.map(t=>t.genre):world.flatMap(t=>t.genres))
  const tracks=romanian?recordings.length:world.length
  const sample=romanian?recordings[0]:world[0]
  const firstArtist=romanian?recordings[0]?.people[0]:world[0]?.member
  const market=(marketByCountry[code]??[]).filter(m=>m.audit?.status!=='index')
  const categories=['recording','rehearsal','venues'].filter(tag=>market.some(m=>m.tags.includes(tag)))
  return {
    code,name,route,tracks,styles:styles.length,artists:artists.length,market:market.length,categories,
    artistNames:[...new Set([...(firstArtist?[firstArtist]:[]),...artists.slice(0,4).map(([name])=>name)])].slice(0,4),
    styleNames:styles.slice(0,4).map(([id])=>({id,name:genres.get(id)??id})),
    sample:sample?{title:sample.artist+' — '+sample.title,url:sample.url}:undefined
  }
})
