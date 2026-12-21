import test from 'node:test'
import assert from 'node:assert/strict'
import {collectionEntries,collectionLibrary,collectionTopics,collectionTopic,soundGroups} from '../src/lib/collections.ts'

test('all collections have specific public sources, access notes and unique bookmark IDs',()=>{
  for(const topic of Object.keys(collectionTopics)){
    assert.equal(collectionTopic(topic),topic)
    assert.ok(collectionEntries.filter(row=>row.topic===topic).length>=4)
  }
  for(const row of collectionEntries){
    assert.match(row.id,/^collection-[a-z-]+$/)
    assert.ok(row.note&&row.title&&row.access&&row.source)
    assert.equal(new URL(row.url).protocol,'https:')
    assert.ok(collectionLibrary.some(entry=>entry.id===row.id&&entry.url===row.url&&entry.text.includes(row.note)))
  }
  assert.equal(new Set(collectionEntries.map(row=>row.url)).size,collectionEntries.length)
  assert.equal(new Set(collectionEntries.map(row=>row.id)).size,collectionEntries.length)
})
test('each sound has one searchable group and a reuse note',()=>{
  const sounds=collectionEntries.filter(row=>row.topic==='sound-library')
  for(const [key,label] of Object.entries(soundGroups)){
    const members=sounds.filter(row=>row.group===key)
    assert.ok(members.length>=5,label)
    for(const row of members){
      const saved=collectionLibrary.find(entry=>entry.id===row.id)
      assert.ok(saved?.text.includes(label),row.id)
      assert.ok(saved?.text.includes(row.access),row.id)
    }
  }
  for(const row of collectionEntries){
    if(row.topic==='sound-library')assert.ok(row.group&&Object.hasOwn(soundGroups,row.group),row.id)
    else assert.equal(row.group,undefined,row.id)
  }
})
test('study collections link to populated shelves and sound groups',()=>{
  for(const topic of ['history','instruments','engineering','education'] as const){
    const rows=collectionEntries.filter(row=>row.topic===topic)
    assert.ok(rows.length>=5,topic)
    const related=new URL(collectionTopics[topic].route,'https://example.org/')
    if(related.pathname!=='/collections/')continue
    const target=collectionTopic(related.searchParams.get('topic'))
    const group=related.searchParams.get('group')
    assert.ok(target&&collectionEntries.some(row=>row.topic===target&&(!group||row.group===group)),topic)
  }
})
test('unrecognised topic values fall back to all collections',()=>{
  for(const raw of [null,undefined,'','__proto__','constructor','foo'])assert.equal(collectionTopic(raw),undefined)
})
