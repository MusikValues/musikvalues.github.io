// Earlier editorial checks saved individual playable Bandcamp tracks, without
// an album date or unavailable positions. Keep the parent release in the queue.
import {writeFileSync} from 'node:fs'
import {albums} from './album-tracks.ts'
import {cache,candidates,listingFor,origin,ownedList,outsideSelection} from './world-collect.ts'
import {genresFor,identify} from './world-import.ts'
import {productionPack} from './romania-bandcamp.ts'
import {combineTracks,type WorldTrack} from '../src/lib/world-archive.ts'
const pages=cache()
const sources=new Map(candidates().filter(p=>!p.release&&!outsideSelection.has(p.artist)).map(p=>[origin(p.host),p]))
const picks:WorldTrack[]=[]
for(const [url,album] of albums()){
  if(!album?.artist||!album.image||pages.has(url))continue
  const p=sources.get(new URL(url).origin)
  if(!p)continue
  const listing=listingFor(p,pages)
  if(!ownedList(p,listing)||!listing.releases.includes(url))continue
  for(const sample of album.tracks){
    const m=pages.get(sample.url)
    if(!m||!('tracks' in m)||m.image!==album.image||m.artist!==album.artist||m.date>new Date().toISOString().slice(0,10))continue
    const song=m.tracks.find(t=>t.url===sample.url)
    if(!song||!identify(p,m,song)||productionPack(url,m))continue
    const genres=genresFor(m.tags,p)
    if(!genres.length)continue
    for(const track of album.tracks){
      if(pages.has(track.url)||!track.duration||!track.url.startsWith(origin(p.host)+'/track/'))continue
      const credit=identify(p,m,{...track,artist:track.artist||album.artist})
      if(!credit)continue
      picks.push({code:p.code,member:p.artist,...credit,source:url,genres,url:track.url,image:album.image})
    }
    break
  }
}
const rows=combineTracks(picks)
console.log(rows.length,'additional playable tracks on',new Set(rows.map(t=>t.source)).size,'partially checked albums')
if(process.argv.includes('--write'))writeFileSync('src/data/world-cached-cuts.json',JSON.stringify(rows,null,2)+'\n')
