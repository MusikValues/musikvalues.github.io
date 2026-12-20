import {writeFileSync} from 'node:fs'
import {fullIndex,groups} from '../src/lib/genre-index.ts'
import {shelves,shelfKeys,musicFor,listenLink} from '../src/lib/music.ts'
import {recordings,scenes,cities} from '../src/lib/romania.ts'

const styles=fullIndex.map(g=>{
  const picks=musicFor(g.id)
  return {...g,picks,direct:Object.values(picks).flat().filter(p=>p.direct),
    underground:picks.scene.filter(p=>p.direct)}
})
const direct=styles.flatMap(g=>g.direct)
const references=styles.flatMap(g=>shelfKeys.flatMap(key=>g.picks[key].filter(p=>!p.direct)
  .map(p=>[g.name,g.id,shelves[key].label,[p.artist,p.title].filter(Boolean).join(' — ')])))
const table=(head:string[],rows:(string|number)[][])=>[
  '| '+head.join(' | ')+' |','|'+head.map(()=>'---').join('|')+'|',
  ...rows.map(r=>'| '+r.map(x=>String(x).replaceAll('|','\\|')).join(' | ')+' |'),''
]
const missing=styles.filter(g=>!g.underground.length)
const report=[
  '# Listening coverage','',
  'Run `pnpm listening` to refresh this report. A direct link points to a track, video or recorded performance on Bandcamp, SoundCloud or YouTube. One recording can be relevant to several styles. Availability may vary by country.','',
  '- '+styles.length+' styles, '+(styles.length-missing.length)+' with direct Underground links, '+styles.filter(g=>g.direct.length).length+' with direct links in any category.',
  '- '+direct.length+' linked credits, '+new Set(direct.map(p=>p.direct!.url)).size+' distinct URLs and '+references.length+' plain-text references.',
  '- '+recordings.length+' Romanian scene recordings across '+cities.length+' named locations. Guests and collaborations are included.','',
  ...table(['Category','Styles','Styles with a link','Bandcamp','SoundCloud','YouTube'],shelfKeys.map(k=>{
    const selections=styles.map(g=>g.picks[k]).filter(p=>p.length)
    return [shelves[k].label,selections.length,selections.filter(row=>row.some(p=>p.direct)).length,
      ...['Bandcamp','SoundCloud','YouTube'].map(name=>selections.flat().filter(p=>listenLink(p)?.label===name).length)]
  })),
  '## Romania','',
  ...table(['Scene','Recordings','Styles'],Object.entries(scenes).map(([id,name])=>{
    const selection=recordings.filter(r=>r.scene===id)
    return [name,selection.length,[...new Set(selection.map(r=>r.style))].sort().join(', ')]
  })),
  '## Styles awaiting an independent recording','',
  'Some historical forms and commercial styles may have no documented independent scene. Check the credited performers and the style before adding an example.','',
  ...table(['Family','Style','ID','Underground selection','Other categories linked'],missing.map(g=>[
    groups[g.family],g.name,g.id,g.picks.scene.length?'Reference only':'None',g.direct.length?'Yes':'No'])),
  '## Credits awaiting a recording link','',
  ...table(['Style','ID','Category','Credit'],references)
].join('\n')
writeFileSync('LISTENING.md',report)
console.log(report.split('## Romania')[0])
