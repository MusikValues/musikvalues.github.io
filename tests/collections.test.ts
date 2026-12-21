import test from 'node:test'
import assert from 'node:assert/strict'
import {collectionEntries,collectionLibrary,collectionTopics,collectionTopic} from '../src/lib/collections.ts'

test('all six collections have specific public sources, access notes and unique bookmark IDs',()=>{
  assert.equal(Object.keys(collectionTopics).length,6)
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
test('unrecognised topic values fall back to all collections',()=>{
  for(const raw of [null,undefined,'','__proto__','constructor','foo'])assert.equal(collectionTopic(raw),undefined)
})
