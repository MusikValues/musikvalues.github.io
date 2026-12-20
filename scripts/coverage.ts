import { writeFileSync } from 'node:fs'
import { families, links, sections, topicNames } from '../src/lib/catalog.ts'
import { projectPairs, readingList } from '../src/lib/guides.ts'
import {indexEntries, sources} from '../src/lib/genre-index.ts'
import {listening} from '../src/lib/listening.ts'

const topics = Object.keys(topicNames)
const styles = families.flatMap(family=>[family,...family.children])
const rows = styles.map(g=>{
  const list = readingList(g.id)
  const pairs = projectPairs(g.id)
  const direct = list.filter(entry=>entry.match==='direct').length
  const cells = topics.map(t=>{
    if (list.some(entry=>entry.match==='direct'&&entry.item.topics.includes(t))) return 'D'
    if (pairs.some(p=>p.topic===t)) return 'P'
    const ref = list.find(entry=>entry.item.topics.includes(t))
    return ref ? { direct:'D', pick:'T', related:'F', common:'S' }[ref.match] : '–'
  })
  return {id:g.id, name:g.name, direct, cells}
})
const lines = [
  '# Musik Values · Editorial coverage',
  '',
  'Run `pnpm coverage` to rebuild this report from the catalog.',
  '',
  links.length+' distinct resource destinations across '+styles.length+' full guides. News feeds and external searches are excluded.',
  '',
  'Another '+indexEntries.length+' [index entries](GENRE-GAPS.md) have '+indexEntries.flatMap(sources).length+' source links, including genre profiles, archive records and linked credits. See [index coverage by topic](#index-coverage-by-topic) for the separate count of references and comparisons. An external destination can be linked from several entries.',
  '',
  'Each cell shows the closest available reference. **D** marks a destination indexed for the style and topic. **P** pairs a recording, performance or production reference for that style with a separate technical project. This pairing makes no claim that an artist used the equipment. **T** indicates a technical guide alone, **F** a family reference and **S** a shared source.',
  '',
  'A destination can cover multiple topics. Mastering includes release credits, research includes books and theses, and VST resources include commercial instrument examples. Counts describe the catalogue and do not test live availability.',
  '',
  '| Area | Topic | Direct | Paired | Technical only | Family | Shared |',
  '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
  ...topics.map((topic,i)=>{
    const area = Object.values(sections).find(s=>Object.hasOwn(s.topics,topic))!
    const counts = ['D','P','T','F','S'].map(mark=>rows.filter(r=>r.cells[i]===mark).length)
    return '| '+[area.name,topicNames[topic],...counts].join(' | ')+' |'
  })
]
for (const family of families) {
  lines.push('', '## '+family.name, '',
    '| Style | Direct links | '+topics.map(t=>topicNames[t]).join(' | ')+' |',
    '| --- | ---: | '+topics.map(()=>':---:').join(' | ')+' |')
  for (const style of [family,...family.children]){
    const row=rows.find(r=>r.id===style.id)!
    lines.push('| ['+row.name+'](http://127.0.0.1:4386/genres/'+style.id+'/) | '+row.direct+' | '+row.cells.join(' | ')+' |')
  }
}
const entries=indexEntries.map(entry=>listening(entry))
const allTopics=entries.flatMap(e=>e.areas.flatMap(a=>a.topics))
lines.push('', '## Index coverage by topic','',
  'Each index entry has its own listening prompt. The comparison examples come from '+new Set(entries.map(e=>e.guide.id)).size+' other guides. A comparison describes a shared musical feature. It makes no claim of historical influence or shared equipment.','',
  'The table counts pages per topic. Selected references explicitly address the indexed style. Catalog records include artist, work, release, publication and tag pages. A page may have several kinds of links. Area introductions, external searches, technical projects and comparisons do not count toward direct coverage.','',
  '| Topic | Selected references | Catalog records | Comparisons | Technical guides | Still needs a selected reference |',
  '| --- | ---: | ---: | ---: | ---: | ---: |')
for(const topic of topics){
  const rows=allTopics.filter(t=>t.search.id===topic)
  const direct=rows.filter(t=>t.exact.length).length
  lines.push('| '+[topicNames[topic],direct,rows.filter(t=>t.record).length,rows.filter(t=>t.example).length,rows.filter(t=>t.technique).length,rows.length-direct].join(' | ')+' |')
}
writeFileSync('COVERAGE.md',lines.join('\n')+'\n')
console.log('Coverage report saved for '+styles.length+' styles.')
