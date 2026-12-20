import assert from 'node:assert/strict'
import {test} from 'node:test'
import {timeline,type DatedRecording} from '../src/lib/recording-dates.ts'
import {recordingVersion} from '../src/lib/romania-versions.ts'

function song(host:string,track:string,album:string,title:string):DatedRecording{
  const origin='https://'+host+'.bandcamp.com'
  return {artist:host,title,url:origin+'/track/'+track,source:origin+'/album/'+album,
    scene:'indie',genre:'indie-rock',format:'Track',note:'From '+album+'.'}
}

test('a live acoustic release keeps its own date and cannot replace the original',()=>{
  const album={...song('eyedropsband','acas','viu','Acasă'),date:'2024-12-08',dateType:'release'}
  const acoustic={...song('eyedropsband','acas-2','viu-live-acustic-2','Acasă'),date:'2025-07-09',dateType:'release'}
  const result=timeline([album,acoustic],[],'2025-07-09')
  assert.deepEqual(result.map(r=>[r.title,r.format,r.date]),[
    ['Acasă (Live acoustic, 2025)','Live','2025-07-09'],['Acasă','Track','2024-12-08']])
  assert.equal(acoustic.title,'Acasă')
  assert.equal(acoustic.format,'Track')
  assert.equal(recordingVersion(result[0]),result[0])
})

test('two concert releases and a studio recording can share one title',()=>{
  const rows=[
    song('pavilionul32','gata-4','supradoz-de-realitate-live-in-timisoara','Gata'),
    song('pavilionul32','gata-3','thrash-nation-live-in-bucuresti','Gata'),
    song('pavilionul32','gata-2','supunere-niciodat','Gata')
  ]
  const result=timeline(rows,[])
  assert.equal(result.length,3)
  assert.deepEqual(new Set(result.filter(r=>r.format==='Live').map(r=>r.title)),
    new Set(['Gata (Live in Timișoara)','Gata (Live in Bucharest)']))
})

test('an earlier seed linking to a profile or track resolves to the same version as its album row',()=>{
  const demo=song('slicer','one-way-ticket','rehearsal-demo-ii','One Way Ticket')
  const seed={...demo,source:'https://slicer.bandcamp.com/'}
  const album=song('slicer','one-way-ticket-2','stalking-the-night','One Way Ticket')
  const rows=timeline([seed,demo,album],[])
  assert.equal(rows.length,2)
  assert.equal(rows.find(r=>r.url===seed.url)?.title,'One Way Ticket (Rehearsal demo II)')
  assert.equal(recordingVersion(seed).title,recordingVersion(demo).title)
  const phoenix=song('fjordro','phoenix','portrait-for-a-reflection-live-sessions','Phoenix')
  assert.equal(recordingVersion({...phoenix,source:phoenix.url}).format,'Live')
  assert.equal(recordingVersion({...phoenix,url:phoenix.url+'-2',source:phoenix.url}).format,'Track')
})

test('known sessions retain existing titles when the concert is already identified',()=>{
  const dated=song('dirtyshirt','put-it-on-hellfest-2022','dirty-thirty-live','Put It On (Hellfest, 2022)')
  assert.deepEqual(recordingVersion(dated),{...dated,format:'Live'})
  const fjord=song('fjordro','stars-in-an-ocean-of-darkness-live-sessions',
    'portrait-for-a-reflection-live-sessions','Stars in an Ocean of Darkness - Live Sessions')
  assert.deepEqual(recordingVersion(fjord),{...fjord,format:'Live'})
})

test('a later compilation can reuse the same concert take without duplicating it',()=>{
  const live=song('dirtyshirt','hora-lenta','live-at-wacken-open-air-2019','Hora Lenta')
  const again=song('dirtyshirt','hora-lenta-wacken-2019','dirty-thirty-live','Hora Lentă (Wacken, 2019)')
  const other=song('dirtyshirt','hora-lenta-2','dirty-thirty','Hora Lentă (Remastered)')
  const result=timeline([live,again,other],[])
  assert.equal(result.length,2)
  assert.equal(result.filter(r=>r.format==='Live').length,1)
})

