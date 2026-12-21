import {artistQuery} from './artist-search.ts'

export const sections=['Artists','Recordings','Genres','Countries','Free Tools','Research','News','Market','Resources'] as const
export type Section=typeof sections[number]
export interface SearchRow{
  section:Section
  title:string
  source:string
  url:string
  id?:string
  keywords?:string
  // An absent country restriction means a shared resource. [] is World only.
  countries?:string[]
  styles?:string[]
  preview?:{photo?:string;icon?:string}
}
export interface Manifest{
  prefixes:Record<string,[shard:string,size:number]>
  countries:[code:string,name:string,styles:string[]][]
}
export function normalize(value:string){
  return value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'')
    .replaceAll('ø','o').replaceAll('ł','l').replaceAll('ß','ss').replaceAll('đ','d')
    .replaceAll('œ','oe').replaceAll('æ','ae').replace(/[’']/g,'')
    .replace(/[^\p{L}\p{N}+#]+/gu,' ').trim()
}
export const terms=(query:string)=>normalize(artistQuery(query)).split(' ').filter(Boolean)
const prefix=(token:string)=>Array.from(token).slice(0,3).join('')
// Country and platform are display metadata for tracks. Repeating every
// Bandcamp record in the "ba" file would defeat lazy loading.
const searchable=(r:SearchRow)=>normalize([r.title,r.section==='Recordings'?'':r.source,r.keywords].join(' '))

// A prefix has one owner. Sparse prefixes share a file. A multi-word query
// needs just the rarest prefix's file because every result contains every term.
export function partition(rows:SearchRow[]){
  const postings=new Map<string,SearchRow[]>()
  for(const row of rows){
    const keys=new Set(searchable(row).split(' ').filter(Boolean).map(prefix))
    for(const key of keys){
      if(!postings.has(key))postings.set(key,[])
      postings.get(key)!.push(row)
    }
  }
  const prefixes:Manifest['prefixes']=Object.create(null)
  const shards=new Map<string,Set<SearchRow>>()
  let current=new Set<SearchRow>()
  for(const [key,list] of [...postings].sort((a,b)=>b[1].length-a[1].length)){
    if(!current.size||current.size+list.length>1200){
      current=new Set()
      shards.set('records-'+shards.size,current)
    }
    prefixes[key]=['records-'+(shards.size-1),list.length]
    for(const row of list)current.add(row)
  }
  return {prefixes,shards}
}
export function shardFor(words:string[],prefixes:Manifest['prefixes']){
  let best:[string,number]|undefined
  for(const word of words){
    const entry=prefixes[prefix(word)]
    if(!entry)return
    if(!best||entry[1]<best[1])best=entry
  }
  return best?.[0]
}
export function matchRows(rows:SearchRow[],words:string[],country?:Manifest['countries'][number]){
  const groups=new Map<Section,SearchRow[]>()
  const query=words.join(' ')
  if(!query)return groups
  const local=new Set(country?.[2])
  const filters=words.map(word=>Array.from(word).length<3
    ?(token:string)=>word===token
    :(token:string)=>token.startsWith(word))
  const matches:{row:SearchRow;score:number}[]=[]
  for(const row of rows){
    if(country){
      if(row.countries&&!row.countries.includes(country[0]))continue
      if(row.styles&&!row.styles.some(id=>local.has(id)))continue
    }
    const tokens=searchable(row).split(' ')
    if(!filters.every(match=>tokens.some(match)))continue
    const name=normalize(row.title)
    const score=name===query?0:name.startsWith(query)?1:(' '+name).includes(' '+query)?2:
      words.every(word=>name.includes(word))?3:4
    matches.push({row,score})
  }
  const seen=new Set<string>()
  for(const {row} of matches.sort((a,b)=>a.score-b.score||sections.indexOf(a.row.section)-sections.indexOf(b.row.section))){
    const key=row.section+'|'+row.url
    if(seen.has(key))continue
    seen.add(key)
    if(!groups.has(row.section))groups.set(row.section,[])
    groups.get(row.section)!.push(row)
  }
  return groups
}
