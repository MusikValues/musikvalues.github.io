import {readFileSync,writeFileSync} from 'node:fs'
import guides from '../src/data/instrument-guides.json' with {type:'json'}
import {indexEntries,styleProfile} from '../src/lib/genre-index.ts'

// Only retain a heading and a short instrument name from the source.
type Section=[heading:string,lines:string[]]
const patterns=guides.map(g=>({
  id:g.id, re:new RegExp('(?<![\\p{L}\\d-])(?:'+g.terms.map(term=>{
    if(!/^[\p{L}0-9 -]+$/u.test(term))throw Error('Invalid instrument term '+term)
    return term
  }).join('|')+')(?![\\p{L}\\d-])','iu')
}))
export function instrumentMatches(sections:Section[]){
  const found:[string,string,string][]=[]
  const used=new Set<string>()
  for(const [heading,lines] of sections){
    if(!heading||heading.length>105||/[<>&{}]/.test(heading))continue
    for(const line of lines){
      const clean=line.split(/<|Suggest an edit/i)[0]
      if(/\b(avoid|omit|exclude|instead of|rather than|without|no|never|not|unlike|replace|rarely|optional alternatives)\b/i.test(clean))continue
      for(const {id,re} of patterns){
        if(used.has(id))continue
        const match=re.exec(clean)
        if(!match)continue
        const prefix=clean.slice(0,match.index)
        if(id==='piano'&&/\b(electric|prepared|toy|digital|thumb|upright|rhodes|player|tack|synth|honky.tonk) $/i.test(prefix))continue
        if((id==='flute'||id==='wind-strings')&&/\b(pan|bamboo|wooden|native|end.blown|reed|nose|synth|sampled) $/i.test(prefix))continue
        if(id==='drums'&&/\b(electronic|sampled|virtual|programmed|synthetic) $/i.test(prefix))continue
        used.add(id)
        found.push([id,heading,match[0]])
      }
    }
  }
  return found
}
if(import.meta.main){
  const entries=new Map(indexEntries.map(e=>[e.id,e]))
  const output=new Map()
  for(const row of readFileSync('tmp/wave-practice.jsonl','utf8').trim().split('\n')){
    const [id,url,title,sections]=JSON.parse(row)
    const entry=entries.get(id)
    if(!entry||!title||id==='djanba'||styleProfile(entry)!==url)continue
    const matches=instrumentMatches(sections)
    if(matches.length)output.set(id,[id,url.split('/').at(-1),matches])
  }
  writeFileSync('src/data/style-instruments.json','[\n'+[...output.values()].map(v=>JSON.stringify(v)).join(',\n')+'\n]\n')
  console.log(output.size,'profiles naming an instrument or technique')
}
