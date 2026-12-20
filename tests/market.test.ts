import {test} from 'node:test'
import assert from 'node:assert/strict'
import {market,marketByCountry,categories,kinds,venueAudit,excludedVenues} from '../src/lib/market.ts'
import {marketMap,mapTerms,marketArea,marketText,marketSuggestion} from '../src/lib/market-filters.ts'
import {countries} from '../src/lib/countries.ts'
import {countryCode} from '../src/lib/visitor.ts'
import regionalApps from '../src/data/market-regional-apps.json' with {type:'json'}

test('Market has unique, public destinations with supported country and category labels',()=>{
  assert.equal(new Set(market.map(row=>row.id)).size,market.length)
  for(const item of market){
    const url=new URL(item.url)
    assert.ok(url.protocol==='https:'&&!url.username&&!url.password&&url.hostname.includes('.'),item.name)
    assert.ok(item.country==='*'||countryCode(item.country)===item.country,item.name)
    assert.ok(item.country==='*'||countries.some(c=>c.code===item.country),item.name)
    assert.ok(item.tags.every(t=>Object.hasOwn(categories,t)),item.name)
    assert.equal(new Set(item.tags).size,item.tags.length,item.name)
    assert.ok(!item.url.startsWith('https://www.google.com/maps/search/'),item.name)
    assert.ok(item.name.trim()&&item.description.trim()&&item.location&&item.kindName&&item.categoryName,item.name)
  }
  for(const key of Object.keys(categories))assert.ok(market.some(m=>m.category===key),key)
  for(const key of Object.keys(kinds))assert.ok(market.some(m=>m.kind===key),key)
})

test('Room listings distinguish community access, remote recording and bookable studios',()=>{
  for(const code of ['GU','FJ','SZ']){
    assert.ok(marketByCountry[code]?.some(m=>m.tags.includes('rehearsal')&&m.kind==='programme'),code)
  }
  for(const code of ['JE','MP']){
    assert.ok(marketByCountry[code]?.some(m=>m.tags.includes('recording')&&m.kind==='remote'),code)
  }
  for(const [code,name,kind] of [['SX','MCW Studios','rental'],['PS','Palestine Music Space','programme'],['SZ','JohnPhilip School of Music','programme']] as const){
    const listing=marketByCountry[code]?.find(m=>m.name===name)
    assert.ok(listing,name)
    assert.ok(listing.tags.includes('recording')&&listing.tags.includes('rehearsal'),name)
    assert.equal(listing.kind,kind)
  }
})

test('Country sources separate field recordings, visiting crews and restricted facilities',()=>{
  for(const item of market){
    if(item.evidence){
      assert.equal(new URL(item.evidence.url).protocol,'https:')
      assert.ok(item.evidence.label.trim()&&item.evidence.url!==item.url)
    }
    if(item.kind==='field')assert.ok(item.tags.includes('records')&&!item.related)
    if(item.kind==='location')assert.ok(item.tags.includes('recording')&&!item.tags.includes('studio'))
  }
  assert.ok(marketByCountry.TF?.some(m=>m.kind==='restricted'&&m.tags.includes('rehearsal')))
  assert.ok(marketByCountry.TF?.some(m=>m.kind==='field'))
  assert.ok(marketByCountry.HM?.some(m=>m.related))
  assert.ok(marketByCountry.CX?.some(m=>m.kind==='location'&&m.evidence))
  assert.ok(marketByCountry.PW?.some(m=>['recording','studio','parts'].every(k=>m.tags.includes(k))))
})

test('Market suggestions preserve the selected place, accents and category',()=>{
  const link=new URL(marketSuggestion('São Tomé & Príncipe',categories.parts))
  assert.equal(link.protocol,'mailto:')
  assert.match(link.searchParams.get('subject')!,/São Tomé & Príncipe · Parts & cables$/)
  assert.ok(link.searchParams.get('body')!.includes('Category: Parts & cables\n'))
  assert.equal(link.searchParams.size,2)
})

