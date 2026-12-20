import {test} from 'node:test'
import assert from 'node:assert/strict'
import {credit} from '../scripts/romania-shared.ts'
import shared from '../src/data/romania-shared.json' with {type:'json'}
import roster from '../src/data/romania-label-identities.json' with {type:'json'}
import {recordings} from '../src/lib/romania.ts'
import {recordingKey} from '../src/lib/recording-dates.ts'
import {recordingVersion} from '../src/lib/romania-versions.ts'

test('a label name alone never credits its roster, even on a split release',()=>{
  const artist='Tzinah Records'
  const meta={artist,album:'VA - Sampler',date:'2020-03-04',dateType:'release' as const,tracks:[],recent:[]}
  const url='https://tzinahrecords.bandcamp.com/track/recording'
  const allowed=new Map([['primarie',{artist:'Primărie',scene:'minimal',genre:'romanian-minimal'}]])
  const parse=(title:string)=>credit('tzinahrecords',meta,{url,title},allowed)
  assert.equal(parse('Uncredited'),undefined)
  assert.equal(parse('Guest - Outside (Original Mix)'),undefined)
  assert.equal(parse('Guest - Outside (Primărie Remix)')?.artist,'Guest')
  assert.deepEqual(parse('Guest - Outside (Primărie Remix)')?.members,['Primărie'])
  assert.deepEqual(parse('Primărie & Guest - Inside')?.members,['Primărie'])
})
test('each reviewed shared profile has a full listing and evidence',()=>{
  assert.deepEqual(shared.pages.map(p=>new URL(p.host).hostname.split('.')[0]).sort(),Object.keys(roster).sort())
  for(const p of shared.pages){
    assert.equal(p.checked,p.listed,p.host)
    assert.ok(p.accepted<=p.playable,p.host)
  }
})
test('shared track links resolve to recording versions with their verified members',()=>{
  const byKey=new Map(recordings.map(r=>[recordingKey(r),r]))
  const urls=new Set<string>()
  for(const t of shared.additions){
    assert.match(t.url,/^https:\/\/[\w-]+\.bandcamp\.com\/track\/[\w-]+$/)
    assert.ok(t.members.length>0,t.url)
    assert.ok(!urls.has(t.url),t.url)
    urls.add(t.url)
    const row=byKey.get(recordingKey(recordingVersion(t)))
    assert.ok(row,t.url)
    for(const name of t.members)assert.ok(row.people.includes(name),t.url+' '+name)
    assert.doesNotMatch(row.title,/\(Live (?:at|in) Spațiu Tehnic\).*Spațiu Tehnic/)
  }
})
