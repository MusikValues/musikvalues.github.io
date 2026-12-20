import electronic from '../data/electronic.json' with {type:'json'}
import electronicStudio from '../data/electronic-studio.json' with {type:'json'}
import electronicEngineering from '../data/electronic-engineering.json' with {type:'json'}
import forums from '../data/forums.json' with {type:'json'}
import form from '../data/form.json' with {type:'json'}
import innovations from '../data/innovations.json' with {type:'json'}
import electronicResearch from '../data/electronic-research.json' with {type:'json'}
import electronicCommunity from '../data/electronic-community.json' with {type:'json'}
import projects from '../data/projects.json' with {type:'json'}
import techniques from '../data/techniques.json' with {type:'json'}
import engineering from '../data/engineering.json' with {type:'json'}
import discographies from '../data/discographies.json' with {type:'json'}
import papers from '../data/papers.json' with {type:'json'}
import discussions from '../data/discussions.json' with {type:'json'}
import performances from '../data/performances.json' with {type:'json'}
import extra from '../data/extra.json' with {type:'json'}
import bands from '../data/bands.json' with {type:'json'}
import acoustic from '../data/acoustic.json' with {type:'json'}
import regional from '../data/regional.json' with {type:'json'}
import pilot from '../data/pilot.json' with {type:'json'}
import community from '../data/community.json' with {type:'json'}
import practice from '../data/practice.json' with {type:'json'}
import studies from '../data/studies.json' with {type:'json'}
import shared from '../data/shared.json' with {type:'json'}
import styleStudies from '../data/style-studies.json' with {type:'json'}
import sessions from '../data/mix-sessions.json' with {type:'json'}
import creative from '../data/creative.json' with {type:'json'}
import scenes from '../data/scenes.json' with {type:'json'}
import creativeTags from '../data/creative-tags.json' with {type:'json'}
import sceneTags from '../data/scene-tags.json' with {type:'json'}
import keys from '../data/keys.json' with {type:'json'}
import strings from '../data/strings.json' with {type:'json'}
import rigs from '../data/rigs.json' with {type:'json'}
import examples from '../data/sound-examples.json' with {type:'json'}
import workbench from '../data/workbench.json' with {type:'json'}
import arrangements from '../data/arrangements.json' with {type:'json'}
import danceRigs from '../data/dance-rigs.json' with {type:'json'}
import plugins from '../data/plugins.json' with {type:'json'}
import modelled from '../data/modelled.json' with {type:'json'}
import clubRiders from '../data/club-riders.json' with {type:'json'}
import stagePlans from '../data/stage-plans.json' with {type:'json'}
import touring from '../data/touring.json' with {type:'json'}
import liveRouting from '../data/live-routing.json' with {type:'json'}
import wiring from '../data/wiring.json' with {type:'json'}
import timbres from '../data/timbres.json' with {type:'json'}
import connections from '../data/connections.json' with {type:'json'}
import expansion from '../data/expansion.json' with {type:'json'}
import newPerformances from '../data/expansion-performances.json' with {type:'json'}
import newStudies from '../data/expansion-studies.json' with {type:'json'}
import newSessions from '../data/expansion-sessions.json' with {type:'json'}
import newWriting from '../data/expansion-writing.json' with {type:'json'}
import newScenes from '../data/expansion-scenes.json' with {type:'json'}
import newRigs from '../data/expansion-rigs.json' with {type:'json'}
import newSynths from '../data/expansion-synths.json' with {type:'json'}
import newDesign from '../data/expansion-design.json' with {type:'json'}
import newComposition from '../data/expansion-composition.json' with {type:'json'}
import newInnovation from '../data/expansion-innovation.json' with {type:'json'}
import reviewed from '../data/genre-review.json' with {type:'json'}
import guideStyles from '../data/review-guides.json' with {type:'json'}
import guideArchives from '../data/review-archives.json' with {type:'json'}
import guideCommunity from '../data/review-communities.json' with {type:'json'}
import guideComposition from '../data/review-composition.json' with {type:'json'}
import guideStudies from '../data/review-electronic-studies.json' with {type:'json'}
import guideHistory from '../data/review-history.json' with {type:'json'}
import guideInstruments from '../data/review-instruments.json' with {type:'json'}
import guideLive from '../data/review-live.json' with {type:'json'}
import guidePapers from '../data/review-papers.json' with {type:'json'}
import guidePatches from '../data/review-patches.json' with {type:'json'}
import guideTags from '../data/review-rig-tags.json' with {type:'json'}
import guideRigs from '../data/review-rigs.json' with {type:'json'}
import guideSessions from '../data/review-sessions.json' with {type:'json'}

