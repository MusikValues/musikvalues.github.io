import {readFileSync as read, writeFileSync as write} from 'node:fs'
import {indexEntries,styleProfile} from '../src/lib/genre-index.ts'
import sections from '../src/data/style-sections.json' with {type:'json'}
import practice from '../src/data/style-practice.json' with {type:'json'}

// Phrase matches are reading pointers only. They are never used as credits,
// proof of software used, or evidence that a group or forum is still active.
const evidence:Record<string,RegExp>={
  composition:/\b(harmonic structure|musical form|song structures?|chord sequences?|chord progressions?|time signatures?|melodic phrases?|syncopation|pentatonic|rhythmic patterns?|rhythmic structures?|polyrhythms?|metric structure|harmonic progression|musical scales?|melodic lines?|compositional techniques?|arrangements? for|composed for|chord changes?|melody|counterpoint)\b/i,
  recording:/\b(recording (?:techniques?|studios?|equipment|sessions?|engineers?|technology|devices?|process|facilities)|studio (?:recording|sessions?)|multitrack(?:ing)?|microphones?|overdub(?:bing|bed|s)?|field (?:recordings?|recordists?)|recorded (?:live|at|with|using|by)|(?:tape|disc|sound) recording|recording of (?:a|the)|recorded versions?|early recordings?|first recordings?|session musicians?)\b/i,
  production:/\b(record producers?|music production|production (?:techniques?|style|software|methods?|duos?|team)|beatmaking|beatmakers?|music producers?|drum machines?|digital audio workstations?|sequencers?|studio production|sampling (?:techniques?|technology)|sample[- ]based|loop(?:ed)? (?:samples?|beats?)|drum programming|programmed drums?|multitrack(?:ing)?|overdubbing)\b/i,
  'sound-design':/\b(instrumentation|timbres?|vocal textures?|sound design|sound effects?|distorted guitars?|distortion pedals?|overdriven guitars?|oscillators?|filter sweeps?|feedback loops?|waveforms?|(?:audio|sound|FM|additive|subtractive|digital|modular|granular) synthesis|tone colou?rs?|synthesi[sz]ed sounds?|resonant filters?)\b/i,
  mixing:/\b(mixing (?:desk|console|engineer|board|studio|process|techniques?|session)s?|mix engineers?|audio mixing|recording and mixing|mixed at the studio|mixdowns?|stereo (?:field|mix|panning|image)|side[- ]?chain compression|dynamic range compression|equalization|reverb(?:eration)? (?:effects?|units?)|delay effects?|panning (?:effects?|techniques?)|mixing and mastering)\b/i,
  mastering:/\b(mastering (?:studio|engineer|process|house|limiter)s?|remastered by|mastered (?:by|at)|audio mastering|mastering and pressing|mixing and mastering|mixed and mastered|LUFS)\b/i,
  diy:/\b(analog(?:ue)? (?:equipment|hardware|synthesi[sz]ers?)|drum machines?|TB[- ]?303|TR[- ]?(?:808|909)|cassette (?:recorders?|decks?)|MIDI controllers?|mixing (?:consoles?|desks?)|reel[- ]to[- ]reel|tape (?:machines?|recorders?|decks?|delay units?)|guitar (?:pedals?|amplifiers?)|electronic (?:samplers?|keyboards?)|pedalboards?|effects (?:pedals?|units?)|hardware (?:samplers?|synths?)|rhythm machines?|recording equipment|studio equipment|multi[- ]?track recorders?|hardware sequencers?)\b/i,
  synths:/\b(synthesi[sz]ers?|synths?|subtractive synthesis|FM synthesis|analog synthesis|additive synthesis|digital synthesis|synthesi[sz]er patches|modular synths?|synthesised bass|synthesized bass|TB[- ]?303|Moog|Minimoog|DX7|Juno[- ]?(?:60|106))\b/i,
  vst:/\b(VST(?:2|3|i)?s?|VST plug[- ]?ins?)\b/i,
  soundsystem:/\b(sound ?systems?|PA systems?|loudspeakers?|subwoofers?|speaker stacks?|speaker cabinets?|bass bins?|public address systems?|concert amplification|sound reinforcement|amplified sound|club systems?|club speakers?)\b/i,
  cables:/\b(patch cables?|MIDI cables?|XLR cables?|signal (?:chain|path|routing|flow)s?|audio cables?|pedalboards?|effects loops?|send and return|guitar cables?|patch bays?)\b/i,
  groups:/\b((?:art|artist|artists’|artists'|musical|music|production|producer|DJ|hip[- ]hop|dance|rap) collectives?|online communities|fan clubs?|music societies|musicians’ associations?|promoters? collectives?)\b/i,
  forums:/\b((?:discussion|music|web|online|internet|fan) forums?|message boards?|Usenet (?:groups?|newsgroups?))\b/i
}
export type ArticlePart=[anchor:string,heading:string,facts:string[]]
type Pointer=[heading:string,keyword:string,anchor:string]
export function articleTerms(parts:ArticlePart[]){
  const result:Record<string,Pointer>={}
  for(const [key,re] of Object.entries(evidence)){
    for(const [anchor,heading,facts] of parts){
      if(!heading.trim()||heading.length>105||/[<>]|&(?:\w+|#\d+);/i.test(heading+anchor)||/^(see also|notes|references|bibliography|links|external links|further reading|further viewing|footnotes|other uses|sources)$/i.test(heading))continue
      if(key==='production'&&/vocal production|film|television|documentar/i.test(heading))continue
      if(key==='recording'&&/translation history|in popular culture/i.test(heading))continue
      const phrase=facts.filter(s=>{
        if(key==='production'&&/vocal production|film|television|documentar|directed by/i.test(s))return false
        if(key==='recording'&&/notation|manuscript|dictionary|before sound recording|written record|first documented/i.test(s))return false
        return !/citation needed|original research|verification needed|disambiguation|edit this|copyright notice/i.test(s)
      }).map(s=>s.match(re)?.[0]).find(Boolean)
      if(!phrase)continue
      result[key]=[heading,phrase,anchor]
      break
    }
  }
  return result
}
if(import.meta.main){
  const readRows=(file:string)=>read('tmp/'+file+'.jsonl','utf8').trim().split('\n').filter(Boolean).map(s=>JSON.parse(s))
  const wiki=new Map(readRows('round-wiki').map(([id,v])=>[id,v]))
  const history=new Map(readRows('science-mel').map(([id,url,r])=>[id,{url,...r}]))
  const previous=new Map((sections as [string,string,object][]).map(([id,,extra])=>[id,new Set(Object.keys(extra))]))
  for(const [id,directions] of practice as [string,object,object][])for(const topic of Object.keys(directions))previous.get(id)?.add(topic)
  const output=[]
  for(const g of indexEntries){
    if(g.id==='djanba')continue
    const saved=previous.get(g.id)??new Set()
    const article=wiki.get(g.id)
    const source=history.get(g.id)
    const match=g.wiki&&article?.canonical&&decodeURIComponent(article.canonical)===decodeURIComponent('https://en.wikipedia.org/wiki/'+g.wiki)
    const result:Record<string,Pointer>={}
    // Reject redirects to broader entries and section anchors not present on the article.
    if(match)Object.assign(result,articleTerms(article.sections.filter(([anchor]:ArticlePart)=>anchor&&!/[#%<>]/.test(anchor))))
    if(previous.has(g.id)&&source&&source.title&&source.url===styleProfile(g)){
      const more=articleTerms(source.sections.map(([title,text]:[string,string])=>['',title,[text]]))
      for(const [key,ref] of Object.entries(more))result[key]??=ref
    }
    for(const topic of saved)delete result[topic]
    if(Object.keys(result).length)output.push([g.id,result])
  }
  write('src/data/style-article-sections.json','[\n'+output.map(r=>JSON.stringify(r)).join(',\n')+'\n]\n')
  console.log(output.length,'styles with new section links')
}
