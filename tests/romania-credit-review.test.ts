import assert from 'node:assert/strict'
import {test} from 'node:test'
import {reviewCredit} from '../scripts/romania-credit-review.ts'

const release=(host:string,slug:string)=>'https://'+host+'.bandcamp.com/album/'+slug

test('Romanian aliases only apply to the reviewed catalog and raw credit',()=>{
  const album=release('kubrickarts','formless-state-of-matter')
  const alias='Eduard Stan (Kubrick)'
  assert.deepEqual(reviewCredit(album,alias,'Future Memories Unlocked','Kubrick'),
    {artist:'Kubrick',title:'Future Memories Unlocked'})
  assert.equal(reviewCredit(album,alias,'Moosehead','Someone else'),undefined)
  assert.equal(reviewCredit(album,'Eduard Stan','Moosehead','Kubrick'),undefined)
  assert.equal(reviewCredit(album.replace('kubrickarts','other'),alias,'Moosehead','Kubrick'),undefined)
  assert.equal(reviewCredit(album.replace('.com/','.com.example/'),alias,'Moosehead','Kubrick'),undefined)
  assert.deepEqual(reviewCredit('https://totraulsprebine.bandcamp.com/track/ascult-l','Trsb',
    'Trsb - Ascultă-l','Tot Răul Spre Bine'),{artist:'Tot Răul Spre Bine',title:'Ascultă-l'})
})

test('Individual guest credits keep all musicians, versions and meaningful punctuation',()=>{
  const title='Late For Coffee / A Little Rain'
  assert.deepEqual(reviewCredit(release('iordache','hesitations'),
    'Iordache/Sorin Romanescu/Jan Roder/Tavi Scurtu',title,'Iordache'),
    {artist:'Iordache, Sorin Romanescu, Jan Roder, Tavi Scurtu',title})
  assert.deepEqual(reviewCredit(release('electricbrother','catch-me'),
    'Electric Brother feat. Marta Hristea','Catch Me [radio edit]','Electric Brother'),
    {artist:'Electric Brother feat. Marta Hristea',title:'Catch Me [radio edit]'})
  const duo=release('lurre','in-the-middle-ep')
  assert.deepEqual(reviewCredit(duo,'Lurre, Dragos','Lurre feat Dragos - In the Middle (Vocal mix)','Lurre'),
    {artist:'Lurre feat. Dragos',title:'In the Middle (Vocal mix)'})
  assert.deepEqual(reviewCredit(duo,'Lurre, Dragos','Lurre - In the Middle (Original mix)','Lurre'),
    {artist:'Lurre',title:'In the Middle (Original mix)'})
  const album=release('churchofcthulhu','atot-iitorul')
  const credit='Church of Cthulhu & Doomnezeu'
  assert.deepEqual(reviewCredit(album,credit,'Church of Cthulhu - Atotțiitorul I','Church of Cthulhu'),
    {artist:'Church of Cthulhu',title:'Atotțiitorul I'})
  assert.deepEqual(reviewCredit(album,credit,'Doomnezeu - Atotțiitorul II','Church of Cthulhu'),
    {artist:'DOOMNEZEU',title:'Atotțiitorul II'})
})

test('Reviewed title prefixes only move the named participants into the credit',()=>{
  const album=release('mihigh','with-paul-k')
  assert.deepEqual(reviewCredit(album,'Mihigh','mihigh and paul k - 1/25 shuffle','Mihigh'),
    {artist:'Mihigh & Paul K',title:'1/25 shuffle'})
  assert.equal(reviewCredit(album,'Mihigh','Unknown - Guest song','Mihigh'),undefined)
  assert.equal(reviewCredit(album,'Unrelated','mihigh and paul k - 1/25 shuffle','Mihigh'),undefined)
  assert.deepEqual(reviewCredit(release('vapaie','v-paie-c-nturile-mumei-p-m-nt-chants-of-the-earth-mother'),
    'Văpaie','07 - Vapaie - Ultimul Cant al lui Ut (Last Chant of Ut) - Bonus Track','Văpaie'),
    {artist:'Văpaie',title:'Ultimul Cant al lui Ut (Last Chant of Ut) - Bonus Track'})
})

test('The local remix remains discoverable while the other side or a compilation stays excluded',()=>{
  const album=release('barac','barac-marina-verdi-metanoia')
  const edit='Marina Verdi - Shamanwoman (barac edit)'
  assert.deepEqual(reviewCredit(album,'Marina Verdi',edit,'Barac'),{artist:'Barac',title:edit})
  assert.equal(reviewCredit(album,'Marina Verdi','Marina Verdi - Shamanwoman (original version)','Barac'),undefined)
  assert.equal(reviewCredit(release('lilobeah','compilation'),'OBEAH, Various Artists','OFFBEAT MIX SIDE A','OBEAH'),undefined)
  const cricha=release('cricha','the-remixes')
  const remix='Boombox Cartel & QUIX - Supernatural feat. Anjulie (Cricha Remix)'
  assert.deepEqual(reviewCredit(cricha,'Boombox Cartel & QUIX',remix,'Cricha'),{artist:'Cricha',title:remix})
  assert.equal(reviewCredit(cricha,'Boombox Cartel & QUIX',remix.replace('Cricha Remix','Radio Edit'),'Cricha'),undefined)
})

