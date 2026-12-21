export const collectionTopics={
  'sound-library':{
    name:'Sound Library',
    intro:'From frozen lakes to spacecraft, listen to recordings in context. Check the rights on each file before using it in a track.',
    related:'Find sample libraries',route:'free-tools/?category=samples'
  },
  theory:{
    name:'Music Theory',
    intro:'Start with a beat you can tap or a melody you can sing. Compare the ways musicians write, hear and organise those sounds.',
    related:'Find notation tools',route:'free-tools/?category=notation'
  },
  radio:{
    name:'Radio',
    intro:'Follow selectors and presenters into local scenes. Listen live or pick a broadcast from a show’s archive.',
    related:'Find local recordings',route:'scenes/'
  },
  labels:{
    name:'Labels',
    intro:'Pick one record, then find its neighbours in the label catalogue. Look for an unfamiliar collaborator or a different release format.',
    related:'Explore recordings',route:'listen/underground/'
  },
  events:{
    name:'Events',
    intro:'Browse programmes from festival teams and community stations. Check the edition, local time, admission and venue before travelling.',
    related:'Explore venues',route:'market/?category=venues'
  },
  opportunities:{
    name:'Opportunities',
    intro:'Look for a residency, a touring grant or a first commission. Each organiser sets its own deadlines, fees and eligibility. Some programmes close between rounds.',
    related:'Find music communities',route:'communities/'
  }
}
export type CollectionTopic=keyof typeof collectionTopics
export function collectionTopic(value?:string|null):CollectionTopic|undefined{
  return value&&Object.hasOwn(collectionTopics,value)?value as CollectionTopic:undefined
}

