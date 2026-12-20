import assert from 'node:assert/strict'
import {test} from 'node:test'
import {bandcampTracks,parseBandcamp} from '../scripts/romania-bandcamp.ts'
import {recordingKey,timeline} from '../src/lib/recording-dates.ts'
import {recordings,teknoArtists} from '../src/lib/romania.ts'
import {due} from '../scripts/refresh-romania.ts'
import {soloTrack} from '../scripts/romania-soundcloud.ts'

const url='https://producer.bandcamp.com/track/one'
const seed={url,artist:'Producer',title:'One',genre:'free-tekno',scene:'tekno',source:url,note:'A single.'}
test('Bandcamp prefers the release over a later upload and follows only playable tracks by credited artists',()=>{
  const data={current:{type:'album',title:'Season',publish_date:'01 Jun 2026 00:00:00 GMT'},
    artist:'Label',album_release_date:'01 May 2024 00:00:00 GMT',
    trackinfo:[
      {title:'Producer - One',artist:'Producer',duration:141,file:{},title_link:'/track/one'},
      {title:'Two',artist:'Another artist',duration:141,file:{},title_link:'/track/two'},
      {title:'Preview',artist:'Producer',duration:141,file:null,title_link:'/track/three'},
      {title:'Bad link',artist:'Producer',duration:141,file:{},title_link:'//other.com/track/four'}
    ]}
  const page=(d:unknown)=>'<div data-tralbum="'+JSON.stringify(d).replaceAll('"','&quot;')+'"></div>'+
    '<div id="discography"><ul><a href="/track/one">A</a><a href="/track/one">B</a>'+
    '<a href="https://elsewhere.invalid/track/new">C</a></ul></div>'
  const album='https://producer.bandcamp.com/album/season'
  const meta=parseBandcamp(page(data),album)
  assert.deepEqual(meta.unavailable?.map(t=>[t.position,t.title]),[[3,'Preview'],[4,'Bad link']])
  assert.equal(meta.date,'2024-05-01')
  assert.equal(meta.dateType,'release')
  assert.deepEqual(meta.recent,[url])
  assert.deepEqual(bandcampTracks(album,meta,[seed]).map(t=>[t.title,t.url]),[['One',url]])
  const undated={...data,album_release_date:null}
  const published=parseBandcamp(page(undated),album)
  assert.equal(published.dateType,'upload')
  assert.equal(published.date,'2026-06-01')
  assert.throws(()=>parseBandcamp(page({...undated,current:{}}),album))
})

test('Bandcamp joint credits in track titles stay searchable and cannot duplicate an existing collaboration',()=>{
  const credit='MadmatiK & mental REAPER'
  const meta={artist:'mental REAPER',date:'2021-06-05',dateType:'release' as const,recent:[],
    tracks:[{title:'MadmatiK & Mental REAPER - Ouroboros',url}]}
  const [song]=bandcampTracks(url,meta,[{...seed,artist:'mental REAPER'}])
  assert.equal(song.artist,credit)
  assert.equal(song.title,'Ouroboros')
  const editorial={...seed,artist:credit,title:'Ouroboros',url:'https://www.youtube.com/watch?v=y0iJ63daf2E'}
  assert.equal(timeline([editorial,song],[]).length,1)
  const alias={...meta,artist:'Solis Astronaut Kru',tracks:[{title:'Drop D',url}]}
  assert.equal(bandcampTracks('https://solisastronautkru.bandcamp.com/album/guitar-infused-tekno',alias,[{...seed,artist:'Solis'}])[0]?.artist,'Solis')
  assert.equal(bandcampTracks(url,alias,[{...seed,artist:'Solis'}]).length,0)
})

test('the timeline preserves editorial links, merges duplicate credits, hides future and missing tracks and puts unknown dates last',()=>{
  const checked='2026-12-01T10:00:00Z'
  const extra={...seed,url:'https://soundcloud.com/producer/one',title:'One!',date:'2023-02-01',dateType:'release'}
  const other=(title:string,date:string)=>({...seed,title,url:url+title,date,dateType:'upload'})
  const rows=timeline([seed,other('Broken','2026-11-02'),other('Later','2026-12-02'),other('Unknown','2024-02-30')],
    [{checked,dates:{[url]:{date:'2026-11-26',dateType:'upload'}},unavailable:[url+'Broken'],
      additions:[extra,other('Two','2026-10-12'),other('Two','2026-10-12')]}],checked.slice(0,10))
  assert.deepEqual(rows.map(r=>r.title),['Two','One','Unknown'])
  assert.equal(rows[1].date,'2023-02-01')
  assert.equal(rows[1].dateType,'release')
  assert.equal(rows[1].url,url)
  assert.equal(rows[2].date,undefined)
})

test('Solis and TNTEK can be refreshed from their own public profiles',()=>{
  const card={date:'2026-12-12',dateType:'upload' as const,seconds:366,url:'https://soundcloud.com/soliskru/test',
    account:'soliskru',uploader:'Solis',title:'Solis - Example',tag:'Dub Techno'}
  assert.equal(soloTrack(card)?.genre,'dub-techno')
  assert.equal(soloTrack({...card,account:'tinu-cova',uploader:'TNTEK',title:'Example',tag:'Mental Tribe'})?.artist,'TNTEK')
  assert.equal(soloTrack({...card,uploader:'Another Solis'}),undefined)
  const checked='2026-12-12T10:00:00Z'
  const now=Date.parse(checked)+6*3600000
  assert.ok(due(checked,0,now))
  assert.ok(!due(checked,0,now-1))
  assert.ok(!due(checked,now-5000,now))
})

test('the Romanian archive is chronological across all platforms and includes older releases by each featured artist',()=>{
  assert.equal(new Set(recordings.map(recordingKey)).size,recordings.length)
  let previous=new Date().toISOString().slice(0,10)
  for(const row of recordings){
    assert.ok(row.date&&row.date<=previous,row.url)
    assert.ok(row.dateType==='upload'||row.dateType==='release')
    previous=row.date
  }
  for(const name of ['Solis','TNTEK']){
    const credits=teknoArtists.find(a=>a.name===name)!.credits
    assert.ok(credits.length>=9)
    assert.ok(credits[0].date!>credits.at(-1)!.date!)
  }
})
