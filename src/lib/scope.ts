import {countryCode,countryName,countryRoute} from './visitor'
import {path} from './path'
import {makeSaveButton} from './personal-client'
import type {Region} from './regions'

export const scopeKey='musik-values:scope'
const url=new URL(location.href)
const route=url.pathname.slice(path().length)
const explicit=route==='romania/'?'RO':countryCode(route.match(/^scenes\/([a-z]{2})\/$/)?.[1])
function stored(){
  try{return countryCode(localStorage.getItem(scopeKey))}catch{return undefined}
}
export const code=explicit??(url.searchParams.has('country')?countryCode(url.searchParams.get('country')):stored())
export const place=code?countryName(code):'World'
export const archive=path(countryRoute(code))
export function saveScope(value?:string){
  try{
    if(value)localStorage.setItem(scopeKey,value)
    else localStorage.removeItem(scopeKey)
    return true
  }catch{return false}
}
export const remembered=saveScope(code)
// Keep a country visible in copied links as readers move between sections.
if(code&&!explicit&&!url.searchParams.has('country')){
  url.searchParams.set('country',code)
  history.replaceState(null,'',url)
}
export const region:Promise<Region|null>=code?fetch(path('local/'+code+'.json')).then(r=>{
  if(!r.ok)throw Error('Missing local catalog')
  return r.json()
}).catch(()=>{
  document.getElementById('scope-error')?.removeAttribute('hidden')
  return null
}):Promise.resolve(null)
export function inScope(row:HTMLElement){
  return !code||!!row.dataset.countries?.split(' ').includes(code)
}
export function localList(container:HTMLElement,items:Region['recent']){
  container.replaceChildren()
  for(const clip of items){
    const a=document.createElement('a')
    a.href=clip.url
    a.target='_blank'
    a.rel='noopener noreferrer'
    const thumb=document.createElement('span')
    thumb.className='thumb'
    if(clip.photo||clip.icon){
      const img=document.createElement('img')
      img.alt=''
      img.loading='lazy'
      img.referrerPolicy='no-referrer'
      if(clip.photo&&clip.icon)img.dataset.fallback=clip.icon
      img.src=(clip.photo??clip.icon)!
      thumb.append(img)
    }
    const label=document.createElement('span')
    label.textContent=clip.artist+' — '+clip.title+' ↗'
    const stamp=document.createElement('small')
    stamp.textContent=clip.date?clip.kind+' '+clip.date:'Date unknown'
    label.append(stamp)
    a.append(thumb,label)
    const row=document.createElement('div')
    row.append(a,makeSaveButton(clip.url,clip.artist+' — '+clip.title,place||'Local recordings','Recording'))
    container.append(row)
  }
}
