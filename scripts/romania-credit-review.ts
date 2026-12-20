// Exceptions checked against the public Bandcamp credits. Keep spelling
// corrections local to one artist's catalog. Never infer a performer merely
// from an album title, a label or a similar-looking name.
const aliases:Record<string,[owner:string,credit:string]>={
  machedon:['machedon','machdeon'],
  kubrickarts:['Kubrick','Eduard Stan (Kubrick)'],
  totraulsprebine:['Tot Răul Spre Bine','Trsb'],
  balkanamerajazzq:['Balkanamera JazzQ','Balkanamer JazzQ']
}

// Only these reviewed lines contain the complete line-up. The remainder on
// each record belongs in the title, including live or radio edit qualifiers.
const guests:Record<string,[owner:string,credits:string[]]>={
  baboi:['Baboi',['Baboi feat Cosmin Arsene']],
  electricbrother:['Electric Brother',[
    'Electric Brother x Psihotrop x Omu Gnom x Norzeatic','Electric Brother feat. Marta Hristea'
  ]],
  dirtyshirt:['Dirty Shirt',['Dirty Shirt feat. Ian Anderson & Voltaj Academy Choir']],
  faunlet:['Faunlet',['Faunlet x Dolores Mondo Stash']],
  freackxy:['Freackxy',[
    'Freackxy ft. Misela','Freackxy ft Misela','Freackxy ft.Kurt-Thee-Inducer',
    'Freackxy ft. Kurt-Thee Inducer','Freackxy ft. Krazo Williams'
  ]],
  makunouchibento:['Makunouchi Bento',[
    'Makunouchi Bento feat. Emma Bader, Ioan Fodor','Nagz feat. Makunouchi Bento, Selfmademusic, KcG, Kitty Kye',
    'Ewan Hofmann feat. Makunouchi Bento','Makunouchi Bento feat. Silent Strike',
    'Makunouchi Bento feat. Selfmademusic','Makunouchi Bento x Trompetre','Makunouchi Bento feat. Tao',
    'Lemmy Caution feat. Makunouchi Bento','Makunouchi Bento feat. Lemmy Caution',
    'Silent Strike feat. Makunouchi Bento','Makunouchi Bento vs. Ştefan Hruşcă','Makunouchi Bento feat. Nagz'
  ]],
  megrov:['Megrov',['Megrov featuring Hopsin']],
  tarafdehadouks:['Taraf de Haïdouks',['Taraf de Haidouks feat. Kocani Orkestar']],
  underfly:['Underfly',['Underfly feat. Quantum Drive']],
  vandaalband:['VANDAAL',['VANDAAL feat. GREPY']],
  iordache:['Iordache',['Iordache/Sorin Romanescu/Jan Roder/Tavi Scurtu','Iordache Meets Alex Harding']]
}

// These tracks instead put the individual guests before a dash in the
// title. Match whole prefixes, since many song titles also contain dashes.
const prefixes:Record<string,[owner:string,credits:string[]]>={
  arapu:['Arapu',['Arapu & Charlie']],
  dascalu:['Dascalu',["Dascalu x Motanu'"]],
  'e-mantra':['E-Mantra',['Reasonandu & E-Mantra','E-Mantra & Fiery Dawn']],
  rofelix:['Felix',['Felix & Tangent']],
  petitu:['Petitu',['Gammon, Petitu']],
  raltz:['Raltz',['Raltz & Ellith','Raltz & Getric']],
  necesar:['Necesar',['Commy cu Necesar']],
  ancientcore:['Ancient Core',[
    'Ancient Core & Sufi’s life','Ancient Core & Yestegan chaY',
    'Ancient Core feat. Irina Mikhailova','Ancient Core & Atati'
  ]],
  sociopatrecords:['Nimeni Altu’',[
    "Keri & Nimeni Altu' & Omar Corbu","Nimeni Altu' & Ombladon & Dj Faibo X","nvmnd x Nimeni Altu'"
  ]],
  mihigh:['Mihigh',['mihigh & paul k','mihigh and paul k','mihigh and lizz']],
  venterofc:['Venter',['Up & Down, Venter(RO)','Venter (RO) Gammon (RO)']]
}

export type ReviewedCredit={
  artist:string;title:string;genre?:string;scene?:string;city?:string;format?:'Track'|'Live'|'DJ set';note?:string
}

// These release pages credit OBEAH as the DJ. Their two sides are mixes,
// distinct from the individual recordings by the artists in the track lists.
const mixes:Record<string,[credit:string,sideTitle:string]>={
  'va-offbeat-mix':['OBEAH, Various Artists','OFFBEAT MIX SIDE'],
  'va-punk-version':['Various Artists, OBEAH','VA - Punk Version Side'],
  'va-everyday-is-halloween-blueprint':['Various Artists, OBEAH','VA - Everyday Is Halloween Blueprint Side']
}