export const sections = {
  studio: {name:'Studio', topics: {
    performance:'Playing & performance', composition:'Composition', recording:'Recording',
    production:'Production', 'sound-design':'Sound design', mixing:'Mixing', mastering:'Mastering'
  }},
  research:{name:'Research',topics:{studies:'Scientific studies', innovation:'Innovation', archives:'Archives'}},
  communities:{name:'Communities',topics:{forums:'Forums',groups:'Groups',discussions:'Discussions'}},
  diy:{name:'DIY',topics:{diy:'Studio hardware',synths:'Synths',vst:'VST plugins',soundsystem:'Soundsystem',cables:'Cables & routing'}}
}
export type Section = keyof typeof sections
export const topicNames: Record<string,string> = Object.assign({}, ...Object.values(sections).map(s=>s.topics))
export const cabinets: Record<string,string> = {sub:'Sub-bass', kick:'Kick bins', top:'Tops'}
export interface Genre {
  id:string; name:string; intro:string; aliases:string[]
}
export interface Family extends Genre {children:Genre[]}
export interface Resource {
  id:string; title:string; source:string; url:string; note:string
  genres:string[]; topics:string[]; type?:string
}
const data = [electronic, acoustic, bands, regional]
export const newStyles = new Set(guideStyles.map(g=>g.id))
const allProfiles=[...expansion,...guideStyles]
const synonyms=reviewed.filter(row=>row.alias)
function withSynonyms(g:Genre):Genre {
  const extra=synonyms.filter(row=>row.alias===g.id).map(row=>row.label)
  return extra.length ? {...g, aliases:[...new Set([...g.aliases,...extra])]} : g
}
const additions = expansion.filter(g=>g.parent===null).map(g=>({...g,children:[]}))
const order = ['electronic','hip-hop','jazz','rock','reggae-dub','classical','pop','metal','rnb-soul',
  'blues','folk','latin','punk','country','african','south-asian',...additions.map(g=>g.id)]
export const families: Family[] = [...data.flatMap(d=>d.genres), ...additions].map(g=>({
  ...withSynonyms(g), children:[...g.children, ...(g.id==='electronic'?extra.children:[]), ...allProfiles.filter(e=>e.parent===g.id)].map(withSynonyms)
})).sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))
export const subgenres = families.flatMap(f=>f.children)
export const genres: Genre[] = [...families,...subgenres]
export const byId = new Map(genres.map(g=>[g.id,g]))
export function familyOf(id:string) {
  return families.find(f=>f.id===id || f.children.some(c=>c.id===id))!
}
const resources: Resource[] = [
  ...pilot, ...data.flatMap(d=>d.links), ...extra.links,
  ...electronicStudio, ...electronicResearch, ...electronicCommunity, ...electronicEngineering, ...forums,
  ...community, ...practice, ...studies, ...performances, ...discussions,
  ...engineering, ...form, ...innovations, ...papers, ...discographies,
  ...styleStudies, ...sessions, ...creative, ...scenes, ...keys, ...strings, ...rigs, ...examples,
  ...arrangements, ...danceRigs, ...plugins, ...modelled, ...clubRiders, ...stagePlans, ...touring,
  ...newPerformances, ...newStudies, ...newWriting, ...newSessions, ...newScenes, ...newRigs, ...newSynths, ...newDesign,
  ...newComposition, ...newInnovation,
  ...guideLive, ...guideComposition, ...guideHistory, ...guidePapers, ...guideStudies, ...guideSessions,
  ...guideCommunity, ...guideArchives, ...guideInstruments, ...guidePatches, ...guideRigs,
  ...liveRouting, ...wiring, ...timbres, ...connections, ...workbench, ...projects, ...techniques, ...shared
]
// Cross-index existing destinations without duplicating search or bookmark records.
const indexed = new Map(resources.map(item=>[item.id,item]))
for (const tag of [...creativeTags, ...sceneTags, ...guideTags]) {
  const entry = indexed.get(tag.id)
  if (!entry) throw Error('Unknown resource in topic index: '+tag.id)
  indexed.set(tag.id, {...entry,
    topics: [...new Set([...entry.topics,...tag.topics])],
    genres: [...new Set([...entry.genres,...tag.genres])]
  })
}
export const links = resources.map(item=>indexed.get(item.id)!)
export const isFamily = (id:string) => families.some(f=>f.id===id)
export const familyKey = (id:string) => familyOf(id).id
export const labelOf = (id:string) => byId.get(id)!.name
export const colors = ['#62dac0','#ff583a','#f0c04b','#bfa1ed','#bada6c','#ff9260','#f297b1','#b7c8e4']
export const tintOf = (id:string) => colors[order.indexOf(familyKey(id)) % colors.length]

