import {contactEmail,contactLink} from './support.ts'
import {publicSite} from './seo.ts'

export const reportKinds={
  artist:'Artist name, profile or credits',
  'missing-artist':'Missing artist or project',
  recording:'Recording, release or remix',
  genre:'Genre, subgenre or local scene',
  source:'Guide, study, archive or tool',
  market:'Market listing, venue or service',
  correction:'Broken link or other correction',
  rights:'Rights, attribution or removal',
  other:'Something else'
}
export type ReportKind=keyof typeof reportKinds
export const line=(value:string)=>value.replace(/[\s\u0000-\u001f\u007f]+/g,' ').trim()
export function reportKind(value:string|null):ReportKind{
  return value&&Object.hasOwn(reportKinds,value)?value as ReportKind:'artist'
}

// A referral is a public directory page. Never forward searches, fragments,
// private library state, credentials or arbitrary external URLs.
export function reportPage(page:string){
  if(!page.startsWith('/')||!/^\/(?:[\w-]+\/)*$/.test(page.split(/[?#]/)[0]))return ''
  const url=new URL(page,publicSite)
  const params=new URLSearchParams()
  for(const key of ['country','genre','scene','artist','topic','category','area','group']){
    const value=line(url.searchParams.get(key)??'')
    if(value&&value.length<=160)params.set(key,value)
  }
  return url.pathname+(params.size?'?'+params:'')
}
export function reportQuery(kind:ReportKind,item='',page=''){
  const params=new URLSearchParams({kind})
  const subject=line(item).slice(0,160)
  if(subject)params.set('item',subject)
  const route=reportPage(page)
  if(route)params.set('page',route)
  return '?'+params+'#report'
}

// Accept a pasted public hostname with or without a scheme. No link is
// fetched or embedded. An omitted reference is distinct from an invalid one.
export function supportingLink(raw:string):string|null{
  const value=raw.trim()
  if(!value)return ''
  if(/[\s\\\u0000-\u001f\u007f]/.test(value)||/^(?!https?:\/\/)[a-z][a-z0-9+.-]*:/i.test(value))return null
  if(/^\/|^https?:\/\/[/?#]/i.test(value))return null
  try{
    const url=new URL(/^https?:\/\//i.test(value)?value:'https://'+value)
    if(url.username||url.password||!url.hostname.includes('.')||url.hostname.includes('..')||
      url.hostname.startsWith('.')||url.hostname.endsWith('.local')||url.hostname.endsWith('.localhost'))return null
    return url.href
  }catch{return null}
}

export type Feedback={kind:ReportKind;item:string;details:string;link:string;page:string}
export function prepareReport(input:Feedback){
  const kind=reportKinds[input.kind]
  const item=line(input.item).slice(0,160)
  const details=input.details.trim().replace(/\r\n?/g,'\n')
  const link=supportingLink(input.link)
  const page=reportPage(input.page)
  if(!details||link===null)return null
  const lines=[kind]
  if(item)lines.push('Artist or subject · '+item)
  if(page)lines.push('Musik Values page · '+new URL(page,publicSite).href)
  lines.push('',details)
  if(link)lines.push('','Supporting link · '+link)
  const body=lines.join('\n')
  const subject=kind+(item?' · '+item:'')
  const mailto=contactLink(subject)+'&body='+encodeURIComponent(body.replaceAll('\n','\r\n'))
  return {body,mailto,subject:'Musik Values — '+subject,to:contactEmail}
}
