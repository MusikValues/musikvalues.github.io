import creditAudit from '../data/romania-credit-audit.json' with {type:'json'}
// Keep release-level evidence separate from playable songs. In particular,
// a guest on one side of a split EP is not an alias of the local artist.
export type Review={
  artist:string; title:string; url:string; note:string
  evidence?:string; guest?:{credit:string;url:string}; missing?:string[]
}
export const releaseReviews:Review[]=[
  {artist:'Pneumatix',title:'Download Free Tracks',url:'https://pneumatix.bandcamp.com/album/download-free-tracks',
    evidence:'https://pneumatix.bandcamp.com/track/h3f-ibuprofen-102',
    note:'The track page credits “H3F - Ibuprofen 102” to Pneumatix. All 58 album tracks have playback links.'},
  {artist:"As'teka Nahuatl",title:'Experimente Mentale',url:'https://asteka-nahuatl.bandcamp.com/album/shm-experimente-mentale-lp-smr01-spilt-minds-records',
    evidence:'https://ra.co/dj/astekanahuatl',
    note:"SHMИ is an alias of As'teka Nahuatl. The ten tracks use the 2020 Systolic Label release date and link to the artist’s 2023 reissue."},
  {artist:'Lilū',title:'Ingnoth EP',url:'https://lilumusic8.bandcamp.com/album/ingnoth-ep',
    evidence:'https://soundcloud.com/lilu23',
    note:'The four pieces by Vibrazione Perpetua are all called “Untitled”. Track numbers follow the order on the EP.'},
  {artist:'KZM',title:'TeknoLiberty',url:'https://kzm-barbarcrew.bandcamp.com/album/teknoliberty-ep',
    note:'“TeknoLiberty” and “Repetitive Concepts” are on KZM’s SoundCloud. The third track has no confirmed public playback link.',
    missing:['The Tekno Dynasty']},
  {artist:'Dréa Yang',title:'She Is',url:'https://greensunflowa.bandcamp.com/album/she-is-ep',
    note:'The first two tracks are available on Bandcamp. The third track has no confirmed public playback link.',
    missing:["She's breaking the loops"]},
  {artist:'MadmatiK',title:'Unbreakable',url:'https://madmatik.bandcamp.com/album/unbreakable-2-tracks-ep',
    note:'The two tracks are also available as “I Am Unbreakable” and “Wicked Dance”. Each has a Bandcamp single and an earlier SoundCloud upload.'},
  {artist:'MadmatiK',title:'Time Travel EP',url:'https://madmatik.bandcamp.com/album/time-travel-ep',
    note:'MadmatiK shares the title track with M.I.N.D.S.? and wrote “Wormhole”. The EP opens with a solo recording by the guest artist.',
    guest:{credit:'M.I.N.D.S.? — 2077',url:'https://madmatik.bandcamp.com/track/m-i-n-d-s-2077'}}
]
export const reviewedReleases=new Map(releaseReviews.map(r=>[r.url,r]))
export const otherReviews:Review[]=[
  {artist:'Makunouchi Bento',title:'Scame',url:'https://makunouchibento.bandcamp.com/album/scame',
    evidence:'https://inpuj.bandcamp.com/album/scame',
    note:'The artist directs listeners to the original label page for the three recordings on this EP.'},
  {artist:'Dragomir',title:'Mesmerizing',url:'https://dragomir.bandcamp.com/album/mesmerizing',
    note:'The artist lists this release on 7 June 2018. The page has no track list or confirmed playback links.'},
  {artist:'Dordeduh',title:'Har (Luxus)',url:'https://dordeduh.bandcamp.com/album/har-luxus',
    evidence:'https://www.metal1.info/interviews/dordeduh-har-2021/?lang=english',
    note:'Dordeduh recorded two additional pieces for the artbook’s bonus CD. Neither has a confirmed public stream.',
    missing:['Vraci de nord (Extended)','Nord']},
  {artist:'Nu Zau',title:'Easy Liquid EP',url:'https://nuzau.bandcamp.com/album/easy-liquid-ep',
    note:'All four tracks on this release are credited to Matichap. They are excluded from Nu Zau’s recordings.'},
  {artist:'Fanfare Ciocărlia',title:'Radio Pascani',url:'https://fanfareciocarlia.bandcamp.com/album/radio-pascani',
    evidence:'https://piranha-records.bandcamp.com/album/radio-pascani-1',
    note:'Piranha Records supplies the track list and individual recordings for the 1998 album.'},
  {artist:'Silent Strike',title:'Ghostophonia',url:'https://silentstrike.bandcamp.com/album/ghostophonia',
    evidence:'https://makunouchibento.bandcamp.com/album/ghostophonia',
    note:'Makunouchi Bento hosts the 13 tracks from this joint release with Silent Strike.'},
  {artist:'Fanfare Ciocărlia',title:'Iag Bari',url:'https://fanfareciocarlia.bandcamp.com/album/lag-bari',
    evidence:'https://piranha-records.bandcamp.com/album/iag-bari-1',
    note:'The full track list and individual recordings are available from Piranha Records. The archive uses the 2001 release year.'},
  {artist:'Fanfare Ciocărlia',title:'Baro Biao',url:'https://fanfareciocarlia.bandcamp.com/album/baro-biao-world-wide-wedding',
    evidence:'https://piranha-records.bandcamp.com/album/baro-biao-1',
    note:'Piranha Records supplies the track list and recordings for this 1999 release.'},
  {artist:'The Ambientalist',title:'A Longer Story, Pt. 4',url:'https://theambientalist.bandcamp.com/album/a-longer-story-pt-4',
    note:'Each of the four extended mixes appears twice in the release metadata. The archive links to the playable copy of each version.'},
  {artist:'Youthopian',title:'Arcade Girl',url:'https://youthopian.bandcamp.com/album/arcade-girl-lp-2',
    evidence:'https://future80s.bandcamp.com/album/arcade-girl',
    note:'The ten recordings on this album are available individually from Future 80’s Records.'},
  {artist:'Gani',title:'Rimă organizată',url:'https://ganiofficial.bandcamp.com/album/gani-rim-organizat-lp-2013',
    evidence:'https://www.youtube.com/watch?v=7aF44a5Mis4',
    note:'Track 14, “Alter ego rap”, is linked to Gani’s YouTube upload.'}
]
for(const r of otherReviews)reviewedReleases.set(r.url,r)

