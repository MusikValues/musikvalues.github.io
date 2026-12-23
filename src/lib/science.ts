import {links} from './catalog.ts'
import {editorial} from './style-sources.ts'
import direct from '../data/listening-direct.json' with {type:'json'}
import guides from '../data/science-guides.json' with {type:'json'}
import electronic from '../data/science-electronic.json' with {type:'json'}
import regional from '../data/science-regional.json' with {type:'json'}
import pubmed from '../data/science-pubmed.json' with {type:'json'}
import findings from '../data/science-findings.json' with {type:'json'}
import additional from '../data/science-additional.json' with {type:'json'}
import bibliography from '../data/science-bibliography.json' with {type:'json'}
import techniques from '../data/science-techniques.json' with {type:'json'}
import waveBands from '../data/science-wave-bands.json' with {type:'json'}
import waveRegional from '../data/science-wave-regional.json' with {type:'json'}
import waveRhythm from '../data/science-wave-rhythm.json' with {type:'json'}
import waveTraditions from '../data/science-wave-traditions.json' with {type:'json'}
import waveSources from '../data/science-wave-sources.json' with {type:'json'}
import waveResearch from '../data/science-wave-research.json' with {type:'json'}
import beta from '../data/science-wave-beta.json' with {type:'json'}
import next from '../data/science-wave-next.json' with {type:'json'}

export const scienceTopics={studies:'Studies',discovery:'Discoveries',innovation:'Innovations'}
export type ScienceTopic=keyof typeof scienceTopics
export type Reference={genre:string;topic:string;title:string;url:string;source:string;note:string}
export const contributions:Reference[]=[
  ...guides,...electronic,...regional,...additional,...findings,...pubmed,...bibliography,...techniques,
  ...waveBands,...waveRegional,...waveRhythm,...waveTraditions,...waveSources,...waveResearch,...beta,...next
]
const selected=new Map<string,Reference>()
function add(r:Reference){
  if(!Object.hasOwn(scienceTopics,r.topic))return
  const key=[r.genre,r.topic,decodeURI(r.url).toLowerCase().replace(/\/$/,'')].join('|')
  if(!selected.has(key))selected.set(key,r)
}
for(const row of contributions)add(row)
const byKey=new Map(links.map(l=>[l.id,l]))
function existing(genre:string,id:string,topics:string[]){
  const {title,url,source,note}=byKey.get(id)!
  for(const topic of topics)add({genre,topic,title,url,source,note})
}
for(const l of links)for(const genre of l.genres)existing(genre,l.id,l.topics)
for(const [genre,id,topics] of direct as [string,string,string[]][])existing(genre,id,topics)
for(const {genres,topics:assigned,title,url,source,note} of editorial){
  for(const genre of genres)for(const topic of assigned)add({genre,topic,title,url,source,note})
}
export const references=[...selected.values()]
const byStyle=Object.groupBy(references,r=>r.genre)
export const topics=Object.keys(scienceTopics) as ScienceTopic[]
export function scienceFor(id:string){
  const rows=byStyle[id]??[]
  return topics.map(topic=>({topic,label:scienceTopics[topic],items:rows.filter(r=>r.topic===topic)}))
}
