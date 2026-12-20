import {test} from 'node:test'
import assert from 'node:assert/strict'
import {collectionPaths,archiveGaps,verifyArchive} from '../scripts/romania-soundcloud-archive.ts'
import {type Card} from '../scripts/romania-soundcloud.ts'
import {fullIndex} from '../src/lib/genre-index.ts'
import archive from '../src/data/romania-soundcloud-archive.json' with {type:'json'}
import discoveries from '../src/data/romania-discoveries.json' with {type:'json'}
import expansion from '../src/data/romania-tekno-expansion.json' with {type:'json'}
import originals from '../src/data/romania-tekno.json' with {type:'json'}
import snapshot from '../src/data/romania-soundcloud.json' with {type:'json'}

test('only public playlists and albums from the requested artist enter the archive scan',()=>{
  const link=(path:string)=>`<a itemprop="url" href="${path}">Music</a>`
  const page='<noscript>'+['/artist/sets/ep','/artist/sets/ep','/artist/sets/album','/artist/sets/mix/likes',
    '/other/sets/playlist','/artist/sets','/artist/track','/artist/sets/hidden?secret=1'].map(link).join('')+'</noscript>'
  assert.deepEqual(collectionPaths(page,'artist'),['artist/sets/ep','artist/sets/album'])
})

test('archive candidates are unique URLs, excluding curated links',()=>{
  const base:Card={title:'Test',date:'2020-08-08',dateType:'upload',url:'https://soundcloud.com/artist/title',
    account:'artist',uploader:'Artist',tag:'Tekno',seconds:120}
  const recent={...base,url:base.url+'-2',date:'2023-08-08'}
  assert.deepEqual(archiveGaps([base,recent,base,{...base,url:archive[0].url}],archive),[recent,base])
})

test('the public SoundCloud archive contains unique dated recordings, including collaboration and performance credits',()=>{
  verifyArchive(archive)
  const genres=new Set(fullIndex.map(g=>g.id))
  const other=new Set([...originals,...discoveries,...expansion,...snapshot.additions].map(r=>r.url))
  for(const [i,row] of archive.entries()){
    assert.ok(!other.has(row.url)&&genres.has(row.genre),row.url)
    if(i>0)assert.ok(archive[i-1].date>=row.date)
    if(row.image)assert.match(row.image,/^https:\/\/i\d+\.sndcdn\.com\/artworks-/)
  }
  assert.ok(archive.some(r=>r.artist.includes(' & ')))
  for(const type of ['Track','DJ set','Live'])assert.ok(archive.some(r=>r.format===type))
})
