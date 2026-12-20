import gear from '../data/market-gear.json' with {type:'json'}
import spaces from '../data/market-spaces.json' with {type:'json'}
import africa from '../data/market-africa.json' with {type:'json'}
import americas from '../data/market-americas.json' with {type:'json'}
import asia from '../data/market-asia-pacific.json' with {type:'json'}
import europe from '../data/market-europe.json' with {type:'json'}
import production from '../data/market-production.json' with {type:'json'}
import software from '../data/market-software.json' with {type:'json'}
import directories from '../data/market-directories.json' with {type:'json'}
import islands from '../data/market-islands.json' with {type:'json'}
import venues from '../data/market-world-venues.json' with {type:'json'}
import rooms from '../data/market-europe-rooms.json' with {type:'json'}
import djay from '../data/market-djay.json' with {type:'json'}
import recordings from '../data/market-field-recordings.json' with {type:'json'}
import regional from '../data/market-regional-rooms.json' with {type:'json'}
import components from '../data/market-components.json' with {type:'json'}
import studios from '../data/market-studios.json' with {type:'json'}
import regionalGear from '../data/market-regional-gear.json' with {type:'json'}
import {countryName} from './visitor.ts'

export const categories:Record<string,string>={
  instruments:'Instruments & synths',studio:'Studio gear',dj:'DJ gear & software',live:'Live sound',
  parts:'Parts & cables',records:'Records',software:'Software',recording:'Recording studios',
  rehearsal:'Rehearsal rooms',venues:'Venues',services:'Music services'
}
export const kinds:Record<string,string>={
  new:'New gear',used:'Second-hand',rental:'Rent or book',exchange:'Trade',digital:'Digital',service:'Hire a professional',directory:'Store directory'
}
type Listing={name:string;category:string;also?:string[];kind:string;country:string;city?:string;url:string;description:string;related?:boolean}
function listing(row:Listing){
  const place=row.country==='*'?'International':[row.city,countryName(row.country)].filter(Boolean).join(', ')
  const location=row.related?'Related to '+place+' · External source':place
  const id='market-'+encodeURIComponent(row.url)
  const tags=[row.category,...row.also??[]]
  const source=row.url.includes('#:~:text=')||row.url.includes('numark.com/distributors#')?'Distributor directory':
    row.url.includes('www.cvent.com/')?'Venue directory':undefined
  return {...row,location,id,tags,source,categoryName:tags.map(k=>categories[k]).join(' · '),kindName:kinds[row.kind]}
}
// Interleave providers so a multi-country catalog never takes over the first page.
const rows:Listing[]=[...gear,...spaces,...africa,...americas,...asia,...europe,...production,...directories,...software,
  ...islands,...venues,...rooms,...djay,...regional,...components,...studios,
  ...regionalGear,...recordings.map(r=>({...r,related:true}))]
const hosts=new Map<string,number>()
export const market=rows.map(listing).sort((a,b)=>a.name.localeCompare(b.name,'en')).map(row=>{
  const host=new URL(row.url).hostname.replace(/^www\./,'').replace(/^muziker\..+$/,'muziker')
  const rank=hosts.get(host)??0
  hosts.set(host,rank+1)
  return {...row,rank}
}).sort((a,b)=>a.rank-b.rank)
export const marketByCountry=Object.groupBy(market,m=>m.country)
