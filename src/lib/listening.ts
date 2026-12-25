import bands from '../data/listening-bands.json' with {type:'json'}
import regional from '../data/listening-regional.json' with {type:'json'}
import electronic from '../data/listening-electronic.json' with {type:'json'}
import traditions from '../data/listening-traditions.json' with {type:'json'}
import direct from '../data/listening-direct.json' with {type:'json'}
import additionalTopics from '../data/style-evidence-research.json' with {type:'json'}
import {byId, links, type Resource, sections, type Section} from './catalog.ts'
import {discovery, sources, styleProfile, type IndexEntry} from './genre-index.ts'
import {focusFor} from './guides.ts'
import {references} from './science.ts'
import {directionFor,editorial,projectFor,sourceForStyle} from './style-sources.ts'
import {musicFor} from './music.ts'
import {buildInstrumentGuides} from './instrument-guides.ts'

// A musical comparison is a listening suggestion, never a taxonomy or a credit.
export const choices = [...bands,...regional,...electronic,...traditions]
const prompts = new Map(choices.map(([id,guide,prompt])=>[id,{guide,prompt}]))
const resources = new Map(links.map(l=>[l.id,l]))
const byTopic = new Map<string,Resource[]>()
function assign(style:string, topic:string, item:Resource) {
  const key = style+'/'+topic
  const items = byTopic.get(key) ?? []
  if(!items.some(r=>r.url===item.url))items.push(item)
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
for(const item of editorial)for(const id of item.genres){
  const ref=sourceForStyle(item,id)
  for(const topic of item.topics)assign(id,topic,ref)
}
const crossReferences=new Map((additionalTopics as [string,string,string[]][]).map(([id,url,topics])=>[id+'|'+url,topics]))
for(const ref of references){
  if(!prompts.has(ref.genre))continue
  const topic=ref.topic==='discovery'?'studies':ref.topic
  const key=ref.genre+'|'+ref.url
  const topics=[topic,...crossReferences.get(key)??[]]
  const paper={...ref,id:'paper-'+ref.url,genres:[ref.genre],topics}
  for(const t of topics)assign(ref.genre,t,paper)
  crossReferences.delete(key)
}
if(crossReferences.size)throw Error('Missing linked research '+[...crossReferences.keys()][0])
export const {instrumentFor,instrumentLibrary}=buildInstrumentGuides((id,topic)=>byTopic.has(id+'/'+topic))

// A recording can anchor a listening exercise without documenting who mixed
// it, which software they used, or which speaker design the artist owns.
const cues:Record<string,string>={
  composition:'Follow one repeated phrase. Where does its ending change?',
  recording:'Listen for distance. Can you hear the room between phrases?',
  production:'Follow the first layer that drops out. What moves forward in its place?',
  'sound-design':'Pick one sound. How does its attack differ from its tail?',
  mixing:'Follow the quietest part through the busiest passage. Where does it sit?',
  mastering:'Match the perceived volume with another release. Compare the loudest and quietest passages.',
  diy:'Listen to the peaks. What would a recording chain need to capture without clipping?',
  synths:'Follow a single note from its onset to silence. Which changes could a synth envelope model?',
  vst:'Compare a dry passage with a spacious one. Which cue would you try to reproduce with a plug-in?',
  soundsystem:'Compare the low and high parts at a comfortable level. Which details change on smaller speakers?',
  cables:'Compare stereo and mono playback. Which parts move or lose definition?'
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
    archives:refs.find(r=>r.name==='MusicBrainz · Archive'),
    discussions:refs.find(r=>r.name==='MusicBrainz · Community')
  }
  // The source at the start of each section always belongs to this entry.
  // The linked technical project illustrates a method, not the equipment used.
  const anchors:Record<Section,typeof lead>={
    studio: profile ? {name:'Melodigging',title:'Composition and production',url:profile+'#:~:text=How%20to%20make%20a%20track'} : lead,
    research: profile ? {name:'Melodigging',title:'History',url:profile+'#:~:text=History'} : refs.find(r=>r.name==='Wikidata')??lead,
    communities: refs.find(r=>r.name==='MusicBrainz · Community')!,
    diy: release??artist??lead
  }
  const {scene,roots,commercial}=musicFor(entry.id)
  const tracks=[...scene,...roots,...commercial].flatMap(p=>p.direct&&p.title?[{title:p.artist+' — '+p.title,url:p.direct.url}]:[])
  let nextTrack=0
  const seen=new Set<string>()
  const areas=Object.entries(sections).map(([id,section])=>{
    const topics=searches.filter(q=>Object.hasOwn(section.topics,q.id)).map(search=>{
      const exact=byTopic.get(entry.id+'/'+search.id)??[]
      const examples=byTopic.get(guide+'/'+search.id)!
      const candidate=projectFor(entry.id,search.id)
      const project=candidate&&!exact.some(e=>e.url===resources.get(candidate[0])?.url)?candidate:undefined
      const technique=resources.get(project?.[0]??picks[search.id])
      const direction=directionFor(entry.id,search.id)
      const record=records[search.id]
      const unique=(l:Resource)=>!exact.some(r=>r.url===l.url)&&l.url!==technique?.url&&l.url!==record?.url
      const example=examples.find(l=>!seen.has(l.url)&&unique(l))??examples.find(unique)
      if(example)seen.add(example.url)
      const performance=search.id==='performance'?tracks[0]:undefined
      const selected=!!exact.length||!!performance||search.id==='archives'&&!!record
      const instrument=!selected?instrumentFor(entry.id,search.id):undefined
      const cue=!selected&&!direction&&!instrument&&tracks.length&&cues[search.id]
        ?{...tracks[nextTrack++%tracks.length],note:cues[search.id]}:undefined
      return {search,record:record&&uniqueRecord(record.url,exact)?record:undefined,exact,example,
        technique:technique&&uniqueRecord(technique.url,exact)?technique:undefined,
        direction,performance,selected,cue,instrument,techniqueTerm:project?.[1]}
    })
    return {id,name:section.name,anchor:anchors[id as Section],topics}
  })
  const topics=areas.flatMap(a=>a.topics)
  return {guide:byId.get(guide)!,prompt,areas,
    instruments:topics.filter(t=>t.instrument).map(t=>t.search.id),
    selected:topics.filter(t=>t.selected).map(t=>t.search.id),
    pointed:topics.filter(t=>!t.selected&&t.direction).map(t=>t.search.id)}
}
function uniqueRecord(url:string,items:Resource[]){return !items.some(r=>r.url===url)}
