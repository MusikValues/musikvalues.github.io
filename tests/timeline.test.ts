import {test} from 'node:test'
import assert from 'node:assert/strict'
import {groups,fullIndex} from '../src/lib/genre-index.ts'
import {platform} from '../src/lib/music.ts'
import {worldTracks} from '../src/lib/world.ts'
import {recordings} from '../src/lib/romania.ts'
import {periodIn} from '../scripts/timeline-passages.ts'
import {timelineStories as stories,timelineReleases as releases,timelinePublications as publications,
  timelineIndex as styles,historyPassages as profiles,timelineStyles} from '../src/lib/timeline.ts'
import {moments,selectMoments,inEra,timeSpan,eras} from '../src/lib/timeline-view.ts'

const data={profiles,stories,publications,releases,styles,groups}
const all=moments(data)
test('historical pointers link back to dated sections, excluding ambiguous equipment numbers',()=>{
  assert.equal(periodIn('TR-808 and SP-1200'),undefined)
  assert.equal(periodIn('1700 BCE'),undefined)
  assert.equal(periodIn('before 1950'),undefined)
  assert.equal(periodIn('BWV 1007'),undefined)
  assert.equal(periodIn('Four thousand copies, then 2000 people attended'),undefined)
  for(const [,slug,sections] of profiles){
    assert.match(slug,/^[a-z0-9-]+$/)
    for(const [year,label,heading] of sections){
      assert.equal(timeSpan(label).start,year)
      assert.ok(heading.trim())
    }
  }
  assert.ok(all.rows.filter(r=>r.kind==='history').every(r=>decodeURIComponent(r.url.split('#:~:text=')[1])===r.title))
})
test('centuries display as broad time spans and multi-decade passages remain visible across period boundaries',()=>{
  assert.deepEqual(timeSpan('13th century'),{start:1201,end:1300})
  assert.deepEqual(timeSpan('early 16th–17th centuries'),{start:1501,end:1700})
  assert.deepEqual(timeSpan('1940s–1960s'),{start:1940,end:1969})
  const range=timeSpan('1998–2008')
  assert.ok(inEra(range,'1990')&&inEra(range,'2000')&&!inEra(range,'2010'))
  assert.deepEqual(timeSpan('2008'),{start:2008,end:2008})
  assert.deepEqual(timeSpan('late 1990s'),{start:1990,end:1999})
})
test('every displayed moment is chronological, has a public source, and uses known styles',()=>{
  const ids=new Set(fullIndex.map(g=>g.id))
  assert.deepEqual([...ids].filter(id=>!timelineStyles.has(id)),[])
  assert.deepEqual(new Set(all.rows.flatMap(m=>m.genres)),timelineStyles)
  assert.ok([...timelineStyles].every(id=>ids.has(id)))
  assert.equal(new Set(stories.map(s=>s.url)).size,stories.length)
  for(const [i,row] of all.rows.entries()){
    if(i>0)assert.ok(all.rows[i-1].start<=row.start)
    assert.ok(row.genres.length&&row.title&&row.source)
    assert.ok(row.start>0&&row.start<=row.end&&row.end<=2100)
    assert.ok(eras.some(([id])=>inEra(row,id)))
    assert.equal(new URL(row.url).protocol,'https:',row.url)
    assert.doesNotMatch(row.url,/[?&](?:q|search_query)=/)
    if(row.kind==='paper')assert.ok(row.source.endsWith(' · '+row.period))
  }
})
test('release examples use the public edition date and never an upload day',()=>{
  const keys=new Set<string>()
  const key=(id:string,year:number,code:string,url:string)=>[id,year,code,url].join('|')
  for(const t of worldTracks)if(t.dateType==='release'&&t.date)for(const id of t.genres)keys.add(key(id,Number(t.date.slice(0,4)),t.code,t.url))
  for(const t of recordings)if(t.dateType==='release'&&t.date)keys.add(key(t.genre,Number(t.date.slice(0,4)),'RO',t.url))
  const picks=new Set<string>()
  for(const [year,code,genres,,url] of releases){
    assert.equal(platform(url),'Bandcamp')
    for(const id of genres){
      assert.ok(keys.has(key(id,year,code,url)))
      const slot=[code,id,Math.floor(year/10)].join('|')
      assert.ok(!picks.has(slot))
      picks.add(slot)
    }
  }
})
test('search combines geography, style, source type and words across the heading and note',()=>{
  const romania=moments(data,{ids:['romanian-folk','free-tekno'],code:'RO'})
  assert.ok(romania.rows.some(r=>r.kind==='release'))
  assert.ok(romania.rows.every(r=>!r.code||r.code==='RO'))
  const results=selectMoments(romania.rows,romania.styles,{genre:'romanian-folk',family:'',kind:'story',query:'bartok Hunedoara'})
  assert.equal(results.matches.length,1)
  assert.equal(results.matches[0].period,'1913–1914')
  assert.equal(results.counts[eras.findIndex(([id])=>id==='1900')],1)
  const tekno=selectMoments(all.rows,all.styles,{genre:'free-tekno',family:'electronic',kind:'story',query:'Spiral Tribe'})
  assert.equal(tekno.matches[0].period,'1992')
  assert.equal(moments(data,{ids:[],code:'RO'}).rows.length,0)
})
