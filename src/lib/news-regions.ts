import areas from '../data/scene-areas.json' with {type:'json'}
import {countryName} from './visitor.ts'

// Index only explicit mentions. Avoid ambiguous names such as Georgia, Jordan or Chad.
const aliases:Record<string,string[]>={
  RO:['Romanian','România','Bucharest','București','Cluj-Napoca','Timișoara','Timisoara','Iași'],
  GB:['United Kingdom','UK','British','London','Scotland','Glasgow','Edinburgh','Bristol','Leicester','Deansgate','England','Wales','Belfast'],
  US:['United States','USA','New York','Los Angeles','Nashville','Detroit','Chicago','San Francisco','California','Brooklyn','Seattle','Atlanta','New Orleans'],
  DE:['Berlin','Hamburg','German','Munich'],FR:['French','Paris','Marseille'],IT:['Italian','Rome'],
  JP:['Tokyo','Japanese','Osaka'],NL:['Amsterdam','Dutch','Rotterdam'],CA:['Toronto','Montréal','Montreal','Vancouver','Canadian'],
  BR:['Brazilian','São Paulo','Rio de Janeiro'],PT:['Lisbon','Portuguese'],ES:['Barcelona','Madrid'],AU:['Australian','Melbourne','Sydney'],
  MX:['Mexican'],NG:['Nigerian','Lagos'],ZA:['South African','Cape Town','Johannesburg'],GH:['Ghanaian','Accra'],
  IE:['Irish','Dublin'],IN:['Mumbai','Delhi'],AR:['Buenos Aires','Argentinian'],KR:['Seoul','South Korean'],HK:['Cantopop'],
  SE:['Stockholm','Swedish'],NO:['Oslo','Norwegian'],HU:['Hungarian','Budapest'],PL:['Warsaw'],AT:['Vienna','Austrian'],
  UA:['Kyiv','Ukrainian'],BG:['Bulgarian'],RS:['Serbian','Belgrade'],CZ:['Czech Republic','Prague'],TR:['Istanbul','Turkish']
}
const ambiguous=new Set(['GE','JO','TD','JE','TR','GN','CG','CD'])
const mentions=Object.keys(areas).map(code=>{
  const list=[...ambiguous.has(code)?[]:[countryName(code)],...aliases[code]??[]]
  const terms=list.map(t=>t.replace(/[.*+?^$()|[\]\\]/g,'\\$&'))
  return {code,regex:terms.length?new RegExp('(?<![\\p{L}\\p{N}])(?:'+terms.join('|')+')(?![\\p{L}\\p{N}])','u'):null}
})
export function storyCountries(s:{title:string;countries?:string[]}){
  return s.countries??newsCountries(s.title)
}
const cache=new Map<string,string[]>()
export function newsCountries(title:string){
  const found=cache.get(title)
  if(found)return found
  const text=title.replace(/New (?:Blue )?Mexico|Pan-Detroit Ensemble/g,'')
  const hits=mentions.filter(m=>m.regex?.test(text)).map(m=>m.code)
  if(title.includes('Topological Localization of Singing Saws'))hits.push('US')
  cache.set(title,hits)
  return hits
}
