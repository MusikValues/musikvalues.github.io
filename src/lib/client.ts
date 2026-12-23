import {path} from './path'
import {makeSaveButton} from './personal-client'
import {matchRows,sections,shardFor,terms,type Manifest,type SearchRow,type Section} from './universal-search'
import '../styles/universal.css'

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
const country=document.querySelector<HTMLSelectElement>('#search-country')!
const category=document.querySelector<HTMLSelectElement>('#search-category')!
const status=document.getElementById('search-status')!
for(const name of sections)category.add(new Option(name,name))
let manifest:Promise<Manifest>|undefined
let request=0
let delay:number
const cache=new Map<string,Promise<SearchRow[]>>()

async function load<T>(file:string):Promise<T>{
  const response=await fetch(path('search/'+file+'.json'))
  if(!response.ok)throw Error('Search index unavailable')
  return response.json()
}
function directory(){
  return manifest??=load<Manifest>('catalog').then(data=>{
    for(const [code,name] of data.countries)country.add(new Option(name,code))
    return data
  }).catch(error=>{manifest=undefined;throw error})
}
function shard(name:string){
  let pending=cache.get(name)
  if(!pending){
    pending=load<SearchRow[]>(name).catch(error=>{cache.delete(name);throw error})
    if(cache.size>=4)cache.delete(cache.keys().next().value!)
    cache.set(name,pending)
  }
  return pending
}
function action(label:string,run:()=>void){
  const button=document.createElement('button')
  button.type='button'
  button.textContent=label
  button.onclick=run
  return button
}
function renderRow(item:SearchRow){
  const row=document.createElement('div')
  const a=document.createElement('a')
  let url=item.url
  if(url.startsWith('/')&&item.section!=='Artists'&&item.section!=='Countries'){
    const next=new URL(url,location.origin)
    next.searchParams.set('country',country.value||'world')
    url=next.pathname+next.search+next.hash
  }
  a.href=url
  const label=document.createElement('span')
  label.textContent=item.title
  if(!url.startsWith('/')){
    a.target='_blank'
    a.rel='noopener noreferrer'
    label.textContent+=' ↗'
  }
  const meta=document.createElement('small')
  meta.textContent=item.source
  label.append(meta)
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
      if(photo&&icon)img.dataset.fallback=icon
      if(!photo)img.className='site-icon'
      img.src=(photo??icon)!
      thumb.append(img)
    }
    a.append(thumb)
  }
  a.append(label)
  const kind=item.section==='Artists'?'Artist':item.section==='Recordings'?'Recording':
    item.section==='News'||item.section==='Research'?'Article':'Resource'
  row.append(a,makeSaveButton(url,item.title,item.source,kind,item.id))
  return row
}
function display(groups:Map<Section,SearchRow[]>){
  const counts=Array.from(groups).filter(([name])=>!category.value||name===category.value)
  const count=counts.reduce((sum,[,rows])=>sum+rows.length,0)
  status.textContent=count.toLocaleString('en')+(count===1?' match':' matches')
  hits.replaceChildren()
  hits.scrollTop=0
  if(!count){
    hits.append('No matches. Try another spelling or a shorter phrase. ')
    if(country.value||category.value)hits.append(action('Search everywhere',()=>{
      country.value=category.value=''
      search()
    }))
  }
  for(const [name,rows] of counts){
    const head=document.createElement('h2')
    head.textContent=name+' · '+rows.length.toLocaleString('en')
    if(!category.value&&rows.length>4)head.append(action('View all →',()=>{
      category.value=name
      display(groups)
      category.focus()
    }))
    hits.append(head)
    let offset=0
    function more(){
      const page=rows.slice(offset,offset+(category.value?25:4))
      const newRows=page.map(renderRow)
      hits.append(...newRows)
      offset+=page.length
      if(category.value&&offset<rows.length){
        const next=action('Show more ↓',()=>{
          const previous=next.previousElementSibling
          next.remove()
          more()
          previous?.nextElementSibling?.querySelector('a')?.focus()
        })
        hits.append(next)
      }
    }
    more()
  }
}
function suggest(){
  status.textContent=''
  hits.replaceChildren()
  const intro=document.createElement('p')
  intro.textContent='Try a name, a track or a topic. For partial words, enter at least three letters.'
  hits.append(intro)
  for(const example of ['Solis','Roboith','Frequency March','Dub techno','Singing saw','Free Tools']){
    hits.append(action(example,()=>{
      input.value=example
      input.focus()
      search()
    }))
  }
}
async function search(){
  window.clearTimeout(delay)
  const id=++request
  const words=terms(input.value)
  status.textContent='Looking up…'
  try{
    const index=await directory()
    if(id!==request)return
    if(!words.length){suggest();return}
    const file=shardFor(words,index.prefixes)
    const rows=file?await shard(file):[]
    if(id!==request)return
    display(matchRows(rows,words,index.countries.find(([key])=>key===country.value)))
  }catch{
    if(id!==request)return
    status.textContent='Search unavailable'
    hits.replaceChildren('Could not load the catalog. ',action('Try again',search))
  }
}
function openSearch(){
  toggle(false)
  input.value=country.value=category.value=''
  modal.showModal()
  input.focus()
  void search()
}
input.oninput=()=>{
  request++
  window.clearTimeout(delay)
  delay=window.setTimeout(search,170)
}
country.onchange=category.onchange=search
modal.onclose=()=>{request++;window.clearTimeout(delay)}
document.getElementById('find')!.onclick=openSearch
document.getElementById('quick-search')!.onclick=openSearch
modal.querySelector('button')!.onclick=()=>modal.close()
modal.addEventListener('click',e=>{
  if (e.target===modal) {
    const rect=modal.getBoundingClientRect()
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)modal.close()
  }
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
  if(e.key==='/'&&!document.querySelector('dialog[open]')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&
    !(e.target instanceof HTMLElement&&(e.target.isContentEditable||e.target.matches('input,textarea,select')))){
    e.preventDefault()
    void openSearch()
  }
})
