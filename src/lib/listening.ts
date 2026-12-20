import bands from '../data/listening-bands.json' with {type:'json'}
import regional from '../data/listening-regional.json' with {type:'json'}
import electronic from '../data/listening-electronic.json' with {type:'json'}
import traditions from '../data/listening-traditions.json' with {type:'json'}
import direct from '../data/listening-direct.json' with {type:'json'}
import {byId, links, type Resource, sections, type Section} from './catalog.ts'
import {discovery, sources, styleProfile, type IndexEntry} from './genre-index.ts'
import {focusFor} from './guides.ts'

// A musical comparison is a listening suggestion, never a taxonomy or a credit.
export const choices = [...bands,...regional,...electronic,...traditions]
const prompts = new Map(choices.map(([id,guide,prompt])=>[id,{guide,prompt}]))
const resources = new Map(links.map(l=>[l.id,l]))
const byTopic = new Map<string,Resource[]>()
function assign(style:string, topic:string, item:Resource) {
  const key = style+'/'+topic
  const items = byTopic.get(key) ?? []
  items.push(item)
  byTopic.set(key,items)
}
for (const item of links) for (const style of item.genres) {
  for (const topic of item.topics) assign(style,topic,item)
}
for (const [style,key,topics] of direct as [string,string,string[]][]) {
  const item=resources.get(key)
  if (!prompts.has(style)||!item||!topics.length||topics.some(t=>!item.topics.includes(t))) {
    throw Error('Invalid index reference '+style+'/'+key)
  }
  for (const t of topics) assign(style,t,item)
}

export function listening(entry:IndexEntry) {
  const {guide,prompt}=prompts.get(entry.id)!
  const profile=styleProfile(entry)
  const refs=sources(entry)
  const searches=discovery(entry)
  const picks:Record<string,string>=focusFor(guide).picks
  const lead=refs[1]
  const artist=refs.find(r=>r.url.includes('/artist/'))
  const release=refs.find(r=>r.url.includes('/release-group/'))
  const work=refs.find(r=>r.url.includes('/work/'))
  const paper=refs.find(r=>['DOI','Handle','WorldCat'].includes(r.name))
  const records: Record<string,typeof lead|undefined>={
    performance:artist, composition:work, recording:release, studies:paper,
    archives:refs.find(r=>r.name==='MusicBrainz · Archive')
  }
  // The source at the start of each section always belongs to this entry.
  // The linked technical project illustrates a method, not the equipment used.
  const anchors:Record<Section,typeof lead>={
    studio: profile ? {name:'Melodigging',title:'Composition and production',url:profile+'#:~:text=How%20to%20make%20a%20track'} : lead,
    research: profile ? {name:'Melodigging',title:'History',url:profile+'#:~:text=History'} : refs.find(r=>r.name==='Wikidata')??lead,
    communities: refs.find(r=>r.name==='MusicBrainz · Community')!,
    diy: release??artist??lead
  }
  const seen=new Set<string>()
  const areas=Object.entries(sections).map(([id,section])=>{
    const topics=searches.filter(q=>Object.hasOwn(section.topics,q.id)).map(search=>{
      const exact=byTopic.get(entry.id+'/'+search.id)??[]
      const examples=byTopic.get(guide+'/'+search.id)!
      const example=examples.find(l=>!seen.has(l.url)&&!exact.includes(l))
        ?? examples.find(l=>!exact.includes(l)) ?? examples[0]
      seen.add(example.url)
      const technique=resources.get(picks[search.id])
      return {search,record:records[search.id],exact,example:exact.includes(example)?undefined:example,technique}
    })
    return {id,name:section.name,anchor:anchors[id as Section],topics}
  })
  return {guide:byId.get(guide)!,prompt,areas}
}
