import existingProfiles from '../data/focus.json' with { type: 'json' }
import expansion from '../data/expansion.json' with { type: 'json' }
import guideStyles from '../data/review-guides.json' with {type:'json'}
import { byId, forGenre, labelOf, links, sections, type Resource } from './catalog.ts'

const profiles = [...existingProfiles, ...expansion, ...guideStyles]
type Profile = (typeof profiles)[number]
const library = new Map(links.map(item => [item.id, item]))
const byStyle = new Map(profiles.map(profile => [profile.id, profile]))
export const focusFor = (id: string) => byStyle.get(id)!
export const projectFor = (profile: Profile) => library.get(profile.picks.soundsystem)!

type ProjectTopic = keyof typeof sections.diy.topics
const companionTopics: Record<ProjectTopic, string[]> = {
  diy: ['recording','production'],
  synths: ['sound-design','innovation'],
  vst: ['production','sound-design'],
  soundsystem: ['performance'],
  cables: ['recording','performance']
}

// Keep the artist or session credit separate from our choice of external project.
// A recording does not establish that the artist used a particular circuit or cable.
export function projectPairs(id: string) {
  const {picks} = focusFor(id)
  const specific = links.filter(link=>link.genres.includes(id))
  return (Object.keys(companionTopics) as ProjectTopic[]).map(topic=>{
    const guide = library.get(picks[topic])!
    const direct = specific.find(l=>l.topics.includes(topic) && l.id!==guide.id)
    const example = direct ?? companionTopics[topic].map(t=>specific.find(l=>l.topics.includes(t) && l.id!==guide.id)).find(Boolean)
    if (!example) throw Error('Missing musical example for '+id+' / '+topic)
    return {topic, example, guide, direct: !!direct}
  })
}

export function resourceKind(item:Resource) {
  if(item.id.startsWith('sessions-') && item.source.toLowerCase().includes('credits')) return 'Release credits'
  if(item.id.startsWith('instrument-') || item.id.startsWith('keys-') && item.topics.includes('vst')) return 'Instrument example'
  if(/^(rider|plan|tour)-/.test(item.id)) return 'Technical reference'
  if(/^(dance-)?rig-/.test(item.id)) return 'Equipment & setup'
  if(item.type) return 'Cabinet plan'
  if(item.topics.includes('vst') && item.url.includes('github.com')) return 'Plugin source code'
  if(item.topics.includes('vst')) return 'Plugin reference'
  if(item.id.startsWith('bench-') || item.id.startsWith('project-')) return 'Technical guide'
}

// Keep subject tags separate from an editor's suggestion for applying a technique.
export function readingList(id: string) {
  const profile = focusFor(id)
  const picks = new Set(Object.values(profile.picks))
  const result: {item:Resource, match:'direct'|'pick'|'related'|'common'}[] = []
  for (const item of forGenre(id)) {
    if (item.genres.includes(id)) result.push({item, match:'direct'})
    else if (picks.has(item.id)) result.push({item, match:'pick'})
    else if (item.genres.length) result.push({item, match:'related'})
    else if (!/^(project|bench)-/.test(item.id)) result.push({item, match:'common'})
  }
  const scores = {direct:0,pick:1,related:2,common:3}
  return result.sort((a,b)=>scores[a.match]-scores[b.match])
}

export function suggestedStyles(item:Resource) {
  if (item.genres.length) return item.genres
  return profiles.filter(p=>Object.values(p.picks).includes(item.id)).map(p=>p.id)
}

export function topicSearches(id:string) {
  const style = labelOf(id)
  const {artist,focus} = focusFor(id)
  const youtube = 'https://www.youtube.com/results?search_query='
  const scholar = 'https://scholar.google.com/scholar?q='
  const search = 'https://www.google.com/search?q='
  const queries: Record<string,[string,string,string]> = {
    performance:['YouTube',youtube,artist+' live performance'],
    composition:['YouTube',youtube,artist+' music composition analysis'],
    recording:['Sound On Sound',search,'site:soundonsound.com '+artist+' recording'],
    production:['YouTube',youtube,style+' music production '+focus],
    'sound-design':['YouTube',youtube,focus+' sound design '+style],
    mixing:['Gearspace',search,'site:gearspace.com mixing '+style+' music'],
    mastering:['Gearspace',search,'site:gearspace.com mastering '+style+' music'],
    studies:['Google Scholar',scholar,'"'+style+'" music'],
    innovation:['Google Scholar',scholar,style+' music technology '+focus],
    archives:['Internet Archive','https://archive.org/search?query=',artist+' AND mediatype:audio'],
    forums:['Gearspace',search,'site:gearspace.com "'+style+'" music forum'],
    groups:['Reddit','https://www.reddit.com/search/?type=communities&q=',style+' music'],
    discussions:['Reddit','https://www.reddit.com/search/?type=posts&q=',style+' '+focus]
  }
  return Object.entries(queries).map(([topic,[source,base,terms]])=>({
    topic,source,url:base+encodeURIComponent(terms)
  }))
}

if (byStyle.size!==byId.size || profiles.length!==byId.size) throw Error('Each style needs one listening focus')
for (const profile of profiles) {
  if (!byId.has(profile.id)||!profile.artist||!profile.note||!profile.focus) throw Error('Invalid listening focus '+profile.id)
  for(const [topic,key] of Object.entries(profile.picks)){
    if (!library.get(key)?.topics.includes(topic)) throw Error('Invalid recommendation '+profile.id+' / '+topic+' / '+key)
  }
  for(const topic of Object.keys(sections.diy.topics)){
    if(!Object.hasOwn(profile.picks,topic)) throw Error('Missing DIY link for '+profile.id+' / '+topic)
  }
}
