import test from 'node:test'
import assert from 'node:assert/strict'
import {indexEntries,styleProfile} from '../src/lib/genre-index.ts'
import {links,topicNames} from '../src/lib/catalog.ts'
import {editorial,evidenceLibrary,profileSources} from '../src/lib/style-sources.ts'
import liveSources from '../src/data/style-evidence-orbit-live.json' with {type:'json'}
import {sources} from '../src/lib/source-list.ts'
import {linkKey} from '../src/lib/source-status.ts'
import {pointers} from '../scripts/style-sections.ts'
import {practice} from '../scripts/style-practice.ts'
import {articleTerms} from '../scripts/article-sections.ts'
import {creditFields,creditRow} from '../scripts/track-credits.ts'
import youtube from '../src/data/style-youtube-credits.json' with {type:'json'}
import lessons from '../src/data/style-evidence-round-lessons.json' with {type:'json'}
import {musicFor} from '../src/lib/music.ts'
import {listening,instrumentFor,instrumentLibrary} from '../src/lib/listening.ts'
import {instrumentMatches} from '../scripts/style-instruments.ts'
import {instrumentHistory} from '../src/lib/style-sources.ts'
import credits from '../src/data/style-credits.json' with {type:'json'}
import threads from '../src/data/style-evidence-wave-threads.json' with {type:'json'}
import moreThreads from '../src/data/style-evidence-tide-talk.json' with {type:'json'}
import communityThreads from '../src/data/style-evidence-rig-communities.json' with {type:'json'}
import plugins from '../src/data/style-evidence-rig-plugins.json' with {type:'json'}
import shared from '../src/data/style-shared.json' with {type:'json'}
import {contributions,scienceFor} from '../src/lib/science.ts'
import assigned from '../src/data/style-evidence-research.json' with {type:'json'}

const entries=new Map(indexEntries.map(e=>[e.id,e]))
const checked=new Set(sources.map(s=>linkKey(s.url)))
test('a shared listening study links to the sampled styles and explains the limits of the results',()=>{
  const rows=editorial.filter(r=>r.url==='https://arxiv.org/pdf/2212.00592#page=45')
  assert.equal(rows.length,1)
  const [study]=rows
  for(const id of ['raggatek','nitzhonot','doomcore'])assert.ok(study.genres.includes(id))
  assert.ok(!study.genres.includes('euro-house'))
  assert.deepEqual(study.topics,['studies'])
  assert.match(study.note,/Table 7/)
  assert.match(study.note,/across playlists/)
})

test('live set listings without audio credits stay in performance and archives',()=>{
  for(const genre of ['zenonesque','slap-house','melodic-dubstep']){
    const listing=liveSources.find(r=>r.genre===genre&&r.url.includes('youtube.com'))
    assert.deepEqual(listing?.topics,['performance','archives'])
  }
})

test('virtual counterparts identify the instrument and the independent source about its role',()=>{
  for(const id of ['benga','mchiriku','mento','gaana']){
    const vst=listening(entries.get(id)!).areas.flatMap(p=>p.topics).find(t=>t.search.id==='vst')!
    const tools=vst.exact.filter(r=>instrumentHistory.get(r.url)?.genres.includes(id))
    assert.ok(tools.length)
    for(const tool of tools)assert.notEqual(instrumentHistory.get(tool.url)?.url,tool.url)
  }
})

test('the gaana wiring example cites the instrument independently of the pickup',()=>{
  const {areas}=listening(entries.get('gaana')!)
  const example=areas.flatMap(p=>p.topics).find(t=>t.search.id==='cables')!.exact.find(t=>t.title.includes('Harmonium'))!
  const evidence=instrumentHistory.get(example.url)
  assert.ok(evidence)
  assert.ok(evidence.genres.includes('gaana'))
  assert.doesNotMatch(evidence.url,/reverb\.com/)
  assert.match(example.note,/possible setup/)
})

test('a shared rhythm library opens the same bookmark with a style-specific pattern name',()=>{
  function entry(id:string){
    return listening(entries.get(id)!).areas.flatMap(a=>a.topics).find(t=>t.search.id==='vst')!
      .exact.find(r=>r.url.includes('handy-grooves-afro-latin-caribbean'))!
  }
  assert.equal(entry('chacarera').id,entry('danzon').id)
  assert.match(entry('danzon').note,/Danzón.*18/)
  assert.match(entry('chacarera').note,/Chacarera.*10/)
})

