import {writeFileSync} from 'node:fs'
import {countries} from '../src/lib/countries.ts'
import {market,marketByCountry,categories,kinds,venueAudit} from '../src/lib/market.ts'

const keys=Object.keys(categories)
const sellers=market.filter(m=>m.countries)
const areas=countries.map(({name,code})=>{
  const rows=(marketByCountry[code]??[]).filter(r=>!r.related&&r.audit?.status!=='index')
  const counts=keys.map(k=>rows.filter(r=>r.tags.includes(k)).length)
  const imported=keys.filter((k,i)=>counts[i]&&!rows.some(r=>!r.imported&&r.tags.includes(k)))
  const virtualOnly=rows.some(r=>r.tags.includes('instruments'))&&!rows.some(r=>r.tags.includes('instruments')&&r.kind!=='digital')
  const delivery=keys.filter((k,i)=>!counts[i]&&sellers.some(r=>r.countries?.includes(code)&&r.tags.includes(k)))
  return {code,name,total:rows.length,counts,covered:counts.filter(Boolean).length,delivery,imported,virtualOnly}
})
const all=areas.length*keys.length
const covered=areas.reduce((n,a)=>n+a.covered,0)
const worldwide=marketByCountry['*']?.length??0
const related=market.filter(m=>m.related).length
const shipping=areas.reduce((n,a)=>n+a.delivery.length,0)
const audit=[...venueAudit.values()]
const countStatus=(status:string)=>audit.filter(v=>v.status===status).length
const summary=[
  '# Market coverage','',
  `[Open Market](https://musikvalues.github.io/market/?country=world) · ${areas.reduce((n,a)=>n+a.total,0)} country-specific links, ${related} related recordings and ${worldwide} international links.`,'',
  `${areas.filter(a=>a.total).length} of ${areas.length} countries and territories have a dedicated source. ${areas.filter(a=>a.covered===keys.length).length} cover all ${keys.length} categories.`,
  `${covered} of ${all} country and category pairs have at least one source. ${all-covered} still need research.`,'',
  `Of those gaps, ${shipping} have an international seller that lists the destination. ${all-covered-shipping} have neither a dedicated source nor a documented delivery option.`,'',
  `${areas.reduce((n,a)=>n+a.imported.length,0)} covered pairs rely solely on regional import offers. In ${areas.filter(a=>a.virtualOnly).length} markets the only instrument listings are virtual instruments.`,'',
  'Empty and unconfirmed venue directories are excluded from coverage. [Review venue evidence](VENUES.md).','',
  '## What counts','',
  'Each entry links to a shop, product, service, venue, or directory with a connection to the country. Some records are sold abroad. Some distributors serve more than one country. A shared directory may open at a country heading or a dealer name. If your browser does not jump to the entry, use Find on the page.',
  'A link counts once per applicable category and once in the country total. Zero means no dedicated source in the catalog. Related recordings from external sources, international resources and map searches are excluded.',
  'Regional stores count when a product is listed for that destination. Imported offers have their own label and filter. Some were checked through indexed merchant pages when direct automated access was blocked. A virtual instrument counts under both instruments and software. Device and account restrictions may apply.',
  'Check prices, delivery and booking availability with the provider. A country name in a shipping policy does not guarantee delivery of a particular item.',
  '', '## Countries and territories by category','',
  '| Category | With sources | Missing |','|---|---:|---:|',
  ...keys.map((k,i)=>{
    const count=areas.filter(a=>a.counts[i]).length
    return `| [${categories[k]}](https://musikvalues.github.io/market/?country=world&category=${k}) | ${count} | ${areas.length-count} |`
  }),
  '', '## Room access','',
  'These counts include international listings. Some spaces are reserved for students, members or station personnel. A directory can document a facility without confirming public hire. Remote sessions and travelling sound crews count towards recording services. Confirm eligibility, travel and dates with the provider.','',
  '| Type of offer | Rehearsal rooms & groups | Studios & recording services |','|---|---:|---:|',
  ...Object.entries(kinds).filter(([kind])=>market.some(m=>m.kind===kind&&m.tags.some(t=>t==='rehearsal'||t==='recording'))).map(([kind,label])=>{
    const cells=['rehearsal','recording'].map(category=>{
      const count=market.filter(m=>m.kind===kind&&m.tags.includes(category)).length
      return count?`[${count}](https://musikvalues.github.io/market/?country=world&category=${category}&kind=${kind})`:'0'
    })
    return `| ${label} | ${cells.join(' | ')} |`
  }),
  '', '## Recordings and access','',
  `[Field recordings](https://musikvalues.github.io/market/?country=world&category=records&kind=field) include ${market.filter(m=>m.kind==='field').length} links to audio captured in the named territories, including free archives and licensed wildlife recordings. Review usage rights at the source. Works merely inspired by a place remain separate from coverage.`,'',
  'A regional storefront or distributor may operate abroad. A country link documents a connection to the destination, artist or place of recording. Public access, stock and present-day shipping can change.','',
  '## Country-specific links by category','',
  '| Country or territory | Links | Categories | '+keys.map(k=>categories[k]).join(' | ')+' |',
  '|---|'+'---:|'.repeat(keys.length+2),
  ...areas.map(a=>`| [${a.name}](https://musikvalues.github.io/market/?country=${a.code}&local=1) | ${a.total} | ${a.covered}/${keys.length} | ${a.counts.join(' | ')} |`),
  '', '## Remaining research by category','',
  'Each link opens the country and category with international suggestions enabled. Use “Suggest a source” to share a public listing for that place. The lists below exclude categories already served by a regional storefront.','',
  '### Gaps by country or territory','',
  '| Country or territory | Needs a dedicated source | Of which shipping terms are available |','|---|---:|---:|',
  ...areas.filter(a=>a.covered<keys.length).sort((a,b)=>a.covered-b.covered).map(a=>
    `| [${a.name}](https://musikvalues.github.io/market/?country=${a.code}) | ${keys.length-a.covered} | ${a.delivery.length} |`),
  '',
  ...keys.flatMap((k,i)=>{
    const gaps=areas.filter(a=>!a.counts[i])
    return gaps.length?[`### ${categories[k]} (${gaps.length})`,'',gaps.map(a=>`[${a.name}](https://musikvalues.github.io/market/?country=${a.code}&category=${k})`).join(' · '),'']:[]
  }),
  '', '## Categories served only by regional import offers','',
  ...areas.filter(a=>a.imported.length).map(a=>`- ${a.name} · `+a.imported.map(k=>`[${categories[k]}](https://musikvalues.github.io/market/?country=${a.code}&local=1&category=${k})`).join(', ')),
  '', '## International delivery options for missing categories','',
  'Select a destination to see the products alongside local results. Each international seller has a link to its shipping policy. The local-only filter excludes these offers.','',
  ...areas.filter(a=>a.delivery.length).map(a=>`- ${a.name} · `+a.delivery.map(k=>`[${categories[k]}](https://musikvalues.github.io/market/?country=${a.code}&category=${k})`).join(', ')),
  '', 'Run `pnpm coverage:market` after updating the Market catalog.',''
]
writeFileSync('MARKET.md',summary.join('\n'))
writeFileSync('VENUES.md',[
  '# Market venue directory checks','',
  `Of ${audit.length} directories, ${countStatus('listings')} displayed named spaces and ${countStatus('guide')} opened a planning guide. ${countStatus('empty')} returned no results. ${countStatus('unconfirmed')} showed no identifiable local example in the sample. ${countStatus('index')} remain unchecked.`,'',
  'Some directories lead with venues outside the requested country. The latest Cvent checks compared each country heading with a sample of up to four venue names. Empty results and samples with no confirmed local example stay in this audit only.','',
  'A listing confirms the directory showed a venue at review time. Contact the operator about bookings, sound limits and permission for live music. Standalone venue websites are outside this directory audit.','',
  '[Browse venues](https://musikvalues.github.io/market/?country=world&category=venues) · [Market coverage](MARKET.md)','',
  '| Country or territory | Directory | Evidence |','|---|---|---|',
  ...areas.flatMap(a=>audit.filter(v=>v.country===a.code).map(v=>{
    const example=v.example?.startsWith('https://')?`[Example room](${v.example})`:v.example?.replaceAll('|','\\|')
    const evidence=v.status==='empty'?'No results · Excluded':v.status==='unconfirmed'?'No confirmed local example · Excluded':
      v.status==='index'?'Country index only · Listings unconfirmed':v.status==='guide'?'Planning guide':example
    const label=v.url.includes('tagvenue.com')?v.heading:'Cvent'
    return `| ${a.name} | [${label}](${v.url}) | ${evidence} |`
  })),
  '', 'Generated from the saved directory checks in `src/data/venue-audit.json` by `pnpm coverage:market`.',''
].join('\n'))
console.log(summary.slice(2,10).join('\n'))
