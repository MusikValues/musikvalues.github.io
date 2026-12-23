import passages from '../data/timeline-passages.json' with {type:'json'}
import catalogue from '../data/timeline-stories.json' with {type:'json'}
import milestones from '../data/timeline-milestones.json' with {type:'json'}
import {links} from './catalog.ts'
import {fullIndex,indexEntries,styleProfile} from './genre-index.ts'
import {worldTracks} from './world.ts'
import {recordings} from './romania.ts'
import {references} from './science.ts'
import {platform} from './music.ts'

type Profile=[id:string,slug:string,sections:[start:number,label:string,heading:string][]]
export const historyPassages=passages as Profile[]
const profiles=new Map(indexEntries.map(e=>[e.id,styleProfile(e)]))
for(const [id,slug] of historyPassages){
  if(profiles.get(id)!=='https://www.melodigging.com/genre/'+slug)throw Error('History profile changed '+id)
}

export type Story={genres:string[];period:string;title:string;url:string;source:string;note:string}
const indexed=new Map(links.map(l=>[l.id,l]))
export const timelineStories:Story[]=milestones.map(({genre,...row})=>({...row,genres:[genre]}))
for(const [id,period] of catalogue){
  const item=indexed.get(id)
  if(!item||!item.genres.length||!(item.title+' '+item.note).includes(period.slice(0,4)))throw Error('Check timeline reference '+id)
  const {title,genres,url,source,note}=item
  timelineStories.push({genres,period,title,url,source,note})
}
const readings:Record<string,string>={
  'Adaptation and appropriation of central Asian music at the Tang court, 620-820':'620–820',
  'Six variants from Hunedoara':'1913–1914',
  'Fugue and imitation in progressive rock':'1968–1979',
  'Early techno and house in Germany and the US':'1984–1994',
  'Pirate radio as a performance space':'2017–2019',
  'How often does a song have a postchorus?':'2010–2015',
  'A multilingual dataset from Ghana Music Awards performances':'1999–2023',
  'Three decades of emotion in K-pop lyrics':'1990–2019',
  'Daft Punk’s Around the World':'1997',
  'How grime performers build a set together':'2007',
  'Puas, Lagu Rock Jiwang Versi Ramayan':'1980s–1990s',
  'The Detroit no-melody beat':'late 2010s – early 2020s',
  'La música reggae en Panamá. Breve reseña histórica':'1985',
  'What distinguished French tek in producer interviews':'2008',
  'Anglican Chant and Chanting in England, Scotland, and America 1660 to 1820':'1660–1820',
  'The Ventures and the electric guitar boom':'1965–1967',
  'From growls to Harajuku Dance Rock':'2006'
}
for(const {genre,url,source,title,note} of references){
  const period=readings[title]
  if(period&&(title+' '+note).includes(period.match(/\d{3,4}/)![0]))timelineStories.push({genres:[genre],period,title,url,source,note})
}
export const historyStyles=new Set([...historyPassages.map(r=>r[0]),...timelineStories.flatMap(s=>s.genres)])

const publications=new Map<string,Story>()
const storyURLs=new Set(timelineStories.map(s=>s.url))
// Bibliographic dates checked in the linked issues, proceedings and title pages.
const issueYears:Record<string,string>={
  'Cowherds’ verse in the Rio Pampã valley':'2017',
  'Tracing the acid line from Chicago to trance':'2012',
  'Arranging chuscada for solo guitar':'2022',
  'From Pop to Enthusiastic':'2019',
  'Pandilla ensembles in Puno and Moyobamba':'2022'
}
for(const {genre,source,title,url,note} of references){
  if(storyURLs.has(url))continue
  const period=source.match(/ · ((?:1[5-9]|20)\d\d)$/)?.[1]||issueYears[title]
  if(!period)continue
  const row=publications.get(url)
  if(!row)publications.set(url,{genres:[genre],period,title,url,source:source.endsWith(' · '+period)?source:source+' · '+period,note})
  else if(!row.genres.includes(genre))row.genres.push(genre)
}
export const timelinePublications=[...publications.values()]

// Take one release per style, scene and decade. An upload date cannot stand in
// for a release year. Use the date of the edition listed on Bandcamp only.
type Candidate={code:string;date:string;artist:string;title:string;url:string}
export type DatedTrack=[year:number,code:string,genres:string[],title:string,url:string]
function releases():DatedTrack[]{
  const selected=new Map<string,{genre:string;entry:Candidate}>()
  function offer(row:{date?:string;dateType?:string;url:string;title:string;artist:string},code:string,genres:string[]){
    if(!row.date||row.dateType!=='release'||platform(row.url)!=='Bandcamp'||!row.artist||!row.title)return
    if(!/^\d{4}-\d\d-\d\d$/.test(row.date))return
    const {date,artist,title,url}=row
    for(const genre of genres){
      const key=genre+'/'+code+'/'+date.slice(0,3)
      const current=selected.get(key)?.entry
      if(!current||date<current.date||date===current.date&&url<current.url){
        selected.set(key,{genre,entry:{code,date,artist,title,url}})
      }
    }
  }
  for(const t of worldTracks)offer(t,t.code,t.genres)
  for(const t of recordings)offer(t,'RO',[t.genre])
  const rows=new Map<string,DatedTrack>()
  for(const {genre,entry:{code,date,artist,title,url}} of selected.values()){
    const k=code+' '+url
    const item=rows.get(k)
    if(item)item[2].push(genre)
    else rows.set(k,[Number(date.slice(0,4)),code,[genre],artist+' — '+title,url])
  }
  return [...rows.values()]
}
export const timelineReleases=releases()
export const timelineStyles=new Set([...historyStyles,...timelineReleases.flatMap(r=>r[2]),...timelinePublications.flatMap(r=>r.genres)])
export const timelineIndex=fullIndex.filter(g=>timelineStyles.has(g.id))
