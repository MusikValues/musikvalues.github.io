import reviewed from '../data/genre-review.json' with {type:'json'}
import supplements from '../data/review-profiles.json' with {type:'json'}
import {families, familyOf, genres, byId, topicNames} from './catalog.ts'

type Review = typeof reviewed[number]
export const groups:Record<string,string> = {
  ...Object.fromEntries(families.map(f=>[f.id,f.name])),
  'east-asian':'East Asian music','southeast-asian':'Southeast Asian music',
  'west-asian':'West & Central Asian music',caribbean:'Caribbean music',pacific:'Pacific music',
  sacred:'Sacred music',spoken:'Spoken word',unresolved:'Cross-genre terms'
}
const abbreviations = /\b(uk|us|edm|r&b|asmr|aor|ebm|idm|tbm|ytpmv|dj|hi-nrg|soviet|brazilian|french|german|spanish|indian|japanese|african|arabian|afro|korean|chinese|italian|english|chicago|new orleans|new york|west coast|east coast|detroit|texas|chicago|british|american|latin|mexican|canadian|cuban|russian|balkan|european|asian|caribbean|thai|vietnamese|indonesian|turkish|australian|polish|irish|swedish|norwegian|scottish)\b/gi
function display(label:string) {
  const title=label.charAt(0).toUpperCase()+label.slice(1)
  return title.replace(abbreviations,t=>t.length<=5&&!['afro','thai','irish','asian','texas','latin','cuban'].includes(t.toLowerCase())
    ? t.toUpperCase() : t.replace(/\b[a-z]/g,k=>k.toUpperCase()))
}
export const aliasReviews=reviewed.filter(r=>r.alias)
export const otherReviews=reviewed.filter(r=>r.family==='other')
const profiles=new Map(supplements.map(row=>[row.id,row]))
export function styleProfile(row:IndexEntry) {
  const extra=profiles.get(row.id)
  return row.mel?'https://www.melodigging.com/genre/'+row.mel:extra?.source==='Melodigging'?extra.url:undefined
}
export const indexEntries=reviewed.flatMap(row=>{
  if(!row.id||!row.family||row.family==='other'||byId.has(row.id))return []
  const name=display(row.label)
  return [{...row,id:row.id,family:row.family,name}]
})
export type IndexEntry=typeof indexEntries[number]
export const fullIndex=[
  ...genres.map(g=>({id:g.id,name:g.name,family:familyOf(g.id).id,aliases:g.aliases,guide:true})),
  ...indexEntries.map(g=>({id:g.id,name:g.name,family:g.family,aliases:[g.label],guide:false}))
].sort((a,b)=>a.name.localeCompare(b.name,'en'))
const lookup=new Map(fullIndex.flatMap(g=>[g.name,g.id,...g.aliases].map(n=>[n.toLowerCase(),g] as const)))
export function nearby(row:IndexEntry) {
  const parents=(row.parents??[]).map(label=>lookup.get(label)).filter(g=>g&&g.id!==row.id)
  return [...new Set(parents)].filter(g=>!!g)
}

export function sources(row:Review) {
  const refs:{name:string,title:string,url:string}[]=[]
  const add=(name:string,title:string,url:string)=>refs.push({name,title,url})
  const mb='https://musicbrainz.org/'
  add('MusicBrainz','Genre, names and relationships',mb+'genre/'+row.mbid)
  const supplement=row.id&&profiles.get(row.id)
  if(row.mel)add('Melodigging','Style profile and listening guide','https://www.melodigging.com/genre/'+row.mel)
  else if(supplement)add(supplement.source,supplement.title,supplement.url)
  if(row.id==='djanba')add('Research Data Australia','Wadeye Song Database · public song documentation','https://researchdata.edu.au/wadeye-song-database/11093')
  if(row.wiki)add('Wikipedia','English article','https://en.wikipedia.org/wiki/'+row.wiki)
  if(row.act)add('MusicBrainz · Performer',row.actName||'Artist credits and discography',mb+'artist/'+row.act)
  if(row.band)add('MusicBrainz · Group','Group credits and discography',mb+'artist/'+row.band)
  if(row.album)add('MusicBrainz · Releases and editions',row.albumName||'Release history and editions',mb+'release-group/'+row.album)
  if(row.work)add('MusicBrainz · Composition','Work credits and recordings',mb+'work/'+row.work)
  if(row.paper){
    const doi=row.paper.startsWith('10.')
    add(doi?'DOI':'Handle','Research publication',(doi?'https://doi.org/':'https://hdl.handle.net/')+row.paper)
  }
  if(row.book)add('WorldCat','Book record','https://search.worldcat.org/isbn/'+row.book.replaceAll('-',''))
  if(row.wdId)add('Wikidata','Linked data and citations','https://www.wikidata.org/wiki/'+row.wdId)
  add('MusicBrainz · Archive','Browse tagged music',mb+'tag/'+encodeURIComponent(row.label))
  add('MusicBrainz · Community','Edit history and editor notes',mb+'genre/'+row.mbid+'/edits')
  return refs
}

// Discovery links are deliberately kept separate from reviewed references and coverage.
const media=['YouTube','https://www.youtube.com/results?search_query=']
const web=['Google','https://www.google.com/search?q=']
const reddit=['Reddit','https://www.reddit.com/search/?q=']
const topics:Record<string,[string[],string]> = {
  performance:[media,'live performance'], composition:[web,'composition structure rhythm analysis'],
  recording:[web,'recording sessions microphone technique'],production:[media,'music production arrangement'],
  'sound-design':[media,'instrument sound design timbre'],mixing:[web,'mixing engineer studio mix interview'],
  mastering:[web,'mastering engineer album credits'],studies:[['Google Scholar','https://scholar.google.com/scholar?q='],'music'],
  innovation:[web,'music history pioneers techniques'],archives:[['Internet Archive','https://archive.org/search?query='],'mediatype:audio'],
  forums:[reddit,'music recommendations'],groups:[['Reddit','https://www.reddit.com/search/?type=communities&q='],'music'],
  discussions:[reddit,'albums recordings discussion'],diy:[web,'music recording hardware DIY microphone guide'],
  synths:[media,'synthesizer keyboard patch'],vst:[web,'instrument VST plugin sample library'],
  soundsystem:[web,'concert sound reinforcement PA system'],cables:[web,'concert stage plot technical rider signal routing']
}
export function discovery(row:IndexEntry) {
  const subject='"'+row.label+'"'
  return Object.entries(topicNames).map(([id,title])=>{
    const [[source,url],terms]=topics[id]
    const context=row.instruments?.[0]&&['diy','synths','vst','cables'].includes(id)?row.instruments[0]+' ':''
    const query=subject+' '+context+terms
    return {id,title,source,url:url+encodeURIComponent(query)}
  })
}
