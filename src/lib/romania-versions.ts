import type {DatedRecording} from './recording-dates.ts'

// The same artist and title may identify two different performances. Only
// mark versions documented by the release, never infer them from a date
// change, a numbered Bandcamp URL or a word in the song title.
type Version={label?:string;live?:boolean;title?:string;artist?:string}
const live=(label?:string):Version=>({live:true,label})
const fanfare='Fanfare Ciocărlia'
const raso='Adrian Raso & '+fanfare
const albums=new Map<string,Version>([
  ['eyedropsband/viu-live-acustic-2',live('Live acoustic, 2025')],
  ['fjordro/portrait-for-a-reflection-live-sessions',live('Live Sessions')],
  ['fjordro/endless-sounds-of-fjord-live',live()],
  ['taine/live-in-studio',live('Live in Studio, 2008')],
  ['dirtyshirt/dirty-thirty-live',live()], // titles already identify each concert
  // Match the concert credits on Dirty Thirty Live. FolkCore DeTour was
  // recorded in April 2017, then issued in 2018.
  ['dirtyshirt/live-at-wacken-open-air-2019',live('Wacken, 2019')],
  ['dirtyshirt/folkcore-detour-live-arenele-romane-2018',live('feat. Ansamblul Transilvania, FolkCore Detour, 2017')],
  ['dirtyshirt/very-dirty-remastered-2000',{label:'Very Dirty remaster'}],
  ['dirtyshirt/ganduri-2005-remastered',{label:'Ganduri remaster'}],
  ['fanfareciocarlia/live',live('Live in Berlin')],
  ['fanfareciocarlia/devils-tale',{artist:raso}],
  ['fanfareciocarlia/the-devil-rides-again',{artist:raso}],
  ['iordache/live-at-g-r-na-jazz-festival-2012',live('Live at Gărâna, 2012')],
  ['iordache/hesitations',live('Live at Art Jazz Club')],
  ['iordache/abstract-dynamics',live('Live at Art Jazz Club, 2009')],
  ['iordache/suita-titan',live()],
  ['iordache/solo-1',live('Solo 1')],
  ['iordache/solo-2',{label:'Solo 2'}],
  ['iordache/solo-3',live('Solo 3')],
  ['iordache/garden-beast-midi',{label:'MIDI version'}],
  ['petreionutescu/alive-at-garana-jazz-festival',live('Live at Gărâna, 2019')],
  ['pinholesro/haotic-i',live('Haotic I')],
  ['pinholesro/haotic-ii-despre-starea-de-zbatere',live('Haotic II')],
  ['pinholesro/haotic-3',live('Haotic 3')],
  ['pinholesro/3-moduri-de-omor-t-timpul',live('Live in Bucharest, 2017')],
  // Both Costin Rp releases start at "1". Each number names a different track.
  ['costinrp/released-unreleased',{label:'Released & Unreleased'}],
  ['costinrp/the-7-pieces',{label:'The 7 Pieces'}],
  ['mindthegaptrio/motherland-live',live('Motherland Live')],
  ['buciumromania/live-acoustic-radio-guerrilla',live('Live acoustic at Radio Guerrilla')],
  ['buciumromania/demo-year-2000',{label:'Demo 2000'}],
  ['pavilionul32/thrash-nation-live-in-bucuresti',live('Live in Bucharest')],
  ['pavilionul32/supradoz-de-realitate-live-in-timisoara',live('Live in Timișoara')],
  ['e-an-na/live-acoustic-session',live('Live acoustic, 2024')],
  ['mocksurprise/2204015432-live-ep',live('2204015432 Live EP')],
  ['hanucubraga/hanu-cu-brag-am-fo-om-si-sesiune-live',live('Live session, 2024')],
  ['antonpann/anton-pann-ensemble-live-in-bucharest-2015',live('Live in Bucharest, 2015')],
  ['antonpann/de-la-lume-adunate-si-iarasi-la-lume-date-unplugged-2007',{label:'Unplugged 2007'}],
  ['zmoalacazan/zmoal-cazan-live-in-spa-iu-tehnic',live('Live at Spațiu Tehnic')],
  ['aflmsmp/the-bluecat-studio-sessions',live('BlueCat live session')],
  ['rockpepaine/jam-pe-p-ine-live-n-timi-oara',live('Live in Timișoara')],
  ['trolltekk/tek-me-inside-live-stream-cuts',live('Tek Me Inside')],
  ['slicer/rehearsal-demo',{label:'Rehearsal demo'}],
  ['slicer/rehearsal-demo-ii',{label:'Rehearsal demo II'}],
  ['soundblade/mental-grime-demo',{label:'Mental Grime demo'}],
  ['soundblade/the-cradle-demo',{label:'The Cradle demo'}],
  ['spurcat/demo-2023',{label:'Demo 2023'}],
  ['xdosarpenalx/demo-2025',{label:'Demo 2025'}],
  ['adamsnest/demos-2017',{label:'Demo 2017'}],
  ['cardinal-band/demo-15',{label:'Demo 2015'}],
  ['demotedro/back-to-the-grave-demo',{label:'Back to the Grave demo'}],
  ['interitusdeiofficial/in-the-search-of-the-dead-god',{label:'1995 demo'}],
  ['rotheads/unfazed-by-death',{label:'2016 demo'}],
  ['eklipse-music/nostalgia-remastered-edition',{label:'Remastered edition, 2022'}],
  ['eklipse-music/introspection-i-remastered-edition',{label:'Remastered edition, 2026'}],
  ['eklipse-music/sun-original-version',{label:'Sun original version'}],
  ['eklipse-music/moon-original-version',{label:'Moon original version'}],
  ['pavilionul32/c-ma-a-de-for',{label:'2005 version'}],
  ['sonatic/sunt-ep',{label:'2012 EP version'}]
])

