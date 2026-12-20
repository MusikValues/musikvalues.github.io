import {test} from 'node:test'
import assert from 'node:assert/strict'
import {classify,collectScience,publications} from '../src/lib/soundnews.ts'

test('SoundNews distinguishes publication formats and rejects unrelated news',()=>{
  assert.equal(classify('arXiv · Sound preprints','Blind audio effects estimation')?.format,'preprint')
  assert.equal(classify('MIT News · Music','Making machines that can listen')?.format,'report')
  assert.equal(classify('Acta Acustica','Late reverberation in a small room')?.format,'paper')
  assert.equal(classify('Acoustical Society of America · Acoustics.org','Sonar echoes in bats #ASA191')?.format,'meeting')
  assert.equal(classify('MusicRadar · Plugins','Acoustic drums and reverb'),undefined)
  assert.equal(classify('Psychology of Music','Political attitudes of music students'),undefined)
  assert.equal(classify('Acta Acustica','Retraction: Acoustic measurements'),undefined)
  assert.ok(publications.some(p=>p.source.includes('Acoustical Society')))
})
test('SoundNews limits the date range, avoids duplicate URLs and respects the research desk',()=>{
  const entry={url:'https://example.com/a',title:'Patterns of hearing',date:'2026-03-10T00:00:00Z'}
  const source={source:'Psychology of Music',desk:'research',items:[entry]}
  const feed=collectScience([{...source,items:[entry,{...entry,date:'2026-03-12T00:00:00Z',url:entry.url+'#abstract'},
    {...entry,date:'2025-01-01',url:'https://example.com/old'},
    {...entry,date:'2026-12-01',url:'https://example.com/future'},
    {...entry,url:'javascript:Test()'}]},
    {...source,desk:'music',items:[{...entry,url:'https://example.com/song'}]}],Date.parse('2026-03-15'))
  assert.equal(feed.length,1)
  assert.equal(feed[0].date,'2026-03-12T00:00:00Z')
  assert.equal(feed[0].topic,'hearing')
})
