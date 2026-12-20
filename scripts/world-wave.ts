// Build reviewable international leads from the site's existing editorial picks.
// This runs offline, after --verify-links. Never infer origin from a label or a tag.
import {readFileSync,writeFileSync} from 'node:fs'
import {cache,candidates,same,outsideSelection,type Candidate} from './world-collect.ts'
import {identify} from './world-import.ts'
import {read} from './world-collect.ts'
import {countries} from '../src/lib/countries.ts'
import {productionPack,nonRecording} from './romania-bandcamp.ts'
import {recordings} from '../src/lib/romania.ts'

const places=new Map(countries.map(c=>[c.name,c.code]))
for(const [code,names] of Object.entries({
  NL:'The Netherlands',GB:'UK|England|Scotland|Wales|Northern Ireland',TR:'Turkey|Türkiye',KR:'Republic of Korea|South Korea',
  US:'United States of America|Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|District of Columbia|Florida|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Virginia|Washington|West Virginia|Wisconsin|Wyoming',
  CA:'Alberta|British Columbia|Manitoba|New Brunswick|Newfoundland and Labrador|Northwest Territories|Nova Scotia|Nunavut|Ontario|Prince Edward Island|Quebec|Québec|Saskatchewan|Yukon',
  AU:'New South Wales|Queensland|South Australia|Tasmania|Victoria|Western Australia|Australian Capital Territory',
  CZ:'Czech Republic',TW:'Taiwan',HK:'Hong Kong',MO:'Macau',CI:"Côte d’Ivoire",RU:'Russian Federation'
}))for(const name of names.split('|'))places.set(name,code)
export function sceneCode(location:string){
  const area=location.split(', ').at(-1)!
  if(area==='Georgia')return /^(Atlanta|Savannah|Athens|Decatur|Macon|Augusta|Poulan), Georgia$/.test(location)?'US':undefined
  return places.get(area)
}
if(import.meta.main){
  const pages=cache()
  const frozen:{id:string,scene:{artist:string,title:string,url?:string}[]}[]=JSON.parse(readFileSync('tmp/world-1543.json','utf8'))
  const ro=new Set(recordings.map(t=>t.url))
  const picks=[],held=[],local=new Map<string,Candidate>()
  const existing=new Map(candidates().filter(p=>!('selected' in p)).map(p=>[p.host,p]))
  for(const g of frozen)for(const t of g.scene){
    if(!t.url||ro.has(t.url)||!t.url.includes('.bandcamp.com/track/'))continue
    const m=pages.get(t.url)
    if(!m||!('tracks' in m))continue
    const host=new URL(t.url).hostname.split('.')[0],owner=m.owner??''
    const row=m.tracks.find(r=>r.url===t.url)
    const code=sceneCode(m.location)
    const already=existing.get(host)
    if(!same(owner,t.artist)||!same(m.artist,t.artist)||!row||!same(row.artist??m.artist,t.artist)||
      !code||code==='RO'||(already&&already.code!==code)||outsideSelection.has(t.artist)||
      nonRecording(t.url,row.title)||productionPack(t.url,m)||m.date>new Date().toISOString().slice(0,10)||
      !same(row.title,t.title)&&!same(row.title,t.artist+' - '+t.title)){
      held.push({...t,genre:g.id,owner,location:m.location,byline:row?.artist,titleOnPage:row?.title})
      continue
    }
    const artist=already&&same(already.artist,t.artist)?already.artist:t.artist
    const note='The Bandcamp profile for '+artist+' lists '+m.location+' on the release page for “'+t.title+'”.'
    const profile={code,artist,source:t.url,note}
    picks.push({...profile,member:artist,genre:g.id,title:t.title,url:t.url,date:m.date,dateType:m.dateType,image:m.image,album:m.album})
    if(!already&&!local.has(host))local.set(host,{...profile,host,selected:true})
  }
  // A local artist may be one of several musicians on a particular track.
  // Keep the full credit and attach the editorial genre only to that URL.
  for(const p of read<Candidate>('wave-more')){
    const url=p.source!
    const m=pages.get(url)
    if(!m||!('tracks' in m)||m.date>new Date().toISOString().slice(0,10))continue
    const row=m.tracks.find(t=>t.url===url)
    const credit=row&&identify(p,m,row)
    if(!credit)continue
    for(const g of frozen.filter(g=>g.scene.some(t=>t.url===url))){
      picks.push({code:p.code,member:p.artist,...credit,genre:g.id,url,source:url,note:p.note!,
        date:m.date,dateType:m.dateType,image:m.image,album:m.album})
    }
  }
  writeFileSync('tmp/world-wave-review.json',JSON.stringify(held,null,2))
  console.log(local.size,'additional catalogs,',picks.length,'selections,',new Set(picks.map(t=>t.genre)).size,'styles,',new Set(picks.map(t=>t.code)).size,'countries,',held.length,'held')
  if(process.argv.includes('--write')){
    writeFileSync('src/data/world-wave-picks.json',JSON.stringify(picks,null,2)+'\n')
    writeFileSync('src/data/world-wave-local.json',JSON.stringify([...local.values()],null,2)+'\n')
  }
}
