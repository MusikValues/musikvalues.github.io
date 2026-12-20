import {test} from 'node:test'
import assert from 'node:assert/strict'
import {thumbnail} from '../src/lib/thumbnails.ts'
import {links} from '../src/lib/catalog.ts'
import {stories} from '../src/lib/news.ts'
import {newsImages} from '../scripts/news-images.ts'
import type {Headline} from '../scripts/feeds.ts'
import images from '../src/data/resource-images.json' with {type:'json'}

test('all resource and headline previews have a public HTTPS publisher fallback',()=>{
  const ids=new Set(links.map(l=>l.id))
  for(const key of Object.keys(images))assert.ok(ids.has(key),key)
  for(const row of [...stories,...links]){
    const {photo,icon}=thumbnail(row)
    assert.ok(icon?.startsWith('https://'),row.url)
    if(photo){
      assert.ok(photo.startsWith('https://'))
      assert.notEqual(photo,icon)
    }
  }
})

test('prefer the article photo and use video stills or album covers where applicable',()=>{
  const url='https://www.ableton.com/en/blog/test/'
  const image='https://cdn.example.org/studio.jpg'
  assert.equal(thumbnail({url,image}).photo,image)
  for(const value of ['data:image/jpeg;base64,abc','https://user@site.org/img','http://site.org/a','https://127.0.0.1/x','https://test.local/x']){
    assert.equal(thumbnail({url,image:value}).photo,undefined)
  }
  assert.equal(thumbnail({url:'https://www.youtube.com/watch?v=abcde-fghij'}).photo,'https://i.ytimg.com/vi/abcde-fghij/mqdefault.jpg')
  assert.equal(thumbnail({url:'https://www.youtube.com/channel/abc'}).photo,undefined)
  const group='/release-group/c31a5e2b-0bf8-32e0-8aeb-ef4ba9973932'
  assert.equal(thumbnail({url:'https://musicbrainz.org'+group}).photo,'https://coverartarchive.org'+group+'/front-250')
  assert.equal(thumbnail({url:'https://musicbrainz.org/tag/jazz'}).photo,undefined)
})

test('metadata lookup is bounded, same-origin and skips cached and feed pictures',async()=>{
  const root='https://www.synthtopia.com/'
  const cached=root+'cached.jpg',feed=root+'feed.jpg'
  const item=(url:string,image?:string):Headline=>({title:'Example',date:'2026-03-01',url,image})
  const items=[item(root+'a',feed),item(root+'b'),item('https://somewhere.example/story'),item(root+'c'),item(root+'d')]
  const channel={source:'Synthtopia',checked:'today',success:'today',items}
  const calls:string[]=[]
  await newsImages({channels:[channel]},{channels:[{...channel,items:[item(root+'b',cached)]}]},1,async (page,signal,allow)=>{
    calls.push(page.href)
    assert.ok(signal)
    if(!allow?.(page)||allow(new URL('https://other.example/')))return
    return root+'og.jpg'
  })
  assert.deepEqual(calls,[root+'c'])
  assert.deepEqual(items.map(i=>i.image),[feed,cached,undefined,root+'og.jpg',undefined])
  await newsImages({channels:[channel]},{channels:[]},1,async()=>{throw Error('offline')})
  assert.equal(items[4].image,undefined)
})