test('track exceptions only identify the documented version',()=>{
  const earlier=song('blackwaterbv','castaway','castaway-former-versions','Castaway')
  const remix=song('blackwaterbv','castaway-synthwave-remix','castaway-former-versions','Castaway (Synthwave Remix)')
  assert.equal(recordingVersion(earlier).title,'Castaway (2018 version)')
  assert.equal(recordingVersion(remix),remix)
  const original=song('hathor','intro','the-mystic-art','Intro')
  const later=song('hathor','intro-6','ancient','Intro')
  assert.equal(timeline([original,later],[]).length,2)
})

test('a bonus track on a concert album stays separate without claiming a live performance',()=>{
  const bonus=song('buciumromania','sus-la-cheia-raiului',
    'live-in-codrul-ascuns-live-in-the-hidden-woods-digital-album','Sus la Cheia Raiului')
  const studio=song('buciumromania','sus-la-cheia-raiului-2','miorita-digital-album','Sus, la cheia Raiului')
  const result=timeline([bonus,studio],[])
  assert.equal(result.length,2)
  assert.ok(result.every(r=>r.format==='Track'))
})

function fanfare(track:string,album:string,title:string){
  const host=album.endsWith('-1')?'piranha-records':'fanfareciocarlia'
  return {...song(host,track,album,title),artist:'Fanfare Ciocărlia',genre:'brass-band',scene:'roots'}
}

test('Lume, lume retains the Radio Pașcani, choir, Gili Garabdi and concert recordings',()=>{
  const rows=[
    fanfare('lume-lume-1','radio-pascani-1','Lume, lume'),
    fanfare('lume-lume-choir-version-1','iag-bari-1','Lume, lume (choir version)'),
    fanfare('lume-lume-4','gili-garabdi-2','Lume Lume'),
    fanfare('lume-lume-5','live','Lume, lume'),
    fanfare('lume-lume-2','20','Lume Lume'),
    fanfare('lume-lume-3','best-of-gypsy-brass','Lume Lume')
  ]
  const result=timeline(rows,[])
  assert.equal(result.length,4)
  assert.equal(result.filter(r=>r.format==='Live').length,1)
  assert.deepEqual(new Set(result.map(r=>r.url)),new Set(rows.slice(0,4).map(r=>r.url)))
  for(const row of result)assert.equal(recordingVersion(row),row)
})

test('the 2011 Balkan Brass Battle takes stay separate from the earlier masters',()=>{
  const result=timeline([
    fanfare('asfalt-tango-1','baro-biao-1','Asfalt Tango'),
    fanfare('asfalt-tango','best-of-gypsy-brass','Asfalt Tango'),
    fanfare('asfalt-tango-2','live','Asfalt Tango'),
    fanfare('asfalt-tango-3','balkan-brass-battle','Asfalt Tango'),
    fanfare('james-bond-theme-2','20','James Bond Theme'),
    fanfare('007-james-bond-theme','gili-garabdi-2','007 (James Bond Theme)'),
    fanfare('james-bond-theme-3','balkan-brass-battle','James Bond Theme')
  ],[])
  assert.equal(result.length,5)
  assert.equal(result.filter(r=>r.title.endsWith('(Balkan Brass Battle version)')).length,2)
})

test('compilation typos and featured guests map to the original Fanfare credits',()=>{
  const rows=timeline([
    fanfare('balada-lui-ioan-2','iag-bari-1','Balada Lui Ioan'),
    fanfare('balada-lui-loan','20','Balada Lui Loan'),
    fanfare('kan-marau-la-feat-dan-armeanca','20','Kan Marau La (feat. Dan Armeanca)'),
    {...fanfare('kan-marau-la','queens-and-kings','Kan Marau La'),artist:'Fanfare Ciocărlia & Dan Armeanca'},
    fanfare('devils-tale-feat-adrian-raso','20',"Devil's Tale (feat. Adrian Raso)"),
    fanfare('devils-tale-2','devils-tale',"Devil's Tale")
  ],[])
  assert.equal(rows.length,3)
  assert.ok(rows.some(r=>r.title==='Balada Lui Ioan'))
  assert.ok(rows.some(r=>r.artist==='Fanfare Ciocărlia & Dan Armeanca'))
  assert.ok(rows.some(r=>r.artist==='Adrian Raso & Fanfare Ciocărlia'))
})

