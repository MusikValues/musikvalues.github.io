import {readFileSync,writeFileSync} from 'node:fs'
import {indexEntries,styleProfile} from '../src/lib/genre-index.ts'

// These are section pointers, never session credits or proof of a particular rig.
// A page heading or a narrow term in its section must support each pointer.
// Keep the text fragment and the matched term only, never the source paragraphs.
const rules:Record<string,[RegExp,RegExp]>={
  composition:[/\b(compos\w+|melod\w+|harmon\w+|chord\w*|structure|rhythm\w*|form|arrang\w+|songwriting|scales?|modes?|phrasing)\b/i,/\b(chord progressions?|harmony|arrangement|melody|composition|rhythmic patterns?|song structure)\b/i],
  performance:[/\b(performance|playing|improvis\w+|ensemble|delivery|singing|vocal technique|dance|articulation|phrasing|finger\w+)\b/i,/\b(live performance|performance practice|improvisation|playing techniques?)\b/i],
  recording:[/\b(recording|microphones?|miking|tracking|capture)\b/i,/\b(microphones?|mic placement|miking|field recordings?|recording techniques?|multitrack recording|recording studios?|studio recording|recording sessions?)\b/i],
  production:[/\b(production|producing|beatmaking|programming|sequencing|sampling|layering|processing|workflow|program|arrangement)\b/i,/\b(production|sequencing|music production|sampling techniques?|programming|drum machines?|multitracking|overdubbing)\b/i],
  'sound-design':[/\b(timbres?|tone|texture\w*|sound design|sound palette|sonic palette|sound shaping|sound sources?|sounds|synthesis|effects|instrumentation)\b/i,/\b(timbre|tone shaping|synthesis|sound design|sonic palette|instrumentation|distortion pedals?)\b/i],
  mixing:[/\b(mixing|mixdown|mix|panning|equalization|compression)\b/i,/\b(panning|mix bus|mixdown|mixing techniques?|mixing desks?|sidechain compression)\b/i],
  mastering:[/\bmastering\b/i,/\b(master bus|mastering engineer|mastering)\b/i],
  synths:[/\b(synths?|synthesis|synthesi[sz]ers?)\b/i,/\b(synths?|synthesi[sz]ers?|synthesi[sz]er patches|modular synths?)\b/i],
  vst:[/\bVST[23]?\b/i,/\bVST[23]?\b/i],
  diy:[/\b(hardware|drum machines?|studio equipment|samplers?)\b/i,/\b(drum machines?|analog(?:ue)? hardware|hardware samplers?|tape machines?|mixing consoles?|tape recorders?)\b/i],
  soundsystem:[/\b(sound ?systems?|PA systems?|loudspeakers?|amplification)\b/i,/\b(sound ?systems?|PA systems?|loudspeakers?|speaker stacks?)\b/i],
  cables:[/\b(cables?|routing|signal chains?)\b/i,/\b(signal chains?|signal routing|routing|patch cables?|MIDI cables?)\b/i],
  groups:[/\b(online communities|collectives|fan clubs)\b/i,/\b(online communities|artist collectives|fan clubs|musicians’ associations)\b/i],
  forums:[/\bforums?\b/i,/\b(internet forums?|online forums?|message boards?)\b/i]
}
type Block=[string,string[]]
export type SectionPointers=Record<string,[heading:string,keyword:string,context:'guide'|'history']>
export function pointers(guide:Block[],history:[string,string][]){
  const found:SectionPointers={}
  for(const [topic,[header,term]] of Object.entries(rules)){
    const section=guide.find(([h])=>header.test(h))
    if(section){
      found[topic]=[section[0],'','guide']
      continue
    }
    for(const [h,terms] of guide){
      const keyword=terms.find(t=>term.test(t))
      if(keyword){
        found[topic]=[h,keyword,'guide']
        break
      }
    }
    if(found[topic])continue
    for(const [h,body] of history){
      const match=body.match(term)
      if(!match)continue
      // "Production" can describe a theatre or a film. "Mastering" can be a verb.
      if(/^(production|mastering|programming|routing)$/i.test(match[0]))continue
      found[topic]=[h,match[0],'history']
      break
    }
  }
  return found
}
if(import.meta.main){
  const lines=(file:string)=>readFileSync(file,'utf8').trim().split('\n').filter(Boolean).map(s=>JSON.parse(s))
  const history=new Map(lines('tmp/science-mel.jsonl').map(([id,url,info])=>[id,{url,...info}]))
  const guide=new Map(lines('tmp/genre-sections.jsonl').map(([id,url,title,sections])=>[id,{url,title,sections}]))
  const output=[]
  for(const entry of indexEntries){
    const url=styleProfile(entry)
    if(!url||entry.id==='djanba')continue
    const a=guide.get(entry.id)
    const b=history.get(entry.id)
    if(!a?.title||a.url!==url)continue
    const usable=(h:string)=>!!h&&h.length<110&&!/[<>]/.test(h)
    const headings=a.sections.filter(([h]:Block)=>usable(h))
    const archived=b?.title===a.title&&b.url===url?b.sections.filter(([h]:Block)=>usable(h)):[]
    const refs=pointers(headings,archived)
    if(Object.keys(refs).length)output.push([entry.id,url.split('/').at(-1),refs])
  }
  writeFileSync('src/data/style-sections.json','[\n'+output.map(r=>JSON.stringify(r)).join(',\n')+'\n]\n')
  console.log('Profiles with topic pointers',output.length)
}
