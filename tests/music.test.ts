import {test} from 'node:test'
import assert from 'node:assert/strict'
import {genres,families} from '../src/lib/catalog.ts'
import {fullIndex} from '../src/lib/genre-index.ts'
import {availableShelves,listenLink,listeningIndex,musicFor,shelves,shelfKeys,platform} from '../src/lib/music.ts'
import {recordings,scenes,cities,teknoArtists} from '../src/lib/romania.ts'
import directCredits from '../src/data/recordings.json' with {type:'json'}
import cuts from '../src/data/album-tracks.json' with {type:'json'}
import images from '../src/data/recording-images.json' with {type:'json'}

test('every style has named listening selections, with no empty categories or duplicate credits',()=>{
  for(const g of fullIndex){
    const groups=musicFor(g.id)
    const urls=new Set<string>()
    const options=availableShelves(g.id)
    assert.ok(options.length,g.id)
    assert.ok(Object.values(groups).flat().some(p=>p.title?.trim()),'Missing work or recording title for '+g.id)
    assert.deepEqual(listeningIndex(g.id).map(s=>s.slug),options.map(k=>shelves[k].slug))
    for(const key of shelfKeys){
      assert.equal(options.includes(key),groups[key].length>0,g.id)
      const seen=new Set<string>()
      for(const pick of groups[key]){
        assert.ok(pick.artist.trim()&&!/^[+=]/.test(pick.artist),g.id)
        const credit=pick.artist+' — '+(pick.title??'')
        assert.ok(!seen.has(credit),g.id+' '+credit)
        seen.add(credit)
        const link=listenLink(pick)
        if(!pick.direct)assert.equal(link,undefined)
        else{
          assert.ok(pick.title?.trim(),g.id+' '+pick.artist)
          assert.ok(link&&['YouTube','Bandcamp','SoundCloud'].includes(link.label))
          assert.equal(new URL(link.url).protocol,'https:')
          assert.ok(!urls.has(link.url),g.id+' '+link.url)
          urls.add(link.url)
        }
        if(key==='scene')assert.ok(!groups.commercial.some(p=>p.artist===pick.artist),g.id)
      }
    }
  }
})

test('all guides include a direct recording, session or performance and each family has major artists',()=>{
  for(const g of genres)assert.ok(Object.values(musicFor(g.id)).flat().some(p=>p.direct),g.id)
  for(const f of families)assert.ok(musicFor(f.id).commercial.length,f.id)
  const resolved=new Map(cuts.map(([album,,url])=>[album,url]))
  for(const [id,,,url] of directCredits){
    const target=resolved.get(url)??url
    assert.ok(Object.values(musicFor(id)).flat().some(p=>p.direct?.url===target||p.reference===target),id+' '+target)
  }
  for(const [url,image] of Object.entries(images)){
    assert.ok(directCredits.some(row=>row[3]===url)||recordings.some(r=>r.url===url))
    assert.equal(new URL(image).protocol,'https:')
  }
})

test('Romanian artists are discoverable from their genre, with sources for each credit',()=>{
  assert.ok(cities.length>=20)
  assert.equal(new Set(recordings.map(r=>r.url)).size,recordings.length)
  for(const key of Object.keys(scenes))assert.ok(recordings.some(r=>r.scene===key),key)
  for(const r of recordings){
    assert.ok(r.style&&scenes[r.scene]&&r.artist&&r.title&&r.note,r.url)
    assert.equal(new URL(r.source).protocol,'https:')
    assert.ok(musicFor(r.genre).scene.some(p=>p.direct?.url===r.url),r.url)
  }
  const tekno=recordings.filter(r=>r.scene==='tekno')
  assert.ok(teknoArtists.find(a=>a.name==='KuKilla')?.credits.some(r=>r.title.includes('Remix')))
  assert.ok(teknoArtists.every(a=>a.credits.length&&a.credits.every(r=>r.scene==='tekno')))
  assert.ok(tekno.some(r=>r.format==='DJ set'))
  for(const artist of ['Pneumatix','KZM','vremir','DigiModz','mental REAPER','KuKilla','Bombastek']){
    assert.ok(tekno.some(r=>r.artist.includes(artist)&&r.format==='Track'),artist)
  }
})

test('only individual recording URLs qualify for playback',()=>{
  for(const url of ['https://artist.bandcamp.com/album/ep','https://bandcamp.com/search?q=artist',
      'https://soundcloud.com/artist','https://soundcloud.com/artist/sets/ep','https://soundcloud.com/search/sounds?q=artist',
      'https://www.youtube.com/results?search_query=music','https://www.youtube.com/playlist?list=abc']){
    assert.equal(platform(url),undefined)
  }
})

test('all populated underground selections have a playable destination',()=>{
  for(const g of fullIndex){
    const scene=musicFor(g.id).scene
    if(scene.length)assert.ok(scene.some(p=>p.direct),g.id)
    if(g.id!=='djanba')assert.ok(Object.values(musicFor(g.id)).flat().some(p=>p.direct),g.id)
  }
})

test('independent artists come first for active scenes and commercial releases stay separate',()=>{
  for(const g of fullIndex.filter(g=>g.family==='electronic'))assert.ok(musicFor(g.id).scene.some(p=>p.direct),g.id)
  assert.equal(availableShelves('techno')[0],'scene')
  assert.equal(availableShelves('k-pop')[0],'commercial')
  assert.equal(availableShelves('aak')[0],'roots')
  assert.ok(musicFor('romanian-minimal').scene.some(p=>p.artist==='Fujin'&&p.direct?.url.endsWith('/track/romaneasca')))
  assert.ok(musicFor('techno').commercial.some(p=>p.artist==='Charlotte de Witte'))
  assert.ok(musicFor('pop').commercial.some(p=>p.artist==='Taylor Swift'))
  assert.ok(musicFor('k-pop').commercial.some(p=>p.artist==='BTS'))
  assert.ok(musicFor('berlin-school').scene.some(p=>p.artist==='Alba Ecstasy'))
})
