import {test} from 'node:test'
import assert from 'node:assert/strict'
import {market,marketByCountry,categories,kinds} from '../src/lib/market.ts'
import {marketMap,mapTerms,marketArea,marketText} from '../src/lib/market-filters.ts'
import {countries} from '../src/lib/countries.ts'
import {countryCode} from '../src/lib/visitor.ts'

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

test('Market countries have independent categories and separate map searches',()=>{
  assert.deepEqual(Object.keys(mapTerms).sort(),Object.keys(categories).sort())
  const searches=new Set<string>()
  for(const c of countries){
    const local=market.filter(m=>marketArea(m.country,c.code,true))
    assert.deepEqual(local.map(m=>m.id),(marketByCountry[c.code]??[]).map(m=>m.id))
    assert.equal(market.filter(m=>marketArea(m.country,c.code,false)).length,local.length+marketByCountry['*']!.length)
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
