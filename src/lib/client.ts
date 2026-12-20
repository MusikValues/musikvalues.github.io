import {code,region,archive,place} from './scope'
import {path} from './path'
import {artistQuery} from './artist-search'
import type {ThumbnailData} from './thumbnails'
import type {listeningIndex} from './music'

let styles=new Set<string>()
let localArtists:Record[]=[]
type Record = { marketCountry?:string; destinations?:string[]; unchecked?:boolean; styles?:string[]; id:string; title:string; source:string; url:string; text:string; preview?:ThumbnailData; listen?:ReturnType<typeof listeningIndex> }
const menu = document.getElementById('menu')!
const nav = document.getElementById('nav')!
function toggle(open:boolean){
  menu.setAttribute('aria-expanded',String(open))
  nav.classList.toggle('open',open)
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target instanceof Element&&!menu.contains(e.target))toggle(false)})
const modal = document.querySelector<HTMLDialogElement>('#searchBox')!
const input = modal.querySelector('input')!
const hits = document.getElementById('hits')!
const shelf = document.getElementById('shelf')
const storage = 'musik-values:bookmarks'
let saved = new Set<string>()
let temporary = false
try { saved = new Set<string>(JSON.parse(localStorage.getItem(storage)??'[]')) } catch {temporary=true}
let records:Record[] | undefined
let pending: Promise<Record[]> | undefined
async function getIndex(){
  if(!pending) pending=fetch(path('library.json')).then(res=>{
    if(!res.ok) throw Error()
    return res.json()
  })
  try {
    records=await pending
    if(code){
      const local=await region
      if(local){
        styles=new Set(local.ids)
        localArtists=local.names.map(name=>({id:'local-'+name,title:name,source:'Artist · '+place,url:archive+'?artist='+encodeURIComponent(name)+'#recordings',text:''}))
      }
    }
  } catch { pending=undefined }
}
function refreshSaved(){
  document.getElementById('saved')!.classList.toggle('has',saved.size>0)
  document.querySelectorAll<HTMLButtonElement>('[data-bookmark]').forEach(button=>{
    const yes=saved.has(button.dataset.bookmark!)
    button.setAttribute('aria-pressed',String(yes))
    button.title=(yes?'Remove bookmark · ':'Save · ')+button.dataset.title
    button.setAttribute('aria-label',button.title)
  })
  if(temporary && document.getElementById('saved-note')) document.getElementById('saved-note')!.textContent='Storage unavailable. Bookmarks will only last for this page.'
}
function show(list:HTMLElement,items:Record[],empty:string){
  list.replaceChildren()
  if(!items.length)list.textContent=empty
  for(const item of items){
    const row=document.createElement('div')
    const a=document.createElement('a')
    a.href=item.url
    a.textContent=item.title
    if(!item.url.startsWith('/')){
      a.target='_blank'
      a.rel='noopener noreferrer'
      a.textContent+=' ↗'
    }
    const meta=document.createElement('small')
    meta.textContent=item.source
    a.append(meta)
    if(item.preview){
      const {photo,icon}=item.preview
      const thumb=document.createElement('span')
      thumb.className='thumb'
      thumb.setAttribute('aria-hidden','true')
      if(photo||icon){
        const img=document.createElement('img')
        img.alt=''
        img.loading='lazy'
        img.decoding='async'
        img.referrerPolicy='no-referrer'
        if(!photo)img.className='site-icon'
        else if(icon)img.dataset.fallback=icon
        thumb.append(img)
        img.src=(photo??icon)!
      }
      const label=document.createElement('span')
      label.append(...a.childNodes)
      a.append(thumb,label)
    }
    row.append(a)
    if(list===shelf) {
      const btn=document.createElement('button')
      btn.dataset.bookmark=item.id
      btn.dataset.title=item.title
      btn.textContent='Remove'
      row.append(btn)
    }
    list.append(row)
  }
}
async function renderShelf(){
  if(!shelf)return
  await getIndex()
  if(!records){shelf.textContent='Could not load bookmarks. Reload to try again.';return}
  show(shelf,[...saved].reverse().map(id=>records!.find(r=>r.id===id)).filter((r):r is Record=>!!r),'Use the bookmark icon on any resource to save it here.')
  refreshSaved()
}
document.addEventListener('click',e=>{
  if(!(e.target instanceof Element))return
  const btn=e.target.closest<HTMLButtonElement>('[data-bookmark]')
  const id=btn?.dataset.bookmark
  if(!id)return
  if(saved.has(id))saved.delete(id)
  else saved.add(id)
  try {localStorage.setItem(storage,JSON.stringify([...saved]))}catch{temporary=true}
  refreshSaved()
  void renderShelf()
})
document.addEventListener('market:render',refreshSaved)
refreshSaved()
void renderShelf()
window.addEventListener('pageshow',()=>{
  try{saved=new Set(JSON.parse(localStorage.getItem(storage)??'[]'));refreshSaved();void renderShelf()}catch{}
})
function normalize(value:string){return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[-/]/g,' ')}
function results(){
  if(!records){hits.textContent='Unable to load the catalog. Close and reopen search to retry.';return}
  const q=normalize(artistQuery(input.value)).trim()
  const words=q.split(/\s+/)
  const items=[...localArtists,...records].flatMap(row=>{
    if(row.unchecked)return []
    if(code&&row.destinations&&!row.destinations.includes(code))return []
    if(code&&row.marketCountry!=='*'&&row.marketCountry!==code&&!row.id.startsWith('local-')&&row.id!=='soundnews'&&row.url!==archive&&
      !(row.id.startsWith('style-')&&styles.has(row.id.slice(6)))&&
      !row.styles?.some(id=>styles.has(id)))return []
    const name=normalize(row.title+' '+row.source)
    const rest=words.filter(word=>!name.includes(word))
    if(!rest.length)return [row]
    if(code&&row.id.startsWith('style-'))return []
    for(const group of row.listen??[]){
      const credit=group.credits.find(value=>{
        const normalized=normalize(value)
        return rest.every(word=>normalized.includes(word))
      })
      if(credit)return [{...row,url:row.url+'?listen='+group.slug+'#listen',source:group.label+' · '+credit}]
    }
    const detail=normalize(row.text)
    return rest.every(word=>detail.includes(word))?[row]:[]
  }).sort((a,b)=>Number(normalize(b.title).startsWith(q))-Number(normalize(a.title).startsWith(q)))
  show(hits,items.slice(0,40),'No matches. Try a style, artist, publication or piece of gear.')
  if(items.length>40)hits.append('Showing the first 40 matches. Type more to narrow the results.')
  hits.scrollTop=0
}
async function openSearch(){
  toggle(false)
  input.value=''
  hits.textContent='Loading catalog…'
  modal.showModal()
  await getIndex()
  results()
}
input.oninput=results
document.getElementById('find')!.onclick=openSearch
modal.querySelector('button')!.onclick=()=>modal.close()
modal.addEventListener('click',e=>{
  if (e.target===modal) {
    const rect=modal.getBoundingClientRect()
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close()
  }
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')toggle(false)
  if(e.key==='/'&&!modal.open&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!(e.target instanceof HTMLInputElement)){
    e.preventDefault()
    void openSearch()
  }
})
