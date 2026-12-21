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
  history:{
    name:'Music History',
    intro:'Trace a sound back to the people and places that shaped it. Follow the records played on Detroit radio or look at drums made in the ancient Andes.',
    related:'Listen to historical recordings',route:'collections/?topic=sound-library&group=heritage'
  },
  instruments:{
    name:'Instruments',
    intro:'Start with a player’s gesture. What happens when a string is plucked, a reed vibrates or a hand approaches a theremin?',
    related:'Find instrument samples',route:'collections/?topic=sound-library&group=instruments'
  },
  engineering:{
    name:'Audio Engineering',
    intro:'Follow sound from the microphone to the monitors. Compare recording techniques, set up a live mix and check a master before release.',
    related:'Find measurement tools',route:'free-tools/?category=measurement'
  },
  education:{
    name:'Education',
    intro:'Pick a listening exercise for today, a composition course for the next few weeks or a lesson plan to share with a class.',
    related:'Explore music theory',route:'collections/?topic=theory'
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

export const soundGroups={
  field:'Field recordings',
  heritage:'Heritage recordings',
  instruments:'Instruments',
  samples:'Samples & loops',
  effects:'Sound effects'
}
export type SoundGroup=keyof typeof soundGroups
type Entry=[slug:string,title:string,source:string,url:string,note:string,access:string,group?:SoundGroup]
const shelves:Record<CollectionTopic,Entry[]>={
  'sound-library':[
    ['yellowstone','Yellowstone Sound Library','National Park Service · United States','https://www.nps.gov/yell/learn/photosmultimedia/soundlibrary.htm',
      'Compare wildlife calls with a “singing” lake. Listen for changes in distance and the way the background shifts between habitats.',
      'Public domain recordings. The park welcomes credit.','field'],
    ['bbc','BBC Sound Effects','BBC Rewind · United Kingdom','https://sound-effects.bbcrewind.co.uk/',
      'Search the effects archive and use the mixer to place sounds from different locations in the same scene.',
      'Personal and educational uses under BBC terms. Check licensing for other uses.','effects'],
    ['europeana','Music collections','Europeana · Europe','https://www.europeana.eu/en/themes/music',
      'Trace an instrument from a historic photograph to a score or performance preserved by a cultural institution.',
      'Public catalogue. Rights and playback vary by item.','heritage'],
    ['nasa','Audio and Ringtones','NASA · United States','https://www.nasa.gov/audio-and-ringtones/',
      'Hear mission audio alongside flight history, then explore how scientific measurements can be turned into sound.',
      'Public listening. Check NASA media guidance for reuse.','effects'],
    ['bucharest','Bucharest Sketches','Toni Dimitrov · SEMI SILENT · Romania','https://semisilent.ro/bucharest-sketches/',
      'Walk through Bucharest in the summer of 2019. Listen for water from a fountain merging with rain and street noise.',
      'Stream the piece here. Ask the artist or Green Field Recordings about sample clearance.','field'],
    ['letea','Safe Place','beepblip · SEMI SILENT · Romania','https://semisilent.ro/safe-place/',
      'Listen to a portrait of Letea, a village in the Danube Delta. Follow how wind and water shape the seven-minute composition.',
      'Public listening. Contact beepblip about reuse of this composition.','field'],
    ['cities-memory','Sound map of the world','Cities and Memory · Worldwide','https://citiesandmemory.com/sound-map/',
      'Choose a pin and play both versions. Which sounds from the original location can you still recognise in the artist’s reworking?',
      'Listen online. Check permission for the field recording and the composition separately.','field'],
    ['tokyo-trains','Future Cities in Tokyo','Cities and Memory · Japan','https://citiesandmemory.com/2020/10/future-cities-tokyo-sounds/',
      'Start with the Shinkansen arriving at Tokyo Station. Pick out the melody announcing the train above the engine noise.',
      'Stream the paired recordings. Ask the credited artists before sampling either version.','field'],
    ['underwater','Underwater sound examples','NOAA Pacific Marine Environmental Laboratory · Pacific Ocean','https://www.pmel.noaa.gov/acoustics/sounds.html',
      'Compare a tremor south of Japan with a blue whale call. Check the speed labels to hear how low frequencies become audible.',
      'Listen to WAV examples. Check the recording credits and NOAA usage guidance before reuse.','field'],
    ['rocky-mountain','Rocky Mountain Sound Library','National Park Service · United States','https://www.nps.gov/romo/learn/photosmultimedia/soundlibrary.htm',
      'Play the American crow and common raven back to back. Listen for the length and texture of each call in Jacob Job’s recordings.',
      'Public domain downloads. Credit the National Park Service where appropriate.','field'],
    ['murchu','Selections from the Marcas Ó Murchú Collection','Irish Traditional Music Archive · Ireland','https://www.itma.ie/playlists/selections-from-the-marcas-o-murchu-collection/',
      'Browse traditional music recorded from the mid-1970s to the early 2000s, with material from Ulster, Connaught and Clare.',
      'Public playlist. Ask the archive about clearance for each performance.','heritage'],
    ['australia-song','Australia by song','National Film and Sound Archive · Australia','https://www.nfsa.gov.au/collection/curated/australia-song',
      'Compare how songwriters portrayed Sydney, Melbourne and smaller towns during the boom in songs about places in the 1920s and 1930s.',
      'Online listening. Check with the archive about the recording and the underlying song before reuse.','heritage'],
    ['conserve','Conserve the Sound','Conserve the Sound · Germany','https://www.conservethesound.de/category/sound',
      'Hear the mechanisms inside familiar objects. Compare a Telefunken radio, a hand organ and a coffee grinder.',
      'Public sound archive with user contributions. Confirm rights for the chosen recording.','heritage'],
    ['industrial','Sounds of Changes','Six European museums · Europe','https://www.soundsofchanges.eu/sounds/',
      'Filter the recordings by industry. Build a rhythm from the starts, stops and repeated strokes of machinery.',
      'CC BY 4.0. Credit the recordist, link the licence and describe any edits.','heritage'],
    ['jukebox-jazz','National Jukebox · Jazz','Citizen DJ · Library of Congress · United States','https://citizen-dj.labs.loc.gov/loc-jukebox-jazz/use/',
      'Hear how ragtime feeds into early jazz. Try the excerpts from “12th Street rag” in the browser remixer.',
      'The Library identifies the selections here as public domain. Check local rights outside the US.','heritage'],
    ['musicbox','MusicBox Project','Citizen DJ · Library of Congress · United States','https://citizen-dj.labs.loc.gov/loc-musicbox/use/',
      'Listen to women musicians from across the US. Find the tune set ending in “Saint Ann’s Reel” and compare excerpts.',
      'Citizen DJ selections allow commercial reuse. The archive encourages credit and respect for the performers.','heritage'],
    ['iowa-samples','Musical Instrument Samples','University of Iowa · United States','https://theremin.music.uiowa.edu/mis.html',
      'Compare bowed and plucked strings, then listen at different dynamics. Download single notes to build a sampler instrument.',
      'The university permits downloading and using its samples in any project without restrictions.','instruments'],
    ['nsynth','NSynth Dataset','Google Magenta','https://magenta.withgoogle.com/datasets/nsynth',
      'Choose a pitch and compare its attack and decay across acoustic, electronic and synthetic instruments in this collection of 305,979 notes.',
      'CC BY 4.0. Credit the dataset, link the licence and note changes.','instruments'],
    ['versilian','Versilian Community Sample Library','Versilian Studios','https://github.com/sgossner/VCSL',
      'Explore strings, wind instruments and the Yamaha TX81Z. Try layering a synthesizer sample under a plucked note.',
      'CC0 samples. Commercial use and redistribution are allowed without attribution.','instruments'],
    ['chamber-orchestra','VS Chamber Orchestra · Community Edition','Sam Gossner and Simon Dalzell','https://github.com/sgossner/VSCO-2-CE',
      'Load the SFZ edition into a compatible sampler and try passing a short melody between sections of the orchestra.',
      'CC0 library. Keep any separate sampler software licence in mind.','instruments'],
    ['percussa','Percussa Toolbox','Richard Gould · 99Sounds','https://99sounds.org/percussion-samples/',
      'Compare the tails of a bowed cymbal, an ocean drum and a thunder tube among 89 percussion hits.',
      'Royalty-free in music. Standalone redistribution and sleep or noise apps are excluded.','instruments'],
    ['drum-machine','378 free 808 drum samples','SampleRadar · MusicRadar','https://www.musicradar.com/news/sampleradar-378-free-808-drum-samples',
      'Listen to processed drum loops, then use individual hits to rebuild the rhythm with a different kick pattern.',
      'Royalty-free WAV files for music. Do not redistribute the samples.','samples'],
    ['nineties-jungle','207 free ’90s jungle samples','SampleRadar · MusicRadar','https://www.musicradar.com/music-tech/sampleradar-207-free-90s-jungle-samples',
      'Combine a chopped beat with a sustained string synth. Mute the bass to hear how the pads hold the groove together.',
      'Royalty-free for music. Keep the original samples out of shared packs.','samples'],
    ['warehouse-techno','Warehouse techno','SampleRadar · MusicRadar','https://www.musicradar.com/music-tech/samples/cant-get-into-berghain-download-this-free-warehouse-techno-sample-pack-instead',
      'Layer percussion loops labelled from 125 to 128 BPM. Switch one layer for a pattern made with the individual drum hits.',
      'Royalty-free WAV files for music. Redistribution of the samples is prohibited.','samples'],
    ['edison','Inventing Entertainment','Citizen DJ · Library of Congress · United States','https://citizen-dj.labs.loc.gov/loc-edison/use/',
      'Compare long segments with one-shot clips from early Edison recordings. Build a kit from the shorter cuts and trace each one to its source.',
      'These selections are listed as public domain in the US. Source credit is encouraged.','samples'],
    ['schwartz','Tony Schwartz Collection','Citizen DJ · Library of Congress · United States','https://citizen-dj.labs.loc.gov/loc-tony-schwartz/use/',
      'Explore found sounds, radio and conversations recorded by the New York documentarian. Choose MP3 for previewing or WAV for production.',
      'Citizen DJ permits commercial reuse of these selections and recommends attribution.','samples'],
    ['garage-foley','Foley Sounds','Tyler Bajsa · 99Sounds','https://99sounds.org/garage-foley/',
      'Listen to the ring of tools and objects struck in a garage. Leave the room reflections on one hit and trim the next.',
      'Royalty-free in personal and commercial productions. No standalone redistribution or noise apps.','effects'],
    ['transitions','Transition Sound Effects','Mixkit','https://mixkit.co/free-sound-effects/transition/',
      'Audition short swishes, slides and whip sounds. Line up the loudest point of a transition with the next downbeat.',
      'Free for audio and video projects under the Mixkit Sound Effects licence.','effects'],
    ['sci-fi','Sci-Fi Sound Effects','Rescopic Sound · 99Sounds','https://99sounds.org/sci-fi-sounds/',
      'Choose from 90 effects including flybys, impacts, pings and glitches. Listen for movement across a stereo scene.',
      'Royalty-free in music, films and games. No standalone redistribution or sleep and noise apps.','effects']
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
  history:[
    ['atkins','Juan Atkins and Detroit techno','Detroit Historical Society','https://www.detroithistorical.org/learn/online-research/encyclopedia-of-detroit/atkins-juan',
      'Trace the role of local radio in early techno. Follow The Electrifying Mojo from the records he introduced to Detroit to the musicians he helped put on air.',
      'Public biography in the Encyclopedia of Detroit.'],
    ['punk','The history of the word “punk”','British Library','https://www.bl.uk/stories/blogs/posts/from-shakespeare-to-rock-music-the-history-of-the-word-punk',
      'Follow the word from Shakespeare to rock journalism. See how one televised appearance by the Sex Pistols changed its place in everyday language.',
      'Free article by British Library exhibition curators.'],
    ['andes','Music in the Ancient Andes','The Metropolitan Museum of Art','https://www.metmuseum.org/essays/music-in-the-ancient-andes',
      'Look at ceramic drums and early wind instruments alongside accounts of the people who played them. What can an object tell us about a performance?',
      'Public essay with links to museum objects.'],
    ['artistic-rebirth','An Artistic Rebirth','Library of Congress','https://www.loc.gov/classroom-materials/immigration/african/an-artistic-rebirth/',
      'Explore how the Harlem Renaissance and the spread of records changed audiences for blues, gospel and jazz in the US.',
      'Public classroom reading with historical sources.'],
    ['electronic-history','120 Years of Electronic Music','Simon Crab','https://120years.net/',
      'Browse the history of electronic instruments by date. Compare early designs with the controls on a modern synthesizer.',
      'Open research project. Credit the owners when reusing material.'],
    ['musicmap','Musicmap','Musicmap','https://musicmap.info/',
      'Choose a genre and trace its connections across time. Read the author’s explanation of how the boundaries were drawn.',
      'Interactive genre map and reading guide.']
  ],
  instruments:[
    ['oud','The Oud','MaqamWorld','https://www.maqamworld.com/en/instr/oud.php',
      'Study the paired strings and tuning of the Arabic oud. Listen for ornament in Simon Shaheen’s performance in Maqam Hijaz.',
      'Public guide with linked performances.'],
    ['indian-instruments','Musical Instruments of the Indian Subcontinent','The Metropolitan Museum of Art','https://www.metmuseum.org/essays/musical-instruments-of-the-indian-subcontinent',
      'Look closely at a sitar and trace the ancestry of the tabla. Compare instruments used in Hindustani and Karnatak music.',
      'Free illustrated essay and museum catalogue.'],
    ['theremin','Theremin FAQ','Theremin World','https://www.thereminworld.com/theremin-faq',
      'How do two hands control pitch and volume without touching the instrument? Explore the roles of the antennas and the player’s movements.',
      'Free reference covering technique and electronics.'],
    ['oboe','Oboe','Philharmonia Orchestra','https://philharmonia.co.uk/resources/instruments/oboe/',
      'Watch Timothy Rundle demonstrate the oboe. Compare its double reed and conical bore with those of the larger cor anglais.',
      'Free guide with a demonstration on YouTube.'],
    ['trumpet','How does the trumpet generate sound?','Yamaha Musical Instrument Guide','https://www.yamaha.com/en/musical_instrument_guide/trumpet/mechanism/mechanism002.html',
      'Follow the vibration from the player’s lips into the mouthpiece. Compare the shapes and depths of different mouthpiece cups.',
      'Free illustrated guide.']
  ],
  engineering:[
    ['drum-recording','Recording Drums · Setup and microphone technique','Shure','https://help.shure.com/en-US/insights/recording-drums-part-1-setting-up-and-microphone-technique',
      'Start with the tuning of the drumheads. Listen for unwanted resonance and compare the effect of damping with a change in mic position.',
      'Free recording guide from a microphone manufacturer.'],
    ['stereo','Stereo recording techniques and setups','DPA Microphones · Mic University','https://www.dpamicrophones.com/mic-university/audio-production/stereo-recording-techniques-and-setups/',
      'Compare a spaced AB microphone pair with a coincident XY pair. Try recording the same source with both and listen for changes in width.',
      'Public technical guide with setup diagrams.'],
    ['live-mixing','Mixing 101','Yamaha Australia','https://au.yamaha.com/en/education/greatstart/articles/music-technology/mixing101.html',
      'Follow one channel through a live mixing console. Work out when a monitor mix should stay fixed as the main fader moves.',
      'Free introduction to live sound and auxiliary sends.'],
    ['monitors','Studio Monitor Placement','Genelec','https://www.genelec.com/monitor-placement/',
      'Sketch the listening triangle in your room. Check speaker height and left-right symmetry, then listen for bass changes as you move your chair.',
      'Free placement guide with room diagrams.'],
    ['noise-reduction','Noise Reduction','Audacity Manual','https://www.audacityteam.org/manual/effects/noise-removal-and-repair/noise-reduction/',
      'Find a moment with just the background hiss. Capture its noise profile and preview the reduction on a passage with music.',
      'Public manual for the free Audacity editor.'],
    ['mastering','Music mastering basics','iZotope','https://izotope.com/community/blog/what-is-mastering',
      'Follow a finished stereo mix through tonal adjustments, dynamics and loudness checks. Compare preparation for streaming and vinyl.',
      'Free article. The featured commercial software is sold separately.'],
    ['loudness','EBU R 128 · Loudness normalisation','European Broadcasting Union','https://tech.ebu.ch/publications/r128/',
      'Read the broadcast recommendation alongside a loudness meter. Compare programme loudness, loudness range and maximum true peak.',
      'Public broadcast recommendation and technical supplements.']
  ],
  education:[
    ['composition','Introduction to Musical Composition','MIT OpenCourseWare','https://ocw.mit.edu/courses/21m-065-introduction-to-musical-composition-spring-2014/',
      'Work through a series of composition assignments. Use the listening and reading prompts to decide when to repeat an idea and when to change it.',
      'Free course materials for independent study.'],
    ['recording-course','Recording music and sound','The Open University · OpenLearn','https://www.open.edu/openlearn/mod/oucontent/view.php?id=75712&intro=1&section=0',
      'Study how recording techniques evolved over the first 150 years of recorded sound. Use the practical guidance to plan your own session.',
      'Free OpenLearn course.'],
    ['sampling-ethics','The Ethics of Sampling','TeachRock','https://curriculum.teachrock.org/lessons/the-fine-line-between-creation-and-theft-an-exploration-of-originality-in-digitally-manipulated-music',
      'Compare a sample from The Turtles with the way De La Soul used it. Discuss how context changes what listeners hear as original.',
      'Public lesson overview. Check access to individual teaching materials.'],
    ['intervals','Interval Song Chart Generator','EarMaster','https://www.earmaster.com/products/free-tools/interval-song-chart-generator.html',
      'Choose a familiar tune for each interval, both ascending and descending. Print the chart and use it to practise singing the first two notes.',
      'Free browser activity and printable chart.'],
    ['music-lab','Chrome Music Lab','Google','https://musiclab.chromeexperiments.com/',
      'Sketch a melody in Song Maker and trade it with a friend. Try changing the rhythm while keeping the pitches in place.',
      'Free browser experiments. No account needed.'],
    ['educators','Music Educators Toolbox','Carnegie Hall','https://www.carnegiehall.org/Education/Programs/Music-Educators-Toolbox',
      'Browse by school grade or musical concept. Pair a lesson on rhythm and metre with a video example and an assessment.',
      'Free lesson plans, videos and assessment materials.']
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
  shelves[topic].map(([id,title,source,url,note,access,group])=>({
    id:'collection-'+id,topic,title,source,url,note,access,group
  })))
export const collectionLibrary=collectionEntries.map(({id,topic,title,source,url,note,access,group})=>({
  id,title,source:collectionTopics[topic].name+' · '+source,url,text:(group?soundGroups[group]+' ':'')+note+' '+access
}))
