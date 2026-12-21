// A backup contains only local preferences and public links. Catalog entries
// use stable IDs so an old backup picks up corrections from the live index.
export const kinds=['Recording','Artist','Article','Resource'] as const
export type Kind=typeof kinds[number]
export type Link={url:string; title:string; source:string; kind:Kind}
export type Bookmark={id:string; link?:Link; collection?:string}
export type Library={version:1; collections:string[]; items:Bookmark[]}
export const storageKey='musik-values:library:v1'
export const legacyKey='musik-values:bookmarks'
export const maxBackup=5*1024*1024
export const emptyLibrary=():Library=>({version:1,collections:[],items:[]})
export const linkId=(url:string)=>'url:'+url

function validString(value:unknown,max:number):value is string {
  return typeof value==='string' && value.trim().length>0 && value.length<=max
}
export function validLink(link?:Link):link is Link {
  if(!link||!kinds.includes(link.kind)||!validString(link.title,2048)||!validString(link.source,512)||!validString(link.url,8192))return false
  const url=link.url
  if(/[\x00-\x20\\\x7f]/.test(url)||!/^https?:\/\/|^\/(?!\/)/i.test(url))return false
  try{
    const u=new URL(url,'https://musikvalues.github.io/')
    return !u.username&&!u.password&&!!u.hostname
  }catch{return false}
}
export function collectionName(value:string){
  const name=value.trim().replace(/\s+/g,' ')
  if(!validString(name,64))throw Error('Choose a collection name between 1 and 64 characters.')
  return name
}
export function readLibrary(raw:string):Library {
  const value=JSON.parse(raw)
  const result=emptyLibrary()
  // Original releases saved a JSON array containing only catalog IDs.
  if(Array.isArray(value)){
    if(value.some(id=>!validString(id,512)||id.startsWith('url:')))throw Error('Invalid bookmark list')
    result.items=Array.from(new Set<string>(value),id=>({id}))
    return result
  }
  if(value?.version!==1||!Array.isArray(value.items)||!Array.isArray(value.collections))throw Error('Unsupported backup')
  const unique=new Set<string>()
  for(const name of value.collections){
    if(!validString(name,64)||collectionName(name)!==name||unique.has(name))throw Error('Invalid collection')
    result.collections.push(name)
    unique.add(name)
  }
  const ids=new Set<string>()
  for(const item of value.items){
    if(!item||!validString(item.id,8200)||ids.has(item.id))throw Error('Invalid item')
    ids.add(item.id)
    const copy:Bookmark={id:item.id}
    if(item.id.startsWith('url:')){
      if(!validLink(item.link)||linkId(item.link.url)!==item.id)throw Error('Invalid link')
      const {url,title,source,kind}=item.link
      copy.link={url,title,source,kind}
    }else if(item.link!==undefined||item.id.length>512)throw Error('Invalid catalog ID')
    if(item.collection!==undefined){
      if(!unique.has(item.collection))throw Error('Unknown collection')
      copy.collection=item.collection
    }
    result.items.push(copy)
  }
  return result
}
export function mergeLibrary(current:Library,incoming:Library):Library {
  const ids=new Set(current.items.map(i=>i.id))
  return {
    version:1,
    collections:Array.from(new Set([...current.collections,...incoming.collections])),
    items:[...incoming.items.filter(i=>!ids.has(i.id)),...current.items]
  }
}
export const shelves={
  Recording:'Listen later',Article:'Read later',Artist:'Favourite artists',Genre:'Favourite genres',Tool:'Tools',Resource:'Resources'
}
export function shelfFor(item:Bookmark):keyof typeof shelves{
  if(item.link)return item.link.kind
  return item.id.startsWith('style-')?'Genre':item.id.startsWith('tool-')?'Tool':'Resource'
}
