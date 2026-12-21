import {test} from 'node:test'
import assert from 'node:assert/strict'
import {atlas,coverageBand} from '../src/lib/atlas.ts'
import {shapes} from '../src/lib/atlas-shapes.ts'
import {recordings} from '../src/lib/romania.ts'
import {sceneFor} from '../src/lib/world.ts'
import {countries} from '../src/lib/countries.ts'
import {marketByCountry} from '../src/lib/market.ts'

test('atlas selector includes every territory and labels only real Natural Earth positions',()=>{
  assert.deepEqual(atlas.map(c=>c.code),countries.map(c=>c.code))
  assert.deepEqual(atlas.filter(c=>!shapes[c.code]).map(c=>c.code),['UM'])
  for(const [x,y,d] of Object.values(shapes)){
    assert.ok(x>0&&x<=4320&&y>0&&y<=2160)
    assert.match(d,/^[MZ0-9 ]*$/)
  }
  assert.deepEqual([0,1,9,10,99,100,999,1000].map(coverageBand),[0,1,1,2,2,3,3,4])
})
test('atlas counts, samples, country links and market categories come from the corresponding local catalogs',()=>{
  for(const entry of atlas){
    const data=entry.code==='RO'?recordings:sceneFor(entry.code).tracks
    assert.equal(entry.tracks,data.length)
    assert.equal(entry.sample?.url,data[0]?.url)
    assert.equal(entry.route,entry.code==='RO'?'romania/':'scenes/'+entry.code.toLowerCase()+'/')
    for(const category of entry.categories)assert.ok(marketByCountry[entry.code]?.some(m=>m.tags.includes(category)))
  }
})
