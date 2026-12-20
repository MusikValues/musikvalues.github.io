import {test} from 'node:test'
import assert from 'node:assert/strict'
import {fullIndex,indexEntries,styleProfile} from '../src/lib/genre-index.ts'
import {references,scienceFor,topics,contributions} from '../src/lib/science.ts'

test('research cards link to distinct sources with a valid style and topic',()=>{
  const ids=new Set(fullIndex.map(g=>g.id))
  const keys=new Set<string>()
  for(const r of references){
    assert.ok(ids.has(r.genre),r.genre)
    assert.ok(topics.some(t=>t===r.topic),r.topic)
    const key=[r.genre,r.topic,r.url.toLowerCase()].join('/')
    assert.ok(!keys.has(key),key)
    keys.add(key)
    assert.ok(scienceFor(r.genre).find(a=>a.topic===r.topic)!.items.includes(r))
    assert.ok(r.title.trim()&&r.source.trim()&&r.note.trim(),r.url)
  }
  for(const r of contributions){
    assert.equal(new URL(r.url).protocol,'https:')
    assert.doesNotMatch(r.url,/\/search[?/]|[?&](q|query|search)=|scholar\.google|wikipedia\.org/i)
    assert.ok(keys.has([r.genre,r.topic,r.url.toLowerCase()].join('/')),r.url)
  }
})
test('a genre history section can explain a technical change without counting as a research finding',()=>{
  const profiles=new Map(indexEntries.map(g=>[g.id,styleProfile(g)]))
  for(const r of references.filter(r=>r.source==='Melodigging · Style history')){
    const [url,section]=r.url.split('#:~:text=')
    assert.equal(profiles.get(r.genre),url)
    assert.equal(r.topic,'innovation')
    assert.ok(section&&r.note.includes(decodeURIComponent(section)))
  }
})
test('every indexed style has a direct research or innovation source',()=>{
  const missing=fullIndex.filter(g=>scienceFor(g.id).every(area=>!area.items.length))
  assert.deepEqual(missing.map(g=>g.id),[])
})

test('discoveries have their own explanation and cannot be style history excerpts',()=>{
  for(const finding of contributions.filter(r=>r.topic==='discovery')){
    assert.doesNotMatch(finding.source,/melodigging/i)
    const study=contributions.find(r=>r.genre===finding.genre&&r.topic==='studies'&&r.url===finding.url)
    if(study)assert.notEqual(finding.note.trim(),study.note.trim(),finding.genre)
  }
})

test('the three research topics stay distinct, even where an entry is missing',()=>{
  assert.deepEqual(scienceFor('absent').map(a=>a.items.length),[0,0,0])
  assert.ok(scienceFor('jazz').every(a=>a.items.length))
})
