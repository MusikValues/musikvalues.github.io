import {channels} from './news.ts'

export const topics={
  acoustics:'Acoustics & vibration', hearing:'Hearing & perception',
  music:'Music & instruments', technology:'Audio technology', nature:'Sound in nature'
} as const
export const formats={
  paper:'Journal article',report:'Research news',meeting:'Conference report',preprint:'Preprint'
} as const
export type Topic=keyof typeof topics
type Format=keyof typeof formats
type Entry={url:string;date:string;title:string;image?:string;countries?:string[]}
type Source={source:string;desk:string;items?:Entry[]}
export type Story=Entry&{source:string;topic:Topic;format:Format;summary?:string}

// Restrict topic matching to publications on the research desk. A product
// announcement or a forum mentioning room acoustics is not research news.
const societyName='Acoustical Society of America · Acoustics.org'
const supported=new Set(['Acta Acustica','Empirical Musicology Review',societyName,'arXiv · Sound preprints','Psychology of Music','Musicae Scientiae','MIT News · Music'])
export function classify(source:string,title:string):{topic:Topic;format:Format}|undefined{
  if(/\b(?:editorial board|call for papers|correction to|retracted|retraction|erratum|corrigendum|obituary|conference registration|book review|commentary on|goal setting|self-criticism|fairness corrections|sundowning|listening for diseases)\b/i.test(title))return
  const acoustics=source==='Acta Acustica'
  const society=source.startsWith('Acoustical Society of America')
  const preprint=source==='arXiv · Sound preprints'
  const journal=acoustics||source==='Empirical Musicology Review'||source==='Psychology of Music'||source==='Musicae Scientiae'
  if(!supported.has(source))return
  const format:Format=preprint?'preprint':journal?'paper':society&&/#ASA\d+/i.test(title)?'meeting':'report'
  let topic:Topic
  if(/\b(?:bats?|birdsong|animal calls?|whales?|fish|dolphins?|ecosystems?|bioacoustic\w*|echolocation|sounds of the sea|underwater)\b/i.test(title))topic='nature'
  else if(/\b(?:hearing|listeners?|listening|auditory|psychoacoustic\w*|loudness|pitch perception|localisation|sound localization|spatial perception|earworms?|aural|cochlear|tinnitus|binaural)\b/i.test(title))topic='hearing'
  else if(/\b(?:singing|musical coordination|melod\w*|rhythmic\w*|rhythm\b|swing usage|musical improvisation|speech differences|musical instruments?|instruments?|timbre|vocal tract|woodwind\w*|violin\w*|bells?|brass|reed\w*|pianos?|guitars?|percussion|pitch|singing voice|groove)\b/i.test(title))topic='music'
  else if(/\b(?:audio|acoustic signal|speech enhancement|noise cancellation|machines that can listen|source separation|voice conversion|sound synthesis|music emotion recognition|microphones?|loudspeakers?|headphones?|transducers?|impulse responses?|digital signal processing|sound reproduction)\b/i.test(title))topic='technology'
  else if(acoustics||/\b(?:acoustic\w*|reverberation|sound waves?|soundscapes?|vibration\w*|noise|resonan\w*|ultrasound)\b/i.test(title))topic='acoustics'
  else return
  return {topic,format}
}

// Editorial summaries stay attached to their specific publisher URLs.
const notes:Record<string,string>={
  'mastering-the-song-of-the-saw-the-topological-localization-of-singing-saws-asa191':'Optical measurements showed the strongest standing waves near the point where the saw bends in the opposite direction. The vibrations weakened towards both ends of the blade.',
  'artistic-agency-and-acoustics-studying-musical-coordination-in-irregular-settings-asa191':'With a screen between two musicians, the player wearing noise-cancelling headphones led the phrasing. Listeners said the pair still started and stopped together. The study used interviews to assess coordination.',
  'how-do-bats-see-around-corners-asa191':'In an experiment, bats located targets hidden around a corner using echoes that bounced off nearby surfaces.',
  'even-below-the-oceans-surface-heatwaves-affect-ecosystems-asa191':'A long-running study of fish choruses detected changes that persisted after a two-year marine heatwave.',
  'acoustics-can-help-reduce-subjectivity-in-figure-skating-asa191':'The scrape of a blade on ice carries information about how a skater executes a jump, spin or turn.',
  'finding-answers-through-the-noise-analyzing-the-hum-of-data-centers-asa191':'Researchers used sound from public videos to examine which features of data centre noise escape standard measurements.',
  'mimicking-the-sounds-of-the-sea-to-send-secret-signals-asa191':'Researchers modelled the calls of the small yellow croaker to investigate underwater communication.',
  'minor-speech-differences-can-lead-to-major-language-variations-asa191':'A study explores how small differences between individual speakers might help explain large differences in the way languages use pitch.'
}
export function collectScience(sources:Source[],now=Date.now()){
  const items=new Map<string,Story>()
  for(const channel of sources){
    if(channel.desk!=='research')continue
    for(const entry of channel.items??[]){
      const age=now-Date.parse(entry.date)
      if(!Number.isFinite(age)||age<0||age>=100*86400000)continue
      const info=classify(channel.source,entry.title)
      if(!info)continue
      let url:URL
      try{url=new URL(entry.url)}catch{continue}
      if(url.protocol!=='https:'||url.password||url.username)continue
      if(url.hostname==='acta-acustica.edpsciences.org'&&url.pathname.startsWith('/10.1051/aacus/'))url.hostname='doi.org'
      url.hash=''
      const key=url.href.replace(/\/$/,'')
      const previous=items.get(key)
      if(previous&&previous.date>=entry.date)continue
      const summary=url.hostname==='acoustics.org'?notes[url.pathname.split('/')[1]]:undefined
      items.set(key,{...entry,...info,url:url.href,source:channel.source,summary,title:entry.title.replace(/\s*#ASA\d+$/i,'')})
    }
  }
  return [...items.values()].sort((a,b)=>b.date.localeCompare(a.date)||a.title.localeCompare(b.title,'en'))
}
export const science=collectScience(channels)
export const publications=channels.filter(c=>c.desk==='research'&&supported.has(c.source))
