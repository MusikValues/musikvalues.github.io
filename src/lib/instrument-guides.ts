import {indexEntries,styleProfile} from './genre-index.ts'
import guides from '../data/instrument-guides.json' with {type:'json'}
import matches from '../data/style-instruments.json' with {type:'json'}

type Match=[string,string,[guide:string,heading:string,keyword:string][]]
type Pair={guide:typeof guides[number],heading:string,keyword:string,profile:string}
const byId=new Map(guides.map(g=>[g.id,g]))
const byStyle=new Map(indexEntries.map(e=>[e.id,e]))
export function buildInstrumentGuides(hasDirect:(id:string,topic:string)=>boolean){
  const pairs=new Map<string,Pair>()
  const styles=new Map<string,Set<string>>()
  for(const [id,slug,items] of matches as Match[]){
    const entry=byStyle.get(id)
    const base=entry&&styleProfile(entry)
    if(!base||base.split('/').at(-1)!==slug)throw Error('Stale instrument profile '+id)
    // Prefer a different setup in each topic before reusing a multi-purpose guide.
    const used=new Set<string>()
    for(const topic of ['vst','soundsystem','cables','diy']){
      if(hasDirect(id,topic))continue
      const options=items.filter(([key])=>byId.get(key)?.topics.includes(topic))
      const item=options.find(([key])=>!used.has(key))??options[0]
      if(!item)continue
      const [key,heading,keyword]=item
      const guide=byId.get(key)!
      if(!heading||!guide.terms.some(t=>t.toLowerCase()===keyword.toLowerCase()))throw Error('Unexpected instrument '+id+'/'+keyword)
      const profile=base+'#:~:text='+encodeURIComponent(heading).replaceAll('-','%2D')
      pairs.set(id+'/'+topic,{guide,heading,keyword,profile})
      used.add(key)
      if(!styles.has(key))styles.set(key,new Set())
      styles.get(key)!.add(id)
    }
  }
  const instrumentFor=(id:string,topic:string)=>pairs.get(id+'/'+topic)
  const instrumentLibrary=guides.filter(g=>styles.has(g.id)).map(g=>({
    id:'instrument-'+g.id,title:g.title,url:g.url,source:g.source,
    styles:[...styles.get(g.id)!],text:[g.note,...g.terms].join(' ')
  }))
  return {instrumentFor,instrumentLibrary}
}