// Separate sides of a split and releases by other acts hosted on a local
// artist's account. Keep their direct URLs in the report for future research.
const guestCredits=new Map<string,string[]>([
  ['gammonro/underfreq-ep',['Tigran Sound']],
  ['treptat/aurora-refracta-ep',['Antonio Rizzo']],
  ['venterofc/anhel-vladyslav-get-high',['Anhel Vladyslav']],
  ['barac/barac-marina-verdi-metanoia',['Marina Verdi']],
  ['barac/barac-baltazar-drums',['Baltazar']],
  ['makunouchibento/flika',['Bleep']],
  ['makunouchibento/miopedi',['Leenak']],
  ['makunouchibento/miopedi-errata',['Leenak']],
  ['valerinne/ahead-is-a-barren-land',['Mytrip']],
  ['churchofcthulhu/swells-from-the-deep',['Sludge Meister']],
  ['nuzau/listen-to-the-radio-ep',['Elias Tabares']],
  ['nuzau/basebass-ep',['Benjamin (IT)']],
  ['nuzau/this-is-what-i-do-ep',['Loukar']],
  ['nuzau/where-i-wanna-be-ep',['VGA (AR)']],
  ['nuzau/projection-ep',['GS5, Ross Kiser, Parmajawn']],
  ['nuzau/people-like-to-party-ep',['Hessa']],
  ['nuzau/shaking-it-ep',['J6']],
  ['nuzau/call-me-whenever-im-ready-ep',['NI.ROD, Stea','NI.ROD']],
  ['nuzau/indiscreto-ep',['Andy Somoza']],
  ['nuzau/dirty-mind-ep',['Julian (AR)']],
  ['nuzau/ryzm-ep',['Just_Me']],
  ['nuzau/outofwork002-pauli-take-on-ep',['Pauli']]
])
export function separateCredit(url:string,artist:string,title:string){
  if(creditAudit.some(r=>r.decision==='separate'&&r.url===url))return true
  const list=guestCredits.get(url.replace('https://','').replace('.bandcamp.com/album/','/'))
  return list?.some(name=>name===artist||title.startsWith(name+' - '))??false
}

// Two SoundCloud uploads predate their EP. The two MadmatiK singles were
// already on Voyager, then reissued on Unbreakable and separately.
export const firstReleases=new Map<string,{date:string;source:string;note:string}>([
  ...['urn-st-tavern','swing-sagarese','the-absinthe-minded-gypsy','cest-la-vie','quattro-cicci',
    'charlatans-waltz-2','devils-tale-2','leezards-lament-2','cafe-con-leche','spiritissimo','birelis-waltz','django'].map(slug=>[
    'https://fanfareciocarlia.bandcamp.com/track/'+slug,
    {date:'2014-01-17',source:'https://adrianrasoandfanfareciocrlia.bandcamp.com/album/devils-tale',
      note:'From Devil’s Tale by Adrian Raso and Fanfare Ciocărlia, originally released in 2014 and reissued in 2026.'}
  ] as const),
  ...['kzm-teknoliberty','kzm-repetitive-concepts-teknoliberty-02'].map(slug=>[
    'https://soundcloud.com/casi-kzm/'+slug,
    {date:'2021-12-30',source:'https://kzm-barbarcrew.bandcamp.com/album/teknoliberty-ep',
      note:'KZM uploaded this track in July 2021 and released it on the TeknoLiberty EP that December.'}
  ] as const),
  ...['wicked-dance','i-am-unbreakable'].map(slug=>[
    'https://madmatik.bandcamp.com/track/'+slug,
    {date:'2022-05-06',source:'https://koramusic.app/release/madmatik/voyager',
      note:'MadmatiK uploaded this track in 2021, released it on Voyager in 2022 and reissued it on Unbreakable in 2026.'}
  ] as const)
])
