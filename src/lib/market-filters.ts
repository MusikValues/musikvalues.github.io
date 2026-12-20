import {contactLink} from './support.ts'

// External discovery tools are separate from the catalog and its coverage figures.
export function marketSuggestion(country='',category=''){
  const scope=[country,category].filter(Boolean).join(' · ')
  const subject=scope?'Market suggestion · '+scope:'Market suggestion'
  const body=['Name or item: ',country?'Country or territory: '+country:'Country or territory: ',
    'City: ',category?'Category: '+category:'Category: ','Public listing URL: ','Short description: '].join('\n')
  return contactLink(subject)+'&body='+encodeURIComponent(body)
}
export const mapTerms:Record<string,string>={
  instruments:'musical instrument and synthesizer shops',studio:'recording equipment stores',
  dj:'DJ equipment stores',live:'PA and stage sound rental',parts:'audio cables and electronic components',
  records:'vinyl record shops',software:'music production software dealers',recording:'music recording studios',
  rehearsal:'band rehearsal rooms',venues:'live music venues for hire',services:'music mixing and mastering engineers'
}
export function marketMap(country:string,category:string){
  return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapTerms[category]+', '+country)
}
export function marketText(s:string){
  return s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[-/]/g,' ')
}
export function marketArea(country:string,scope:string,localOnly:boolean,destinations?:string[]){
  if(!scope||country===scope)return true
  return country==='*'&&!localOnly&&(!destinations||destinations.includes(scope))
}