test('solo saxophone sets, a festival appearance and a studio recording remain separate',()=>{
  const result=timeline([
    song('iordache','recycle-2','dissipatin','Recycle'),
    song('iordache','recycle-4','live-at-g-r-na-jazz-festival-2012','Recycle'),
    song('iordache','recycle-5','solo-1','Recycle'),
    song('iordache','recycle-6','solo-3','Recycle')
  ],[])
  assert.equal(result.length,4)
  assert.equal(result.filter(r=>r.format==='Live').length,3)
})

test('numbered Costin Rp tracks retain the release that identifies them',()=>{
  const result=timeline([
    song('costinrp','costin-rp-1','the-7-pieces','1'),
    song('costinrp','costin-rp-1-2','released-unreleased','1')
  ],[])
  assert.deepEqual(new Set(result.map(r=>r.title)),new Set(['1 (The 7 Pieces)','1 (Released & Unreleased)']))
})

test('byron recorded Tummo with different lyrics for the two editions',()=>{
  const result=timeline([
    song('byron','tummo','30-seconds-of-fame','Tummo'),
    song('byron','tummo-2','30-de-secunde-de-faim','Tummo')
  ],[])
  assert.deepEqual(new Set(result.map(r=>r.title)),new Set(['Tummo (English version)','Tummo (Romanian version)']))
})

test('Gărâna performances and the longer original Eklipse mix remain distinct',()=>{
  const result=timeline([
    song('petreionutescu','luna','cartea-de-piatra','Luna'),
    song('petreionutescu','luna-2','alive-at-garana-jazz-festival','Luna'),
    song('eklipse-music','always-cornered-original-mix','introspection-ii','Always Cornered (original mix)'),
    song('eklipse-music','always-cornered-2','empty-spaces-here','Always Cornered')
  ],[])
  assert.equal(result.length,4)
  assert.equal(result.find(r=>r.format==='Live')?.title,'Luna (Live at Gărâna, 2019)')
})

test('a bonus-disc reissue belongs with the EP recording and keeps the separate album take',()=>{
  const result=timeline([
    song('dordeduh','cump-t','dar-de-duh-2','Cumpăt'),
    song('dordeduh','cump-t-3','valea-omului','Cumpăt'),
    song('dordeduh','cump-t-bonus-mcd','dar-de-duh-luxus','Cumpăt (Bonus MCD)')
  ],[])
  assert.deepEqual(new Set(result.map(t=>t.title)),new Set(['Cumpăt','Cumpăt (Valea Omului version)']))
})

test('joint uploads can match while an editorial download tag leaves the remix credit intact',()=>{
  const joint=song('dinu1','priku-dinu-atipic-session-001','atipic-sessions-vol-1','Priku & Dinu - Atipic Session 001')
  const second=song('priku','atipic-session-001','atipic-digital-001','Atipic Session 001')
  assert.equal(timeline([joint,{...second,artist:'Priku & Dinu'}],[]).length,1)
  const edit=song('dragomir','electrofunk-free-download-armin-k-pper-saxophone-edit','unused',
    'Electrofunk (Free Download) (Armin Küpper Saxophone Edit)')
  assert.equal(recordingVersion(edit).title,'Electrofunk (Armin Küpper Saxophone Edit)')
})

test('an unrelated artist, a different platform or a numbered reissue cannot imply a new version',()=>{
  const base=song('another-band','one','live-in-studio','Live Wire')
  const source='https://taine.bandcamp.com/album/live-in-studio'
  const otherPlatform={...base,source,url:'https://soundcloud.com/another-band/one'}
  const reissue=song('another-band','one-2','anniversary','Live Wire')
  assert.equal(recordingVersion(base),base)
  assert.equal(recordingVersion(otherPlatform),otherPlatform)
  assert.equal(recordingVersion({...base,source}).format,'Track')
  assert.equal(timeline([base,reissue],[]).length,1)
})
