import {createHash} from 'node:crypto'
import electronic from '../data/style-evidence-electronic.json' with {type:'json'}
import bands from '../data/style-evidence-bands.json' with {type:'json'}
import traditions from '../data/style-evidence-traditions.json' with {type:'json'}
import groups from '../data/style-evidence-groups.json' with {type:'json'}
import tekno from '../data/style-evidence-tekno.json' with {type:'json'}
import dungeon from '../data/style-evidence-dungeon.json' with {type:'json'}
import synth from '../data/style-evidence-synth.json' with {type:'json'}
import ensemble from '../data/style-evidence-ensemble.json' with {type:'json'}
import pointers from '../data/style-sections.json' with {type:'json'}
import {styleProfile,indexEntries} from './genre-index.ts'
import {topicNames,type Resource} from './catalog.ts'

const batches=[electronic,bands,traditions,groups,tekno,dungeon,synth,ensemble]
export const editorial:Resource[]=batches.flat().map(({genre,...r})=>({
  ...r,genres:[genre],id:'evidence-'+createHash('sha256').update(r.url).digest('hex').slice(0,20)
}))
export const evidenceLibrary=editorial.map(({genres,topics,note,...r})=>({
  ...r,styles:genres,text:[note,...topics.map(t=>topicNames[t]),...genres].join(' ')
}))

type Pointer=[heading:string,keyword:string,context:'guide'|'history']
export interface Direction {title:string;url:string;source:string;keyword:string}
const byGenre=new Map(indexEntries.map(g=>[g.id,g]))
const byPair=new Map<string,Direction>()
export const profileSources: {title:string;url:string;area:string}[]=[]
for(const [id,slug,sections] of pointers as [string,string,Record<string,Pointer>][]){
  const entry=byGenre.get(id)
  const base=entry&&styleProfile(entry)
  if(!entry||!base||base.split('/').at(-1)!==slug)throw Error('Stale profile '+id)
  profileSources.push({title:entry.name+' · Melodigging',url:base,area:'Style profiles'})
  for(const [topic,[title,keyword,context]] of Object.entries(sections)){
    if(!title||!Object.hasOwn(topicNames,topic))throw Error('Bad profile section '+id+'/'+topic)
    const source='Melodigging · '+(context==='guide'?'Track guide':'History')
    // Encode the fragment delimiter as well as URI punctuation in a heading.
    const url=base+'#:~:text='+encodeURIComponent(title).replaceAll('-','%2D')
    byPair.set(id+'/'+topic,{title,url,keyword,source})
  }
}
export function directionFor(id:string,topic:string){return byPair.get(id+'/'+topic)}