test('instrument comparisons require actual guide text and stay separate from direct sources',()=>{
  assert.deepEqual(instrumentMatches([['Accordion',[]],['Setup',['Avoid accordion.', 'Without live drums.']]]),[])
  assert.ok(!instrumentMatches([['Keys',['Use an electric piano.']]]).some(([id])=>id==='piano'))
  assert.ok(!instrumentMatches([['Setup',['Use a kickstand.']]]).length)
  const terms=instrumentMatches([['Band',['Try the accordion.']]])
  assert.ok(terms.some(([id,h,w])=>id==='accordion'&&h==='Band'&&w==='accordion'))
  assert.ok(instrumentFor('acoustic-blues','vst')?.keyword.toLowerCase()==='acoustic guitar')
  const seen=new Set<string>()
  for(const g of indexEntries){
    const a=listening(g)
    for(const t of a.areas.flatMap(p=>p.topics)){
      assert.equal(a.instruments.includes(t.search.id),!!t.instrument)
      if(!t.instrument)continue
      const {guide,profile,heading}=t.instrument
      assert.ok(!t.selected&&!t.exact.length&&!t.cue)
      assert.ok(guide.topics.includes(t.search.id))
      assert.equal(profile.split('#')[0],styleProfile(g))
      assert.equal(decodeURIComponent(profile.split('#:~:text=')[1]),heading)
      assert.ok(checked.has(linkKey(profile.split('#')[0])))
      assert.ok(checked.has(linkKey(guide.url)))
      seen.add(guide.url)
    }
  }
  assert.deepEqual(seen,new Set(instrumentLibrary.map(t=>t.url)))
})