// Some editorial entries precede the archive import and cite the track
// itself or the artist profile. Those URLs are seen first by the timeline.
const seedAlbums=new Map([
  ['fjordro/phoenix','fjordro/portrait-for-a-reflection-live-sessions'],
  ['slicer/one-way-ticket','slicer/rehearsal-demo-ii'],
  ['pavilionul32/chiar-crezi','pavilionul32/c-ma-a-de-for'],
  ['iordache/recycle-4','iordache/live-at-g-r-na-jazz-festival-2012'],
  ['rotheads/outro','rotheads/unfazed-by-death'],
  ['spurcat/spurcat','spurcat/demo-2023'],
  ['sonatic/sunt','sonatic/sunt-ep']
])

// These tracks have different running times or recording credits. Leave
// unrelated songs and remixes on the same albums with their original titles.
const tracks=new Map<string,Version>([
  ['blackwaterbv/castaway',{label:'2018 version'}],
  // The two editions have different lyrics, but use the same song title.
  ['byron/tummo',{label:'English version'}],
  ['byron/tummo-2',{label:'Romanian version'}],
  ['bucovina/luna-preste-varfuri',{label:'2006 version'}],
  ['dordeduh/cump-t-3',{label:'Valea Omului version'}],
  // The Dar De Duh bonus disc reissues both original Valea Omului tracks.
  ['dordeduh/cump-t-bonus-mcd',{title:'Cumpăt (Valea Omului version)'}],
  ['dordeduh/zuh-cu-tunetul-mun-ilor-bonus-mcd',{title:'Zuh - Cu Tunetul Munților'}],
  // The 4:08 original mix and the 3:36 version on Empty Spaces Here
  // would otherwise collapse when the timeline removes "(original mix)".
  ['eklipse-music/always-cornered-original-mix',{title:'Always Cornered (Introspection II original mix)'}],
  // The artist lists this as a bonus track outside the live program.
  ['buciumromania/sus-la-cheia-raiului',{label:'Hidden Woods bonus track'}],
  ['fanfareciocarlia/im-a-man',{label:'Me Sem Rom version'}],
  ['iordache/stranger-on-a-train',{label:'Cheap Fun version'}],
  ['iordache/dissipatin-6',{label:'Work version'}],
  ['scarba/side-a',{label:'Bosket Tapes Vol. 1'}],
  ['scarba/side-b',{label:'Bosket Tapes Vol. 1'}],
  ['scarba/side-a-2',{label:'Bosket Tapes Vol. 2'}],
  ['scarba/side-b-2',{label:'Bosket Tapes Vol. 2'}],
  ['scarba/interludiu-2',{label:'Bosket Tapes Vol. 1'}],
  ['alextomcat/intro',{label:'Underground'}],
  ['alextomcat/intro-2',{label:'Genetics'}],
  ['alextomcat/intro-4',{label:'Introspective'}]
])
for(const slug of ['intro','outro','drumul-spre-m-ntuire','the-mystic-art']){
  tracks.set('hathor/'+slug,{label:'2000 version'})
}
for(const slug of ['sicrie-de-beton','pleac-2','nu-voi-ceda-2','plastic-2','ipocrit-2','to-i-sunte-i-mor-i-2']){
  tracks.set('pavilionul32/'+slug,{label:'StudioB session'})
}