const cross = [
  ...allProfiles.flatMap(g=>g.related.map(id=>[g.id,id])),
  ['dub-techno','dub','techno','deep-house'],['drum-and-bass','jungle','breakbeat'],
  ['dubstep','uk-garage','grime'], ['jazz-rap','jazz-fusion','instrumental-hip-hop'],
  ['bossa-nova','jazz'], ['amapiano','house','african','afro-house'], ['synth-pop','electro','dream-pop'],
  ['techno','minimal-techno','hard-techno','hardgroove'],['house','tech-house','deep-house','acid-house','afro-house'],
  ['romanian-minimal','minimal-techno','tech-house','deep-house'],['trance','psytrance','goa-trance'],
  ['hardstyle','hardtek','hard-techno'],['footwork','jungle','breakbeat'],['shoegaze','dream-pop','indie-rock'],
  ['bluegrass','old-time','irish-traditional'],['folk','country'],['grunge','garage-rock','hardcore-punk'],
  ['swing','western-swing','bebop'],['bebop','modal-jazz','free-jazz'],['ska','rocksteady','reggae'],
  ['dub','roots-reggae','reggae','dancehall'],['jazz-rap','boom-bap','lo-fi-hip-hop'],
  ['funk','afrobeat','jazz-fusion'],['bluegrass','old-time','country'],['g-funk','funk'],
  ['rock','blues','punk'],['reggaeton','dancehall'],['romanian-folk','bulgarian-folk'],
  ['ambient','classical-minimalism'],['pop-punk','punk','rock'],['hip-hop','rnb-soul']
]
export const related = (id:string) => [...new Set(cross.filter(group=>group.includes(id)).flat())]
  .filter(key=>key!==id && byId.has(key))

export function scopeFor(link:Resource,id:string) {
  if(!link.genres.length) return 'Shared reference'
  if(link.genres.includes(id)) return labelOf(id)
  const family = familyOf(id)
  if(family.id === id) return labelOf(link.genres.find(key=>familyKey(key)===id)!)
  return labelOf(family.id)
}
export function forGenre(id:string):Resource[] {
  const parent = familyOf(id)
  const direct:Resource[] = [], broader:Resource[] = [], common:Resource[] = []
  for (const link of links) {
    if (link.genres.includes(id)) direct.push(link)
    else if (!link.genres.length) common.push(link)
    else if (parent.id === id && link.genres.some(key=>familyKey(key)===id)) broader.push(link)
    else if(link.genres.includes(parent.id) && link.genres.every(isFamily)) broader.push(link)
  }
  return [...direct,...broader,...common]
}
export const sectionLinks = (section:Section) => links.filter(link=>link.topics.some(t=>t in sections[section].topics))
export function validate() {
  const unique = (keys:string[]) => {
    const seen = new Set<string>()
    for(const key of keys) {
      if(seen.has(key)) throw Error('Duplicate catalog key: '+key)
      seen.add(key)
    }
  }
  unique(genres.map(g=>g.id))
  unique(links.map(l=>l.id))
  unique(links.map(l=>{
    const url = new URL(l.url)
    if(url.pathname.toLowerCase().endsWith('.pdf')) url.hash=''
    if(url.hostname==='www.youtube.com'&&url.searchParams.has('v')) return 'youtube:'+url.searchParams.get('v')
    return url.href
  }))
  for (const g of genres) {
    if (!/^[a-z0-9-]+$/.test(g.id) || !g.intro || !g.name || !Array.isArray(g.aliases)) throw Error('Invalid style: '+g.id)
    if (!isFamily(g.id) && !links.some(l=>l.genres.includes(g.id))) throw Error('Missing direct source: '+g.id)
    const covered = new Set(forGenre(g.id).flatMap(l=>l.topics))
    for (const t in topicNames) if (!covered.has(t)) throw Error(g.id+' missing '+t)
  }
  for(const l of links) {
    if(!/^https?:/.test(l.url)||!l.title||!l.source||!l.note||!l.id||!l.topics.length||
       l.genres.some(id=>!byId.has(id))||l.topics.some(t=>!Object.hasOwn(topicNames,t))) throw Error('Invalid link: '+l.id)
  }
  for(const key in cabinets) if(links.filter(l=>l.type===key).length!==10) throw Error('Missing cabinet plans: '+key)
}
validate()
