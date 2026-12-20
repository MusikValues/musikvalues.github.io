import {test} from 'node:test'
import assert from 'node:assert/strict'
import {worldTracks,sceneFor} from '../src/lib/world.ts'
import {artistQuery} from '../src/lib/artist-search.ts'
import {archive,combineTracks,normalize,songKey} from '../src/lib/world-archive.ts'
import {musicFor,platform} from '../src/lib/music.ts'
import {fullIndex} from '../src/lib/genre-index.ts'
import {countries} from '../src/lib/countries.ts'
import {identify,genresFor,versionTitle} from '../scripts/world-import.ts'
import {artistListing,candidates,listingFor,ownedList} from '../scripts/world-collect.ts'
import {matchSlot,foreignTrack} from '../scripts/world-slots.ts'
import {alternatives} from '../scripts/world-slots.ts'
import {sceneCode} from '../scripts/world-wave.ts'
import {release} from '../scripts/world-collect.ts'
import reviewedGenres from '../src/data/world-reviewed-genres.json' with {type:'json'}
import scoped from '../src/data/world-scene-credits.json' with {type:'json'}
import guestCredits from '../src/data/world-guest-byline.json' with {type:'json'}

test('Roboith appears in the Dutch techno archive under a single artist credit',()=>{
  const nl=sceneFor('NL')
  const artist=nl.artists.find(a=>a.artist==='Roboith')!
  const sets=nl.tracks.filter(t=>t.member===artist.artist)
  assert.equal(artist.count,sets.length)
  assert.equal(artistQuery('Robotih'),artist.artist.toLowerCase())
  assert.equal(artistQuery('Røboith'),artist.artist.toLowerCase())
  assert.ok(sets.some(t=>t.genres.includes('techno')&&t.url==='https://soundcloud.com/roboith/roboith-vault-sessions'))
  assert.ok(sets.some(t=>t.genres.includes('detroit-techno')&&t.genres.includes('electro')))
})
test('all world recordings have playable addresses, local evidence and genre destinations',()=>{
  const keys=new Set<string>(),urls=new Set<string>(),styles=new Set(fullIndex.map(g=>g.id))
  const codes=new Set(countries.map(c=>c.code))
  const index=new Map<string,Set<string>>()
  const key=(p:{artist:string;title?:string})=>normalize(p.artist)+'/'+normalize(p.title??'')
  for(const r of worldTracks){
    assert.ok(codes.has(r.code)&&r.code!=='RO')
    assert.ok(r.title&&r.artist&&platform(r.url),r.url)
    assert.match(r.source,/^https:\/\//)
    if(r.creditSource)assert.match(r.creditSource,/^https:\/\/[^\s]+$/)
    if(r.date){
      assert.equal(new Date(r.date).toISOString().slice(0,10),r.date)
      assert.ok(['release','upload'].includes(r.dateType!))
    }
    assert.ok(!keys.has(songKey(r)),r.url)
    assert.ok(!urls.has(r.code+r.url),r.url)
    for(const url of r.alternates??[]){
      assert.ok(platform(url),url)
      assert.ok(url!==r.url&&!urls.has(r.code+url),url)
      urls.add(r.code+url)
    }
    keys.add(songKey(r));urls.add(r.code+r.url)
    assert.ok(r.genres.length,r.url)
    for(const id of r.genres){
      assert.ok(styles.has(id),id)
      const shelf=r.repertoire?'roots':'scene'
      const slot=shelf+'/'+id
      if(!index.has(slot))index.set(slot,new Set(musicFor(id)[shelf].flatMap(p=>p.direct?[p.direct.url,key(p)]:[])))
      const group=index.get(slot)!
      assert.ok(group.has(r.url)||group.has(key(r)),id+' '+r.url)
    }
  }
  for(const c of countries){
    const s=sceneFor(c.code)
    for(const a of s.artists){
      assert.match(a.source,/^https:\/\//)
      assert.ok(a.note&&a.count)
    }
    const dates=s.tracks.map(t=>t.date??'')
    assert.deepEqual(dates,dates.toSorted().reverse())
  }
})
test('a guest name does not become a local artist just by appearing on a shared account',()=>{
  const p={artist:'Band',code:'CA',host:'band',genre:'post-rock'}
  const m={artist:'Band',tracks:[],recent:[],date:'2020-02-02',dateType:'release' as const}
  const track={title:'Song',artist:'Guest',url:'https://band.bandcamp.com/track/song'}
  assert.equal(identify(p,m,track),undefined)
  assert.equal(identify(p,m,{...track,artist:'Band & Guest'})?.artist,'Band & Guest')
  assert.equal(ownedList(p,{artist:'Someone Else',location:'Canada',releases:[]}),false)
  const release='https://band.bandcamp.com/album/split'
  assert.deepEqual(listingFor({...p,release},new Map()),{artist:'Band',location:'',releases:[release]})
  assert.throws(()=>listingFor({...p,release:'https://example.com/album/split'},new Map()))
  assert.deepEqual(genresFor(['Canada','metal','black metal'],{...p,genre:undefined}),['black-metal'])
})
test('the import tracks pending pages and does not count unstreamable tracks as recordings',()=>{
  const valid=new Set(candidates().map(p=>p.code+p.host))
  for(const p of archive.profiles){
    assert.ok(valid.has(p.code+p.host),p.host)
    assert.ok(p.checked+p.failures<=p.listed,p.host)
    if(p.status==='Checked')assert.equal(p.listed,p.checked,p.host)
  }
  for(const t of archive.tracks){
    if(platform(t.url)==='Bandcamp')continue
    assert.ok(alternatives.some(a=>a.url===t.url&&a.page===t.source),t.url)
  }
})
test('a different edition cannot inherit a link by position alone',()=>{
  const row={title:'Song',artist:'Band',position:1},page='https://band.bandcamp.com/album/album'
  const entries=[{...row,page,url:'https://band.bandcamp.com/track/song'}]
  assert.equal(matchSlot(entries,page,row),entries[0])
  assert.equal(matchSlot(entries,page,{...row,title:'Song (Live)'}),undefined)
  assert.equal(matchSlot(entries,page,{...row,artist:'Another band'}),undefined)
  assert.equal(matchSlot(entries,page+'-2',row),undefined)
  assert.equal(foreignTrack('https://toxkapp.bandcamp.com/album/from-new-york-to-luxembourg',row),true)
  assert.equal(foreignTrack(page,row),false)
})
test('a mixed artist page only imports its own releases',()=>{
  const page='<title>Music | Postcode</title><a href="/album/zebratronic"></a><a href="https://another.bandcamp.com/track/1"></a>'
  assert.deepEqual(artistListing(page,'https://postcode.bandcamp.com').releases,['https://postcode.bandcamp.com/album/zebratronic'])
})
test('equivalent appearances merge, distinct mixes and live takes survive',()=>{
  assert.equal(normalize('Black & Blue'),normalize('Black and Blue'))
  const single={title:'Song',artist:'Band',url:'https://band.bandcamp.com/track/song'}
  const label=(album:string)=>versionTitle('band',{album,artist:'Band',tracks:[single],recent:[],date:'2020-02-02',dateType:'release'},single,'Song')
  assert.equal(label('Live Sessions'),'Song (Live Sessions)')
  assert.equal(label('Live Well, Change Often'),'Song')
  assert.equal(label('House (Demo 1995)'),'Song (House (Demo 1995))')
  const r={code:'GB',artist:'Artist',member:'Artist',title:'Work',genres:['dub'],url:'one',source:'source',dateType:'upload',date:'2020-01-02'}
  const tracks=combineTracks([r,{...r,dateType:'release',date:'2020-01-01',url:'two',genres:['roots-reggae']},
    {...r,url:'three',title:'Work (Live)'},{...r,url:'four',title:'Work (Dub Mix)'}])
  assert.equal(tracks.length,3)
  assert.deepEqual(tracks.at(-1)?.genres,['dub','roots-reggae'])
  assert.equal(tracks.at(-1)?.url,'two')
})

test('artist location is separate from the byline and ignores ambiguous places',()=>{
  const data={artist:'Artist',current:{type:'track',release_date:'2021-08-03'},trackinfo:[]}
  const page=release(`<div data-tralbum="${JSON.stringify(data).replaceAll('"','&quot;')}" data-band="{&quot;name&quot;:&quot;Label&quot;}"></div><span class="location secondary">Glasgow, UK</span>`,'https://label.bandcamp.com/track/test')
  assert.equal(page.owner,'Label')
  assert.equal(page.artist,'Artist')
  assert.equal(sceneCode(page.location),'GB')
  assert.equal(sceneCode('Montreal, Quebec'),'CA')
  assert.equal(sceneCode('Athens, Georgia'),'US')
  assert.equal(sceneCode('Georgia'),undefined)
  assert.equal(sceneCode('London'),undefined)
  assert.equal(sceneCode(''),undefined)
})
test('new country links and additional genre tags are attached to the reviewed recording',()=>{
  const urls=new Map(worldTracks.flatMap(t=>[t.url,...t.alternates??[]].map(url=>[url,t] as const)))
  for(const r of scoped){
    const t=urls.get(r.url)
    assert.equal(t?.code,r.code,r.url)
    assert.ok(t?.genres.includes(r.genre),r.url)
  }
  for(const r of reviewedGenres){
    const t=urls.get(r.url)
    assert.ok(t?.genres.includes(r.genre),r.url)
    assert.ok(r.tag&&r.source.startsWith('https://'))
  }
})
test('guest bylines only authorize a specific track on the verified host',()=>{
  const r=guestCredits.find(t=>t.alias==='Kenny Jackson and Friends')!
  const p={artist:r.artist,code:'US',host:r.host}
  const m={artist:r.artist,tracks:[],recent:[],date:'2020-02-02',dateType:'release' as const}
  const t={artist:r.alias,title:'A song',url:r.url}
  assert.equal(identify(p,m,t)?.artist,r.alias)
  assert.equal(identify(p,m,{...t,url:r.url+'-other'}),undefined)
})