test('Only the documented OBEAH DJ sets bypass the compilation exclusion',()=>{
  const cases=[
    ['va-offbeat-mix','OBEAH, Various Artists','OFFBEAT MIX SIDE'],
    ['va-punk-version','Various Artists, OBEAH','VA - Punk Version Side'],
    ['va-everyday-is-halloween-blueprint','Various Artists, OBEAH','VA - Everyday Is Halloween Blueprint Side']
  ]
  for(const [slug,credit,name] of cases){
    const url=release('lilobeah',slug)
    for(const side of [' A',' B'])for(const owner of ['OBEAH','Petru Birladeanu']){
      assert.deepEqual(reviewCredit(url,credit,name+side,owner),
        {artist:'OBEAH',title:name.replace(/^VA - /,'')+side,city:'Bucharest',format:'DJ set'})
    }
    assert.equal(reviewCredit(url,credit,name+' C','OBEAH'),undefined)
    assert.equal(reviewCredit(url,'Various Artists',name+' A','OBEAH'),undefined)
    assert.equal(reviewCredit(url.replace('/album/','/track/'),credit,name+' A','OBEAH'),undefined)
    assert.equal(reviewCredit(url,credit,name+' A','Other artist'),undefined)
  }
})

test('Tudorii Chirili retains its own project credit on the Tibi Pin catalog',()=>{
  for(const slug of ['cinema-central','recycling-music','antiparacetamol']){
    const url=release('tibipin',slug)
    assert.deepEqual(reviewCredit(url,'Tudorii Chirili','Test','Tibi Pin'),
      {artist:'Tudorii Chirili',title:'Test',genre:'trip-hop',scene:'hip-hop',city:'Bucharest'})
    assert.equal(reviewCredit(url,'Another project','Test','Tibi Pin'),undefined)
  }
  assert.equal(reviewCredit(release('tibipin','3'),'Tudorii Chirili','Test','Tibi Pin'),undefined)
})

test('Romanian guests on splits and compilations retain their own scenes and cities',()=>{
  const album=release('nuzau','voices-of-giving-2-charity')
  assert.deepEqual(reviewCredit(album,'Mihai Pol','Mihai Pol - Belief','Nu Zau'),
    {artist:'Mihai Pol',title:'Belief',genre:'microhouse',scene:'minimal',city:'Brașov'})
  assert.equal(reviewCredit(album,'Morley','Morley - Side 2 side','Nu Zau'),undefined)
  assert.equal(reviewCredit(album,'Mihai Pol','Other track','Nu Zau'),undefined)
  assert.deepEqual(reviewCredit(album,'Various artists','Can you feel it','Nu Zau'),
    {artist:'Nu Zau',title:'Can you feel it'})
  assert.equal(reviewCredit(album,'Various artists','Other track','Nu Zau'),undefined)
  assert.deepEqual(reviewCredit(release('pavilionul32','awwo-pavilionul32-split'),
    'AWWO','AWWO - To Absent Friends','Pavilionul 32'),
    {artist:'AWWO',title:'To Absent Friends',genre:'hardcore-punk',scene:'punk',city:'Timișoara'})
})

test('Attila Blága’s collaborations use their own release credits',()=>{
  const owner='Mr. Pan[k]sament'
  assert.deepEqual(reviewCredit(release('mrpanksament','motions'),'Attila Blága','This is not that',owner),
    {artist:'Attila Blága',title:'This is not that',genre:'experimental-electronic',scene:'experimental'})
  assert.deepEqual(reviewCredit(release('mrpanksament','hurt-promo-single'),'Alice Scooter','Hurt (Edit - short version)',owner),
    {artist:'Alice Scooter',title:'Hurt (Edit - short version)',genre:'industrial',scene:'experimental'})
  assert.deepEqual(reviewCredit(release('mrpanksament','devil-in-disguise-volume-one'),'Oh, the Devil!','Mr. Brifons [demo]',owner),
    {artist:'Oh, the Devil!',title:'Mr. Brifons [demo]',genre:'experimental-electronic',scene:'experimental'})
  const demo=release('mrpanksament','demo-2024')
  for(const title of ['Oh Hell, Dog (raw demo)','Get Out of Here (raw demo)','The Enemy Within (raw demo)','[Karpathy them] (raw material)']){
    const row=reviewCredit(demo,'Midi 2 Wave',title,owner)
    assert.equal(row?.artist,'Midi 2 Wave')
    assert.equal(row?.title,title)
    assert.equal(row?.scene,'experimental')
    assert.match(row?.note??'',/Attila Kárpáthy/)
  }
  assert.equal(reviewCredit(demo,'Midi 2 Wave','Uncredited bonus',owner),undefined)
  assert.equal(reviewCredit(demo,'Another act','Oh Hell, Dog (raw demo)',owner),undefined)
})

test('Both editions keep the Super Moon project credit and split sides keep their own cities',()=>{
  for(const [host,owner,album] of [['arapu','Arapu','killing-time'],['priku','Priku','atipic-digital-002']]){
    assert.deepEqual(reviewCredit(release(host,album),'Super Moon','Technology',owner),
      {artist:'Super Moon',title:'Technology',genre:'romanian-minimal',scene:'minimal',city:'Bucharest'})
    assert.equal(reviewCredit(release(host,album),'Other artist','Technology',owner),undefined)
  }
  const album=release('barac','various-part-1')
  assert.equal(reviewCredit(album,'Remus','Remus - Skyfall','Barac')?.city,'Brașov')
  assert.equal(reviewCredit(album,'R.hitect','R.hitect - The 12th meridians','Barac')?.city,'Timișoara')
})

