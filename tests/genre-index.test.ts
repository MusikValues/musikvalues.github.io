import {test} from 'node:test'
import assert from 'node:assert/strict'
import review from '../src/data/genre-review.json' with {type:'json'}
import profiles from '../src/data/review-profiles.json' with {type:'json'}
import {genres,byId,newStyles,topicNames} from '../src/lib/catalog.ts'
import {groups,aliasReviews,otherReviews,indexEntries,fullIndex,sources,nearby,discovery} from '../src/lib/genre-index.ts'
import {choices,listening} from '../src/lib/listening.ts'
import {sections} from '../src/lib/catalog.ts'

test('all 2048 original names have one recorded outcome and a stable MusicBrainz identifier',()=>{
  assert.equal(review.length,2048)
  for(const key of ['label','mbid'] as const)assert.equal(new Set(review.map(r=>r[key])).size,review.length)
  assert.equal(fullIndex.length,genres.length+indexEntries.length)
  assert.equal(new Set(fullIndex.map(g=>g.id)).size,fullIndex.length)
  const ids=new Set(indexEntries.map(g=>g.id))
  for(const r of review){
    assert.match(r.mbid,/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/)
    const outcomes=[!!r.alias,r.family==='other',!!r.id&&byId.has(r.id),!!r.id&&ids.has(r.id)]
    assert.equal(outcomes.filter(Boolean).length,1,r.label)
  }
  for(const entry of aliasReviews){
    assert.ok(entry.note)
    assert.ok(byId.get(entry.alias!)?.aliases.includes(entry.label))
  }
  for(const id of newStyles)assert.ok(review.some(r=>r.id===id))
  for(const r of otherReviews)assert.ok(!ids.has(r.id!))
})

test('normalization never folds two different traditions or periods into a single page',()=>{
  for(const [a,b] of [['kaseko','kaseko-guiana'],['hyper-techno','hypertechno'],['rumba','rhumba'],['classic-blues','vaudeville-blues']]){
    const first=indexEntries.find(g=>g.id===a)!
    const second=indexEntries.find(g=>g.id===b)!
    assert.notEqual(first.mbid,second.mbid)
    assert.notEqual(first.mel,second.mel)
  }
  assert.ok(byId.get('2-step')!.aliases.includes('two-step garage'))
  assert.ok(!byId.get('uk-garage')!.aliases.includes('two-step garage'))
})

test('every index page has genre records and a separate outside profile, without counting topic searches',()=>{
  const keys=new Set(indexEntries.map(g=>g.id))
  for(const profile of profiles)assert.ok(keys.has(profile.id),profile.id)
  for(const row of indexEntries){
    assert.match(row.id,/^[a-z0-9-]+$/)
    assert.ok(groups[row.family],row.id)
    const refs=sources(row)
    assert.ok(refs.some(s=>s.url.endsWith('/genre/'+row.mbid)))
    assert.ok(row.mel||profiles.some(p=>p.id===row.id),row.label)
    assert.equal(new Set(refs.map(s=>s.url)).size,refs.length,row.label)
    for(const source of refs){
      assert.ok(source.title&&source.name)
      assert.equal(new URL(source.url).protocol,'https:',source.url)
      assert.doesNotMatch(source.url,/undefined|[?&](q|search_query)=/)
    }
    for(const entry of nearby(row))assert.ok(entry.id!==row.id)
  }
})

test('topic discovery always uses the exact style and stays separate from reviewed sources',()=>{
  for(const row of indexEntries){
    const queries=discovery(row)
    assert.deepEqual(queries.map(q=>q.id),Object.keys(topicNames))
    assert.equal(new Set(queries.map(q=>q.url)).size,queries.length)
    for(const q of queries)assert.ok(decodeURIComponent(q.url).includes('"'+row.label+'"'))
  }
})

test('every indexed style has a distinct listening prompt and a valid comparison guide',()=>{
  assert.deepEqual(choices.map(c=>c[0]).sort(),indexEntries.map(g=>g.id).sort())
  assert.equal(new Set(choices.map(c=>c[2])).size,indexEntries.length)
  for(const [id,guide,prompt] of choices){
    assert.ok(byId.has(guide),id)
    assert.match(prompt,/[.?]$/,id)
  }
})

test('topic comparisons, project suggestions and style references retain their own attribution',()=>{
  for(const row of indexEntries){
    const {areas,guide}=listening(row)
    const urls=new Set(sources(row).map(s=>s.url))
    assert.deepEqual(areas.map(a=>a.id),Object.keys(sections))
    assert.deepEqual(areas.flatMap(a=>a.topics.map(t=>t.search.id)),Object.keys(topicNames))
    for (const area of areas) {
      assert.ok(urls.has(area.anchor.url.split('#:~:')[0])||urls.has(area.anchor.url),row.id)
      for (const {search,record,exact,example,technique} of area.topics) {
        assert.ok(example||exact.length,row.id+'/'+search.id)
        if(record)assert.ok(urls.has(record.url))
        if(example)assert.ok(example.genres.includes(guide.id))
        if(area.id==='diy')assert.ok(technique)
        const items=[...exact,example,technique].filter(i=>!!i)
        assert.equal(new Set(items.map(item=>item.url)).size,items.length,row.id+'/'+search.id)
        for(const item of items){
          assert.ok(item.topics.includes(search.id))
          assert.notEqual(item.url,search.url)
        }
      }
    }
  }
})
