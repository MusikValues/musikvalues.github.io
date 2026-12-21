import test from 'node:test'
import assert from 'node:assert/strict'
import {freeTools,toolCategories,toolLibrary,toolFormats,toolPlatforms,matchesTool,matchingBuilds} from '../src/lib/free-tools.ts'

test('Free Tools covers all twelve categories with distinct source links and stable bookmark IDs',()=>{
  assert.equal(Object.keys(toolCategories).length,12)
  for(const category of Object.keys(toolCategories)){
    assert.ok(freeTools.filter(t=>matchesTool(t,{category})).length>=2,category)
  }
  assert.equal(new Set(freeTools.map(t=>t.url)).size,freeTools.length)
  assert.equal(new Set(freeTools.map(t=>t.id)).size,freeTools.length)
  for(const tool of freeTools){
    assert.match(tool.id,/^tool-[a-z0-9-]+$/)
    assert.equal(new URL(tool.url).protocol,'https:')
    assert.ok(tool.note&&tool.terms)
    assert.ok(toolLibrary.find(entry=>entry.id===tool.id&&entry.url===tool.url&&entry.text.includes(tool.creator)))
    assert.ok(matchesTool(tool,{}))
    for(const [os,formats] of matchingBuilds(tool,{})){
      assert.ok(Object.hasOwn(toolPlatforms,os)&&formats.length>0)
      for(const f of formats)assert.ok(Object.hasOwn(toolFormats,f))
    }
  }
})

test('plug-in formats are scoped to the selected platform and free edition',()=>{
  const synth=freeTools.find(t=>t.title==='Surge XT')!
  assert.ok(matchesTool(synth,{q:'Sürge',os:'linux',license:'open',format:'clap',category:'synths'}))
  assert.equal(matchesTool(synth,{os:'windows',format:'au'}),false)
  assert.deepEqual(matchingBuilds(synth,{format:'au'}).map(([os])=>os),['macos'])
  assert.deepEqual(matchingBuilds(synth,{format:'lv2'}).map(([os])=>os),['linux'])
  assert.equal(matchesTool(freeTools.find(t=>t.title==='Sonic Pi')!,{format:'vst3'}),false)
  assert.ok(!freeTools.some(t=>matchesTool(t,{license:'trial'})))
})

test('search combines maker, platform and purpose and separates hardware from desktop builds',()=>{
  const hits=freeTools.filter(t=>matchesTool(t,{q:'EQ dynamic Dawn',os:'windows',format:'vst3'}))
  assert.deepEqual(hits.map(t=>t.id),['tool-nova'])
  const plans=freeTools.filter(t=>matchesTool(t,{license:'designs'}))
  assert.ok(plans.length>=2)
  assert.ok(plans.every(t=>!matchesTool(t,{os:'windows'})&&matchesTool(t,{format:'plans'})))
  assert.ok(freeTools.some(t=>matchesTool(t,{category:'samples',format:'browser'})))
})