test('Kriotek is a trio, while the other side is credited directly to Proton Kid',()=>{
  const album=release('protonkid','kriotek-proton-kid')
  assert.deepEqual(reviewCredit(album,'Kriotek','Kriotek - Echoes Of The Void','ProtonKid'),
    {artist:'Kriotek',title:'Echoes Of The Void',genre:'drum-and-bass',scene:'bass'})
  assert.equal(reviewCredit(album,'Proton Kid','Proton Kid - Blinded','ProtonKid'),undefined)
  assert.equal(reviewCredit(release('protonkid','sample-pack'),'ProtonKid','PKTT Demo','ProtonKid'),undefined)
})

test('Uncontested Sin remasters retain the version and the solo cut has its own credit',()=>{
  const album=release('neuronkillarecordings','uncontested-sin-remastered')
  const artist='Uncontested Sin'
  assert.deepEqual(reviewCredit(album,artist,'Uncontested Sin - Uncontested Sin-Omen[Remastered]','NeuroN KiLLa'),
    {artist,title:'Omen [Remastered]',genre:'drum-and-bass',scene:'bass'})
  assert.deepEqual(reviewCredit('https://neuronkillarecordings.bandcamp.com/track/uncontested-sin-omen',
    artist,'Uncontested Sin-Omen','NeuroN KiLLa'),{artist,title:'Omen',genre:'drum-and-bass',scene:'bass'})
  const solo=reviewCredit(album,artist,'NeuroN KiLLa-Emotions[FDR Recordings]','NeuroN KiLLa')
  assert.equal(solo?.artist,'NeuroN KiLLa')
  assert.deepEqual(reviewCredit('https://neuronkillarecordings.bandcamp.com/track/neuron-killa-emotions-fdrrecords',
    'NeuroN KiLLa','NeuroN KiLLa-Emotions[FDRRecords]','NeuroN KiLLa'),solo)
  assert.equal(reviewCredit(album,artist,'Other project','NeuroN KiLLa'),undefined)
})

test('Repeated Romanian MC credits preserve featured artists and limit the misspelling to FILME',()=>{
  const track='https://romanecredinciosu.bandcamp.com/track/'
  const alias='romaN / romaNecredinciosu'
  assert.deepEqual(reviewCredit(track+'roman-x-egris-hypedoses',alias,alias+' - romaN x EGRIS - HYPEDOSES','romaN'),
    {artist:'romaN x EGRIS',title:'HYPEDOSES'})
  const title='Da-te Bro (Motorcycle Riders Anthem) feat. DJ Undoo / prod. Baka!'
  assert.deepEqual(reviewCredit(track+'roman-da-te-bro',alias,alias+' - romaN - '+title,'romaN'),{artist:'romaN',title})
  const typo='romaN / romaNceredinciosu'
  assert.deepEqual(reviewCredit(track+'roman-filme',typo,typo+' - romaN - FILME','romaN'),{artist:'romaN',title:'FILME'})
  assert.equal(reviewCredit(track+'other',typo,'Other title','romaN'),undefined)
  const duo=alias+' / DJ AL*BU'
  assert.deepEqual(reviewCredit(track+'roman-feat-dj-al-bu-rubine',duo,duo+' - romaN feat DJ AL*BU - rubine','romaN'),
    {artist:'romaN feat. DJ AL*BU',title:'rubine'})
  assert.deepEqual(reviewCredit(track+'roman-egris-balansat-feat-dj-nasa',alias,
    alias+' - romaN & EGRIS  - BALANSAT ( feat. DJ NASA )','romaN'),
    {artist:'romaN & EGRIS',title:'BALANSAT (feat. DJ NASA)'})
})

test('Side projects use their own genre and city',()=>{
  assert.deepEqual(reviewCredit(release('adakaleh','c-utare-contemplare'),'Anam Nesis','Căutare','Ada Kaleh'),
    {artist:'Anam Nesis',title:'Căutare',genre:'ambient',scene:'experimental',city:'Bucharest'})
  assert.deepEqual(reviewCredit(release('theghostof313','anywhere-but-here'),"You're Terribly Late",'Night Sky','The Ghost Of 3.13'),
    {artist:"You're Terribly Late",title:'Night Sky',genre:'idm',scene:'experimental',city:'Călărași'})
  assert.deepEqual(reviewCredit(release('makunouchibento','bodrog-ost'),'Selfmademusic',
    'Selfmademusic - Leak [Bonus Track]','Makunouchi Bento'),
    {artist:'Selfmademusic',title:'Leak [Bonus Track]',genre:'electroacoustic',scene:'experimental',city:'Arad'})
})

test('Vivid Rim separates LOy originals from the Nu Zau remix, and 19.94 is a separate artist',()=>{
  const url=release('nuzau','vivid-rim-ep-incl-nu-zau-remix')
  assert.deepEqual(reviewCredit(url,'LOy','Moving on','Nu Zau'),{artist:'LOy',title:'Moving on',city:undefined})
  assert.equal(reviewCredit(url,'Other artist','Moving on','Nu Zau'),undefined)
  assert.deepEqual(reviewCredit(url,'LOy','Moving on (Nu Zau remix)','Nu Zau'),
    {artist:'Nu Zau',title:'LOy - Moving on (Nu Zau remix)'})
  assert.equal(reviewCredit(release('cosmintrg','narr-day-narr-day-remodulated'),'19.94','19.94 - Narr Day','Cosmin TRG'),undefined)
})

