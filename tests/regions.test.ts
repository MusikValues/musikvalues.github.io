import {test} from 'node:test'
import assert from 'node:assert/strict'
import {countries} from '../src/lib/countries.ts'
import {fullIndex} from '../src/lib/genre-index.ts'
import {regionFor} from '../src/lib/regions.ts'
import {sceneFor} from '../src/lib/world.ts'
import {recordings} from '../src/lib/romania.ts'
import {newsCountries} from '../src/lib/news-regions.ts'
import {parseFeed} from '../scripts/feeds.ts'
import {countryCode} from '../src/lib/visitor.ts'

test('each selectable country uses only its documented styles and direct recordings',()=>{
  const ids=new Set(fullIndex.map(g=>g.id))
  for(const c of countries){
    assert.equal(countryCode(c.code),c.code)
    const tracks=c.code==='RO'?recordings.map(r=>({url:r.url,genres:[r.genre]})):sceneFor(c.code).tracks
    const index=new Map(tracks.map(t=>[t.url,t.genres]))
    const local=regionFor(c.code)
    assert.equal(local.count,tracks.length)
    assert.deepEqual(new Set(local.ids),new Set([...c.ids,...tracks.flatMap(t=>t.genres)].filter(id=>ids.has(id))))
    for(const [id,picks] of Object.entries(local.samples)){
      assert.ok(picks.length<=4)
      for(const row of picks)assert.ok(index.get(row.url)?.includes(id),c.code+' '+id+' '+row.url)
    }
    assert.ok(local.recent.length<=12)
    assert.deepEqual(local.recent.map(r=>r.date),local.recent.map(r=>r.date).sort().reverse())
    for(const row of local.recent)assert.ok(index.has(row.url)&&row.date)
    if(!tracks.length)assert.equal(local.recent.length,0)
  }
})
test('news associates only stated places and reviewed scene terms',()=>{
  assert.deepEqual(newsCountries('Playing a borrowed instrument'),[])
  assert.deepEqual(newsCountries('Milan Card and New Mexico'),[])
  assert.deepEqual(newsCountries('Bucharest sets up its summer jazz stage'),['RO'])
  assert.deepEqual(newsCountries('Timișoara and Romania'),['RO'])
  assert.deepEqual(newsCountries('Klezmer in Berlin and Paris').sort(),['DE','FR'])
  assert.deepEqual(newsCountries('Hearing a new genre in a UK-based test'),['GB'])
})
test('an RSS item can identify a country through its artist credits without retaining article copy',()=>{
  const [story]=parseFeed('<rss><channel><item><title>A new tour</title><description>Featuring a producer from Cluj-Napoca</description><link>https://example.org/show</link><pubDate>2026-01-01</pubDate></item></channel></rss>',new Date('2026-01-02'))
  assert.deepEqual(story.countries,['RO'])
  assert.ok(!JSON.stringify(story).includes('producer'))
})
