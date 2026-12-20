import zones from '../data/scene-zones.json' with {type:'json'}
const supported=new Set([...Object.values(zones),'BV','HM','XK'])
export const countryKey='musik-values:country'
export function countryCode(value?:string|null){
  const code=value?.toUpperCase()
  return code&&supported.has(code)?code:undefined
}
export function localCountry(preference?:string|null,network?:string|null,timezone?:string,locales:string[]=[]){
  const explicit=countryCode(preference)??countryCode(network)
  if(explicit)return explicit
  const zone=timezone&&Object.hasOwn(zones,timezone)?zones[timezone as keyof typeof zones]:undefined
  if(zone)return zone
  for(const locale of locales){
    try{
      const code=countryCode(new Intl.Locale(locale).region)
      if(code)return code
    }catch{ /* Ignore a malformed locale. */ }
  }
}
export const countryName=(code:string)=>new Intl.DisplayNames(['en'],{type:'region'}).of(code)??code
export const countryRoute=(code?:string)=>code==='RO'?'romania/':code?'scenes/'+code.toLowerCase()+'/':'scenes/'
