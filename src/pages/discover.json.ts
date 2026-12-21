import type {APIRoute} from 'astro'
import {fullIndex,groups} from '../lib/genre-index'
import {links} from '../lib/catalog'
import {musicFor} from '../lib/music'
import {references} from '../lib/science'
import {genrePath} from '../lib/path'

export type Suggestion={title:string;url:string;source:string;genres:string[];id?:string}
export const GET:APIRoute=()=>{
  const recordings=new Map<string,Suggestion>()
  const studies=new Map<string,Suggestion>()
  for(const g of fullIndex){
    const sample=musicFor(g.id).scene.find(p=>p.direct&&p.title)
    if(sample?.direct){
      const url=sample.direct.url
      const record=recordings.get(url)
      if(record)record.genres.push(g.id)
      else recordings.set(url,{url,source:sample.artist,title:sample.title!,genres:[g.id]})
    }
  }
  for(const r of references.filter(r=>r.topic==='studies')){
    const study=studies.get(r.url)
    if(study)study.genres.push(r.genre)
    else studies.set(r.url,{url:r.url,source:r.source,title:r.title,genres:[r.genre]})
  }
  return Response.json({
    track:[...recordings.values()],
    style:fullIndex.map(g=>({id:'style-'+g.id,title:g.name,url:genrePath(g.id),source:groups[g.family],genres:[g.id]})),
    study:[...studies.values()],
    build:links.filter(l=>l.topics.some(t=>['diy','synths','vst','soundsystem','cables'].includes(t))).map(({id,title,url,source,genres})=>({id,title,url,source,genres}))
  })
}