test('Track-level guest credits keep full band and choir names',()=>{
  const artist='Dirty Shirt feat. Ian Anderson & Voltaj Academy Choir'
  assert.deepEqual(reviewCredit('https://dirtyshirt.bandcamp.com/track/a-brighter-day',artist,
    artist+' - A Brighter Day','Dirty Shirt'),{artist,title:'A Brighter Day'})
  const dub='DUBMATIX x OBEAH x Marius Costache'
  assert.deepEqual(reviewCredit(release('lilobeah','armagiddeon'),dub,dub+' - The Battle Of Armagiddeon','Petru Birladeanu'),
    {artist:dub,title:'The Battle Of Armagiddeon'})
  const guest='Mr. Pan[k]sament with Oedip Piaf'
  assert.deepEqual(reviewCredit(release('mrpanksament','badtime-stories'),guest,'Garage Days','Mr. Pan[k]sament'),
    {artist:guest,title:'Garage Days'})
})

test('Inimi frânte and Piranha retain the names on each credited recording',()=>{
  const album=release('sociopatrecords','nvmnd-x-nimeni-altu-inimi-fr-nte')
  assert.deepEqual(reviewCredit(album,"nvmnd  x Nimeni Altu'",'Inimi Frânte  feat. Dspekt','Nimeni Altu’'),
    {artist:'nvmnd x Nimeni Altu’',title:'Inimi Frânte feat. Dspekt'})
  assert.equal(reviewCredit(album,'Another artist','Câteva Regrete','Nimeni Altu’'),undefined)
  const piranha=release('lilobeah','piranha')
  const artist='Dubokaj & Lee Scratch Perry, Marius Costache, Lil Obeah'
  for(const owner of ['OBEAH','Petru Birladeanu'])for(const title of ['Piranha Riddim','Piranha (Radio Edit)']){
    assert.deepEqual(reviewCredit(piranha,artist,artist+' - '+title,owner),{artist,title})
  }
  assert.equal(reviewCredit(piranha,artist,'Unverified version','OBEAH'),undefined)
})

test('Sonophone edit titles retain the original artist without the extra album tags',()=>{
  const cases=[
    ['nicolas-jaar-all-one-sonophone-edit','Nicolas Jaar, Sonopphone, edit','Nicolas Jaar - All One (Sonophone edit)'],
    ['nicolas-jaar-sonophone-edits','Nicolas, Jaar, Sonophone, 2022, Unreleased, Downtempo, House, World Music, edit',
      'Nicolas Jaar - Hooked In What Key (Sonophone edit)'],
    ['osunlade-dionne-sonophone-edit','osunlade, sonophone, edit','Osunlade - Dionne (Sonophone edit)']
  ]
  for(const [slug,credit,title] of cases){
    const url=release('sonophone',slug)
    for(const text of [title,credit+' - '+title])
      assert.deepEqual(reviewCredit(url,credit,text,'Sonophone'),{artist:'Sonophone',title})
    assert.equal(reviewCredit(url,credit,'Dionne (Radio Edit)','Sonophone'),undefined)
    assert.equal(reviewCredit(url,'Other artist',title,'Sonophone'),undefined)
  }
})

test('Romanian hip-hop guests are recovered from the printed collaboration credits',()=>{
  const url='https://sociopatrecords.bandcamp.com/track/keri-nimeni-altu-low-bap-feat-dedey-lesakaramon'
  const credit="Keri & Nimeni Altu'  feat. Dedey & lesakaramon"
  assert.deepEqual(reviewCredit(url,credit,credit+" - Keri & Nimeni Altu' : Low Bap feat. Dedey & lesakaramon",'Nimeni Altu’'),
    {artist:'Keri & Nimeni Altu’',title:'Low Bap feat. Dedey & lesakaramon'})
  const songs=[
    ['keri-nimeni-altu-c-ndva',"Keri & Nimeni Altu'  : Cununa feat. Tony Slow",'Keri & Nimeni Altu’','Cununa feat. Tony Slow'],
    ['keri-nimeni-altu-franjuri',"Keri & Nimeni Altu' - Franjuri",'Keri & Nimeni Altu’','Franjuri'],
    ['nimeni-altu-cutia-cu-amintiri',"Nimeni Altu' feat. Cedry2k , Jupiter - Solutii Extreme",
      'Nimeni Altu’ feat. Cedry2k, Jupiter','Solutii Extreme']
  ]
  for(const [slug,text,artist,title] of songs)
    assert.deepEqual(reviewCredit(release('sociopatrecords',slug),"Nimeni Altu'",text,'Nimeni Altu’'),{artist,title})
})

test('Additional albums by reviewed side projects inherit their own artist credits',()=>{
  assert.deepEqual(reviewCredit(release('priku','electrip-ep-motif002'),'Adrian Niculae',
    'Adrian Niculae - rain falls','Priku'),
    {artist:'Adrian Niculae',title:'rain falls',genre:'romanian-minimal',scene:'minimal',city:'Bucharest'})
  assert.deepEqual(reviewCredit(release('mrpanksament','december-pop-songs'),'Byzant At Sunset',
    'December Pop Song','Mr. Pan[k]sament'),
    {artist:'Byzant At Sunset',title:'December Pop Song',genre:'experimental-electronic',scene:'experimental',city:'Bucharest'})
})

