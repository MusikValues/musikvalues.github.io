import assert from 'node:assert/strict'
import {test} from 'node:test'
import {listing,owned} from '../scripts/romania-discography.ts'
import {archiveTracks} from '../scripts/romania-archive.ts'
import {nonRecording,productionPack} from '../scripts/romania-bandcamp.ts'
import {recordings,teknoArtists} from '../src/lib/romania.ts'
import {recordingKey,timeline} from '../src/lib/recording-dates.ts'
import {recordingVersion} from '../src/lib/romania-versions.ts'
import {platform} from '../src/lib/music.ts'
import archive from '../src/data/romania-discography.json' with {type:'json'}
import additions from '../src/data/romania-scenes-expansion.json' with {type:'json'}
import {releaseReviews,firstReleases} from '../src/lib/romania-reviews.ts'

const host='https://producer.bandcamp.com'
const seed={artist:'Producer',genre:'free-tekno',scene:'tekno',source:host,url:host+'/track/one',title:'One',note:'An independent track.'}
test('discography includes the public grid and deferred releases, skips outside URLs and ignores unrelated labels',()=>{
  const html='<div data-band="{&quot;name&quot;:&quot;Producer&quot;}"><li class="music-grid-item square"><a href="/track/one">One</a></li></div>'+
    '<ul data-client-items="'+JSON.stringify(['/album/second','/track/one','//outside.invalid/album/no','/merch/poster','/track/unlisted?key=private']
      .map(page_url=>({page_url}))).replaceAll('"','&quot;')+'"></ul>'
  const page=listing(html,host)
  assert.deepEqual(page.releases,[seed.url,host+'/album/second'])
  assert.equal(owned(host,page,[seed])?.artist,seed.artist)
  assert.equal(owned(host,{...page,artist:'Some label'},[seed]),undefined)
  assert.equal(owned('https://dreamtimerec.bandcamp.com',page,[seed]),undefined)
  assert.throws(()=>listing('<html></html>',host))
})
test('band and split credits stay separate, even when the host belongs to a known performer',()=>{
  const meta={artist:seed.artist,album:'Split',tracks:[{artist:'Producer & Guest',title:'Producer & Guest - One',url:seed.url},
    {artist:'Alternate',title:'Two',url:host+'/track/two'},
    {artist:'Producer, Various Artists',title:'VA Mix',url:host+'/track/mix'}],dateType:'release' as const,date:'2025-11-25',recent:[]}
  const picks=archiveTracks(host+'/album/split',meta,[seed])
  assert.deepEqual(picks.map(r=>[r.artist,r.title]),[['Producer & Guest','One']])
})
test('cross-platform versions retain the second playback link, exceptions preserve remixes and track numbers',()=>{
  const a={...seed,artist:'TrollTekk',title:'Anoesis',date:'2020-06-11',dateType:'release'}
  const b={...a,title:'02 Anoesis',url:'https://soundcloud.com/trolltekk/anoesis',date:'2020-08-11',dateType:'upload'}
  const list=timeline([a,b],[])
  assert.equal(list.length,1)
  assert.deepEqual(list[0].alternates,[b.url])
  assert.notEqual(recordingKey(a),recordingKey({...a,title:'Anoesis (Remix)'}))
  assert.notEqual(recordingKey(a),recordingKey({...b,date:'2026-01-14'}))
  assert.equal(recordingKey({...a,artist:'A & B'}),recordingKey({...a,artist:'B & A'}))
})
test('a specific style or live performance survives merging with a generic artist catalog',()=>{
  const second={...seed,url:'https://soundcloud.com/producer/one',genre:'breakcore',format:'Live'}
  const [merged]=timeline([{...seed,format:'Track'},second],[])
  assert.equal(merged.genre,'breakcore')
  assert.equal(merged.format,'Live')
  const remix=recordings.find(r=>r.title.startsWith('Teotlatzacuilli')&&r.title.endsWith('(Lilū Remix)'))
  assert.ok(remix?.people.includes("As'teka Nahuatl")&&remix.people.includes('Lilū'))
  assert.ok(recordings.some(r=>r.artist==='MadmatiK'&&r.genre==='drum-and-bass'&&r.scene==='bass'))
  assert.ok(recordings.some(r=>r.artist==='XbonZ'&&r.title==='TeknoZone 8'&&r.format==='DJ set'))
})
test('seven investigated tekno releases keep distinct tracks, aliases and unplayable titles separate',()=>{
  assert.equal(releaseReviews.length,7)
  const soundscapes=recordings.filter(r=>r.artist==='SHMИ'&&r.note.includes('Experimente Mentale'))
  assert.equal(soundscapes.length,10)
  assert.ok(soundscapes.every(r=>r.people.includes("As'teka Nahuatl")&&r.date==='2020-05-08'&&r.scene==='techno'))
  const untitled=recordings.filter(r=>r.artist==='Vibrazione Perpetua'&&r.title.includes('Ingnoth EP'))
  assert.equal(new Set(untitled.map(t=>t.url)).size,4)
  assert.ok(untitled.every(t=>t.people.includes('Lilū')))
  assert.ok(recordings.some(t=>t.artist==='Pneumatix'&&t.title==='H3F - Ibuprofen 102'))
  for(const [url,original] of firstReleases){
    const row=recordings.find(r=>r.url===url)
    assert.equal(row?.date,original.date,url)
    assert.equal(row?.dateType,'release')
    if(row.artist==='MadmatiK')assert.ok(row.alternates?.some(a=>a.startsWith('https://soundcloud.com/madmatik/')))
  }
  for(const r of releaseReviews)if(r.guest)assert.ok(platform(r.guest.url))
})
test('a project stays searchable by its own name and the participating artist',()=>{
  for(const [name,member] of [['Nuerck','Nu Zau'],['Adrian Niculae','Priku'],['1Leu','One Lion'],['E-Mantra / Mystic Mantra','E-Mantra'],
    ['Babarunca aka Barac','Barac'],['Mr. Pan[k]sament with Oedip Piaf','Mr. Pan[k]sament']]){
    assert.ok(recordings.some(t=>t.artist===name&&t.people.includes(member)&&t.people.includes(name)),name)
  }
  const duets=recordings.filter(t=>t.source==='https://adrianrasoandfanfareciocrlia.bandcamp.com/album/devils-tale')
  assert.equal(duets.length,12)
  assert.ok(duets.every(t=>t.artist==='Adrian Raso & Fanfare Ciocărlia'&&t.date==='2014-01-17'))
  assert.equal(recordings.filter(t=>t.people.includes('Fanfare Ciocărlia')&&t.title==="Devil's Tale").length,1)
})
test('imported tracks have a playback link or match an existing version in the public directory',()=>{
  const links=new Set(recordings.flatMap(t=>[t.url,...t.alternates??[]]))
  const credits=new Set(recordings.map(recordingKey))
  for(const row of archive.additions){
    assert.ok(links.has(row.url)||credits.has(recordingKey(recordingVersion(row))),row.url)
  }
  for(const [url,items] of Object.entries(archive.excluded)){
    assert.ok(items.length>0,url)
    for(const t of items)assert.ok(platform(t.url),t.url)
  }
  for(const [url,date] of Object.entries(archive.upcoming)){
    assert.ok(!recordings.some(r=>r.url===url&&r.date===date&&date>new Date().toISOString().slice(0,10)))
  }
})
test('production kits, snippets and spoken episodes are not music singles',()=>{
  const meta={artist:'Lascu',tracks:[],recent:[],date:'2025-03-04',dateType:'release' as const}
  assert.ok(productionPack('https://lascumusic.bandcamp.com/album/construction-kit',meta))
  assert.ok(nonRecording(host,'Apollo[Snippet]'))
  assert.ok(nonRecording(host,'Elements EP (Intro & Preview)'))
  assert.ok(!nonRecording(host,'Bodrog: Trailer Music [Bonus Track]'))
  assert.ok(nonRecording('https://nelulazar.bandcamp.com/album/live-podcast-acoustic-prosodies-with-nelu-lazar','Ep. 1'))
})
test('separate positions in one album survive when the artist repeats a title',()=>{
  const url=host+'/album/ep'
  const page={artist:'Producer',date:'2021-08-03',dateType:'release' as const,album:'EP',recent:[],tracks:[
    {title:'One',url:seed.url,position:1},{title:'One',url:host+'/track/one-2',position:3}]}
  const results=timeline(archiveTracks(url,page,[seed]),[])
  assert.deepEqual(results.map(r=>r.title),['One','One (EP, track 3)'])
})
test('the archive queue accounts for every listed release and the country selection exposes all 13 scenes',()=>{
  for(const [origin,p] of Object.entries(archive.profiles)){
    assert.equal(p.total,p.seen.length)
    assert.equal(new Set(p.seen).size,p.total)
    // A fully checked snapshot contains only empty arrays, inferred as never[].
    const pending:string[]=p.pending
    for(const url of pending)assert.ok(p.seen.includes(url)&&url.startsWith(origin+'/'))
  }
  assert.equal(new Set(additions.map(r=>r.scene)).size,12)
  assert.ok(!recordings.some(r=>r.url.includes('qwentek-snk')))
  assert.ok(recordings.some(r=>r.url.includes('soundcloud.com/qwentek-1312/')))
  for(const name of ['Solis','TNTEK','Painesus','Dave Roket','Wizardac','MadmatiK','TrollTekk','S3ENIN']){
    assert.ok(teknoArtists.some(t=>t.name===name&&t.credits.length),name)
  }
  for(const r of recordings)for(const url of r.alternates??[]){
    assert.ok(platform(url))
    assert.notEqual(platform(url),platform(r.url))
  }
})
