import {test} from 'node:test'
import assert from 'node:assert/strict'
import {countryCode,countryRoute,localCountry} from '../src/lib/visitor.ts'
import {countries} from '../src/lib/countries.ts'
import {fullIndex} from '../src/lib/genre-index.ts'
import {onRequestGet} from '../functions/country.json.ts'

test('the manual choice overrides the host and the host overrides device settings',()=>{
  assert.equal(localCountry('FR','DE','Europe/Bucharest',['en-GB']),'FR')
  assert.equal(localCountry(null,'DE','Europe/Bucharest',['en-GB']),'DE')
  assert.equal(localCountry(null,'XX','Europe/Bucharest',['en-GB']),'RO')
  assert.equal(localCountry(null,null,'Europe/Paris',['ro-RO']),'FR')
  assert.equal(localCountry(null,null,'Asia/Calcutta'),'IN')
  assert.equal(localCountry(null,null,'America/New_York'),'US')
  assert.equal(localCountry(null,null,'Europe/Stockholm'),'SE')
  assert.equal(localCountry(null,null,'UTC',['invalid locale','ro-RO']),'RO')
  assert.equal(localCountry(null,null,'UTC',['en']),undefined)
  assert.equal(localCountry('//outside.invalid','T1','constructor'),undefined)
  assert.equal(countryRoute('RO'),'romania/')
  assert.equal(countryRoute('JP'),'scenes/jp/')
  assert.equal(countryRoute(),'scenes/')
})
test('country routes and the local scene directory stay aligned',()=>{
  const ids=new Set(fullIndex.map(g=>g.id))
  assert.equal(new Set(countries.map(c=>c.route)).size,countries.length)
  for(const c of countries){
    assert.equal(countryCode(c.code),c.code)
    assert.match(c.area,/^[a-f0-9-]{36}$/)
    for(const id of c.ids)assert.ok(ids.has(id),id)
    for(const p of c.profiles)assert.match(p.host,/^[a-z0-9-]+$/)
  }
})
test('edge detection returns only a country and never caches a visitor response',async()=>{
  const response=onRequestGet({request:{cf:{country:'JP'}}})
  assert.deepEqual(await response.json(),{country:'JP'})
  assert.match(response.headers.get('Cache-Control')??'',/no-store/)
  assert.deepEqual(await onRequestGet({request:{}}).json(),{country:null})
})