test('Separate releases preserve historical artist names and local projects',()=>{
  assert.deepEqual(reviewCredit(release('onelion','reggae-pur'),'1Leu','Reggae Pur','One Lion'),
    {artist:'1Leu',title:'Reggae Pur',genre:'roots-reggae',scene:'dub',city:'Timișoara'})
  assert.deepEqual(reviewCredit(release('zimcea','din-lacrim'),'Făt Frumos','Moștenire','Ovidiu Zimcea'),
    {artist:'Făt Frumos',title:'Moștenire',genre:'post-rock',scene:'indie',city:'Timișoara'})
  assert.deepEqual(reviewCredit(release('mrpanksament','this-is-not'),'Byzant At Sunset','Morpheus','Mr. Pan[k]sament'),
    {artist:'Byzant At Sunset',title:'Morpheus',genre:'experimental-electronic',scene:'experimental',city:'Bucharest'})
  const song='https://freackxy.bandcamp.com/track/hold-your-ground'
  assert.deepEqual(reviewCredit(song,'Freackxy ft. Misela','Freackxy ft. Misela - Hold Your Ground','Freackxy'),
    {artist:'Freackxy ft. Misela',title:'Hold Your Ground'})
  assert.deepEqual(reviewCredit(release('iordache','two-hours-in-june'),'Iordache Meets Alex Harding','Triangle','Iordache'),
    {artist:'Iordache Meets Alex Harding',title:'Triangle'})
  const set=release('lilobeah','va-obeahs-favorite-ragga-metal')
  assert.equal(reviewCredit(set,'VA','Ragga Metal Trei Betivi 1','OBEAH')?.format,'DJ set')
  assert.equal(reviewCredit(set,'VA','Ragga Metal Trei Betivi 3','OBEAH'),undefined)
})

test('Electronic projects keep their own credits across host accounts',()=>{
  assert.deepEqual(reviewCredit(release('melodie','peren'),'Glueped','Dropsuri','Melodie'),
    {artist:'Glueped',title:'Dropsuri',genre:'romanian-minimal',scene:'minimal',city:'Bucharest'})
  assert.deepEqual(reviewCredit(release('priku','i-0-ep-motif004'),'Super Moon','untitled #1','Priku'),
    {artist:'Super Moon',title:'untitled #1',genre:'romanian-minimal',scene:'minimal',city:'Bucharest'})
  assert.equal(reviewCredit(release('barac','babarunca-meditation-part-1'),'Babarunca aka Barac',
    'meditation 1','Barac')?.scene,'experimental')
  assert.deepEqual(reviewCredit(release('zimcea','infographics-ep'),'Armies','Mapped','Ovidiu Zimcea'),
    {artist:'Armies',title:'Mapped',genre:'downtempo',scene:'experimental',city:'Timișoara'})
  assert.equal(reviewCredit(release('iordache','abstract-dynamics'),"Three's a Crowd",'triangle','Iordache')?.format,'Live')
  assert.equal(reviewCredit(release('nuzau','voices-of-giving-2-charity'),'GAAP','GAAP - Kinetic','Nu Zau')?.city,'Bucharest')
  assert.equal(reviewCredit(release('valerinne','telemetry-split-ep-with-tauusk'),'Tauusk','Tauusk - Aether','Valerinne')?.genre,'drone')
  assert.deepEqual(reviewCredit(release('dirtyshirt','ganduri-2005-remastered'),'Rhetorica','Ganduri','Dirty Shirt'),
    {artist:'Rhetorica',title:'Ganduri',genre:'prog-rock',scene:'indie',city:'Seini'})
  assert.deepEqual(reviewCredit(release('zimcea','married-to-the-sea'),'Identitate','Coral Reefs','Ovidiu Zimcea'),
    {artist:'Identitate',title:'Coral Reefs',genre:'experimental-rock',scene:'experimental',city:'Timișoara'})
  assert.equal(reviewCredit('https://zimcea.bandcamp.com/track/potaen-unba','doz','Potaen Unba','Ovidiu Zimcea')?.city,'Timișoara')
  assert.deepEqual(reviewCredit('https://freackxy.bandcamp.com/track/little-bit','Freacky','Freacky - Little Bit','Freackxy'),
    {artist:'Freackxy',title:'Little Bit'})
})

test('Ada Kaleh’s remixes and Sepp’s separate edit are attributed to the credited producers',()=>{
  const album=release('adakaleh','edith-ep')
  const artist='Ada Kaleh / Sepp'
  assert.deepEqual(reviewCredit(album,artist,'Sepp edit of Minus & Ion','Ada Kaleh'),
    {artist:'Sepp',title:'Sepp edit of Minus & Ion',city:'Constanța'})
  assert.equal(reviewCredit(album,artist,'Ada Kaleh edit of Minus & Ion','Ada Kaleh')?.artist,'Ada Kaleh')
  assert.equal(reviewCredit(album,artist,'Another edit of Minus & Ion','Ada Kaleh'),undefined)
  const title='Maher Daniel - Sistema de revolucion (Ada Kaleh reconstruction)'
  assert.deepEqual(reviewCredit(release('adakaleh','singles-remixes-2013-2020'),'Maher Daniel',title,'Ada Kaleh'),
    {artist:'Ada Kaleh',title})
})

