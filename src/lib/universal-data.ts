import {countries} from './countries.ts'
import {cities,crews,recordings} from './romania.ts'
import {worldTracks} from './world.ts'
import {fullIndex} from './genre-index.ts'
import {musicFor,platform,shelfKeys} from './music.ts'
import {references} from './science.ts'
import {stories} from './news.ts'
import {science} from './soundnews.ts'
import {storyCountries} from './news-regions.ts'
import {partition,type Manifest,type SearchRow} from './universal-search.ts'

interface Entry{
  title:string;source:string;url:string;id:string;text:string;styles?:string[]
  marketCountry?:string;destinations?:string[];unchecked?:boolean;preview?:SearchRow['preview']
}

// Share the catalog source with saved resources without delivering every
// listening credit or the entire bookmarks index on the first keystroke.
export function makeSearch(entries:Entry[],base:string){
  const rows:SearchRow[]=[]
  const countryIndex=new Map(countries.map(c=>[c.code,c]))
  const styles=new Map(countries.map(c=>[c.code,new Set(c.ids)]))
  const artistCounts=new Map<string,Map<string,number>>()
  const tracks=new Set<string>()
  function addTrack(artist:string,title:string,url:string,members:string[],code?:string,genres?:string[]){
    const service=platform(url)
    if(!service)return
    const location=code?countryIndex.get(code)?.name:undefined
    if(code){
      for(const genre of genres??[])styles.get(code)?.add(genre)
      const counts=artistCounts.get(code)??new Map<string,number>()
      for(const name of new Set(members))counts.set(name,(counts.get(name)??0)+1)
      artistCounts.set(code,counts)
    }
    const names=[...new Set([artist,...members])]
    rows.push({section:'Recordings',url,title,source:[artist,location,service].filter(Boolean).join(' · '),
      keywords:names.join(' '),countries:code?[code]:[]})
    tracks.add(url)
  }
  for(const t of recordings)addTrack(t.artist,t.title,t.url,t.people,'RO',[t.genre])
  for(const t of worldTracks)addTrack(t.artist,t.title,t.url,[t.member],t.code,t.genres)
  for(const [code,counts] of artistCounts){
    const c=countryIndex.get(code)!
    for(const [name,n] of counts){
      rows.push({section:'Artists',title:name,source:c.name+' · '+n+(n===1?' recording':' recordings'),
        url:base+c.route+'?artist='+encodeURIComponent(name)+'#recordings',countries:[code]})
    }
  }
  // Include editorial tracks with no verified country association only in World.
  for(const {id} of fullIndex){
    for(const key of shelfKeys){
      for(const {artist,title,direct} of musicFor(id)[key]){
        if(title&&direct&&!tracks.has(direct.url))addTrack(artist,title,direct.url,[])
      }
    }
  }

  const research=new Map<string,SearchRow>()
  for(const r of references){
    const item=research.get(r.url)??{section:'Research',title:r.title,url:r.url,source:r.source,styles:[],keywords:r.note}
    if(!item.styles!.includes(r.genre))item.styles!.push(r.genre)
    research.set(r.url,item)
  }
  for(const entry of entries){
    if(entry.unchecked)continue
    const {id,title,url,source,text,preview,styles:target}=entry
    const found=research.get(url)
    const row:SearchRow={id,title,url,source,keywords:text,preview,section:'Resources'}
    if(id.startsWith('style-')){
      row.section='Genres'
      row.styles=[id.slice(6)]
    }else if(id.startsWith('country-')){
      row.section='Countries'
      row.countries=[id==='country-romania'?'RO':id.slice(8).toUpperCase()]
      if(id==='country-romania')row.keywords=[...cities,...crews.map(c=>c.name)].join(' ')
    }else if(id.startsWith('tool-')||id==='free-tools'){
      row.section='Free Tools'
    }else if(entry.marketCountry){
      row.section='Market'
      row.countries=entry.marketCountry==='*'?entry.destinations:[entry.marketCountry]
    }else if(found){
      found.preview=preview
      found.keywords=text
      continue
    }else if(target?.length)row.styles=target
    rows.push(row)
  }
  for(const item of research.values()){
    item.keywords=[item.keywords,...item.styles!].join(' ')
    rows.push(item)
  }
  const news=new Set<string>()
  for(const s of [...science,...stories]){
    if(news.has(s.url)||!/^https?:\/\//.test(s.url))continue
    news.add(s.url)
    rows.push({section:'News',title:s.title,source:s.source,url:s.url,countries:storyCountries(s)})
  }
  const {prefixes,shards}=partition(rows)
  const manifest:Manifest={prefixes,countries:countries.map(c=>[c.code,c.name,[...styles.get(c.code)!]])}
  return {manifest,shards}
}
