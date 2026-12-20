import {test} from 'node:test'
import assert from 'node:assert/strict'
import {market,categories,kinds} from '../src/lib/market.ts'
import {countryCode} from '../src/lib/visitor.ts'

test('Market has unique, public destinations with supported country and category labels',()=>{
  assert.equal(new Set(market.map(row=>row.id)).size,market.length)
  for(const item of market){
    const url=new URL(item.url)
    assert.ok(url.protocol==='https:'&&!url.username&&!url.password&&url.hostname.includes('.'),item.name)
    assert.ok(item.country==='*'||countryCode(item.country)===item.country,item.name)
    assert.ok(item.name.trim()&&item.description.trim()&&item.location&&item.kindName&&item.categoryName,item.name)
  }
  for(const key of Object.keys(categories))assert.ok(market.some(m=>m.category===key),key)
  for(const key of Object.keys(kinds))assert.ok(market.some(m=>m.kind===key),key)
})