test('Only specifically credited remixes on guest releases are included',()=>{
  const album=release('lilobeah','irreversible-damage')
  const artist='Algiers & Zach de la Rocha'
  assert.deepEqual(reviewCredit(album,artist,'Irreversible Damage Dub','Petru Birladeanu'),
    {artist:'OBEAH & Petru Birladeanu',title:artist+' - Irreversible Damage Dub',genre:'dub',scene:'dub',city:'Bucharest'})
  const version=reviewCredit(album,artist,'Irreversible Damage Version','OBEAH')
  assert.equal(version?.artist,artist)
  assert.equal(version?.title,'Irreversible Damage Version')
  assert.match(version?.note??'',/Petru Bîrlădeanu with production/)
  assert.equal(version?.city,undefined)
  assert.equal(reviewCredit(album,artist,'Irreversible Damage Original','OBEAH'),undefined)
  const remix='Son Lux - Easy (Makunouchi Bento Bootleg Remix Instrumental)'
  assert.deepEqual(reviewCredit(release('makunouchibento','remix-box-shi'),'Son Lux',remix,'Makunouchi Bento'),
    {artist:'Makunouchi Bento',title:remix})
  const joint='Silent Strike & Makunouchi Bento'
  assert.equal(reviewCredit(release('makunouchibento','ghostophonia'),joint,'Track','Makunouchi Bento')?.artist,joint)
  assert.equal(reviewCredit(release('silentstrike','ghostophonia'),joint,'Track','Silent Strike'),undefined)
})

test('Byzant At Sunset and Brushvox remix releases retain the exact joint credits',()=>{
  const owner='Mr. Pan[k]sament'
  for(const [album,artist,title] of [
    ['no-reason-to-remix-this','Byzant At Sunset vs. AssicA','No Reason [Slowpolka]'],
    ['lovageddon-suicide','Brushvox vs. Chester French','Black Girl [Pink Lips RMX]'],
    ['vot-in-halat-alb','Ppop vs. Brushvox','DaDaCeN-asDa [2014]']
  ]){
    const url=release('mrpanksament',album)
    const result=reviewCredit(url,artist,artist+' - '+title,owner)
    assert.equal(result?.artist,artist)
    assert.equal(result?.title,title)
    assert.equal(reviewCredit(url,artist,'Unrelated title','Other artist'),undefined)
  }
})

test('Lascu edits keep their source artists, while guest remixes keep the mix title',()=>{
  const artist='Michael Jackson,Paul McCartney'
  assert.deepEqual(reviewCredit('https://lascumusic.bandcamp.com/track/stay-stay-stay-lascu-edit',
    artist,artist+' - Stay Stay Stay [Lascu Edit]','Lascu'),
    {artist:'Lascu',title:'Michael Jackson, Paul McCartney - Stay Stay Stay [Lascu Edit]'})
  assert.deepEqual(reviewCredit(release('lascumusic','aftermath'),'Lascu,RAzek','Aftermath (RAzek Remix )','Lascu'),
    {artist:'Lascu',title:'Aftermath (RAzek Remix)'})
  assert.deepEqual(reviewCredit(release('lascumusic','diminish-ep'),'Lascu,Statik','Lascu,Statik - Diminish [Statik Flip ]','Lascu'),
    {artist:'Lascu',title:'Diminish [Statik Flip]'})
  assert.equal(reviewCredit(release('lascumusic','lost-souls'),'Lascu,Davian','Lost Souls (Other Remix)','Lascu'),undefined)
  const burial='https://lascumusic.bandcamp.com/track/fostercare-lascu-remix'
  assert.equal(reviewCredit(burial,'Burial','Burial - Fostercare (Lascu Remix)','Lascu')?.artist,'Lascu')
  assert.equal(reviewCredit(burial,'Burial','Burial - Fostercare','Lascu'),undefined)
})

test('Lascu singles preserve original artists and accept padding around an explicit edit credit',()=>{
  const url='https://lascumusic.bandcamp.com/track/venus-lascu-edit'
  assert.deepEqual(reviewCredit(url,'Fantome','Fantome - Venus [ Lascu Edit ]','Lascu'),
    {artist:'Lascu',title:'Fantome - Venus [Lascu Edit]'})
  assert.equal(reviewCredit(url,'Fantome','Fantome - Venus [ Other Edit ]','Lascu'),undefined)
  assert.equal(reviewCredit(url,'Fantome','Fantome - Venus [ Lascu Edit ]','Other'),undefined)
  assert.equal(reviewCredit(url,'Fantome','Other - Venus [ Lascu Edit ]','Lascu'),undefined)
  assert.equal(reviewCredit(url,'Fantome','Fantome - Venus [ Lascu Edit )','Lascu'),undefined)
  for(const [slug,original,normalized] of [
    ['wu-tang-clan-method-man-lascu-remix','Wu-Tang Clan - Method Man [ Lascu Remix]','Wu-Tang Clan - Method Man [Lascu Remix]'],
    ['kazi-ploae-x-specii-de-baieti-numai-de-bine-lascu-edit','Kazi Ploae x Specii - De Baieti Numai De Bine [ Lascu Edit]',
      'Kazi Ploae x Specii - De Baieti Numai De Bine [Lascu Edit]'],
    ['burial-four-tet-nova-lascu-edit','Burial & Four Tet - Nova (Lascu Edit)','Burial & Four Tet - Nova (Lascu Edit)']
  ])assert.deepEqual(reviewCredit('https://lascumusic.bandcamp.com/track/'+slug,'Lascu',original,'Lascu'),
    {artist:'Lascu',title:normalized})
})

