import {readFileSync,writeFileSync} from 'node:fs'
import {indexEntries,styleProfile} from '../src/lib/genre-index.ts'

// Offline editorial import from the same public history profiles as style-sections.
// Retain link headings and an explicit time cue only. Never infer an origin date
// from a modern performance, an artist's birthday or a neighbouring style.
const century='(?:[1-9]|1\\d|2[01])(?:st|nd|rd|th)'
const year='(?:[5-9]\\d{2}(?=[–-]\\d{3,4})|1\\d{3}|20[012]\\d)s?'
const part='(?:(?:early|late|mid)[\\s‑–-]+)?'
const dash='\\s*(?:to|and|[–—-])\\s*'
const cue=new RegExp('\\b'+part+'(?:'+century+'(?:'+dash+part+century+')?[\\s‑–-]+centur(?:y|ies)|'+year+'(?:'+dash+'(?:'+part+year+'|present|today))?)\\b','i')
export function periodIn(text:string){
  if(/\b(?:bc|bce|b\.c|b\.c\.e)\b/i.test(text))return
  const match=cue.exec(text)
  if(!match||/(?:pre|before|Roland|BWV|MPC|SP|SL|opus|TR|model|Technics|DJM)[\s‑–-]+$/i.test(text.slice(0,match.index)))return
  if(/^\s*(?:BPM|Hz|rpm|drum machine|sampler|turntable|metres?|people|copies|songs|albums)\b/i.test(text.slice(match.index+match[0].length,match.index+match[0].length+14)))return
  const digits=Number(/\d+/.exec(match[0])![0])
  if(digits>2026)return
  const start=digits<100?(digits-1)*100+1:digits
  return {start,label:match[0]}
}

if(import.meta.main){
  type Profile=[string,string,{title?:string,sections?:[string,string][]}]
  const rows=readFileSync('tmp/science-mel.jsonl','utf8').trim().split('\n').map(s=>JSON.parse(s) as Profile)
  const lookup=new Map(indexEntries.map(g=>[g.id,styleProfile(g)]))
  const seen=new Set<string>()
  const blocks:string[]=[]
  for(const [id,url,page] of rows){
    if(lookup.get(id)!==url||!page?.title||!page.sections||id==='djanba')continue
    const entries=[]
    for(const [heading,body] of page.sections){
      if(!heading.trim()||heading.length>100||/[<>]/.test(heading))continue
      const time=periodIn(heading)??periodIn(body)
      if(!time||seen.has(id+'/'+heading))continue
      seen.add(id+'/'+heading)
      entries.push([time.start,time.label,heading])
    }
    if(entries.length)blocks.push(JSON.stringify([id,url.split('/').at(-1),entries]))
  }
  if(blocks.length<1750)throw Error('Incomplete history cache')
  writeFileSync('src/data/timeline-passages.json','[\n'+blocks.join(',\n')+'\n]\n')
  console.log(blocks.length,'profiles,',seen.size,'dated sections')
}
