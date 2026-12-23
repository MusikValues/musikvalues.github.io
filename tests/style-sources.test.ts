import test from 'node:test'
import assert from 'node:assert/strict'
import {indexEntries,styleProfile} from '../src/lib/genre-index.ts'
import {links,topicNames} from '../src/lib/catalog.ts'
import {listening} from '../src/lib/listening.ts'
import {editorial,evidenceLibrary,profileSources} from '../src/lib/style-sources.ts'
import {sources} from '../src/lib/source-list.ts'
import {linkKey} from '../src/lib/source-status.ts'
import {pointers} from '../scripts/style-sections.ts'
import {practice} from '../scripts/style-practice.ts'
import {musicFor} from '../src/lib/music.ts'
import credits from '../src/data/style-credits.json' with {type:'json'}
import threads from '../src/data/style-evidence-wave-threads.json' with {type:'json'}
import {contributions,scienceFor} from '../src/lib/science.ts'
import assigned from '../src/data/style-evidence-research.json' with {type:'json'}

const entries=new Map(indexEntries.map(e=>[e.id,e]))
const checked=new Set(sources.map(s=>linkKey(s.url)))
test('style-specific resources reach the right guide, bookmark index and source checker',()=>{
  const existing=new Set([...links,...contributions].map(r=>r.url))
  const ids=new Set(evidenceLibrary.map(r=>r.id))
  assert.equal(ids.size,editorial.length)
  for(const item of editorial){
    assert.ok(!existing.has(item.url),item.url)
    existing.add(item.url)
    assert.ok(checked.has(linkKey(item.url)))
    assert.equal(new URL(item.url).protocol,'https:')
    assert.doesNotMatch(item.url,/[?&](q|search_query)=|\/results\?/)
    assert.ok(item.title&&item.note&&item.source&&item.topics.length&&ids.has(item.id))
    for(const id of item.genres){
      assert.ok(entries.has(id),id)
      const {areas}=listening(entries.get(id)!)
      for(const topic of item.topics){
        const cell=areas.flatMap(a=>a.topics).find(t=>t.search.id===topic)
        assert.ok(cell?.exact.some(e=>e.url===item.url),id+'/'+topic)
        if(topic==='studies'||topic==='innovation'){
          assert.ok(scienceFor(id).find(s=>s.topic===topic)?.items.some(e=>e.url===item.url))
        }
      }
    }
  }
})
test('recording notes refer to the same track in every style and discussion links land on threads',()=>{
  for(const item of credits)for(const id of item.genres){
    const {scene,roots,commercial}=musicFor(id)
    assert.ok([...scene,...roots,...commercial].some(p=>p.direct?.url===item.url),id)
    assert.match(item.url,/\.bandcamp\.com\/track\//)
  }
  for(const item of threads){
    assert.deepEqual(item.topics,['discussions'])
    assert.equal(item.url.split('#')[0],'https://en.wikipedia.org/wiki/Talk:'+entries.get(item.genre)?.wiki)
    assert.ok(new URL(item.url).hash.length>1)
  }
})
test('technique matches require an actual term and preserve companion attribution',()=>{
  const {directions,companions}=practice([['Sound design',['Play a TB-303 with a spring reverb.']]])
  assert.deepEqual(directions.synths,['Sound design','TB-303'])
  assert.deepEqual(companions.vst,['project-jc303','TB-303'])
  assert.ok(!directions.vst&&!directions.mastering)
  assert.deepEqual(practice([['Drum machines',['Mastering the rhythm takes practice.']]]).directions,{})
  const resources=new Map(links.map(l=>[l.id,l]))
  for(const g of indexEntries)for(const t of listening(g).areas.flatMap(a=>a.topics)){
    if(t.techniqueTerm)assert.ok(t.technique&&resources.get(t.technique.id)?.topics.includes(t.search.id),g.id)
  }
})
test('selected sources, profile pointers and open topics form a partition across all 18 areas',()=>{
  for(const g of indexEntries){
    const {selected,pointed,areas}=listening(g)
    assert.equal(new Set([...selected,...pointed]).size,selected.length+pointed.length)
    for(const {search,record,selected:direct,performance,exact,direction,cue} of areas.flatMap(a=>a.topics)){
      assert.equal(selected.includes(search.id),direct)
      assert.equal(pointed.includes(search.id),!direct&&!!direction)
      assert.equal(direct,!!exact.length||!!performance||search.id==='archives'&&!!record)
      assert.ok(!cue||!direct&&!direction)
      if(cue)assert.match(cue.url,/bandcamp\.com\/track\/|soundcloud\.com\/|youtube\.com\/watch|youtu\.be\//)
      if(direction){
        const [base,text]=direction.url.split('#:~:text=')
        assert.equal(base,styleProfile(g))
        assert.ok(checked.has(linkKey(base)))
        assert.equal(decodeURIComponent(text),direction.title)
      }
    }
  }
  assert.equal(new Set(profileSources.map(r=>r.url)).size,profileSources.length)
})
test('history and profile keywords cannot create direct credits',()=>{
  assert.deepEqual(pointers([['Vocal delivery',[]]],[]),{performance:['Vocal delivery','','guide']})
  assert.deepEqual(pointers([], [['History','Mastering these rhythms requires practice.']]),{})
  assert.deepEqual(pointers([['Arrangement and recording',[]]],[]).recording,['Arrangement and recording','','guide'])
  assert.deepEqual(pointers([], [['Instrumentation','Early drum machines shaped the scene.']]).diy,['Instrumentation','drum machines','history'])
})
test('research cross-links require a specific subject and respect sensitive listening restrictions',()=>{
  for(const [id,url,topics] of assigned as [string,string,string[]][]){
    assert.ok(entries.has(id))
    for(const t of topics){
      assert.ok(Object.hasOwn(topicNames,t))
      assert.ok(listening(entries.get(id)!).areas.some(a=>a.topics.some(c=>c.search.id===t&&c.exact.some(e=>e.url===url))))
    }
  }
  const djanba=listening(entries.get('djanba')!).areas.flatMap(a=>a.topics)
  assert.ok(djanba.find(r=>r.search.id==='performance')!.exact.length)
  assert.ok(djanba.every(t=>!t.cue&&!t.performance&&!t.direction))
})