// Radio Pascani (3:07), Iag Bari (2:54) and Gili Garabdi (4:26) contain
// separate recordings of Lume, lume. The 2009 and 2016 compilations reuse
// the second and third recordings respectively. The Berlin concert is live.
tracks.set('piranha-records/lume-lume-1',{label:'Radio Pașcani version'})
tracks.set('fanfareciocarlia/lume-lume-3',{title:'Lume, lume (choir version)'})
for(const slug of ['lume-lume-2','lume-lume-4']){
  tracks.set('fanfareciocarlia/'+slug,{title:'Lume, lume (Gili Garabdi version)'})
}
tracks.set('fanfareciocarlia/asfalt-tango-3',{label:'Balkan Brass Battle version'})
tracks.set('fanfareciocarlia/james-bond-theme-3',{label:'Balkan Brass Battle version'})
tracks.set('fanfareciocarlia/james-bond-theme-2',{title:'007 (James Bond Theme)'})
tracks.set('fanfareciocarlia/balada-lui-loan',{title:'Balada Lui Ioan'})
tracks.set('fanfareciocarlia/rumba-iganeasca',{title:'Rumba tziganeasca'})
tracks.set('fanfareciocarlia/sirba-de-la-la-i',{title:'Sirba de la Iași'})
tracks.set('piranha-records/sirba-de-la-lasi-1',{title:'Sirba de la Iași'})

// The compilations list guests in titles or in a release-wide credit. Use
// the individual performance credits from Queens and Kings and Devil's Tale.
const guestSongs=[
  ['kan-marau-la-feat-dan-armeanca','Kan Marau La','Dan Armeanca'],
  ['cuando-tu-volveras-feat-kaloome','Cuando tu volveras','Kaloome'],
  ['duj-duj-feat-florentina-sandu-mitsou','Duj Duj','Mitsou & Florentina Sandu'],
  ['ma-maren-ma-feat-saban-bajramovic','Ma Maren Ma','Saban Bajramovic'],
  ['nakelavishe-feat-esma-redzepova','Nakelavishe','Esma Redzepova'],
  ['nakelavishe','Nakelavishe','Esma Redzepova'],
  ['ibrahim-3','Ibrahim','Esma Redzepova'],
  ['mukav-tu-florentina-sandu','Mukav Tu','Florentina Sandu'],
  ['que-dolor','Que Dolor','Kaloome'],
  ['sandala-2','Sandala','Saban Bajramovic']
]
for(const [slug,title,guest] of guestSongs){
  tracks.set('fanfareciocarlia/'+slug,{artist:fanfare+' & '+guest,title})
}
for(const slug of ['devils-tale-feat-adrian-raso','devils-tale']){
  tracks.set('fanfareciocarlia/'+slug,{artist:raso,title:"Devil's Tale"})
}
for(const slug of ['doina-pentru-un-frant-inima-4','golden-days-4','3-romanians-4',
  '007-james-bond-theme-2','song-for-noga-2','moldavian-mood-4','sandala-6',
  'dances-from-the-monastery-hills-2','fiesta-de-negritos-feat-puerto-candelaria-2']){
  tracks.set('fanfareciocarlia/'+slug,{artist:fanfare})
}
tracks.set('fanfareciocarlia/escape-from-baltimore-jstar-remix-2',{artist:fanfare})
tracks.set('fanfareciocarlia/first-aid-klezmer-dunkelbunt-remix',{artist:'[dunkelbunt] & '+fanfare})
tracks.set('asphalttango/first-aid-klezmer-fanfare-ciocarlia-romania-dunkelbunt-remix-austria',{artist:'[dunkelbunt] & '+fanfare})
tracks.set('asphalttango/first-aid-klezmer-dunkelbunt-remix-fanfare-ciocarlia-romania',{artist:'[dunkelbunt] & '+fanfare})
tracks.set('zebrarec/rhadoo-nea-marin-nisipari-from-telurian-1-the-rominimal-experience-va',{artist:'Rhadoo'})
tracks.set('tzinahrecords/dupa-original-mix-2',{artist:'Sakdat & Balaur'})
tracks.set('costinrp/tarkovskys-train-costin-rp-remix',{artist:'Jemmi'})