type Entry=[slug:string,title:string,source:string,url:string,note:string,access:string]
const shelves:Record<CollectionTopic,Entry[]>={
  'sound-library':[
    ['yellowstone','Yellowstone Sound Library','National Park Service · United States','https://www.nps.gov/yell/learn/photosmultimedia/soundlibrary.htm',
      'Compare wildlife calls with a “singing” lake. Listen for changes in distance and the way the background shifts between habitats.',
      'Public domain recordings. The park welcomes credit.'],
    ['bbc','BBC Sound Effects','BBC Rewind · United Kingdom','https://sound-effects.bbcrewind.co.uk/',
      'Search the effects archive and use the mixer to place sounds from different locations in the same scene.',
      'Personal and educational uses under BBC terms. Check licensing for other uses.'],
    ['europeana','Music collections','Europeana · Europe','https://www.europeana.eu/en/themes/music',
      'Trace an instrument from a historic photograph to a score or performance preserved by a cultural institution.',
      'Public catalogue. Rights and playback vary by item.'],
    ['nasa','Audio and Ringtones','NASA · United States','https://www.nasa.gov/audio-and-ringtones/',
      'Hear mission audio alongside flight history, then explore how scientific measurements can be turned into sound.',
      'Public listening. Check NASA media guidance for reuse.']
  ],
  theory:[
    ['learning','Learning Music','Ableton','https://learningmusic.ableton.com/',
      'Move a kick, shorten a bass note and hear how the groove changes. Work through the interactive chapters at your own pace.',
      'Free browser lessons.'],
    ['maqam','The Arabic Maqam','MaqamWorld','https://www.maqamworld.com/en/maqam.php',
      'Study how characteristic phrases, ornament and modulation give each maqam its sound. Follow a family through the index.',
      'Open online reference.'],
    ['musictheory','Rhythm, meter and notation','musictheory.net','https://www.musictheory.net/lessons',
      'Read a bar of music, work out how long each note lasts and practise recognising different time signatures.',
      'Free web lessons. Offline apps are separate.'],
    ['teoria','Intervals, chords and musical forms','teoría','https://www.teoria.com/en/tutorials/',
      'Start with the distance between two notes. Move on to chords, then compare the larger forms built from musical phrases.',
      'Online tutorials.'],
    ['omt','Open Music Theory','Hybrid Pedagogy Publishing','https://openmusictheory.github.io/',
      'Read the original interactive textbook for a longer course of study alongside your own listening and score reading.',
      'Open online textbook.']
  ],
  radio:[
    ['astronaut','Safe’n Sound w/ Astronaut Kru','Black Rhino Radio · Romania','https://blackrhinoradio.com/radio/shows/safensound',
      'A route into Romanian rave culture. Compare a jungle broadcast with a techno session by the same crew.',
      'Public episode archive.'],
    ['triple-r','Triple R programmes','3RRR · Melbourne','https://www.rrr.org.au/explore/programs',
      'Try Abstract for hip-hop and beats, then browse the station’s podcasts and online exclusives.',
      'Public guide with live and on-demand listening.'],
    ['nts','Resident shows','NTS · Worldwide','https://www.nts.live/shows',
      'Pick a city in the resident listings. Follow one selector across several dates and listen for recurring artists.',
      'Public show pages. Supporter features are optional.'],
    ['kexp','KEXP shows','KEXP · Seattle','https://www.kexp.org/shows/',
      'Meet the presenters behind the schedule. Try 90.TEEN to hear selections from the youth radio programme.',
      'Live stream and links to the listening archive.'],
    ['worldwide','Worldwide FM','Worldwide FM · London','https://www.worldwidefm.net/',
      'Browse guest programmes by their genre tags and follow a set from dub through cumbia or jazz.',
      'Live radio. Paid membership is optional.']
  ],
  labels:[
    ['hyperdub','Hyperdub','Electronic music · Albums and singles','https://hyperdub.net/collections/releases',
      'Put Heavee’s Mainframe EP next to releases by Loraine James and Proc Fiskal. Compare where the drums land.',
      'Public catalogue with listening and purchase options.'],
    ['world-circuit','World Circuit','Artist archive · Cross-cultural collaborations','https://www.worldcircuit.co.uk/artists/',
      'Start with AfroCubism, then follow Eliades Ochoa, Vieux Farka Touré and Orchestra Baobab through the artist archive.',
      'Public artist pages. External listening services have separate terms.'],
    ['planet-mu','Planet Mu','Experimental electronics · Release archive','https://planet.mu/releases/',
      'Look up µ-Ziq and compare catalogue numbers, editions and dates with releases from Saint Abdullah & Eomac.',
      'Free to browse. Records and downloads are sold separately.'],
    ['discrepant','Discrepant','Experimental music · Label catalogue','https://www.discrepant.net/catalogue/',
      'Find Música para Plátanos by Lagoss and explore how the catalogue branches into other imprints such as Souk.',
      'Public release notes and paid editions.']
  ],
  events:[
    ['mutek','MUTEK','Digital arts · Worldwide','https://mutek.org/',
      'Choose a city chapter such as Montréal, Buenos Aires or Tokyo to see how local teams bring sound and projected images together.',
      'Each chapter publishes its programme and ticket information.'],
    ['rewire','Rewire','Experimental music · The Hague','https://www.rewirefestival.nl/',
      'Compare the main festival programme with the year-round calendar to find concerts outside the festival weekend.',
      'Check tickets for each venue and performance.'],
    ['ade','Amsterdam Dance Event','Electronic music · Amsterdam','https://www.amsterdam-dance-event.nl/en/program/',
      'Look through the festival and conference programmes separately for club nights, talks and ADE Lab sessions.',
      'Ticket or pass requirements depend on the event.'],
    ['rrr-events','Triple R events','Community radio · Melbourne','https://www.rrr.org.au/events',
      'Follow the station beyond the studio through its event calendar and Triple R Presents listings.',
      'Read each listing for admission and subscriber conditions.']
  ],
  opportunities:[
    ['mobility','Culture Moves Europe','European Commission · Creative Europe','https://culture.ec.europa.eu/culture-moves-europe',
      'Compare mobility for individual music projects with the residency route for host organisations.',
      'Public programme guide. Check participating countries and current calls.'],
    ['otm','On the Move','Cultural mobility · Worldwide','https://on-the-move.org/news',
      'Select Music & Sound, then look for residencies or project funding in a region you can travel to.',
      'Free listings. Each host sets its own terms.'],
    ['music-africa','Music In Africa','Industry opportunities · Africa','https://musicinafrica.net/tag/opportunities/',
      'Look through opportunities for musicians across African scenes. Open the original organiser’s call for application details.',
      'Public news archive. Check the posting date before applying.'],
    ['usa','New Music USA','Music creators · United States','https://newmusicusa.org/programs/',
      'Find the New Music Creator Fund and compare support for individual artists with programmes for organisations.',
      'Check the current round and eligibility for each programme.'],
    ['transartists','TransArtists Open Calls','Artist residencies · Worldwide','https://www.transartists.org/en/transartists-calls',
      'Explore residency calls by publication date. Look for a host with suitable rehearsal space or recording facilities.',
      'Read the deadline and check for application, travel and accommodation costs.']
  ]
}

export const collectionEntries=(Object.keys(shelves) as CollectionTopic[]).flatMap(topic=>
  shelves[topic].map(([id,title,source,url,note,access])=>({
    id:'collection-'+id,topic,title,source,url,note,access
  })))
export const collectionLibrary=collectionEntries.map(({id,topic,title,source,url,note,access})=>({
  id,title,source:collectionTopics[topic].name+' · '+source,url,text:note+' '+access
}))
