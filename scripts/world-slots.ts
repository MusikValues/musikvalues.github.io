import found from '../src/data/world-found-666.json' with {type:'json'}
import pressings from '../src/data/world-pressings.json' with {type:'json'}
import original from '../src/data/world-alternates.json' with {type:'json'}
import topic from '../src/data/world-topic-links.json' with {type:'json'}
type Replacement={position:number;artist:string;title:string;url:string;page:string;displayArtist?:string;displayTitle?:string}
// Give the distributor's recording priority when an independently checked
// listener upload also exists for the same position.
export const alternatives:Replacement[]=[...original,...topic,...found,...pressings]

type Slot={position:number;artist?:string;title:string}

// Position alone is unsafe when an artist reorders an album or replaces a master.
export function matchSlot<T extends Slot&{page:string}>(links:T[],url:string,row:Slot){
  return links.find(t=>t.page===url&&t.position===row.position&&t.artist===row.artist&&t.title===row.title)
}

export function foreignTrack(url:string,row:Slot){
  if(url==='https://drudkh.bandcamp.com/album/dark-star-on-the-right-horn-of-the-crescent-moon')return row.artist==='Blood of Kingu'
  if(!row.artist||row.artist.startsWith('Toxkäpp'))return false
  if(url==='https://toxkapp.bandcamp.com/album/ska-libre-international-compilation-part-1')return row.position!==9
  return url==='https://toxkapp.bandcamp.com/album/from-new-york-to-luxembourg'&&(row.position<7||row.position>9)
}
