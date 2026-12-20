import publishers from '../data/publisher-images.json' with {type:'json'}
import articles from '../data/resource-images.json' with {type:'json'}

const icons = new Map(Object.entries(publishers))
const images = new Map<string,string>(Object.entries(articles))
export interface PreviewItem {url:string; id?:string; image?:string}

function publicImage(value?:string) {
  if (!value || value.length>2048) return
  try {
    const url=new URL(value)
    if(url.protocol==='https:' && !url.username && !url.password && !url.port &&
       /^[a-z\d.-]+\.[a-z]{2,}$/i.test(url.hostname) &&
       !/\.(?:localhost|local|internal|lan|home|invalid|test|arpa)$/.test(url.hostname))return url.href
  } catch { /* Missing or malformed previews use the publisher mark. */ }
}

export function thumbnail({url,id,image}:PreviewItem) {
  const page=new URL(url)
  const host=page.hostname
  const video=host==='youtu.be'?page.pathname.slice(1):/^(www\.)?youtube\.com$/.test(host)?page.searchParams.get('v'):null
  const poster=video&&/^[\w-]{11}$/.test(video)?'https://i.ytimg.com/vi/'+video+'/mqdefault.jpg':undefined
  const album=host==='musicbrainz.org' && /^\/release-group\/[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(page.pathname)
    ? 'https://coverartarchive.org'+page.pathname+'/front-250' : undefined
  const photo=publicImage(image)??poster??album??(id?publicImage(images.get(id)):undefined)
  const icon=publicImage(icons.get(host)??icons.get('www.'+host)
    ??(host.endsWith('.bandcamp.com')?icons.get('bandcamp.com'):undefined)
    ??('https://'+host+'/favicon.ico'))
  return {photo:photo===icon?undefined:photo,icon}
}
export type ThumbnailData=ReturnType<typeof thumbnail>
