import {test} from 'node:test'
import assert from 'node:assert/strict'
import {makeSearch} from '../src/lib/universal-data.ts'
import {matchRows,shardFor,terms} from '../src/lib/universal-search.ts'

const {manifest,shards}=makeSearch([
  {id:'style-free-tekno',title:'Free tekno',source:'Genre',text:'Freetekno',url:'/base/genres/free-tekno/'},
  {id:'tool-test',title:'Lab C++',source:'Test audio tools',text:'Test',url:'https://example.com/tool'},
  {id:'market-test',title:'Reserved room',source:'Test studio',text:'test',marketCountry:'NL',unchecked:true,url:'https://example.com/room'},
  {id:'market-other',title:'Reserved room',source:'Test studio',text:'test',marketCountry:'NL',url:'https://example.com/other'}
],'/base/')
function search(value:string,code?:string){
  const words=terms(value)
  const shard=shardFor(words,manifest.prefixes)
  return matchRows([...shards.get(shard??'')??[]],words,manifest.countries.find(([key])=>key===code))
}
test('search resolves Romanian and world artists and links directly to the chosen recording',()=>{
  assert.equal(search('Solis').get('Artists')?.[0].url,'/base/romania/?artist=Solis#recordings')
  for(const name of ['Røboith','Robotih','ROBOITH'])assert.equal(search(name).get('Artists')?.[0].url,'/base/scenes/nl/?artist=Roboith#recordings')
  assert.equal(search('solis march freque').get('Recordings')?.[0].url,'https://soundcloud.com/soliskru/frequency-march')
  assert.equal(search('Roboith','RO').get('Artists'),undefined)
  assert.ok(search('TNTEK','RO').get('Recordings')?.length)
})
test('results use diacritics, word prefixes and exact short tokens, avoid duplicate playback URLs',()=>{
  assert.deepEqual(terms('Timișoara / hip-hop'),['timisoara','hip','hop'])
  assert.ok(search('C++','RO').get('Free Tools')?.length)
  assert.ok(search('free-tek','RO').get('Genres')?.some(r=>r.title==='Free tekno'))
  const tracks=search('solis').get('Recordings')!
  assert.equal(new Set(tracks.map(r=>r.url)).size,tracks.length)
  assert.equal(search('   ').size,0)
})
test('market listings respect country and verification flags',()=>{
  assert.equal(search('reserved room','RO').get('Market'),undefined)
  assert.deepEqual(search('reserved room','NL').get('Market')?.map(r=>r.url),['https://example.com/other'])
})