export function reviewCredit(source:string,artist:string,title:string,owner:string):ReviewedCredit|undefined{
  const parsed=source.match(/^https:\/\/([a-z0-9-]+)\.bandcamp\.com\/(track|album)\/([\w-]+)$/)
  if(!parsed||!owner||!artist)return
  const [,host,kind,release]=parsed
  const text=title.trim()
  // Both Petru Birladeanu and OBEAH have seeds on this shared host.
  if(host==='lilobeah'&&kind==='album'&&(owner==='OBEAH'||owner==='Petru Birladeanu')){
    const mix=mixes[release]
    if(release==='va-obeahs-favorite-ragga-metal'&&artist==='VA'&&/^Ragga Metal Trei Betivi [12]$/.test(text))
      return {artist:'OBEAH',title:text,format:'DJ set',city:'Bucharest'}
    // The Dub has a track-specific remix credit. On Version, retain the
    // performing credit and document the separate release-level roles.
    if(release==='irreversible-damage'&&artist==='Algiers & Zach de la Rocha'&&text==='Irreversible Damage Dub')
      return {artist:'OBEAH & Petru Birladeanu',title:artist+' - '+text,genre:'dub',scene:'dub',city:'Bucharest'}
    if(release==='irreversible-damage'&&artist==='Algiers & Zach de la Rocha'&&text==='Irreversible Damage Version')
      return {artist,title:text,genre:'dub',scene:'dub',city:undefined,
        note:'The two-track release credits Petru Bîrlădeanu with production, mixing and mastering, and OBEAH with the concept and artwork.'}
    if(mix?.[0]===artist&&(text===mix[1]+' A'||text===mix[1]+' B')){
      return {artist:'OBEAH',title:text.replace(/^VA - /,''),format:'DJ set',city:'Bucharest'}
    }
  }
  // The parallel edition lists this exact title under Nu Zau, track 8.
  // https://playedbywav.bandcamp.com/album/voices-of-giving-2-half-bloom
  if(source==='https://nuzau.bandcamp.com/album/voices-of-giving-2-charity'&&owner==='Nu Zau'&&
    artist==='Various artists'&&text==='Can you feel it')return {artist:owner,title:text}
  if(/\bVarious Artists\b/i.test(artist))return
  const split=text.match(/^(.+?)\s+[-–—]\s+(.+)$/)
  const song=split?.[1]===artist?split[2]:text
  if(!song)return
  // Keep the singles' published credits, including the older Lil Obeah spelling.
  if(host==='lilobeah'&&kind==='track'&&(owner==='OBEAH'||owner==='Petru Birladeanu')&&split?.[1]===artist&&(
    release==='trod-signs-drive-redub'&&artist==='Zoolook Meets Obeah & Marius Costache'||
    release==='fearless-vampire-killers'&&artist==='Lil Obeah, Time, Extra Kool'
  ))return {artist,title:song}
  if(source==='https://montanaromania.bandcamp.com/track/dade'&&owner==='Montana Romania'&&
    artist==='Montana Beats'&&song==='Dade')return {artist,title:song}
  // On 15 Years of Music Vol. III E-Mantra identifies Mystic Mantra as his earlier project.
  if(host==='e-mantra'&&owner==='E-Mantra'){
    const project='E-Mantra / Mystic Mantra'
    if(kind==='track'&&release==='e-mantra-soundsphere-ii-2003'&&artist===project&&song==='E-Mantra - Soundsphere II (2003)')
      return {artist:project,title:'Soundsphere II (2003)'}
    if(kind==='album'&&release==='e-mantra-15-years-of-music-vol-iii'&&artist===owner&&
      song.startsWith('Mystic Mantra - E-Mantra - '))return {artist:project,title:song.slice('Mystic Mantra - E-Mantra - '.length)}
  }
  if(host==='lilobeah'&&kind==='album'&&(owner==='OBEAH'||owner==='Petru Birladeanu')){
    if((release==='dubstance-greatest-misses'||release==='from-transylvania')&&
      split?.[1]===artist&&/\bObeah\b/i.test(artist))return {artist,title:song}
    if(release==='everydub-is-halloween-prod-marius-costache'&&artist==='Lil Obeah & Marius Costache')
      return {artist,title:song}
    // The two instrumental dubs have their own artist credits on the release.
    if(release==='urma-versions'&&(
      artist==='Cătălin Lungu'&&song==='Urma Dub'||
      artist==='Marius Costache'&&song==='Urma Dub 2'||
      artist==='Lil Obeah & Ana-Maria Irimia'&&/^Urma \[(Long Version|Edit)\]$/.test(song)
    ))return {artist,title:song}
    if(release==='paradox-obeah-petru-birladeanu-redub'&&artist==='Crowd Control, Rodion G.A, Lil Obeah'&&
      song.includes('Obeah & Petru Birladeanu'))return {artist,title:song}
    // On Champion the first half of this repeated title is also in the artist field.
    const credits='Extra Kool, SATYRE & TIME, Obeah'
    const name='Angry Waves prod Petru Birladeanu'
    if(release==='angry-waves-produced-by-petru-birladeanu'&&artist===credits&&song===name||
      release==='champion-remix'&&artist===credits+' - '+name&&text===artist+' - Angry Waves (prod Petru Birladeanu)')
      return {artist:credits,title:'Angry Waves (prod. Petru Birladeanu)'}
  }
  if(source==='https://lilobeah.bandcamp.com/album/negru-voda-the-mirror-remix'&&
    (owner==='OBEAH'||owner==='Petru Birladeanu')&&artist==='Lil Obeah & Marius Costache, The Mirror'&&
    song==='Negru Voda (The Mirror Remix)')return {artist,title:song}
  // https://ra.co/dj/dragomir-2 and the artist's linked dragomiralexandru profile.
  if(source==='https://dragomir.bandcamp.com/track/voices'&&owner==='Dragomir'&&
    artist==='Dragomir Alexandru'&&song==='Voices')return {artist:owner,title:song}
  if(host==='lascumusic'&&owner==='Lascu'){
    if(kind==='track'&&release==='wiccan-chants-feat-somesan-original-mix'&&artist==='Lascu,Somesan'&&
      song==='Wiccan Chants feat.Somesan (Original Mix)')
      return {artist:'Lascu feat. Somesan',title:'Wiccan Chants (Original Mix)'}
    // Older singles pad the explicit remixer credit with spaces inside the brackets.
    if(kind==='track'&&split&&(artist===owner||split[1]===artist)){
      const credit=/(?:\[\s*Lascu (?:Edit|Remix)\s*\]|\(\s*Lascu (?:Edit|Remix|Reinterpretation)\s*\))$/i
      if(credit.test(song)){
        const name=artist===owner?song:artist.replace(/,\s*/g,', ')+' - '+song
        return {artist:owner,title:name.replace(credit,tag=>tag[0]+tag.slice(1,-1).trim()+tag.slice(-1)).replace(/ + - +/,' - ')}
      }
    }
    // On these EPs the guest is the remixer of a Lascu original.
    if(kind==='album'&&['aftermath','diminish-ep','lost-souls'].includes(release)){
      const remix=song.match(/^(?:Aftermath|Diminish|Lost Souls) [\[(](.+?) (?:Remix|Flip) *[\])]$/)
      if(remix&&artist==='Lascu,'+remix[1])return {artist:owner,title:song.replace(/ +([\])])$/,'$1')}
    }
    if(artist===owner&&song.endsWith(' feat.Kozma'))return {artist:owner,title:song.replace(' feat.Kozma',' feat. Kozma')}
  }
  if(host==='freackxy'&&owner==='Freackxy'&&artist===owner&&release==='freackxy-close-to-love-instrumental'&&
    song==='Freackxy-Close To love Instrumental')return {artist:owner,title:'Close To Love (Instrumental)'}
  if(host==='megrov'&&owner==='Megrov'&&artist==='Lvcas Dope'&&split?.[1]===artist&&
    song.endsWith('(Megrov Made This Intro)'))return {artist:owner,title:text}
  // The track credit uses Lil Obeah, the album header uses OBEAH.
  if(source==='https://lilobeah.bandcamp.com/album/piranha'&&(owner==='OBEAH'||owner==='Petru Birladeanu')&&
    artist==='Dubokaj & Lee Scratch Perry, Marius Costache, Lil Obeah'&&
    (song==='Piranha Riddim'||song==='Piranha (Radio Edit)'))return {artist,title:song}
  if(source==='https://lilobeah.bandcamp.com/album/armagiddeon'&&(owner==='OBEAH'||owner==='Petru Birladeanu')&&
    artist==='DUBMATIX x OBEAH x Marius Costache'&&song==='The Battle Of Armagiddeon')return {artist,title:song}
  if(source==='https://theghostof313.bandcamp.com/album/anywhere-but-here'&&owner==='The Ghost Of 3.13'&&
    artist==="You're Terribly Late")return {artist,title:song,genre:'idm',scene:'experimental',city:'Călărași'}
  if(source==='https://sociopatrecords.bandcamp.com/album/nvmnd-x-nimeni-altu-inimi-fr-nte'&&
    owner==='Nimeni Altu’'&&/^nvmnd +x Nimeni Altu['’]$/.test(artist))
    return {artist:'nvmnd x Nimeni Altu’',title:song.replace(/ +/g,' ')}
  if(source==='https://sociopatrecords.bandcamp.com/track/keri-nimeni-altu-low-bap-feat-dedey-lesakaramon'&&
    owner==='Nimeni Altu’'&&artist==="Keri & Nimeni Altu'  feat. Dedey & lesakaramon"&&
    song==="Keri & Nimeni Altu' : Low Bap feat. Dedey & lesakaramon")
    return {artist:'Keri & Nimeni Altu’',title:'Low Bap feat. Dedey & lesakaramon'}
  // The Keri records and Cutia cu amintiri list collaborators in the title.
  if(host==='sociopatrecords'&&owner==='Nimeni Altu’'&&kind==='album'&&artist==="Nimeni Altu'"){
    const spaced=text.replace(/ +/g,' ').replace(/ , /g,', ')
    if(release.startsWith('keri-nimeni-altu-')){
      const joint=spaced.match(/^Keri & Nimeni Altu' [:-] (?:12\. Nimeni Altu' - )?(.+)$/)
      if(joint)return {artist:'Keri & Nimeni Altu’',title:joint[1]}
    }
    if(release==='nimeni-altu-cutia-cu-amintiri'){
      const joint=spaced.match(/^Nimeni Altu' feat\.? (.+?) - (.+)$/)
      if(joint)return {artist:owner+' feat. '+joint[1],title:joint[2]}
    }
  }
  // Proton Kid's trio is credited separately from his solo B-side.
  // https://futuresickness-records.com/artist/proton-kid/
  if(source==='https://protonkid.bandcamp.com/album/kriotek-proton-kid'&&owner==='ProtonKid'&&
    artist==='Kriotek'&&song==='Echoes Of The Void')return {artist,title:song,genre:'drum-and-bass',scene:'bass'}
  if(host==='neuronkillarecordings'&&owner==='NeuroN KiLLa'){
    if(release==='neuron-killa-emotions-fdrrecords'&&artist===owner&&song==='NeuroN KiLLa-Emotions[FDRRecords]')
      return {artist:owner,title:'Emotions [FDR Recordings]',genre:'drum-and-bass',scene:'bass'}
    // Keep the original singles and the later remasters distinct.
    if(kind==='track'&&artist==='Uncontested Sin'){
      const single=song.match(/^(?:Uncontested Sin-)?(Helheim|Omen)$/)
      if(single&&release==='uncontested-sin-'+single[1].toLowerCase())
        return {artist,title:single[1],genre:'drum-and-bass',scene:'bass'}
    }
    // The remaster release includes two tracks by the duo and one solo cut.
    if(release==='uncontested-sin-remastered'&&artist==='Uncontested Sin'){
      const remaster=song.match(/^Uncontested Sin-(Helheim|Omen)\[Remastered\]$/)
      if(remaster)return {artist,title:remaster[1]+' [Remastered]',genre:'drum-and-bass',scene:'bass'}
      if(song==='NeuroN KiLLa-Emotions[FDR Recordings]')
        return {artist:owner,title:'Emotions [FDR Recordings]',genre:'drum-and-bass',scene:'bass'}
    }
    if(artist===owner&&/^NeuroN KiLLa-\S/.test(song)){
      const track=song.slice(owner.length+1).replace(/\[(?:Free Download|Fear Of Disaster EP\.|Exodus EP|NK0002)\]$/,'')
      if(track)return {artist:owner,title:track.replace(/(\S)\[/,'$1 [')}
    }
  }
  // Reggae Pur was released under One Lion's earlier name.
  // https://www.urban.ro/one-lion-peste-noapte-videoclip-versuri/
  if(source==='https://onelion.bandcamp.com/album/reggae-pur'&&owner==='One Lion'&&artist==='1Leu')
    return {artist,title:song,genre:'roots-reggae',scene:'dub',city:'Timișoara'}
  if(source==='https://zimcea.bandcamp.com/album/din-lacrim'&&owner==='Ovidiu Zimcea'&&artist==='Făt Frumos')
    return {artist,title:song,genre:'post-rock',scene:'indie',city:'Timișoara'}
  if(host==='zimcea'&&owner==='Ovidiu Zimcea'&&artist==='Armies'&&kind==='album'&&
    ['the-thought-that-counts-ep','infographics-ep'].includes(release))
    return {artist,title:song,genre:'downtempo',scene:'experimental',city:'Timișoara'}
  if(host==='zimcea'&&owner==='Ovidiu Zimcea'&&artist==='Identitate'&&kind==='album'&&
    ['if-you-can-hear-then-you-can-see','who-i-am-and-what-i-want','married-to-the-sea'].includes(release))
    return {artist,title:song,genre:'experimental-rock',scene:'experimental',city:'Timișoara'}
  if(host==='zimcea'&&owner==='Ovidiu Zimcea'&&artist.toLowerCase()==='doz')
    return {artist:'doz',title:song,genre:'experimental-electronic',scene:'experimental',city:'Timișoara'}
  if(source==='https://valerinne.bandcamp.com/album/telemetry-split-ep-with-tauusk'&&owner==='Valerinne'&&
    artist==='Tauusk'&&song==='Aether')return {artist,title:song,genre:'drone',scene:'experimental'}
  // The Silent Strike page points at this edition for the playable tracks.
  if(source==='https://makunouchibento.bandcamp.com/album/ghostophonia'&&owner==='Makunouchi Bento'&&
    artist==='Silent Strike & Makunouchi Bento')return {artist,title:song,genre:'electroacoustic',scene:'experimental'}
  if(source==='https://makunouchibento.bandcamp.com/album/as-far-as-we-remember'&&owner==='Makunouchi Bento'&&
    artist==='Daniel Dorobanţu & Felix Petrescu'&&song==='As Far as We Remember')return {artist,title:song,format:'Live'}
  if(source==='https://makunouchibento.bandcamp.com/album/live-at-tm04base'&&owner==='Makunouchi Bento'&&
    artist==='Makunouchi Bento feat. Dan D, Rannou'&&song==='Live at TM04Base')return {artist,title:song,format:'Live'}
  // RIDMA's track list credits Adapt on 05 and the duo as remixers on 02 and 03.
  if(source==='https://makunouchibento.bandcamp.com/album/pixelparket-ep'&&owner==='Makunouchi Bento'&&artist==='Adapt'){
    if(song==='Crisp')return {artist,title:song,genre:'idm',scene:'experimental',city:undefined}
    if(song==='Crisp (MaBento Vacuum Mix)'||song==="Crisp (Q's Qrocantmix)")
      return {artist:owner,title:artist+' - '+song,genre:'idm',scene:'experimental'}
  }
  // The director of Bodrog released four bonus tracks under this name.
  // https://selfmademusic.bandcamp.com/
  if(host==='makunouchibento'&&kind==='album'&&owner==='Makunouchi Bento'&&artist==='Selfmademusic'&&(
    release==='bodrog-ost'&&song.endsWith('[Bonus Track]')||release==='flika'&&song==='Flika'
  ))
    return {artist,title:song,genre:'electroacoustic',scene:'experimental',city:'Arad'}
  // On this solo record only track five uses the album genre as its credit.
  // The songwriter describes the production process at https://romellalaman.ro/
  if(source==='https://romellalaman.bandcamp.com/album/into-the-fall'&&owner==='Romell Alaman'&&
    artist==='indie folk,'&&text==='indie folk, - Fara Teama')return {artist:owner,title:song}
  if(source==='https://antonpann.bandcamp.com/album/emerging-landscapes'&&owner==='Anton Pann Ensemble'&&
    /^Anton Pann Band ?& ?Capisconne Electro Unity$/i.test(artist))
    return {artist:'Anton Pann Band & Capisconne Electro Unity',title:song}
  if(source==='https://iordache.bandcamp.com/album/abstract-dynamics'&&owner==='Iordache'&&artist==="Three's a Crowd")
    return {artist,title:song,genre:'jazz',scene:'jazz',city:'Bucharest',format:'Live'}
  if(source==='https://dirtyshirt.bandcamp.com/album/ganduri-2005-remastered'&&owner==='Dirty Shirt'&&artist==='Rhetorica')
    return {artist,title:song,genre:'prog-rock',scene:'indie',city:'Seini'}
  if(source==='https://freackxy.bandcamp.com/track/little-bit'&&owner==='Freackxy'&&artist==='Freacky'&&song==='Little Bit')
    return {artist:owner,title:song}
  // ophrakter identifies Wardable Music as his earlier project name.
  if(host==='ophrakter'&&owner==='ophrakter'){
    if(release==='loremaxxer'&&artist==='Wardable Music & Leonidass'&&song==='Loremaxxer')
      return {artist,title:song}
    if(release==='metanymph'&&artist==='ophrakter, wardablemusic'&&song==='metanymph')
      return {artist:owner,title:song}
  }
  if(source==='https://romanecredinciosu.bandcamp.com/track/roman-feat-dj-al-bu-rubine'&&owner==='romaN'&&
    artist==='romaN / romaNecredinciosu / DJ AL*BU'&&song==='romaN feat DJ AL*BU - rubine')
    return {artist:'romaN feat. DJ AL*BU',title:'rubine'}
  // The rapper's profile and his stage name can both appear before the song.
  // The misspelt secondary alias appears on just one release, FILME.
  if(host==='romanecredinciosu'&&owner==='romaN'&&kind==='track'&&(
    artist==='romaN / romaNecredinciosu'||artist==='#romaN / #romaNecredinciosu'||
    artist==='romaN / romaNceredinciosu'&&release==='roman-filme'
  )){
    const credit=song.match(/^(romaN(?: x [^-]+)?|romaN & EGRIS|romaNecredinciosu(?: si Citizen X)?) *- (.+)$/)
    if(credit)return {artist:credit[1].trim().replace(/^romaNecredinciosu/,'romaN').replace("Nimeni Altu'","Nimeni Altu’"),
      title:credit[2].replace('( feat. DJ NASA )','(feat. DJ NASA)')}
    return {artist:owner,title:song}
  }
  if(source==='https://romanecredinciosu.bandcamp.com/album/turnul-de-veghe-album'&&owner==='romaN'&&
    artist==='romaNecredinciosu'&&split?.[1]===artist)return {artist:owner,title:song}
  // These albums are hosted by Tibi Pin but name Tudorii Chirili as performer.
  if(host==='tibipin'&&owner==='Tibi Pin'&&artist==='Tudorii Chirili'&&kind==='album'&&
    ['cinema-central','recycling-music','antiparacetamol'].includes(release)){
    return {artist,title:song,genre:'trip-hop',scene:'hip-hop',city:'Bucharest'}
  }
  // Only these participants from the charity compilation and the punk
  // split have independent evidence of a Romanian connection.
  if(host==='nuzau'&&owner==='Nu Zau'&&kind==='album'&&release==='voices-of-giving-2-charity'){
    if(artist==='GAAP'&&song==='Kinetic')return {artist,title:song,genre:'microhouse',scene:'minimal',city:'Bucharest'}
    if(artist==='Triptil'&&song==='Boomish')return {artist,title:song,genre:'microhouse',scene:'minimal',city:'Bucharest'}
    if(artist==='Mihai Pol'&&song==='Belief')return {artist,title:song,genre:'microhouse',scene:'minimal',city:'Brașov'}
  }
  if(source==='https://nuzau.bandcamp.com/album/long-time-no-see-ep'&&owner==='Nu Zau'&&artist==='Nuerck')
    return {artist,title:song,genre:'microhouse',scene:'minimal'}
  // LOy is the Romanian producer also credited as Azteca on Cercami.
  // https://dreamsonwaxrecords.bandcamp.com/album/loy-azteca-cercami-ep-dow018
  if(source==='https://nuzau.bandcamp.com/album/vivid-rim-ep-incl-nu-zau-remix'&&owner==='Nu Zau'&&artist==='LOy'){
    if(song==='Moving on (Nu Zau remix)')return {artist:owner,title:artist+' - '+song}
    // The label's city is not a confirmed base for the guest artist.
    if(['Vivid Rim','Moving on','Transpose','FTA'].includes(song))return {artist,title:song,city:undefined}
  }
  // Priku's editions identify Arapu and Priku as the writers and producers.
  if(kind==='album'&&artist==='Super Moon'&&(
    host==='arapu'&&owner==='Arapu'&&release==='killing-time'||
    host==='priku'&&owner==='Priku'&&['atipic-digital-002','i-0-ep-motif004'].includes(release)
  ))return {artist,title:song,genre:'romanian-minimal',scene:'minimal',city:'Bucharest'}
  // Glueped is the collaboration between Melodie and Teluric.
  // https://www.sideone.pl/product-pol-35708-Peren.html
  if(source==='https://melodie.bandcamp.com/album/peren'&&owner==='Melodie'&&artist==='Glueped')
    return {artist,title:song,genre:'romanian-minimal',scene:'minimal',city:'Bucharest'}
  if(host==='priku'&&owner==='Priku'&&kind==='album'&&artist==='Adrian Niculae')
    return {artist,title:song,genre:'romanian-minimal',scene:'minimal',city:'Bucharest'}
  if(host==='barac'&&owner==='Barac'&&kind==='album'){
    if(release.startsWith('babarunca-')&&artist==='Babarunca aka Barac')
      return {artist,title:song,genre:'experimental-electronic',scene:'experimental'}
    if(release==='vincentiulian-simodul'&&artist==='VincentIulian')
      return {artist,title:song,genre:'romanian-minimal',scene:'minimal',city:'Bucharest'}
    if(release==='petre-vali-from-inside'&&artist==='Petre Vali')
      return {artist,title:song,genre:'romanian-minimal',scene:'minimal'}
    if(release==='various-part-1'&&artist==='R.hitect'&&song==='The 12th meridians')
      return {artist,title:song,genre:'romanian-minimal',scene:'minimal',city:'Timișoara'}
    if(artist==='Remus'&&(release==='various-part-1'&&song==='Skyfall'||
      release==='barac-remus-one-who-can-see-in-the-dark'&&song==='Find the light'))
      return {artist,title:song,genre:'romanian-minimal',scene:'minimal',city:'Brașov'}
  }
  if(host==='pavilionul32'&&owner==='Pavilionul 32'&&kind==='album'&&release==='awwo-pavilionul32-split'&&
    artist==='AWWO'&&song==='To Absent Friends')return {artist,title:song,genre:'hardcore-punk',scene:'punk',city:'Timișoara'}
  // Follow each project's own credit and tags on Attila Blága's catalog.
  if(host==='mrpanksament'&&owner==='Mr. Pan[k]sament'&&kind==='album'){
    if(release==='demo-2024'&&artist==='Midi 2 Wave'&&[
      'Oh Hell, Dog (raw demo)','Get Out of Here (raw demo)','The Enemy Within (raw demo)','[Karpathy them] (raw material)'
    ].includes(song))return {artist,title:song,genre:'experimental-electronic',scene:'experimental',city:undefined,
      note:'From Demo 2024. Attila Kárpáthy wrote and performed the music on piano, synth bass and programmed drums.'}
    if(release==='frust-rated-xxx-1999'&&artist==="Nation's Slum")
      return {artist,title:song,genre:'groove-metal',scene:'heavy'}
    if(release==='back-to-the-basement-1992'&&artist==='Pansament')
      return {artist,title:song,genre:'hardcore-punk',scene:'punk',city:'Brașov'}
    if(release==='badtime-stories'&&['Mr. Pan[k]sament with Oedip Piaf','Mr. Pan[k]sament feat. Oedip Piaf'].includes(artist))
      return {artist,title:song}
    if(release==='bang-ur-head'&&artist==='Byzant At Sunset vs. ALBM'&&song.includes('D&B Bomb RMX'))
      return {artist,title:song,genre:'drum-and-bass',scene:'bass',city:'Bucharest'}
    if(artist==='Byzant At Sunset'||['bang-ur-head','no-reason-to-remix-this'].includes(release)&&
      artist.startsWith('Byzant At Sunset vs. ')&&split?.[1]===artist)
      return {artist,title:song,genre:'experimental-electronic',scene:'experimental',city:'Bucharest'}
    if(release==='lovageddon-suicide'&&artist.startsWith('Brushvox vs. ')&&split?.[1]===artist||
      release==='doomstep-prophecies'&&artist==='Timo Vollbrecht vs. Brushvox'||
      release==='vot-in-halat-alb'&&artist==='Ppop vs. Brushvox')
      return {artist,title:song,genre:'experimental-electronic',scene:'experimental'}
    if(release==='the-universal-law-of-rejection'&&artist==='Venus In Virgo')
      return {artist,title:song,genre:'experimental-electronic',scene:'experimental'}
    if(release==='devil-in-disguise-volume-one'&&artist==='Oh, the Devil!')
      return {artist,title:song,genre:'experimental-electronic',scene:'experimental'}
    if(release==='hardcovers'&&artist==='Brushvox'||release==='motions'&&artist==='Attila Blága')
      return {artist,title:song,genre:'experimental-electronic',scene:'experimental'}
    if(release==='hurt-promo-single'&&artist==='Alice Scooter')
      return {artist,title:song,genre:'industrial',scene:'experimental'}
  }
  const alias=aliases[host]
  if(alias?.[0]===owner&&alias[1]===artist)return {artist:owner,title:song}
  const guest=guests[host]
  if(guest?.[0]===owner&&guest[1].includes(artist)){
    return {artist:artist.replace(' feat ',' feat. ').replace(/ ft\.? */,' ft. ').replaceAll('/',', '),title:song}
  }
  const prefix=prefixes[host]
  if(split&&prefix?.[0]===owner&&prefix[1].includes(split[1])&&
    (artist===owner||host==='sociopatrecords'&&artist==="Nimeni Altu'")){
    return {artist:split[1].replace(/^mihigh (?:and|&) paul k$/,'Mihigh & Paul K').replace(/^mihigh and lizz$/,'Mihigh & Lizz')
      .replace("Nimeni Altu'","Nimeni Altu’")
      .replace('Venter (RO) Gammon (RO)','Venter (RO) & Gammon (RO)'),title:split[2]}
  }

  // Album-level joint credits don't apply to every song or every remix.
  if(host==='adakaleh'&&owner==='Ada Kaleh'&&kind==='album'){
    // https://www.nts.live/artists/40830-ada-kaleh
    if(release==='c-utare-contemplare'&&artist==='Anam Nesis')
      return {artist,title:song,genre:'ambient',scene:'experimental',city:'Bucharest'}
    if(release==='edith-ep'&&artist==='Ada Kaleh / Sepp'){
      if(text==='Ada Kaleh edit of Minus & Ion')return {artist:owner,title:text}
      if(text==='Sepp edit of Minus & Ion')return {artist:'Sepp',title:text,city:'Constanța'}
    }
    if(release==='singles-remixes-2013-2020'&&split?.[1]===artist&&
      /\(Ada Kaleh (?:remix|dub|reconstruction)\)$/i.test(text))return {artist:owner,title:text}
  }
  if(host==='churchofcthulhu'&&release==='atot-iitorul'&&owner==='Church of Cthulhu'&&
    artist==='Church of Cthulhu & Doomnezeu'){
    if(text==='Church of Cthulhu - Atotțiitorul I')return {artist:owner,title:'Atotțiitorul I'}
    if(text==='Doomnezeu - Atotțiitorul II')return {artist:'DOOMNEZEU',title:'Atotțiitorul II'}
  }
  if(host==='doomnezeu'&&release==='atot-iitorul-2'&&owner==='DOOMNEZEU'&&
    artist==='Church of Cthulhu'&&song==='Atotțiitorul I')return {artist,title:song}
  if(host==='lurre'&&release==='in-the-middle-ep'&&owner==='Lurre'&&artist==='Lurre, Dragos'){
    if(split?.[1]==='Lurre')return {artist:owner,title:split[2]}
    if(split?.[1]==='Lurre feat Dragos')return {artist:'Lurre feat. Dragos',title:split[2]}
  }
  if(host==='treptat'&&release==='aurora-refracta-ep'&&owner==='Treptat'&&artist==='Antonio Rizzo & Treptat'){
    if(split?.[1]===owner)return {artist:owner,title:split[2]}
    if(text.endsWith('(Treptat remix)'))return {artist:owner,title:text}
  }
  // Embedded numbering from the artist's track list.
  if(host==='argatu'&&owner==='Argatu’'&&artist==="Argatu'"&&release==='culese-din-cartier-prezinta-argatu-volumul-3'&&
    split&&/^\d{1,2}$/.test(split[1]))return {artist:owner,title:split[2]}
  if(host==='vapaie'&&owner==='Văpaie'&&artist===owner&&/^0[3-7] - Vapaie - .+/.test(text))
    return {artist:owner,title:text.slice('03 - Vapaie - '.length)}
  if(host==='romanecredinciosu'&&owner==='romaN'&&artist==='romaNecredinciosu'&&
    release==='roman-fa-rai-din-ce-ai-album'&&split&&/^\d{2}\. romaN$/.test(split[1]))
    return {artist:owner,title:split[2]}
  if(host==='heerd'&&owner==='George Heerd'&&artist===owner&&release==='vintage-heerd-tracks-vol-1'&&
    split?.[1]==='Heerd')return {artist:owner,title:split[2]}
  // Originals are credited to the host on these releases. Name the mixer
  // in the title, as on the other versions of the same tracks.
  if(host==='mahalaraibanda'&&release==='balkan-reggae'&&owner==='Mahala Rai Banda'&&
    artist==='Jstar'&&song==='Balkan Reggae (Jstar Mix)')return {artist:owner,title:song}
  if(host==='marcurares'&&release==='u-angel-me-demon'&&owner==='Marcu Rareș'&&
    artist==='Abel soleil'&&song==='u angel me demon (Abel Soleil remix)')return {artist:owner,title:song}
  if(host==='angellot'&&release==='earth-song-to-the-sun-s-g-blaster-remix'&&owner==='Angello T.'&&
    artist==='S.G. Blaster remix'&&song==='Earth Song to the Sun (S.G.Blaster remix)')return {artist:owner,title:song}

  // As elsewhere in the directory, index the Romanian remixer and keep
  // the original performer and the mix designation together in the title.
  if(host==='neuronkillarecordings'&&owner==='NeuroN KiLLa'&&artist==='Bad Company Uk,NeuroN KiLLa'&&
    song==='Bad Company-The Pulse(NeuroN KiLLa Remix)'){
    return {artist:owner,title:'Bad Company UK - The Pulse (NeuroN KiLLa Remix)'}
  }
  if(!split)return
  if(host==='makunouchibento'&&owner==='Makunouchi Bento'&&split[1]===artist&&(
    release.startsWith('remix-box-')||release==='the-guardians-of-rare-pieces-singles-and-collaborations'
  )){
    // Both releases explicitly credit the duo for these abbreviated mix names.
    if(release==='remix-box-ni'&&text==='The ME Band - Shaky Brains (Bentroit Mix)'||
      release==='the-guardians-of-rare-pieces-singles-and-collaborations'&&text==='Adapt - Children of Moog (MaBento Vacuum Mix)')
      return {artist:owner,title:text}
    if(/\((?:Makunouchi Bento(?:'s)? [^()]*Remix(?: Instrumental)?|[^()]*Remix by Makunouchi Bento)\)$/i.test(song))
      return {artist:owner,title:text}
  }
  if(host==='cricha'&&owner==='Cricha'&&release==='the-remixes'&&split[1]===artist&&
    text.endsWith('(Cricha Remix)'))return {artist:owner,title:text}
  if(host==='barac'&&owner==='Barac'&&artist==='Marina Verdi'&&
    song==='Shamanwoman (barac edit)')return {artist:owner,title:text}
  // Some Sonophone releases put tags, years or even a misspelling in
  // the artist field. Keep the original credit from the actual edit title.
  if(host==='sonophone'&&owner==='Sonophone'&&(
    artist.split(',').some(n=>/^sonop{1,2}hone$/i.test(n.trim()))||artist==='enrique iglesias sonophone edit'
  )){
    const edit=split[1].toLowerCase()===artist.toLowerCase()?split[2]:text
    if(/^.+? - .+ \(Sonophone (?:edit|redub)\)$/i.test(edit))return {artist:owner,title:edit}
    // Unmarked titles retain the publisher's credits. Avoid inserting "edit"
    // or claiming joint production on the basis of names alone.
    if(kind==='track'&&release.startsWith('sonophone-')&&edit.startsWith('Sonophone - '))
      return {artist:artist.replace(/\bsonophone\b/i,owner),title:edit.slice('Sonophone - '.length)}
  }
  if(host==='totraulsprebine'&&owner==='Tot Răul Spre Bine'&&artist==='Tot Răul Spre Bine, We Are Creepz, Grav'&&
    release==='augmented-vol-1'&&text.endsWith('(TRSB Remix)'))return {artist:owner,title:text}
}