// Joint releases can appear on both artists' pages, with one page putting
// the credit in the title. Give each pair a single credit and recording key.
for(const number of ['001','002']){
  tracks.set('dinu1/priku-dinu-atipic-session-'+number,{artist:'Priku & Dinu',title:'Atipic Session '+number})
}
tracks.set('gammonro/gammon-petitu-shadow-whispers',{artist:'Gammon, Petitu',title:'Shadow Whispers'})
tracks.set('blazin23ro/blazin23-impulse',{title:'IMPULSE'})

// Keep production and remix credits while removing duplicated artist names
// and download notices from these particular public track titles.
tracks.set('romanecredinciosu/roman-da-tata-prod-kostaki',{title:'DA, TATA (prod. kostaki)'})
tracks.set('sociopatrecords/nimeni-altu-ce-s-a-nt-mplat',{title:'Ce s-a întâmplat'})
tracks.set('macanacheinterzis/macanache-asta-sunt-eu-originala',{title:'ASTA SUNT EU (ORIGINALA)'})
tracks.set('neuronkillarecordings/technical-itch-subwave-digital-symphony-neuron-killa-remix-free-download',
  {title:'Technical Itch & Subwave - Digital Symphony (NeuroN KiLLa Remix)'})
tracks.set('dragomir/electrofunk-free-download-armin-k-pper-saxophone-edit',
  {title:'Electrofunk (Armin Küpper Saxophone Edit)'})
tracks.set('dragomir/presunwaves-free-download',{title:'preSunwaves'})
tracks.set('shinbu/ertra-free-download',{title:'Ertra'})
tracks.set('shinbu/hidden-realms-free-download',{title:'Hidden Realms'})
tracks.set('shinbu/defiance-free-download',{title:'Defiance'})
tracks.set('rofelix/druid-free-download',{title:'Druid'})

export function recordingVersion(r:DatedRecording):DatedRecording{
  const song=r.url.match(/^https:\/\/([\w-]+)\.bandcamp\.com\/track\/([\w-]+)$/)
  if(!song)return r
  const track=song[1]+'/'+song[2]
  const source=r.source.match(/^https:\/\/([\w-]+)\.bandcamp\.com\/album\/([\w-]+)$/)
  const album=seedAlbums.get(track)??(source&&source[1]===song[1]?source[1]+'/'+source[2]:'')
  const version=tracks.get(track)??albums.get(album)
  if(!version)return r
  const {label}=version
  const suffix=label?' ('+label+')':''
  const title=version.title??(label&&!r.title.endsWith(suffix)&&!r.title.endsWith(' - '+label)?r.title+suffix:r.title)
  const artist=version.artist??r.artist
  const format=version.live?'Live':r.format
  return title===r.title&&format===r.format&&artist===r.artist?r:{...r,artist,title,format}
}