test('Joint credits and abbreviated Makunouchi Bento remix names are kept distinct',()=>{
  const host='makunouchibento'
  const owner='Makunouchi Bento'
  const album=release(host,'the-guardians-of-rare-pieces-singles-and-collaborations')
  const artist='Makunouchi Bento feat. Tao'
  assert.deepEqual(reviewCredit(album,artist,artist+' - Living in Movie Screens',owner),
    {artist,title:'Living in Movie Screens'})
  const mix='Adapt - Children of Moog (MaBento Vacuum Mix)'
  assert.deepEqual(reviewCredit(album,'Adapt',mix,owner),{artist:owner,title:mix})
  assert.equal(reviewCredit(album,'Adapt','Adapt - Children of Moog',owner),undefined)
  const title='The ME Band - Shaky Brains (Bentroit Mix)'
  assert.deepEqual(reviewCredit(release(host,'remix-box-ni'),'The ME Band',title,owner),{artist:owner,title})
  assert.equal(reviewCredit(release(host,'remix-box-ni'),'The ME Band','The ME Band - Shaky Brains',owner),undefined)
  assert.equal(reviewCredit(release(host,'as-far-as-we-remember'),'Daniel Dorobanţu & Felix Petrescu',
    'As Far as We Remember',owner)?.format,'Live')
})

test('Historical projects retain the original track year and artist',()=>{
  assert.deepEqual(reviewCredit(release('mrpanksament','frust-rated-xxx-1999'),"Nation's Slum",'Web (1994)','Mr. Pan[k]sament'),
    {artist:"Nation's Slum",title:'Web (1994)',genre:'groove-metal',scene:'heavy'})
  assert.deepEqual(reviewCredit(release('mrpanksament','back-to-the-basement-1992'),'Pansament',
    'I Hate the Game (demo 1991)','Mr. Pan[k]sament'),
    {artist:'Pansament',title:'I Hate the Game (demo 1991)',genre:'hardcore-punk',scene:'punk',city:'Brașov'})
})

test('Repeated Sonophone titles do not promote tags or invent an edit credit',()=>{
  const edit='https://sonophone.bandcamp.com/track/enrique-iglesias-love-to-see-you-smile-sonophone-edit'
  const tags='enrique iglesias sonophone edit'
  const title='Enrique Iglesias - Love To See You Smile (Sonophone edit)'
  assert.deepEqual(reviewCredit(edit,tags,tags+' - '+title,'Sonophone'),{artist:'Sonophone',title})
  const single='https://sonophone.bandcamp.com/track/sonophone-why'
  const credited='Carly Simon, Sonophone'
  assert.deepEqual(reviewCredit(single,credited,credited+' - Sonophone - Why','Sonophone'),{artist:credited,title:'Why'})
  assert.equal(reviewCredit(single,'Carly Simon','Carly Simon - Why','Sonophone'),undefined)
})

test('Shared dub credits only apply to the track that names the artist',()=>{
  const album=release('lilobeah','dubstance-greatest-misses')
  const artist='Lil Obeah Meets Dub Colossus'
  assert.deepEqual(reviewCredit(album,artist,artist+' - The Silence','Petru Birladeanu'),{artist,title:'The Silence'})
  assert.equal(reviewCredit(album,'Dub Colossus','Dub Colossus - The Silence','OBEAH'),undefined)
  assert.equal(reviewCredit(release('nuzau','long-time-no-see-ep'),'Nuerck','Proba','Nu Zau')?.genre,'microhouse')
  const credit='Extra Kool, SATYRE & TIME, Obeah'
  const song='Angry Waves prod Petru Birladeanu'
  const duplicate=credit+' - '+song
  const original=reviewCredit(release('lilobeah','angry-waves-produced-by-petru-birladeanu'),credit,song,'OBEAH')
  assert.equal(original?.artist,credit)
  assert.deepEqual(reviewCredit(release('lilobeah','champion-remix'),duplicate,
    duplicate+' - Angry Waves (prod Petru Birladeanu)','Petru Birladeanu'),original)
})

test('Everydub and Urma preserve joint tracks and the credited solo dub versions',()=>{
  const album=release('lilobeah','everydub-is-halloween-prod-marius-costache')
  const joint='Lil Obeah & Marius Costache'
  const urma=release('lilobeah','urma-versions')
  for(const owner of ['OBEAH','Petru Birladeanu']){
    assert.deepEqual(reviewCredit(album,joint,'Dub-A-Vampire',owner),{artist:joint,title:'Dub-A-Vampire'})
    for(const [artist,title] of [
      ['Cătălin Lungu','Urma Dub'],['Marius Costache','Urma Dub 2'],
      ['Lil Obeah & Ana-Maria Irimia','Urma [Long Version]'],['Lil Obeah & Ana-Maria Irimia','Urma [Edit]']
    ])assert.deepEqual(reviewCredit(urma,artist,artist+' - '+title,owner),{artist,title})
    assert.equal(reviewCredit(urma,'Marius Costache','Urma Dub',owner),undefined)
    assert.equal(reviewCredit(album,'Marius Costache','Dub-A-Vampire',owner),undefined)
  }
})

