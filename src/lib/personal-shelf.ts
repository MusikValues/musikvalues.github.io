import {path} from './path'
import {myLibrary,replaceLibrary,temporaryLibrary} from './personal-client'
import {collectionName,maxBackup,mergeLibrary,readLibrary,shelfFor,shelves,type Bookmark} from './personal'

const get=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
const shelf=get('shelf')
const query=get<HTMLInputElement>('shelf-search')
const view=get<HTMLSelectElement>('shelf-kind')
const collection=get<HTMLSelectElement>('shelf-collection')
const name=get<HTMLInputElement>('collection-name')
const removeCollection=get<HTMLButtonElement>('collection-remove')
const undo=get<HTMLButtonElement>('shelf-undo')
const file=get<HTMLInputElement>('shelf-file')
const feedback=get('shelf-feedback')
type CatalogItem={id:string;title:string;url:string;source:string;preview?:{photo?:string;icon?:string}}
let index:Map<string,CatalogItem>|undefined
let loading=false
function loadCatalog(){
  if(loading||index)return
  loading=true
  fetch(path('library.json')).then(async res=>{
    if(!res.ok)throw Error('Missing catalog')
    const records:CatalogItem[]=await res.json()
    index=new Map(records.map(r=>[r.id,r]))
    render()
  }).catch(()=>{get('shelf-warning').hidden=false;render()})
}
const normalized=(value:string)=>value.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
function options(select:HTMLSelectElement,first:string,value:string){
  select.replaceChildren(new Option(first,''),...myLibrary().collections.map(n=>new Option(n,n)))
  select.value=myLibrary().collections.includes(value)?value:''
}
function setUndo(fn?:()=>void){
  undo.hidden=!fn
  undo.onclick=fn?()=>{fn();setUndo();feedback.textContent='Restored.'}:null
}
function remove(item:Bookmark){
  const lib=myLibrary()
  const original=lib.items.indexOf(item)
  replaceLibrary({...lib,items:lib.items.filter(r=>r.id!==item.id)})
  feedback.textContent='Bookmark removed.'
  setUndo(()=>{
    const lib=myLibrary()
    if(lib.items.some(r=>r.id===item.id))return
    const items=[...lib.items]
    items.splice(original,0,{...item,collection:lib.collections.includes(item.collection??'')?item.collection:undefined})
    replaceLibrary({...lib,items})
  })
  undo.focus({preventScroll:true})
}
function row(item:Bookmark){
  const record=index?.get(item.id)
  const link=item.link??record
  const article=document.createElement('article')
  const entry=document.createElement('div')
  entry.className='saved-entry'
  const title=link?.title??item.id
  const source=document.createElement('small')
  if(link){
    const a=document.createElement('a')
    a.href=link.url
    const external=!link.url.startsWith('/')
    if(external){a.target='_blank';a.rel='noopener noreferrer'}
    const label=document.createElement('span')
    label.textContent=title+(external?' ↗':'')
    const host=external?a.hostname.replace(/^www\./,''):''
    source.textContent=[shelves[shelfFor(item)],link.source,host].filter(Boolean).join(' · ')
    label.append(source)
    if(record?.preview){
      const {photo,icon}=record.preview
      const thumb=document.createElement('span')
      thumb.className='thumb'
      if(photo||icon){
        const img=document.createElement('img')
        img.alt=''
        img.loading='lazy'
        img.decoding='async'
        img.referrerPolicy='no-referrer'
        if(!photo)img.className='site-icon'
        else if(icon)img.dataset.fallback=icon
        img.src=(photo??icon)!
        thumb.append(img)
      }
      a.append(thumb)
    }
    a.append(label)
    entry.append(a)
  }else{
    source.textContent=index?'No longer listed in the directory':get('shelf-warning').hidden?'Loading details…':'Details unavailable'
    entry.append(title,source)
  }
  const assign=document.createElement('select')
  assign.setAttribute('aria-label','Collection for '+title)
  options(assign,'No collection',item.collection??'')
  assign.onchange=()=>{
    const lib=myLibrary()
    replaceLibrary({...lib,items:lib.items.map(i=>i.id===item.id?{...i,collection:assign.value||undefined}:i)})
    feedback.textContent=assign.value?'Added to '+assign.value+'.':'Removed from collection.'
    setUndo()
  }
  const button=document.createElement('button')
  button.textContent='Remove'
  button.setAttribute('aria-label','Remove '+title+' from My Library')
  button.onclick=()=>remove(item)
  article.append(entry,assign,button)
  return article
}
function render(){
  const {items}=myLibrary()
  if(items.some(r=>!r.link))loadCatalog()
  options(collection,'All collections',collection.value)
  removeCollection.hidden=!collection.value
  get('saved-note').hidden=!temporaryLibrary()
  get('shelf-intro').hidden=items.length>0
  const words=normalized(query.value).trim().split(/\s+/)
  const visible=items.filter(item=>{
    if(view.value&&view.value!==shelfFor(item))return false
    if(collection.value&&item.collection!==collection.value)return false
    const link=item.link??index?.get(item.id)
    const text=normalized([link?.title,link?.source,link?.url,item.collection].join(' '))
    return words.every(w=>text.includes(w))
  }).reverse()
  get('shelf-summary').textContent=visible.length+' of '+items.length+(items.length===1?' bookmark':' bookmarks')
  shelf.replaceChildren(...visible.map(row))
  if(!visible.length&&items.length){
    const p=document.createElement('p')
    p.className='no-matches'
    p.textContent='No matches. Reset the filters to see all your bookmarks.'
    shelf.append(p)
  }
}
function reset(){
  query.value=collection.value=view.value=''
  render()
}
query.oninput=render
view.onchange=collection.onchange=render
get('shelf-reset').onclick=reset
get<HTMLFormElement>('collection-new').onsubmit=e=>{
  e.preventDefault()
  try{
    const lib=myLibrary()
    const next=collectionName(name.value)
    if(lib.collections.some(n=>n.toLowerCase()===next.toLowerCase()))throw Error('This collection already exists.')
    collection.value=''
    replaceLibrary({...lib,collections:[...lib.collections,next]})
    name.value=''
    feedback.textContent='Created “'+next+'”. Choose it beside any bookmark.'
    setUndo()
  }catch(err){feedback.textContent=(err as Error).message}
}
removeCollection.onclick=()=>{
  const lib=myLibrary()
  const chosen=collection.value
  if(!chosen||!window.confirm('Delete “'+chosen+'”? All bookmarks will stay in your library.'))return
  replaceLibrary({...lib,collections:lib.collections.filter(n=>n!==chosen),items:lib.items.map(i=>i.collection===chosen?{...i,collection:undefined}:i)})
  feedback.textContent='Collection deleted. All bookmarks kept.'
  setUndo()
}
get('shelf-export').onclick=()=>{
  const blob=new Blob([JSON.stringify(myLibrary())],{type:'application/json'})
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob)
  a.download='Musik-Values-Library-'+new Date().toISOString().slice(0,10)+'.json'
  a.click()
  window.setTimeout(()=>URL.revokeObjectURL(a.href),10000)
  feedback.textContent='Library export prepared.'
  setUndo()
}
get('shelf-import').onclick=()=>file.click()
file.onchange=async()=>{
  const selected=file.files?.[0]
  file.value=''
  if(!selected)return
  setUndo()
  if(selected.size>maxBackup){feedback.textContent='This file is larger than 5 MB.';return}
  try{
    const incoming=readLibrary(await selected.text())
    const current=myLibrary()
    const next=mergeLibrary(current,incoming)
    const count=next.items.length-current.items.length
    if(!replaceLibrary(next,true)){
      feedback.textContent='Import requires available browser storage. Nothing changed.'
      return
    }
    reset()
    feedback.textContent='Imported '+count+(count===1?' bookmark':' bookmarks')+' and '+(next.collections.length-current.collections.length)+' collections. Existing bookmarks kept.'
  }catch{feedback.textContent='Choose a valid Musik Values library JSON file. Nothing changed.'}
}
document.addEventListener('library:changed',render)
render()
