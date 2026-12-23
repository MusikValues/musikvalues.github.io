import type {DatedTrack,Story,historyPassages} from './timeline.ts'

export type TimelineStyle={id:string;name:string;family:string;aliases:string[]}
export type TimelineData={
  profiles:typeof historyPassages
  stories:Story[]
  publications:Story[]
  releases:DatedTrack[]
  styles:TimelineStyle[]
  groups:Record<string,string>
}
export const eras=[
  ['early','Before 1500',1,1499],['1500','1500–1799',1500,1799],['1800','1800–1899',1800,1899],
  ['1900','1900–1949',1900,1949],['1950','1950–1969',1950,1969],['1970','1970s',1970,1979],
  ['1980','1980s',1980,1989],['1990','1990s',1990,1999],['2000','2000s',2000,2009],
  ['2010','2010s',2010,2019],['2020','2020s',2020,2029]
] as const
export const kinds={story:'Stories & performances',history:'History passages',release:'Release examples',paper:'Research publications'}
type Kind=keyof typeof kinds
type Range={start:number;end:number}
export type Moment=Range&Story&{kind:Kind;code?:string;search:string}
export type Filter={genre:string;family:string;kind:string;query:string}

const norm=(s:string)=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9\p{L}]+/gu,' ').trim()
export function timeSpan(label:string):Range{
  const centuries=/centur/i.test(label)
  const digits=label.match(/\d+/g)!
  const first=Number(digits[0])
  const last=Number(digits.at(-1))
  const start=centuries?(first-1)*100+1:first
  const end=/present|today/i.test(label)?new Date().getFullYear()
    :centuries?last*100:last+(/s$/i.test(label)?9:0)
  return {start,end:Math.max(start,end)}
}
export function inEra(row:Range,era:string){
  const range=eras.find(r=>r[0]===era)
  return !range||row.start<=range[3]&&row.end>=range[2]
}

// A profile passage is global context for a local style. Releases refer to
// the selected scene, including documented collaborations.
export function moments(data:TimelineData,local?:{ids:string[];code:string}){
  const allowed=new Set(local?.ids)
  const styles=new Map(data.styles.filter(g=>!local||allowed.has(g.id)).map(g=>[g.id,g]))
  const rows:Moment[]=[]
  function append(item:Story,kind:Kind,code?:string){
    const genres=item.genres.filter(g=>styles.has(g))
    if(!genres.length)return
    const search=norm([item.title,item.source,item.note,...genres.flatMap(id=>{
      const g=styles.get(id)!
      return [id,g.name,...g.aliases]
    })].join(' '))
    rows.push({...item,genres,kind,code,search,...timeSpan(item.period)})
  }
  for(const item of data.stories)append(item,'story')
  for(const item of data.publications)append(item,'paper')
  for(const [id,slug,sections] of data.profiles){
    if(!styles.has(id))continue
    for(const [,period,title] of sections){
      const fragment=encodeURIComponent(title).replaceAll('-','%2D')
      const url='https://www.melodigging.com/genre/'+slug+'#:~:text='+fragment
      append({period,title,source:'Melodigging',url,genres:[id],note:''},'history')
    }
  }
  for(const [year,code,genres,title,url] of data.releases){
    if(local&&code!==local.code)continue
    append({period:String(year),title,source:'Bandcamp',url,genres,note:''},'release',code)
  }
  const score={story:0,history:1,release:2,paper:3}
  rows.sort((a,b)=>a.start-b.start||score[a.kind]-score[b.kind]||a.end-b.end||a.title.localeCompare(b.title,'en'))
  return {styles,rows}
}
export function selectMoments(rows:Moment[],styles:Map<string,TimelineStyle>,filter:Filter){
  const {genre,family,kind,query}=filter
  const words=norm(query).split(' ').filter(Boolean)
  const matches=rows.filter(r=>(!kind||r.kind===kind)&&(!genre||r.genres.includes(genre))&&
    (!family||r.genres.some(id=>styles.get(id)?.family===family))&&words.every(w=>r.search.includes(w)))
  const counts=eras.map(([, ,start,end])=>matches.reduce((n,r)=>n+Number(r.start<=end&&r.end>=start),0))
  return {matches,counts}
}
