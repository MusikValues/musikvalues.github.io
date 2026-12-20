import {writeFileSync} from 'node:fs'
import {genres,byId,newStyles,familyOf} from '../src/lib/catalog.ts'
import {aliasReviews,otherReviews,groups,indexEntries,fullIndex,sources} from '../src/lib/genre-index.ts'
import review from '../src/data/genre-review.json' with {type:'json'}
import previousMatches from './genre-baseline.json' with {type:'json'}

const source='https://musicbrainz.org/ws/2/genre/all?fmt=txt'
const contact=process.env.MUSICBRAINZ_CONTACT?.trim()||'local editorial review'
const offline=process.argv.includes('--offline')
async function loadLabels(){
  if(offline)return [...previousMatches,...review.map(r=>r.label)]
  const response=await fetch(source,{
    headers:{'User-Agent':'MusikValues/0.1.0 ('+contact+')',Accept:'text/plain'},
    signal:AbortSignal.timeout(30000)
  })
  if(!response.ok||!response.headers.get('content-type')?.startsWith('text/plain')){
    throw Error('Unexpected response '+response.status+'. Run pnpm gaps --offline for the pinned list.')
  }
  return (await response.text()).split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
}
const labels=[...new Set(await loadLabels())]
if(!labels.length) throw Error('Empty response. Keeping the last report.')

// Exact catalogue labels come first. Accents and word boundaries may change the meaning.
const key=(s:string)=>s.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'')
  .replaceAll('&','and').replace(/[^\p{L}\p{N}]/gu,'')
const original=new Set(genres.filter(g=>!newStyles.has(g.id)).flatMap(g=>[g.name,g.id,...g.aliases]).map(key))
const reviewed=new Set(review.map(r=>r.label))
const pending=labels.filter(t=>!reviewed.has(t)&&!original.has(key(t)))
const guides=review.filter(r=>r.id&&byId.has(r.id))
const live=new Set(labels)
const retired=review.filter(t=>!live.has(t.label))
const local='http://127.0.0.1:4386/'
const page=(id:string,label:string)=>'['+label+']('+local+'genres/'+id+'/)'
const mb=(record:typeof review[number])=>'['+record.label+'](https://musicbrainz.org/genre/'+record.mbid+')'
const lines=[
  '# Musik Values · Genre review','',
  'Compared the '+(offline?'saved ':'')+'[MusicBrainz genre list]('+source+') with the local directory on '+new Date().toISOString().slice(0,10)+' UTC. The review below preserves the original 2,048 labels and their stable MusicBrainz IDs.','',
  '| Original labels | Existing aliases | New full guides | Index entries | Sound and non-music labels |',
  '| ---: | ---: | ---: | ---: | ---: |',
  '| '+[review.length,aliasReviews.length,guides.length,indexEntries.length,otherReviews.length].join(' | ')+' |','',
  'The [directory]('+local+'genres/?view=all) has '+fullIndex.length+' pages, including '+genres.length+' [full guides]('+local+'genres/?view=all&coverage=guide). Each guide has selected references for all 18 topics. See [the coverage matrix](COVERAGE.md).','',
  'Index pages provide direct genre records, additional profiles and available credits. Each has a listening prompt and a companion guide for comparison. Examples from another style, technical projects and searches are labelled separately. The '+indexEntries.length+' entries below still need dedicated sources to complete the 18 topics.','',
  '## Existing guides with additional names','',
  ...aliasReviews.map(r=>'- '+mb(r)+' → '+page(r.alias!,byId.get(r.alias!)!.name)+'. '+r.note),'',
  '## Names kept separate','',
  'The two periods of [hyper techno]('+local+'genres/hyper-techno/) and [hypertechno]('+local+'genres/hypertechno/) have distinct identifiers. So do Surinamese [kaseko]('+local+'genres/kaseko/) and French Guianese [kasékò]('+local+'genres/kaseko-guiana/). Sharing an external reference does not prove equivalence. Rhumba and rumba remain separate, as do classic blues and vaudeville blues.','',
  '## New full guides by family','',
  ...Object.entries(groups).flatMap(([id,title])=>{
    const rows=guides.filter(r=>familyOf(r.id!).id===id)
    return rows.length?['- **'+title+'** · '+rows.map(r=>page(r.id!,byId.get(r.id!)!.name)).join(' · ')]:[]
  }),'',
  '## Sound and non-music labels','',
  'These labels can be useful to musicians. They remain available as archive links outside the music style list.','',
  otherReviews.map(mb).join(' · '),'',
  '## Index entries that need full guides','',
  'Open a local page to see its sources. Artist, group, work and release examples use [Wikidata’s MusicBrainz genre identifiers](https://www.wikidata.org/wiki/Property:P8052) and genre associations. The public [MusicBrainz](https://musicbrainz.org/genres) and [Melodigging](https://www.melodigging.com/) directories supply genre records and profiles. Check the original sources before promoting a page.','',
  'The counts below refer to links per entry. A destination can occur on several pages.','',
  '| Category | Pages | Links | Artist or group | Release group | Musical work |',
  '| --- | ---: | ---: | ---: | ---: | ---: |'
]
for(const [id,title] of Object.entries(groups)){
  const rows=indexEntries.filter(g=>g.family===id)
  if(rows.length)lines.push('| ['+title+']('+local+'genres/?view=all&coverage=index&family='+id+') | '+[rows.length,rows.flatMap(sources).length,rows.filter(g=>g.act||g.band).length,rows.filter(g=>g.album).length,rows.filter(g=>g.work).length].join(' | ')+' |')
}
for(const [id,title] of Object.entries(groups)){
  const rows=indexEntries.filter(g=>g.family===id)
  if(!rows.length)continue
  lines.push('','<details>','<summary>'+title+' ('+rows.length+')</summary>','',
    ...rows.map(g=>'- '+page(g.id,g.name)+' · [MusicBrainz](https://musicbrainz.org/genre/'+g.mbid+')'+(g.note?' · '+g.note:'')),
    '','</details>')
}
lines.push('','## Changes to the reference list','',
  labels.length+' current labels, '+pending.length+' unmatched after review, '+retired.length+' no longer on the list. An unmatched label may be an alternate spelling or a new genre.','',
  ...pending.map(t=>'- '+t),...retired.map(r=>'- Removed or renamed · '+mb(r)),'',
  'Run `pnpm gaps` to refresh this comparison. The command keeps editorial decisions in `src/data/genre-review.json` unchanged.')
writeFileSync('GENRE-GAPS.md',lines.join('\n')+'\n')
console.log('Reviewed '+review.length+' labels. '+pending.length+' unmatched. '+indexEntries.length+' index pages await full guides.')
