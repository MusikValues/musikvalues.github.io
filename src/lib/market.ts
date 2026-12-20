import gear from '../data/market-gear.json' with {type:'json'}
import spaces from '../data/market-spaces.json' with {type:'json'}
import {countryName} from './visitor.ts'

export const categories:Record<string,string>={
  instruments:'Instruments & synths',studio:'Studio gear',dj:'DJ equipment',live:'Live sound',
  parts:'Parts & cables',records:'Records',software:'Software',recording:'Recording studios',
  rehearsal:'Rehearsal rooms',venues:'Venues',services:'Music services'
}
export const kinds:Record<string,string>={
  new:'New gear',used:'Second-hand',rental:'Rent or book',exchange:'Trade',digital:'Digital',service:'Hire a professional'
}
type Listing={name:string;category:string;kind:string;country:string;city?:string;url:string;description:string}
function listing(row:Listing){
  const location=row.country==='*'?'International':[row.city,countryName(row.country)].filter(Boolean).join(', ')
  const id='market-'+encodeURIComponent(row.url)
  return {...row,location,id,categoryName:categories[row.category],kindName:kinds[row.kind]}
}
export const market=[...gear,...spaces].map(listing)
  .sort((a,b)=>a.name.localeCompare(b.name,'en'))
