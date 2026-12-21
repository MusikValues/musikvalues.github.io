import {test} from 'node:test'
import assert from 'node:assert/strict'
import {collectionName,emptyLibrary,linkId,mergeLibrary,readLibrary,shelfFor,validLink,type Bookmark,type Kind} from '../src/lib/personal.ts'

const item=(url:string,kind:Kind):Bookmark=>({id:linkId(url),link:{kind,url,title:'Timișoara · studio set',source:'Romania'}})
const recording=item('https://soundcloud.com/soliskru/frequency-march','Recording')
const artist=item('/romania/?artist=Solis#recordings','Artist')
const article=item('https://acoustics.org/meeting/','Article')
const through=(obj:unknown)=>readLibrary(JSON.stringify(obj))

test('My Library migrates browser bookmarks and keeps catalog IDs unique',()=>{
  const lib=through(['style-techno','market-1','style-techno','tool-jack'])
  assert.deepEqual(lib.items.map(i=>i.id),['style-techno','market-1','tool-jack'])
  assert.deepEqual(lib.items.map(shelfFor),['Genre','Resource','Tool'])
  assert.deepEqual(through(lib),lib)
})
test('My Library keeps listening, artists, reading and named collections across devices',()=>{
  const lib={...emptyLibrary(),collections:['My radio set'],items:[{...recording,collection:'My radio set'},artist,article]}
  assert.deepEqual(through(lib),lib)
  assert.deepEqual(lib.items.map(shelfFor),['Recording','Artist','Article'])
  assert.equal(collectionName('  My   radio set  '),'My radio set')
  assert.throws(()=>collectionName('  '))
  assert.throws(()=>collectionName('x'.repeat(65)))
})
test('import merges missing items while keeping current assignments and avoiding duplicates',()=>{
  const left=through({...emptyLibrary(),collections:['Listen'],items:[{...recording,collection:'Listen'}]})
  const right=through({...emptyLibrary(),collections:['Jazz','Listen'],items:[{...recording,collection:'Jazz'},artist]})
  const result=mergeLibrary(left,right)
  assert.deepEqual(result.collections,['Listen','Jazz'])
  assert.equal(result.items.length,2)
  assert.equal(result.items.find(i=>i.id===recording.id)?.collection,'Listen')
  assert.deepEqual(mergeLibrary(result,right),result)
  assert.equal(left.items.length,1)
})
test('import rejects invalid backups, unsafe destinations and catalog overrides',()=>{
  for(const url of ['//bad.example','/\\bad.example','javascript:alert(1)','data:text/html,test','file:///c:/private','https://user:pass@example.org','https:\n//example.org']){
    const unsafe=item(url,'Resource')
    assert.equal(validLink(unsafe.link),false)
    assert.throws(()=>through({...emptyLibrary(),items:[unsafe]}))
  }
  for(const items of [[{...artist,id:'style-techno'}],[{...recording,collection:'Unknown'}],[{id:'url:fake'}],[article,article]]){
    assert.throws(()=>through({...emptyLibrary(),items}))
  }
  assert.throws(()=>through({...emptyLibrary(),version:5}))
  assert.throws(()=>through([1]))
})
