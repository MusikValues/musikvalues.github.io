import {emptyLibrary,legacyKey,linkId,readLibrary,storageKey,validLink,type Bookmark,type Kind,type Library} from './personal'
import {path} from './path'
import '../styles/personal.css'

let library=emptyLibrary()
let temporary=false
let ids=new Set<string>()
export function myLibrary(){return library}
export function temporaryLibrary(){return temporary}
function read(){
  try{
    library=readLibrary(localStorage.getItem(storageKey)??localStorage.getItem(legacyKey)??'[]')
    ids=new Set(library.items.map(item=>item.id))
  }catch{temporary=true}
}
read()

let toast:HTMLElement|undefined
let timer:number
function message(text:string){
  if(!toast){
    toast=document.createElement('div')
    toast.className='library-toast'
    toast.setAttribute('role','status')
    document.body.append(toast)
  }
  const link=document.createElement('a')
  link.href=path('saved/')
  link.textContent='My Library →'
  toast.hidden=false
  toast.replaceChildren(text+' ',link)
  window.clearTimeout(timer)
  timer=window.setTimeout(()=>{toast!.hidden=true},temporary?8000:3100)
}
function updateButton(button:HTMLButtonElement){
  const yes=ids.has(button.dataset.bookmark!)
  const title=button.dataset.title
  const kind=button.dataset.kind
  button.setAttribute('aria-pressed',String(yes))
  button.title=(yes?'Remove bookmark · ':'Save · ')+title
  button.setAttribute('aria-label',button.title)
  if(button.classList.contains('library-save')){
    button.textContent=yes?'Saved':kind==='Artist'?'Save artist':kind==='Recording'?'Listen later':kind==='Article'?'Read later':'Save'
  }
}
export function refreshSaved(){
  document.getElementById('saved')?.classList.toggle('has',ids.size>0)
  document.querySelectorAll<HTMLButtonElement>('[data-bookmark]').forEach(updateButton)
}
export function makeSaveButton(url:string,title:string,source:string,kind:Kind,catalogId?:string){
  const button=document.createElement('button')
  button.type='button'
  button.className='library-save'
  const target=url.startsWith('/')?url:new URL(url,location.href).href
  button.dataset.bookmark=catalogId??linkId(target)
  button.dataset.title=title
  button.dataset.source=source
  button.dataset.kind=kind
  updateButton(button)
  return button
}
export function replaceLibrary(next:Library,requirePersistence=false){
  try{
    if(temporary)throw Error('Storage unavailable')
    localStorage.setItem(storageKey,JSON.stringify(next))
  }catch{
    if(requirePersistence)return false
    temporary=true
  }
  library=next
  ids=new Set(library.items.map(item=>item.id))
  refreshSaved()
  document.dispatchEvent(new Event('library:changed'))
  return true
}
document.addEventListener('click',e=>{
  if(!(e.target instanceof Element))return
  const btn=e.target.closest<HTMLButtonElement>('[data-bookmark]')
  const id=btn?.dataset.bookmark
  if(!btn||!id)return
  const remove=ids.has(id)
  const entry:Bookmark={id}
  if(!remove&&id.startsWith('url:')){
    const {title,source,kind}=btn.dataset
    const link={url:id.slice(4),title:title??'',source:source??'',kind:kind as Kind}
    if(!validLink(link)){message('Could not save this link.');return}
    entry.link=link
  }
  replaceLibrary({...library,items:remove?library.items.filter(item=>item.id!==id):[...library.items,entry]})
  if(temporary)message('Storage unavailable. Changes last only on this page.')
  else message(remove?'Bookmark removed.':'Saved.')
})
function sync(){
  if(!temporary)read()
  refreshSaved()
  document.dispatchEvent(new Event('library:changed'))
}
document.addEventListener('market:render',refreshSaved)
window.addEventListener('pageshow',sync)
window.addEventListener('storage',e=>{if(e.key===storageKey||e.key===legacyKey||e.key===null)sync()})
refreshSaved()
