import {readFileSync,writeFileSync} from 'node:fs'
import {indexEntries,styleProfile} from '../src/lib/genre-index.ts'
import {links} from '../src/lib/catalog.ts'

// Match short terms in the actual section, never the artist bio, genre title,
// recommended tracks or page footer. Do not retain source paragraphs.
type Section=[heading:string,bullets:string[]]
const terms:Record<string,RegExp>={
  performance:/\b(live ensemble|live performance|call[- ]and[- ]response|improvis(?:e|ing|ation)|sing(?:ing)? in unison|fingerpick(?:ing)?|strum(?:ming)?|vibrato|falsetto|bowing|breath control|play(?:ed)? live|polyrhythmic playing|vocal delivery|melismas?|handclaps?|articulation|picking technique|playing techniques?)\b/i,
  composition:/\b(verse[- ]chorus|song structure|refrains?|chord progressions?|rhythmic patterns?|motifs?|pentatonic|melody|melodic phrases?|syncopation|melodic lines?|harmony|arrangement|polyrhythms?|time signatures?)\b/i,
  recording:/\b(microphones?|mic(?:rophone)? placement|mics?|close[- ]mic(?:['’]d|s|ed)?|stereo pair|field recordings?|miking|mic[kit]ing|overdub(?:bed|s|bing)?|multitrack(?:ing)?|live takes?|room mics?|record (?:live|the|each|in|a|with|on|your|vocals?|guitars?|drums?)|recorded (?:live|in|with|on)|studio recording|recording (?:techniques?|chains?|sessions?|equipment))\b/i,
  production:/\b(drum programming|program(?:ming)? (?:the|a|your|drums)|sequenc(?:ers?|ing)|loop(?:ed|ing|s)?|sampl(?:ing|ers?|es)|layer(?:ing|ed)|layer (?:a|the|your|in)|overdub(?:s|bing)?|arrange(?:ment)?|build[- ]?ups?|breakdowns?|automation|multitrack(?:ing)?|DAWs?|drum machines?|production)\b/i,
  'sound-design':/\b(waveforms?|envelopes?|oscillators?|filter sweeps?|timbres?|distort(?:ed|ion)|overdriv(?:e|en)|reverb|saturation|bitcrush(?:ers?|ing)|noise generators?|textures?|sound design|synth pads?|resonan(?:ce|t filters?)|pitch[- ]shift(?:ing|ed)?|instrumentation|harmonics|delay effects?|feedback loops?|synthesis)\b/i,
  mixing:/\b(stereo (?:field|width|image|spread)|eq|equali[sz]ation|panning|pan (?:the|a|your)|high[- ]pass|low[- ]cut|compress(?:or|ion)|reverb|delay (?:sends?|effects?|tails?)|side[- ]?chain(?:ing|ed)?|mix (?:bus|levels?|balance)|mixdown|level balance|in the mix|balance (?:the|your|vocals?)|mixing (?:desk|console|techniques?))\b/i,
  mastering:/\b(mastering (?:chain|stage|engineers?|process|limiter)|LUFS|true peaks?|master bus|final master|master the track)\b/i,
  synths:/\b(synths?|synthesi[sz]ers?|subtractive synthesis|wavetable synthesis|FM synthesis|oscillators?|eurorack|[TR]B[- ]?303|Moog|Minimoog|DX7|Juno[- ]?(?:60|106))\b/i,
  vst:/\b(VST(?:2|3|i)?s?|VST plug[- ]?ins?)\b/i,
  diy:/\b(drum machines?|mixing (?:desks?|consoles?)|cassette (?:recorders?|decks?)|electric guitar pedals?|effects pedals?|tape (?:machines?|decks?|recorders?)|samplers?|contact microphones?|TR[- ]?(?:808|909)|TB[- ]?303|guitar amps?|hardware synths?|MIDI controllers?|microphones?|guitar pedals?|analog(?:ue)? (?:hardware|synthesi[sz]ers?|synths?))\b/i,
  soundsystem:/\b(sound ?systems?|PA systems?|loudspeakers?|subwoofers?|speaker stacks?|bass bins?|speaker cabinets?|club systems?|club speakers?)\b/i,
  cables:/\b(patch cables?|signal (?:paths?|chains?|flow|routing)|MIDI cables?|XLR|routing|route (?:the|your|each)|effects loops?|send and return|pedalboards?|audio cables?)\b/i,
  forums:/\b(internet forums?|online forums?|message boards?)\b/i,
  groups:/\b(artist collectives?|online communities|fan clubs?|musicians’ associations)\b/i
}
// Optional companion projects have their own UI and never count as style sources.
const matches:[string,RegExp][]=[
  ['project-jc303',/\b(?:TB[- ]?)?303\b/i],['project-vco',/\b(?:TB[- ]?)?303\b/i],
  ['project-dexed',/\b(FM synthesis|DX7|FM synths?)\b/i],['project-vital',/\bwavetables?\b/i],
  ['project-organ',/\b(Hammond|tonewheel|electric organ)\b/i],['project-ob',/\b(Oberheim|OB-X)\b/i],
  ['project-helm',/\b(polyphonic synths?|synth pads?|polyphonic synthesi[sz]ers?)\b/i],
  ['project-rack',/\b(Eurorack|modular synths?|modular synthesis)\b/i],['bench-euro',/\b(Eurorack|modular synths?|modular synthesis)\b/i],
  ['project-head',/\bbinaural\b/i],['bench-ortf',/\b(field recordings?|ORTF)\b/i],
  ['project-stereo',/\bmid[- /]side\b/i],['bench-piezo',/\b(contact mic(?:rophone)?s?|piezo)\b/i],
  ['project-side',/\bstereo (?:image|field|width|spread)\b/i],['project-loud',/\b(loudness|LUFS|true peaks?)\b/i],
  ['project-low',/\b(sub[- ]?bass|low end|bass weight)\b/i],
  ['project-choir',/\b(choirs?|choral|choristers?)\b/i],['project-bv',/\b(back(?:ing|ground) vocals?|vocal harmonies|vocal layers?)\b/i],
  ['project-wall',/\b(layered guitars?|guitar layers?|double[- ]tracked guitars?|wall of guitars?)\b/i],
  ['project-guitar',/\b(electric guitars?|distorted guitars?|overdriven guitars?)\b/i],
  ['project-pedal',/\b(effects pedals?|guitar pedals?|distortion pedals?|overdriven guitars?|distorted guitars?|fuzz pedals?)\b/i],
  ['bench-patch',/\b(guitar pedals?|pedalboards?|effects pedals?)\b/i],['bench-guitar',/\b(electric guitars?|electric bass|bass guitars?)\b/i],
  ['bench-di',/\b(electric bass|bass guitars?|DI box)\b/i],
  ['project-ensemble',/\b(chamber ensemble|acoustic ensemble|small ensemble|live ensemble|string quartet|chamber orchestra)\b/i],
  ['project-percussion',/\b(hand percussion|congas?|bongos?|shakers?|tambourines?|timbales?|hand drums?|percussion ensemble|frame drums?)\b/i],
  ['project-midi',/\b(hardware synths?|analog(?:ue)? synths?|MIDI)\b/i],['bench-midi',/\b(MIDI|hardware sequencers?)\b/i],
  ['project-controller',/\bMIDI controllers?\b/i],['project-turing',/\b(step sequencers?|sequencing|sequencers?)\b/i],
  ['project-vox',/\b(lead (?:vocals?|voice|singer)|vocal clarity|vocal upfront|vocals? forward)\b/i],
  ['project-bass',/\b(kick and (?:the )?bass|kick[- ]bass|bass and (?:the )?kick|sidechain(?:ing)?)\b/i],
  ['project-spring',/\bspring reverb\b/i],['bench-tape',/\b(cassettes?|tape loops?|tape machines?)\b/i],
  ['project-tape',/\b(tape (?:saturation|hiss|delay|loops?|echo)|cassettes?|wow and flutter)\b/i],
  ['project-matrix',/\b(delay (?:effects?|lines?|sends?|tails?)|dub delay|feedback delay|tape echo|ping[- ]pong delay)\b/i],
  ['project-drive',/\b(distortion|overdrive|fuzz|distorted guitars?)\b/i],
  ['project-short',/\b(sampl(?:ing|ers?)|chopped samples?|vocal samples?|sample chops?)\b/i],
  ['project-verb',/\breverb\b/i],['project-speak',/\b(sound ?systems?|subwoofers?|bass bins?|speaker stacks?|PA systems?)\b/i],
  ['bench-headphones',/\bheadphones\b/i],['bench-drummic',/\b(acoustic drum kits?|live drum kits?|bass drum mic)\b/i],
  ['project-drum',/\b(drum machines?|electronic kicks?|synthesized kicks?|808 kicks?|909 kicks?)\b/i],
  ['project-kick',/\b(kicks?|kick drums?|808s?|909s?)\b/i],
  ['recording-mics',/\b(microphones?|mic placement|miking|mics?)\b/i]
]
const projects=new Map(links.map(l=>[l.id,l.topics]))
export function practice(sections:Section[]){
  const usable=sections.filter(([heading,bullets])=>heading&&heading.length<110&&!/[<>]|&(?:#|[a-z]+;)/i.test(heading)&&bullets.length)
  const directions:Record<string,[string,string]>={}
  const companions:Record<string,[string,string]>={}
  for(const [topic,re] of Object.entries(terms)){
    for(const [heading,lines] of usable){
      const keyword=lines.join(' ').match(re)?.[0]
      if(keyword){directions[topic]=[heading,keyword];break}
    }
  }
  const text=usable.flatMap(([,lines])=>lines).join(' ')
  for(const [id,re] of matches){
    const keyword=text.match(re)?.[0]
    if(!keyword)continue
    for(const topic of projects.get(id)!)companions[topic]??=[id,keyword]
  }
  return {directions,companions}
}

if(import.meta.main){
  const entries=new Map(indexEntries.map(e=>[e.id,e]))
  const previous=new Map((JSON.parse(readFileSync('src/data/style-sections.json','utf8')) as [string,string,object][]).map(([id,,sections])=>[id,sections]))
  const rows=[]
  for(const line of readFileSync('tmp/wave-practice.jsonl','utf8').trim().split('\n')){
    const [id,url,title,sections]=JSON.parse(line)
    const g=entries.get(id)
    if(!g||id==='djanba'||!title||styleProfile(g)!==url||!previous.has(id))continue
    const {directions,companions}=practice(sections)
    for(const key of Object.keys(previous.get(id)!))delete directions[key]
    if(Object.keys(directions).length||Object.keys(companions).length)rows.push([id,directions,companions])
  }
  writeFileSync('src/data/style-practice.json','[\n'+rows.map(row=>JSON.stringify(row)).join(',\n')+'\n]\n')
  console.log(rows.length,'profiles with additional section references or matched projects')
}
