import test from 'node:test'
import assert from 'node:assert/strict'
import {freeTools,toolCategories,toolLibrary,toolFormats,toolPlatforms,matchesTool,matchingBuilds} from '../src/lib/free-tools.ts'

test('Free Tools covers all twelve categories with distinct source links and stable bookmark IDs',()=>{
  assert.equal(Object.keys(toolCategories).length,12)
  for(const category of Object.keys(toolCategories)){
    assert.ok(freeTools.filter(t=>matchesTool(t,{category})).length>=4,category)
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

test('free desktop hosts, plug-ins and browser builds stay distinct',()=>{
  const tool=(id:string)=>freeTools.find(t=>t.id===id)!
  for(const id of ['tool-vcv-rack','tool-giada','tool-bespoke']){
    assert.ok(matchesTool(tool(id),{os:'linux',format:'standalone'}))
    assert.equal(matchesTool(tool(id),{format:'vst3'}),false)
  }
  assert.ok(matchesTool(tool('tool-odin'),{os:'linux',format:'lv2'}))
  assert.equal(matchesTool(tool('tool-odin'),{os:'macos',format:'lv2'}),false)
  assert.deepEqual(matchingBuilds(tool('tool-span'),{format:'vst2'}).map(([os])=>os),['windows'])
  for(const id of ['tool-chuck','tool-csound']){
    assert.ok(matchesTool(tool(id),{category:'code',os:'web',format:'browser'}))
    assert.equal(matchesTool(tool(id),{os:'web',format:'standalone'}),false)
  }
})

test('browser playgrounds, modular builds and free effect formats stay separate',()=>{
  const ids=(filters:Parameters<typeof matchesTool>[1])=>freeTools.filter(t=>matchesTool(t,filters)).map(t=>t.id)
  assert.deepEqual(ids({q:'Ableton Playground',os:'web',format:'browser'}).sort(),['tool-learning-music','tool-learning-synths'])
  assert.deepEqual(ids({q:'Ableton Playground',format:'standalone'}),[])
  assert.deepEqual(ids({q:'DX7 SysEx',license:'open',os:'windows',format:'vst3'}),['tool-dexed'])
  assert.deepEqual(ids({q:'sfz',category:'synths',format:'lv2',os:'linux'}),['tool-sfizz'])
  assert.deepEqual(ids({q:'Chowdhury',format:'au',os:'macos'}).sort(),['tool-byod','tool-chow-tape'])
  assert.deepEqual(ids({q:'Chowdhury',format:'au',os:'windows'}),[])
  assert.ok(ids({category:'effects',format:'clap',os:'linux'}).includes('tool-wolf-shaper'))
  const cardinal=freeTools.find(t=>t.id==='tool-cardinal')!
  assert.ok(matchesTool(cardinal,{os:'web',format:'browser'}))
  assert.ok(matchesTool(cardinal,{os:'windows',format:'vst3'}))
  assert.equal(matchesTool(cardinal,{os:'web',format:'vst3'}),false)
})

test('licence limits and platform constraints remain searchable',()=>{
  const ids=(filters:Parameters<typeof matchesTool>[1])=>freeTools.filter(t=>matchesTool(t,filters)).map(t=>t.id)
  assert.deepEqual(ids({category:'dj',q:'non-professional',license:'freemium'}),['tool-virtualdj'])
  assert.deepEqual(ids({category:'visuals',q:'non-commercial',os:'macos'}),['tool-touchdesigner'])
  assert.deepEqual(ids({category:'measurement',q:'ARTA',os:'linux'}),[])
  assert.deepEqual(ids({category:'measurement',q:'ARTA',os:'windows'}),['tool-arta'])
  assert.ok(ids({category:'samples',q:'CC0',format:'samples'}).length>=2)
})