test('Flika and Into the Fall credits stay specific to the documented release and version',()=>{
  const flika=release('makunouchibento','flika')
  assert.deepEqual(reviewCredit(flika,'Selfmademusic','Selfmademusic - Flika','Makunouchi Bento'),
    {artist:'Selfmademusic',title:'Flika',genre:'electroacoustic',scene:'experimental',city:'Arad'})
  assert.equal(reviewCredit(flika,'Bleep','Bleep - Flika','Makunouchi Bento'),undefined)
  const solo=release('romellalaman','into-the-fall')
  assert.deepEqual(reviewCredit(solo,'indie folk,','indie folk, - Fara Teama','Romell Alaman'),
    {artist:'Romell Alaman',title:'Fara Teama'})
  assert.equal(reviewCredit(solo,'indie folk,','indie folk, - Other Song','Romell Alaman'),undefined)
})

test('Guest and performance credits retain the specific version and remove duplicate names',()=>{
  const artist='Lil Obeah & Transglobal Underground'
  assert.deepEqual(reviewCredit(release('lilobeah','from-transylvania'),artist,artist+' - Deșert (Desert)','OBEAH'),
    {artist,title:'Deșert (Desert)'})
  const live='Makunouchi Bento feat. Dan D, Rannou'
  const guest='Makunouchi Bento feat. Nagz'
  assert.deepEqual(reviewCredit(release('makunouchibento','himette-ep'),guest,guest+' - Morninfizik (Remix)','Makunouchi Bento'),
    {artist:guest,title:'Morninfizik (Remix)'})
  assert.deepEqual(reviewCredit(release('makunouchibento','live-at-tm04base'),live,'Live at TM04Base','Makunouchi Bento'),
    {artist:live,title:'Live at TM04Base',format:'Live'})
  const wiccan='https://lascumusic.bandcamp.com/track/wiccan-chants-feat-somesan-original-mix'
  assert.deepEqual(reviewCredit(wiccan,'Lascu,Somesan','Lascu,Somesan - Wiccan Chants feat.Somesan (Original Mix)','Lascu'),
    {artist:'Lascu feat. Somesan',title:'Wiccan Chants (Original Mix)'})
  const voices='https://dragomir.bandcamp.com/track/voices'
  assert.deepEqual(reviewCredit(voices,'Dragomir Alexandru','Dragomir Alexandru - Voices','Dragomir'),
    {artist:'Dragomir',title:'Voices'})
})

test('Pixelparket preserves Adapt’s original and both Makunouchi Bento remixes',()=>{
  const album=release('makunouchibento','pixelparket-ep')
  const duo='Makunouchi Bento'
  assert.deepEqual(reviewCredit(album,'Adapt','Adapt - Crisp',duo),
    {artist:'Adapt',title:'Crisp',genre:'idm',scene:'experimental',city:undefined})
  for(const mix of ['MaBento Vacuum Mix',"Q's Qrocantmix"]){
    const title='Adapt - Crisp ('+mix+')'
    assert.deepEqual(reviewCredit(album,'Adapt',title,duo),{artist:duo,title,genre:'idm',scene:'experimental'})
  }
})

test('Timișoara and Bucharest singles keep the names published on each track',()=>{
  const dade='https://montanaromania.bandcamp.com/track/dade'
  assert.deepEqual(reviewCredit(dade,'Montana Beats','Montana Beats - Dade','Montana Romania'),
    {artist:'Montana Beats',title:'Dade'})
  assert.equal(reviewCredit(dade,'Montana Beats','Montana Beats - Dade','Other'),undefined)
  for(const [slug,artist,title] of [
    ['trod-signs-drive-redub','Zoolook Meets Obeah & Marius Costache','Trod Signs (Drive Redub)'],
    ['fearless-vampire-killers','Lil Obeah, Time, Extra Kool','Fearless Vampire Killers']
  ]){
    const url='https://lilobeah.bandcamp.com/track/'+slug
    for(const owner of ['Petru Birladeanu','OBEAH'])
      assert.deepEqual(reviewCredit(url,artist,artist+' - '+title,owner),{artist,title})
    assert.equal(reviewCredit(url,'Zoolook','Zoolook - '+title,'OBEAH'),undefined)
  }
})

test('Mystic Mantra retains the early project credit and the recording year',()=>{
  const artist='E-Mantra / Mystic Mantra'
  const url='https://e-mantra.bandcamp.com/track/e-mantra-soundsphere-ii-2003'
  assert.deepEqual(reviewCredit(url,artist,artist+' - E-Mantra - Soundsphere II (2003)','E-Mantra'),
    {artist,title:'Soundsphere II (2003)'})
  const album=release('e-mantra','e-mantra-15-years-of-music-vol-iii')
  assert.deepEqual(reviewCredit(album,'E-Mantra','Mystic Mantra - E-Mantra - Ordinary Day (1999)','E-Mantra'),
    {artist,title:'Ordinary Day (1999)'})
  assert.equal(reviewCredit(album,'E-Mantra','Ordinary Day (1999)','E-Mantra'),undefined)
})
