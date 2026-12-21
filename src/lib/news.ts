import snapshot from '../data/news.json' with { type:'json' }
import { feeds, desks } from './feeds.ts'
import { familyKey, byId, families } from './catalog.ts'
export const channels = feeds.map(feed=>({empty:false, ...feed, ...snapshot.channels.find(c=>c.source===feed.source)}))
export const lastChecked = channels.map(c=>c.checked || '').sort().at(-1)
export const displayDate = (stamp:string) => new Date(stamp).toLocaleDateString('en-GB',{day:'numeric', month:'short',year:'numeric',timeZone:'UTC'})
export const timestamp = (stamp:string) => displayDate(stamp)+' · '+stamp.slice(11,16)+' UTC'
const seen = new Set<string>()
export const stories = channels.flatMap(feed=>(feed.items??[]).map(item=>({
  ...item, source:feed.source, desk:feed.desk, family:feed.family, section:desks[feed.desk]
}))).filter(s=> Date.now()-Date.parse(s.date) < 100*86400000)
.filter(s=>s.source!=='arXiv · Sound preprints' || /music|song|instrument|timbre|audio effects|melod|piano|guitar|drum|rhythm|singing|reverb|synthesizer|chord|dub techno|orchestr|seeing sound/i.test(s.title))
.sort((a,b)=>b.date.localeCompare(a.date)).filter(s=>{
  if(seen.has(s.url)) return false
  seen.add(s.url)
  return true
})
const words = (value:string) => ' '+value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()+' '
const headlines=stories.map(item=>({item,text:words(item.title)}))
export function styleNews(label:string) {
  const name=words(label)
  return headlines.filter(s=>s.text.includes(name)).map(s=>s.item)
}
export function updates(id:string) {
  const family = familyKey(id)
  const matching = styleNews(byId.get(id)!.name)
  const general = stories.filter(s=>s.family===family && !matching.includes(s))
  return [...matching,...general].sort((a,b)=>b.date.localeCompare(a.date))
}
for (const family of families) {
  if(!feeds.some(feed=>feed.family===family.id)) throw new Error('No publication for '+family.name)
}
