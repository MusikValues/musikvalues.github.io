import {test} from 'node:test'
import assert from 'node:assert/strict'
import {soundCloudCards,soloTrack} from '../scripts/romania-soundcloud.ts'
import snapshot from '../src/data/romania-soundcloud.json' with {type:'json'}

const now=new Date('2026-06-22T00:00:00Z')
const page=(...tracks:string[])=>`<noscript class="errorPage__inner">Turn on JavaScript</noscript>
  <noscript><article itemtype="http://schema.org/MusicGroup">${tracks.join('')}</article></noscript>`
const track=(slug:string,time:string)=>`<article class="audible" itemscope itemtype="http://schema.org/MusicRecording" itemprop="track">
    <h2 itemprop="name"><a itemprop="url" href="/bombastek/${slug}">Defunk&#x27;d</a>
    by <a href="/bombastek">Bombastek</a></h2>
    published on <time pubdate>${time}</time>
    <meta itemprop="duration" content="PT00H10M50S" />
    <meta itemprop="genre" content="Tekno" />
  </article>`

test('SoundCloud orders the artist’s own tracks by upload date regardless of listing order',()=>{
  const cards=soundCloudCards(page(
    track('older','2024-06-19T13:34:03Z'),track('defunkd','2026-06-19T13:34:03Z')
  ),'bombastek',now)
  assert.deepEqual(cards.map(c=>c.date),['2026-06-19','2024-06-19'])
  assert.deepEqual(cards[0],{url:'https://soundcloud.com/bombastek/defunkd',account:'bombastek',
    uploader:'Bombastek',title:"Defunk'd",tag:'Tekno',seconds:650,date:'2026-06-19',dateType:'upload'})
})

test('SoundCloud rejects reposts, comments, playlists, invalid dates and future timestamps',()=>{
  const song=track('defunkd','2026-06-19T13:34:03Z')
  assert.deepEqual(soundCloudCards(page(
    song.replace('href="/bombastek"','href="/other"'),
    song.replace('/bombastek/defunkd','/other/defunkd'),
    song.replace('MusicRecording','MusicPlaylist'),
    song.replace('published on','<section>Comment published on'),
    song.replace('2026-06-19','2026-02-31'),
    song.replace('2026-06-19','2026-06-23')
  ),'bombastek',now),[])
  assert.deepEqual(soundCloudCards('<title>SoundCloud</title>','bombastek',now),[])
})

test('SoundCloud auto-discovery accepts only individual songs on vetted artist profiles',()=>{
  const [song]=soundCloudCards(page(track('defunkd','2026-06-19T13:34:03Z')),'bombastek',now)
  assert.deepEqual(soloTrack(song),{artist:'Bombastek',title:"Defunk'd",genre:'free-tekno',scene:'tekno',format:'Track'})
  for(const entry of [{account:'another'}, {uploader:'another'}, {tag:'Electronic'}, {seconds:45}, {seconds:2900},
    {title:'My DJ set'}, {title:'Artist - Song'}, {title:'Title (VIP Remix)'}, {title:'A & B'}, {title:'Demo'}]){
    assert.equal(soloTrack({...song,...entry}),undefined)
  }
})

test('Romanian SoundCloud dates and additional recordings remain distinct and newest first',()=>{
  const {dates,additions,profiles,unavailable,checked}=snapshot
  const urls=new Set(Object.keys(dates))
  assert.ok(urls.size&&additions.length)
  for(const entry of [...Object.values(dates),...additions]){
    assert.equal(entry.dateType,'upload')
    assert.equal(new Date(entry.date).toISOString().slice(0,10),entry.date)
    assert.ok(entry.date<=checked.slice(0,10))
  }
  for(const url of unavailable)assert.ok(urls.has(url))
  let latest=checked.slice(0,10)
  for(const track of additions){
    assert.ok(profiles.includes(track.url.slice(0,track.url.lastIndexOf('/'))))
    assert.match(track.url,/^https:\/\/soundcloud\.com\/[\w-]+\/[\w-]+$/)
    assert.ok(!urls.has(track.url))
    urls.add(track.url)
    assert.ok(track.date<=latest)
    latest=track.date
  }
})
