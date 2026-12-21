import {byId,related} from './catalog.ts'
import {fullIndex,indexEntries,nearby} from './genre-index.ts'
import {shelves,musicFor,shelfKeys} from './music.ts'
import {recordings} from './romania.ts'
import {worldTracks} from './world.ts'

export function explorerIndex(){
  const relations=new Map(fullIndex.map(g=>[g.id,new Set(related(g.id))]))
  for(const entry of indexEntries){
    for(const parent of nearby(entry)){
      relations.get(entry.id)!.add(parent.id)
      relations.get(parent.id)!.add(entry.id)
    }
  }
  const places=new Map(fullIndex.map(g=>[g.id,new Map<string,number>()]))
  function add(id:string,code:string){
    const counts=places.get(id)!
    counts.set(code,(counts.get(code)??0)+1)
  }
  for(const r of recordings)add(r.genre,'RO')
  for(const r of worldTracks)for(const id of new Set(r.genres))add(id,r.code)
  return fullIndex.map(({id,name,family,aliases})=>{
    const clips=musicFor(id)
    const key=shelfKeys.find(s=>clips[s].some(p=>p.direct))
    const sample=key?clips[key].find(p=>p.direct):undefined
    const recording=sample&&key?{
      title:[sample.artist,sample.title].filter(Boolean).join(' — '),
      url:sample.direct!.url,label:shelves[key].label
    }:undefined
    return {id,name,family,aliases:aliases.filter(n=>n.toLowerCase()!==name.toLowerCase()),
      intro:byId.get(id)?.intro,recording,related:[...relations.get(id)!],
      places:[...places.get(id)!].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))}
  })
}
export type ExplorerStyle=ReturnType<typeof explorerIndex>[number]
