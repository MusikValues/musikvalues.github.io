import {test} from 'node:test'
import assert from 'node:assert/strict'
import {explorerIndex} from '../src/lib/explorer.ts'
import {branches,findStyles} from '../src/lib/explorer-selection.ts'
import {fullIndex,groups} from '../src/lib/genre-index.ts'
import {countryCode} from '../src/lib/visitor.ts'
import {recordings} from '../src/lib/romania.ts'
import {platform} from '../src/lib/music.ts'

const styles=explorerIndex()
test('style explorer only displays known styles, verified country codes and playable link formats',()=>{
  const keys=new Set(styles.map(row=>row.id))
  assert.equal(keys.size,fullIndex.length)
  for(const s of styles){
    assert.ok(groups[s.family])
    if(s.recording)assert.ok(platform(s.recording.url))
    assert.ok(s.related.every(id=>keys.has(id)&&id!==s.id))
    for(const [code,n] of s.places){
      assert.equal(countryCode(code),code)
      assert.ok(n>0)
    }
  }
})
test('Explorer branches distinguish editorial relations from other family members and preserve local filters',()=>{
  const dub=styles.find(s=>s.id==='dub-techno')!
  assert.ok(findStyles(styles,'electronic','DúbTechno').includes(dub))
  assert.ok(!findStyles(styles,'jazz','DúbTechno').includes(dub))
  const {related,peers}=branches(styles,dub)
  assert.ok(related.some(s=>s.id==='dub'))
  assert.ok(peers.every(s=>s.id!==dub.id&&s.family===dub.family&&!related.includes(s)))
  const subset=[dub,related[0]]
  assert.deepEqual(branches(subset,dub).related,[related[0]])
  assert.equal(dub.places.find(([key])=>key==='RO')?.[1],recordings.filter(r=>r.genre===dub.id).length)
})
