import { test } from 'node:test'
import assert from 'node:assert/strict'
import { genres, links, sections, topicNames } from '../src/lib/catalog.ts'
import { focusFor, readingList, projectFor, projectPairs, suggestedStyles, topicSearches } from '../src/lib/guides.ts'

test('every full guide offers a direct performance, archive, community and studio reference', () => {
  for (const { id } of genres) {
    const direct = readingList(id).filter(r=>r.match==='direct').map(r=>r.item)
    for (const topics of [['performance'],['archives'],Object.keys(sections.communities.topics),['production','mixing','recording','mastering']]) {
      assert.ok(direct.some(l=>l.topics.some(t=>topics.includes(t))), id+' / '+topics.join(', '))
    }
    assert.ok(direct.every(l=>l.genres.includes(id)))
  }
})

test('all full guides have a direct resource for every topic without counting searches or shared guides', () => {
  for(const g of genres){
    for (const topic of Object.keys(topicNames)) {
      const direct=links.filter(l=>l.genres.includes(g.id)&&l.topics.includes(topic))
      assert.ok(direct.length,g.id+' '+topic)
      assert.ok(direct.some(l=>!/[?&](q|search_query)=|\/search\//.test(l.url)),g.id+' '+topic)
    }
  }
})

test('every DIY topic pairs an external project with music from the exact style', () => {
  for(const {id} of genres) {
    const pairs = projectPairs(id)
    assert.deepEqual(pairs.map(p=>p.topic),Object.keys(sections.diy.topics))
    for(const {topic,example,guide,direct} of pairs){
      assert.ok(example.genres.includes(id),id+' / '+topic)
      assert.equal(example.topics.includes(topic),direct)
      assert.ok(guide.topics.includes(topic))
      assert.notEqual(guide.url,example.url)
      assert.ok(!guide.genres.length || guide.genres.includes(id))
      assert.ok(readingList(id).some(e=>e.item.id===guide.id))
    }
  }
})

test('no topic relies solely on shared material or a search URL', () => {
  for (const {id} of genres) {
    const rows=readingList(id)
    assert.equal(new Set(rows.map(r=>r.item.url)).size,rows.length,id)
    for (const topic in topicNames) {
      assert.ok(rows.some(r=>r.match!=='common'&&r.item.topics.includes(topic)), id+' '+topic)
    }
    for (const {match,item} of rows) {
      if(match==='pick') assert.ok(suggestedStyles(item).includes(id))
    }
    const focus=focusFor(id)
    assert.ok(projectFor(focus).type)
    assert.ok(!focus.note.includes('http'))
    assert.ok(focus.artist&&focus.focus)
    for (const route of topicSearches(id)){
      assert.ok(Object.hasOwn(topicNames,route.topic))
      assert.equal(new URL(route.url).protocol,'https:')
      assert.ok(!links.some(l=>l.url===route.url))
    }
  }
})
