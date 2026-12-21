export type Check = {url:string; checked:string; code:number; reached?:string}
export type Source = {title:string;url:string;area:string}
export function linkKey(href:string){
  const u=new URL(href)
  u.hash=''
  return u.href
}
export function status(code:number){
  if(code>=200&&code<300)return 'Responded'
  if(code>=300&&code<400)return 'Redirect'
  if(code===404||code===410)return 'Review link'
  if(code===403||code===429||code===401)return 'Restricted'
  return 'Inconclusive'
}
export function reportText(topic:string,page:string,target?:{title:string;url:string}){
  // Include only the public page path. Private search and filter values stay out.
  const source=new URL(page)
  const lines=[topic,'Page · '+source.origin+source.pathname]
  if(target)lines.push('Item · '+target.title.replace(/\s+/g,' ').slice(0,180),'Source · '+target.url)
  lines.push('','What should change?','','Supporting public link (if available)')
  return lines.join('\n')
}
