import {links} from './catalog.ts'
import {freeTools} from './free-tools.ts'
import {collectionEntries} from './collections.ts'
import {market} from './market.ts'
import {references} from './science.ts'
import {timelineStories} from './timeline.ts'
import {editorial,profileSources} from './style-sources.ts'
import {instrumentLibrary} from './listening.ts'
import {linkKey,type Source} from './source-status.ts'

const groups:Source[][]=[
  freeTools.map(c=>({area:'Free Tools',title:c.title,url:c.url})),
  collectionEntries.map(c=>({area:'Collections',title:c.title,url:c.url})),
  timelineStories.map(s=>({area:'Timeline',title:s.title,url:s.url})),
  editorial.map(c=>({area:'Style guides',title:c.title,url:c.url})),
  profileSources,
  instrumentLibrary.map(g=>({area:'Instrument guides',title:g.title,url:g.url})),
  links.map(c=>({area:'Guides',title:c.title,url:c.url})),
  references.map(c=>({area:'Research',title:c.title,url:c.url})),
  market.map(c=>({area:'Market',title:c.name,url:c.url}))
]
// Interleave sections so a long tail of one topic cannot dominate the initial runs.
const byURL=new Map<string,Source>()
for(let i=0;i<Math.max(...groups.map(group=>group.length));i++){
  for(const g of groups){
    const row=g[i]
    if(row&&!byURL.has(linkKey(row.url)))byURL.set(linkKey(row.url),row)
  }
}
export const sources=[...byURL.values()]
