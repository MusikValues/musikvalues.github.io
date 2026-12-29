import assert from 'node:assert/strict'
import {test} from 'node:test'
import credits from '../src/data/style-credits.json' with {type:'json'}
import archive from '../src/data/world-recordings.json' with {type:'json'}

test('editorial track notes survive a partial import of the world catalog', async t => {
  // Change only this test process's snapshot before the listening lists are built.
  const saved = archive.tracks
  t.after(() => { archive.tracks = saved })
  const cited = new Set(credits.map(item => item.url))
  archive.tracks = saved.filter(track => !cited.has(track.url))
  const {musicFor} = await import('../src/lib/music.ts')
  for (const {genres, url} of credits) {
    for (const id of genres) {
      const picks = Object.values(musicFor(id)).flat()
      assert.equal(picks.filter(pick => pick.direct?.url === url).length, 1, id + ' ' + url)
    }
  }
})
