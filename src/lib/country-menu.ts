import areas from '../data/scene-areas.json'
import {countryCode,countryName,countryRoute} from './visitor'
import {path} from './path'
import {archive,code,place,remembered,region,saveScope,scopeKey} from './scope'

const picker=document.querySelector<HTMLSelectElement>('#local-scene')!
const route=location.pathname.slice(path().length)
const scene=route==='romania/'||/^scenes\/[a-z]{2}\/$/.test(route)
for(const [id,name] of Object.keys(areas).map(id=>[id,countryName(id)]).sort((a,b)=>a[1].localeCompare(b[1],'en'))){
  picker.add(new Option(name,id))
}
picker.value=code??''
picker.title='Choose country · '+place
const reset=document.getElementById('scope-reset')!
const sceneLink=document.querySelector<HTMLAnchorElement>('#scope-archive')!
const contact=route==='contact/'
let currentCode=code
let persistInLinks=!!code&&!remembered
// Country selection only changes navigation on Contact. Leave the draft and
// its original public reference in memory while the visitor switches scenes.
function contactScope(next?:string){
  currentCode=next
  const place=next?countryName(next):'World'
  const url=new URL(location.href)
  if(next)url.searchParams.set('country',next)
  else url.searchParams.delete('country')
  history.replaceState(history.state,'',url)
  picker.value=next??''
  picker.title='Choose country · '+place
  document.documentElement.classList.toggle('local-view',!!next)
  reset.hidden=!next
  sceneLink.href=path(countryRoute(next))
  sceneLink.textContent=next?place+' · Artists & recordings →':'Browse all countries →'
  document.querySelector<HTMLAnchorElement>('#nav a[data-nav=listen]')!.href=next?sceneLink.href:path('listen/underground/')
  document.getElementById('scope-size')!.textContent=''
}
function select(next?:string){
  if(contact){
    persistInLinks=!saveScope(next)&&!!next
    contactScope(next)
    return
  }
  const destination=new URL(location.href)
  if(route==='market/'){
    destination.searchParams.delete('country')
    if(!next)destination.searchParams.delete('local')
    destination.searchParams.delete('location')
  }else destination.search=''
  destination.hash=''
  if(scene||route.startsWith('listen/')||route==='scenes/'){
    destination.pathname=next?path(countryRoute(next)):path()
  }else if(route.startsWith('genres/')&&next)destination.pathname=path('genres/')
  saveScope(next)
  if(next)destination.searchParams.set('country',next)
  location.assign(destination)
}
picker.onchange=()=>select(countryCode(picker.value))
reset.onclick=()=>select()
if(code){
  document.documentElement.classList.add('local-view')
  reset.hidden=false
  sceneLink.href=archive
  sceneLink.textContent=place+' · Artists & recordings →'
  const listen=document.querySelector<HTMLAnchorElement>('#nav a[data-nav=listen]')!
  listen.href=archive
  if(scene)listen.setAttribute('aria-current','page')
  if(route.startsWith('listen/'))location.replace(archive)
  for(const node of document.querySelectorAll<HTMLElement>('[data-place]'))node.textContent=place
  void region.then(local=>{
    if(!local||currentCode!==code)return
    document.getElementById('scope-size')!.textContent=local.ids.length+' styles · '+local.count.toLocaleString('en')+' recordings'
    if(!route.startsWith('genres/'))return
    const valid=new Set([...local.ids,...local.families])
    for(const a of document.querySelectorAll<HTMLAnchorElement>('.children a,.related a,.crumbs a')){
      const id=a.pathname.match(/\/genres\/([^/]+)\//)?.[1]
      if(id&&!valid.has(id))a.hidden=true
    }
    for(const block of document.querySelectorAll<HTMLElement>('.related'))if(!block.querySelector('a:not([hidden])'))block.hidden=true
  })
}
// Fallback for private contexts that disallow browser storage.
if(persistInLinks||contact)document.addEventListener('click',event=>{
  if(!persistInLinks||!currentCode)return
  const a=event.target instanceof Element?event.target.closest('a'):null
  if(a instanceof HTMLAnchorElement&&a.origin===location.origin&&!a.getAttribute('href')?.startsWith('#')){
    const next=new URL(a.href)
    if(!next.searchParams.has('country'))next.searchParams.set('country',currentCode)
    a.href=next.href
  }
},true)
window.addEventListener('pageshow',event=>{
  if(contact){picker.value=currentCode??'';return}
  if(event.persisted)location.reload()
  else picker.value=code??''
})
window.addEventListener('storage',e=>{
  if(e.key!==scopeKey||countryCode(e.newValue)===currentCode)return
  if(contact){contactScope(countryCode(e.newValue));return}
  const destination=new URL(location.href)
  destination.searchParams.delete('country')
  if(scene)destination.pathname=path()
  location.replace(destination)
})
