import {writeFileSync} from 'node:fs'
import {countries} from '../src/lib/countries.ts'
import {market,marketByCountry,categories} from '../src/lib/market.ts'

const keys=Object.keys(categories)
const areas=countries.map(({name,code})=>{
  const rows=(marketByCountry[code]??[]).filter(r=>!r.related)
  const counts=keys.map(k=>rows.filter(r=>r.tags.includes(k)).length)
  return {code,name,total:rows.length,counts,covered:counts.filter(Boolean).length}
})
const all=areas.length*keys.length
const covered=areas.reduce((n,a)=>n+a.covered,0)
const worldwide=marketByCountry['*']?.length??0
const related=market.filter(m=>m.related).length
const summary=[
  '# Market coverage','',
  `[Open Market](https://musikvalues.github.io/market/?country=world) · ${market.length-worldwide-related} country-specific links, ${related} related recordings and ${worldwide} international links.`,'',
  `${areas.filter(a=>a.total).length} of ${areas.length} countries and territories have a dedicated source. ${areas.filter(a=>a.covered===keys.length).length} cover all ${keys.length} categories.`,
  `${covered} of ${all} country and category pairs have at least one source. ${all-covered} still need research.`,'',
  '## What counts','',
  'Each entry links to a shop, product, service, venue, or directory with a connection to the country. Some records are sold abroad. Some distributors serve more than one country. A shared directory may open at a country heading or a dealer name. If your browser does not jump to the entry, use Find on the page.',
  'A link counts once per applicable category and once in the country total. Zero means no dedicated source in the catalog. Related recordings from external sources, international resources and map searches are excluded.',
  'These counts describe links, not stock, shipping or booking availability. Some [Cvent directories](https://www.cvent.com/venues/sitemap) are indexed from the published country list only. Check availability and permission for music with the venue.',
  '', '## Countries and territories by category','',
  '| Category | With sources | Missing |','|---|---:|---:|',
  ...keys.map((k,i)=>{
    const count=areas.filter(a=>a.counts[i]).length
    return `| [${categories[k]}](https://musikvalues.github.io/market/?country=world&category=${k}) | ${count} | ${areas.length-count} |`
  }),
  '', '## Local links by category','',
  '| Country or territory | Links | Categories | '+keys.map(k=>categories[k]).join(' | ')+' |',
  '|---|'+'---:|'.repeat(keys.length+2),
  ...areas.map(a=>`| [${a.name}](https://musikvalues.github.io/market/?country=${a.code}&local=1) | ${a.total} | ${a.covered}/${keys.length} | ${a.counts.join(' | ')} |`),
  '', 'Run `pnpm coverage:market` after updating the Market catalog.',''
]
writeFileSync('MARKET.md',summary.join('\n'))
console.log(summary.slice(2,6).join('\n'))
