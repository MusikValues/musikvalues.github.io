import {writeFileSync} from 'node:fs'
import {fullIndex,groups} from '../src/lib/genre-index.ts'
import {references,scienceFor,topics,scienceTopics} from '../src/lib/science.ts'

const rows=fullIndex.map(g=>{
  const areas=scienceFor(g.id)
  return {...g,counts:areas.map(a=>a.items.length),missing:areas.filter(a=>!a.items.length).map(a=>a.label)}
})
const count=(n:number)=>n.toLocaleString('en')
const summary=(entries:typeof rows)=>[
  entries.length,...topics.map((_,i)=>entries.filter(r=>r.counts[i]).length),
  entries.filter(r=>!r.missing.length).length,entries.filter(r=>r.missing.length===topics.length).length
].map(count).join(' | ')
const report=[
  '# Research by musical style','',
  'Run `pnpm coverage:science` after changing the reference files. Counts measure linked sources in the catalog. A source may support both a study and a finding. Searches, examples borrowed from another style and general profiles do not count.','',
  'Studies include academic work in musicology, cultural history and the sciences. Discoveries require a specific reported finding. Innovations include documented changes in instruments, composition, production or distribution. History links point to relevant sections and remain separate from research findings.','',
  'The country selector filters the styles in this directory using recordings and documented regional links. It does not imply a researcher or publisher lives in that country.','',
  '## Styles with sources','',
  '| Family | Styles | '+topics.map(t=>scienceTopics[t]).join(' | ')+' | All three | None |',
  '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
  '| **Total** | '+summary(rows)+' |',
  ...Object.entries(groups).map(([id,name])=>'| '+name+' | '+summary(rows.filter(r=>r.family===id))+' |'),
  '',
  count(new Set(references.map(r=>r.url)).size)+' distinct URLs across '+count(references.length)+' style and topic references.','',
  '## Review queue','',
  '| Style | Family | Missing sources |',
  '| --- | --- | --- |',
  ...rows.filter(r=>r.missing.length).map(r=>'| ['+r.name.replaceAll('|','&#124;')+'](/genres/'+r.id+'/#style-research) | '+groups[r.family]+' | '+r.missing.join(', ')+' |'),
  ''
].join('\n')
writeFileSync('SCIENCE.md',report)
console.log(report.split('\n').slice(10,14).join('\n'))
