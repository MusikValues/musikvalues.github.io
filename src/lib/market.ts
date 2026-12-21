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
import localVenues from '../data/market-local-venues.json' with {type:'json'}
import venueEvidence from '../data/venue-audit.json' with {type:'json'}
import audio from '../data/market-audio-distributors.json' with {type:'json'}
import equipment from '../data/market-hardware-expansion.json' with {type:'json'}
import records from '../data/market-records-expansion.json' with {type:'json'}
import roomExpansion from '../data/market-room-expansion.json' with {type:'json'}
import productionExpansion from '../data/market-production-expansion.json' with {type:'json'}
import sound from '../data/market-sound-expansion.json' with {type:'json'}
import delivery from '../data/market-delivery.json' with {type:'json'}
import parts from '../data/market-more-parts.json' with {type:'json'}
import islandStudios from '../data/market-island-studios.json' with {type:'json'}
import extra from '../data/market-additional-sources.json' with {type:'json'}
import venuesA from '../data/market-venue-alternatives-a.json' with {type:'json'}
import venuesB from '../data/market-venue-alternatives-b.json' with {type:'json'}
import venuesC from '../data/market-venue-alternatives-c.json' with {type:'json'}
import venuesD from '../data/market-venue-alternatives-d.json' with {type:'json'}
import localSources from '../data/market-local-round2.json' with {type:'json'}
import localEquipment from '../data/market-equipment-round2.json' with {type:'json'}
import localRooms from '../data/market-rooms-round2.json' with {type:'json'}
import localArtists from '../data/market-artists-round2.json' with {type:'json'}
import regionalApps from '../data/market-regional-apps.json' with {type:'json'}
import africaRooms from '../data/market-rooms-africa.json' with {type:'json'}
import americasRooms from '../data/market-rooms-americas.json' with {type:'json'}
import eurasiaRooms from '../data/market-rooms-eurasia.json' with {type:'json'}
import pacificRooms from '../data/market-rooms-pacific.json' with {type:'json'}
import moreGear from '../data/market-more-gear.json' with {type:'json'}
import moreRecords from '../data/market-more-records.json' with {type:'json'}
import moreRecording from '../data/market-more-recording.json' with {type:'json'}
import moreRehearsal from '../data/market-more-rehearsal.json' with {type:'json'}
import {countryName} from './visitor.ts'

export const categories:Record<string,string>={
  instruments:'Instruments & synths',studio:'Studio gear',dj:'DJ gear & software',live:'Live sound',
  parts:'Parts & cables',records:'Records & field recordings',software:'Software',recording:'Studios & recording services',
  rehearsal:'Rehearsal rooms & groups',venues:'Venues',services:'Music services'
}
export const kinds:Record<string,string>={
  new:'New gear',used:'Second-hand',rental:'Rent or book',exchange:'Trade',digital:'Digital',service:'Hire a professional',
  programme:'Student & community access',remote:'Remote session',location:'Location recording',
  field:'Field recording',restricted:'Restricted access',directory:'Directory'
}
export const venueAudit=new Map(venueEvidence.map(v=>[v.url,v]))
type Listing={name:string;category:string;also?:string[];kind:string;country:string;city?:string;url:string;description:string;related?:boolean;countries?:string[];deliveryUrl?:string;imported?:boolean;evidence?:{label:string;url:string}}
function listing(row:Listing){
  const place=row.country==='*'?'International':[row.city,countryName(row.country)].filter(Boolean).join(', ')
  const location=row.related?'Related to '+place+' · External source':place
  // Keep the original bookmark ID after the Pan House site moved.
  const key=row.url==='https://angelharpsgrenada.com/index.php?option=com_sppagebuilder&view=page&id=77&Itemid=2143'
    ?'https://angelharpsgrenada.com/about-us/pan-house-project':row.url
  const id='market-'+encodeURIComponent(key)
  const tags=[row.category,...row.also??[]]
  const audit=venueAudit.get(row.url)
  const source=row.imported?'Imported product · Regional storefront':
    row.kind==='location'?'On-location service · Check travel and access':
    row.kind==='digital'&&row.category==='instruments'?'Virtual instrument':
    audit?.status==='index'?'Venue directory · Listings unconfirmed':
    audit?.status==='guide'?'Planning guide':audit?'Venue directory · Listings found':
    row.url.includes('#:~:text=')||row.url.includes('numark.com/distributors#')?'Distributor directory':undefined
  return {...row,location,id,tags,source,audit,categoryName:tags.map(k=>categories[k]).join(' · '),kindName:kinds[row.kind]}
}
// Interleave providers so a multi-country catalog never takes over the first page.
const rows:Listing[]=[...gear,...spaces,...africa,...americas,...asia,...europe,...production,...directories,...software,
  ...islands,...venues,...rooms,...djay,...regional,...components,...studios,
  ...regionalGear,...localVenues,...audio,...equipment,...records,...roomExpansion,...productionExpansion,...sound,...parts,...islandStudios,
  ...extra,...venuesA,...venuesB,...venuesC,...venuesD,
  ...localSources,...localEquipment,...localRooms,...localArtists,...regionalApps,
  ...africaRooms,...americasRooms,...eurasiaRooms,...pacificRooms,
  ...moreGear,...moreRecords,...moreRecording,...moreRehearsal,
  ...delivery.map(r=>({...r,country:'*'})),...recordings.map(r=>({...r,related:true}))]
const hosts=new Map<string,number>()
// Keep failed checks in the audit without sending people to empty results.
export const excludedVenues=rows.filter(row=>{
  const status=venueAudit.get(row.url)?.status
  return status==='empty'||status==='unconfirmed'
})
const excluded=new Set(excludedVenues)
export const market=rows.filter(row=>!excluded.has(row)).map(listing).sort((a,b)=>a.name.localeCompare(b.name,'en')).map(row=>{
  const host=new URL(row.url).hostname.replace(/^www\./,'').replace(/^muziker\..+$/,'muziker')
  const rank=hosts.get(host)??0
  hosts.set(host,rank+1)
  return {...row,rank}
}).sort((a,b)=>Number(a.audit?.status==='index')-Number(b.audit?.status==='index')||a.rank-b.rank)
export const marketByCountry=Object.groupBy(market,m=>m.country)