test('style-specific resources reach the right guide, bookmark index and source checker',()=>{
  const existing=new Set([...links,...contributions].map(r=>r.url))
  const ids=new Set(evidenceLibrary.map(r=>r.id))
  assert.equal(ids.size,editorial.length)
  for(const item of editorial){
    assert.ok(!existing.has(item.url),item.url)
    existing.add(item.url)
    assert.ok(checked.has(linkKey(item.url)))
    assert.equal(new URL(item.url).protocol,'https:')
    assert.doesNotMatch(item.url,/[?&](q|search_query)=|\/results\?/)
    assert.ok(item.title&&item.note&&item.source&&item.topics.length&&ids.has(item.id))
    for(const id of item.genres){
      assert.ok(entries.has(id),id)
      const {areas}=listening(entries.get(id)!)
      for(const topic of item.topics){
        const cell=areas.flatMap(a=>a.topics).find(t=>t.search.id===topic)
        assert.ok(cell?.exact.some(e=>e.url===item.url),id+'/'+topic)
        if(topic==='studies'||topic==='innovation'){
          assert.ok(scienceFor(id).find(s=>s.topic===topic)?.items.some(e=>e.url===item.url))
        }
      }
    }
  }
})
test('recording notes refer to the same track in every style and discussion links land on threads',()=>{
  for(const item of credits)for(const id of item.genres){
    const {scene,roots,commercial}=musicFor(id)
    assert.ok([...scene,...roots,...commercial].some(p=>p.direct?.url===item.url),id)
    assert.match(item.url,/\.bandcamp\.com\/track\//)
  }
  for(const item of [...threads,...moreThreads]){
    assert.deepEqual(item.topics,['discussions'])
    assert.equal(item.url.split('#')[0],'https://en.wikipedia.org/wiki/Talk:'+entries.get(item.genre)?.wiki)
    assert.ok(new URL(item.url).hash.length>1)
  }
})
test('community threads identify a single post in the credited community',()=>{
  const posts=new Set<string>()
  for(const entry of communityThreads){
    const url=new URL(entry.url)
    assert.equal(url.hostname,'www.reddit.com')
    const [,r,group,comments,post]=url.pathname.split('/')
    assert.equal(r,'r')
    assert.equal(comments,'comments')
    assert.match(post,/^[a-z0-9]+$/)
    assert.equal(entry.source.toLowerCase(),'r/'+group.toLowerCase())
    assert.ok(!posts.has(post),entry.url)
    posts.add(post)
  }
})
test('virtual instrument references distinguish VST tools from AUv3 and MIDI-only packs',()=>{
  for(const id of ['songo','son-montuno','bomba']){
    const item=plugins.find(entry=>entry.genre===id)!
    assert.ok(item.topics.includes('performance'))
    assert.ok(!item.topics.includes('vst'))
  }
  const items=listening(entries.get('gengetone')!).areas.flatMap(a=>a.topics).find(t=>t.search.id==='vst')!.exact
  assert.ok(items.some(item=>item.note.includes('Decapitator')))
})
test('one shared destination keeps its bookmark across every cited genre',()=>{
  for(const {genre,url} of shared){
    const records=editorial.filter(r=>r.url===url)
    assert.equal(records.length,1,url)
    const [item]=records
    assert.ok(item.genres.length>1&&item.genres.includes(genre),genre)
    assert.equal(new Set(item.genres).size,item.genres.length)
    const saved=evidenceLibrary.find(r=>r.id===item.id)
    assert.deepEqual(saved?.styles,item.genres)
  }
  const study=editorial.find(s=>s.url.endsWith('13662716.2021.2007758#page=24'))
  assert.ok(study?.genres.includes('euro-trance')&&study.genres.includes('vocal-trance'))
})
test('recording credits require named audio roles and an exact catalog link',()=>{
  assert.deepEqual(creditFields(['Recording Second Engineer: Józef','Assistant Mixing Engineer: Pilar',
    'Co- Producer: Noa','Mixed & Mastered by Lukinich Attila','Author: Rr']).map(r=>[r.label,r.people]),[
      ['Second recording engineer',['Józef']],['Assistant mixing engineer',['Pilar']],
      ['Co-production',['Noa']],['Mixing',['Lukinich Attila']],['Mastering',['Lukinich Attila']]
    ])
  assert.deepEqual(creditFields(['Video Producer: Person','Executive producer: Person','Mastering: Unknown',
    'Mixing styles','Remaster 2022','Film director, producer: Person','Composer: Traditional',
    'Producer: Not Documented','Composer: D.R.','Writer: Traditionell','Composer: Tradizionale']),[])
  assert.deepEqual(creditFields(['Mixed & mastered by: Zoë','Composer: Mila','Composer: Mila']).map(r=>[r.topic,r.people]),
    [['mixing',['Zoë']],['mastering',['Zoë']],['composition',['Mila']]])
  assert.deepEqual(creditFields(['Composer: Alex','Composer: Jo','Composer: Ren'])[0].people,['Alex','Jo','Ren'])
  const clip=youtube[0]
  const [artist,work]=clip.title.split(' — ')
  const data={title:work,artist,work,genres:clip.genres,notes:['Producer: Example']}
  assert.equal(creditRow(clip.url,{...data,title:'Mismatched upload'})?.url,undefined)
  assert.equal(creditRow(clip.url,{...data,artist:'Mismatched performer'})?.url,undefined)
  for(const entry of youtube)for(const id of entry.genres){
    const {roots,scene,commercial}=musicFor(id)
    assert.match(entry.url,/^https:\/\/www\.youtube\.com\/watch\?v=[-\w]{11}$/)
    assert.ok([...roots,...scene,...commercial].some(p=>p.direct?.url===entry.url&&p.artist+' — '+p.title===entry.title))
  }
})
test('article pointers require relevant sections and a specific phrase',()=>{
  assert.deepEqual(articleTerms([['A','History',['Mixing styles and mastering the rhythm.']],
    ['B','Notes',['Recording studios']],['C','Further viewing',['Film produced by a director.']],
    ['D','Origins',['First recorded in a dictionary. A synthesis of word and tone.']],
    ['E','Manuscripts',['Chants are recorded with no musical notation.']],
    ['F','Music',['studio recording [citation needed]']]]),{})
  assert.deepEqual(articleTerms([['A','Sessions',['Recorded by the band at home.']]]),{recording:['Sessions','Recorded by','A']})
})
test('Cuban guaracha stays separate from Colombian club production',()=>{
  const urlsFor=(id:string)=>listening(entries.get(id)!).areas.flatMap(a=>a.topics).flatMap(t=>t.exact).map(t=>t.url)
  const cuban=urlsFor('guaracha')
  assert.ok(cuban.some(url=>url.includes('kikivalera.bandcamp.com')))
  assert.ok(!cuban.some(url=>url.includes('/house/guaracha/')))
  assert.ok(urlsFor('guaracha-edm').some(url=>url.includes('/house/guaracha/')))
})

test('production lessons target an individual style and link to its production heading',()=>{
  const slugs:Record<string,string>={'dark-psytrance':'dark-psy','forest-psytrance':'forest-psy',
    'progressive-psytrance':'psy-prog','riddim-dubstep':'riddim','italo-dance':'italodance','guaracha-edm':'guaracha'}
  for(const entry of lessons){
    const url=new URL(entry.url)
    assert.equal(url.hostname,'sonaa.ca')
    assert.equal(url.pathname.split('/').at(-2),slugs[entry.genre]??entry.genre)
    assert.equal(decodeURIComponent(url.hash),'#:~:text='+entry.title)
    assert.ok(entry.topics.includes('production'))
    assert.ok(entry.topics.every(t=>!['studies','forums','groups','discussions','innovation'].includes(t)))
  }
})
test('technique matches require an actual term and preserve companion attribution',()=>{
  const {directions,companions}=practice([['Sound design',['Play a TB-303 with a spring reverb.']]])
  assert.deepEqual(directions.synths,['Sound design','TB-303'])
  assert.deepEqual(companions.vst,['project-jc303','TB-303'])
  assert.ok(!directions.vst&&!directions.mastering)
  assert.deepEqual(practice([['Drum machines',['Mastering the rhythm takes practice.']]]).directions,{})
  const resources=new Map(links.map(l=>[l.id,l]))
  for(const g of indexEntries)for(const t of listening(g).areas.flatMap(a=>a.topics)){
    if(t.techniqueTerm)assert.ok(t.technique&&resources.get(t.technique.id)?.topics.includes(t.search.id),g.id)
  }
})
test('selected sources, profile pointers and open topics form a partition across all 18 areas',()=>{
  for(const g of indexEntries){
    const {selected,pointed,areas}=listening(g)
    assert.equal(new Set([...selected,...pointed]).size,selected.length+pointed.length)
    for(const {search,record,selected:direct,performance,exact,direction,cue} of areas.flatMap(a=>a.topics)){
      assert.equal(selected.includes(search.id),direct)
      assert.equal(pointed.includes(search.id),!direct&&!!direction)
      assert.equal(direct,!!exact.length||!!performance||search.id==='archives'&&!!record)
      assert.ok(!cue||!direct&&!direction)
      if(cue)assert.match(cue.url,/bandcamp\.com\/track\/|soundcloud\.com\/|youtube\.com\/watch|youtu\.be\//)
      if(direction?.source==='Wikipedia · Genre article'){
        const [base,hash]=direction.url.split('#')
        assert.equal(base,'https://en.wikipedia.org/wiki/'+g.wiki)
        assert.ok(hash&&direction.keyword&&checked.has(linkKey(base)))
      }else if(direction){
        const [base,text]=direction.url.split('#:~:text=')
        assert.equal(base,styleProfile(g))
        assert.ok(checked.has(linkKey(base)))
        assert.equal(decodeURIComponent(text),direction.title)
      }
    }
  }
  assert.equal(new Set(profileSources.map(r=>r.url)).size,profileSources.length)
})
test('history and profile keywords cannot create direct credits',()=>{
  assert.deepEqual(pointers([['Vocal delivery',[]]],[]),{performance:['Vocal delivery','','guide']})
  assert.deepEqual(pointers([], [['History','Mastering these rhythms requires practice.']]),{})
  assert.deepEqual(pointers([['Arrangement and recording',[]]],[]).recording,['Arrangement and recording','','guide'])
  assert.deepEqual(pointers([], [['Instrumentation','Early drum machines shaped the scene.']]).diy,['Instrumentation','drum machines','history'])
})
test('research cross-links require a specific subject and respect sensitive listening restrictions',()=>{
  for(const [id,url,topics] of assigned as [string,string,string[]][]){
    assert.ok(entries.has(id))
    for(const t of topics){
      assert.ok(Object.hasOwn(topicNames,t))
      assert.ok(listening(entries.get(id)!).areas.some(a=>a.topics.some(c=>c.search.id===t&&c.exact.some(e=>e.url===url))))
    }
  }
  const djanba=listening(entries.get('djanba')!).areas.flatMap(a=>a.topics)
  assert.ok(djanba.find(r=>r.search.id==='performance')!.exact.length)
  assert.ok(djanba.every(t=>!t.cue&&!t.performance&&!t.direction))
})