test('Market countries have independent categories and separate map searches',()=>{
  assert.deepEqual(Object.keys(mapTerms).sort(),Object.keys(categories).sort())
  const searches=new Set<string>()
  for(const c of countries){
    const local=market.filter(m=>marketArea(m.country,c.code,true,m.countries))
    assert.deepEqual(local.map(m=>m.id),(marketByCountry[c.code]??[]).map(m=>m.id))
    const abroad=marketByCountry['*']!.filter(m=>!m.countries||m.countries.includes(c.code))
    assert.equal(market.filter(m=>marketArea(m.country,c.code,false,m.countries)).length,local.length+abroad.length)
    for(const key of Object.keys(categories)){
      const url=new URL(marketMap(c.name,key))
      assert.equal(url.searchParams.get('query'),mapTerms[key]+', '+c.name)
      searches.add(url.href)
      if(['RO','NL'].includes(c.code))assert.ok(local.some(m=>m.tags.includes(key)),c.name+' '+key)
    }
  }
  assert.equal(searches.size,countries.length*Object.keys(categories).length)
  assert.equal(marketText('São Paulo / București'),'sao paulo   bucuresti')
  assert.ok(marketArea('NL','',false)&&!marketArea('NL','*',true))
})

test('Destination policies only appear for supported markets and never count as local shops',()=>{
  const known=new Set(countries.map(c=>c.code))
  const sellers=market.filter(m=>m.countries)
  assert.ok(sellers.length)
  for(const s of sellers){
    assert.equal(s.country,'*')
    assert.ok(s.deliveryUrl?.startsWith('https://'))
    assert.equal(new Set(s.countries).size,s.countries!.length)
    assert.ok(s.countries!.length&&s.countries!.every(c=>known.has(c)))
    for(const c of known){
      assert.equal(marketArea(s.country,c,false,s.countries),s.countries!.includes(c))
      assert.equal(marketArea(s.country,c,true,s.countries),false)
    }
  }
})

test('Venue directory evidence matches the destination and includes a real example when confirmed',()=>{
  const listed=market.filter(m=>/^(www\.)?(cvent|tagvenue)\.com$/.test(new URL(m.url).hostname))
  assert.equal(venueAudit.size,listed.length+excludedVenues.length)
  for(const row of excludedVenues){
    const audit=venueAudit.get(row.url)
    assert.ok(audit&&['empty','unconfirmed'].includes(audit.status))
    assert.equal(audit.country,row.country)
    assert.ok(audit.heading&&!audit.example)
    assert.equal(row.category,'venues')
    assert.ok(!market.some(m=>m.url===row.url))
    assert.ok(marketByCountry[row.country]?.some(m=>m.tags.includes('venues')&&!m.audit&&!m.related))
  }
  for(const code of ['RO','NL']){
    assert.ok(listed.some(m=>m.country===code&&m.audit?.status==='listings'))
  }
  for(const row of listed){
    assert.ok(row.audit&&row.tags.includes('venues'),row.name)
    assert.equal(row.audit.country,row.country)
    assert.equal(row.audit.url,row.url)
    assert.ok(['listings','guide','index'].includes(row.audit.status))
    assert.equal(!!row.audit.example,row.audit.status==='listings')
    if(row.audit.status==='listings')assert.ok(row.audit.heading)
    if(row.audit.status==='index'){
      const local=marketByCountry[row.country]??[]
      assert.ok(local.some(m=>m.tags.includes('venues')&&!m.related&&m.audit?.status!=='index'),
        'Provide an independent venue source for '+row.country)
    }
  }
})

test('Regional downloads open the correct storefront and distinguish virtual instruments',()=>{
  const urls=new Set(regionalApps.map(m=>m.url))
  const apps=market.filter(m=>urls.has(m.url))
  assert.equal(apps.length,regionalApps.length)
  for(const row of apps){
    const url=new URL(row.url)
    assert.ok(['play.google.com','apps.microsoft.com'].includes(url.hostname))
    assert.equal(row.kind,'digital')
    assert.equal(url.searchParams.get('gl'),row.country)
    assert.ok(url.pathname.startsWith('/detail/')||url.pathname==='/store/apps/details'&&url.searchParams.has('id'))
    assert.ok(row.tags.includes('software'))
    if(row.tags.includes('instruments'))assert.equal(row.source,'Virtual instrument')
  }
})

test('Imported products are separate from general shipping policies',()=>{
  const imported=market.filter(m=>m.imported)
  assert.ok(imported.length)
  for(const row of imported){
    assert.ok(row.country!=='*'&&!row.countries&&!row.related)
    assert.match(row.source??'',/Imported product/)
    assert.ok(row.kind==='new'||row.kind==='digital')
  }
})
