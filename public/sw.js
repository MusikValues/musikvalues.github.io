// Only public, unfiltered guides and the site's own compiled interface files.
// The app never downloads a catalogue, recording or third-party image for offline use.
const scope=new URL(self.registration.scope)
const owner='musik-values:'+encodeURIComponent(scope.pathname)+':'
const guides=owner+'guides-v1'
const assets=owner+'assets-v1'
const maxAge=7*24*60*60*1000
const guide=/^(?:genres\/[a-z0-9_-]+|studio|diy|communities|research|free-tools|collections|explore|timeline)\/$/
const asset=/^_astro\/[\w.-]+\.[\w-]{8,}\.(css|js)$/

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    try{
      for(const key of await caches.keys()){
        if(key.startsWith(owner)&&key!==guides&&key!==assets)await caches.delete(key)
      }
    }catch{/* Storage is optional. */}
    await self.clients.claim()
  })())
})

function routeOf(url){
  if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname)||url.search)return null
  return url.pathname.slice(scope.pathname.length)
}

async function remember(request,response,name,mime){
  const cache=await caches.open(name)
  const policy=response.headers.get('Cache-Control')||''
  if(response.redirected||response.status!==200||/private|no-store/i.test(policy)||
      !mime.test(response.headers.get('Content-Type')||'')){
    await cache.delete(request)
    return
  }
  // The response body has already been decoded by fetch.
  const headers=new Headers(response.headers)
  headers.delete('Content-Encoding')
  headers.delete('Content-Length')
  headers.set('X-MV-Cached',String(Date.now()))
  await cache.put(request,new Response(response.body,{headers}))
  const keys=await cache.keys()
  for(const key of keys.slice(0,name===guides?-12:-64))await cache.delete(key)
}

async function recent(cache,request){
  const copy=await cache.match(request)
  if(!copy)return
  const saved=Number(copy.headers.get('X-MV-Cached'))
  if(saved<=Date.now()&&Date.now()-saved<maxAge)return copy
  await cache.delete(request)
}

async function offline(request,name){
  const links=[]
  try{
    const cache=await caches.open(name)
    const copy=await recent(cache,request)
    if(name===assets)return copy||Response.error()
    if(copy){
      const date=new Date(Number(copy.headers.get('X-MV-Cached'))).toISOString().slice(0,10)
      const note='<p class="notice" role="status">Offline copy from '+date+' · <a href="'+scope.href+'">Recently opened guides</a>. Reconnect to play music or open external links.</p>'
      const html=(await copy.text()).replace(/<main\b[^>]*>/,tag=>tag+note)
      return new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})
    }
    for(const key of (await cache.keys()).reverse()){
      const url=new URL(key.url)
      const route=routeOf(url)
      if(!route||!guide.test(route)||!await recent(cache,key))continue
      const label=route.replace(/^genres\//,'').slice(0,-1).replace(/[-_]/g,' ')
      links.push('<li><a href="'+url.href+'">'+label+'</a></li>')
    }
  }catch{/* A private window may have no Cache Storage. */}
  if(name===assets)return Response.error()
  const body=links.length?'<h2>Recently opened guides</h2><ul>'+links.join('')+'</ul>':
    '<p>Open a guide online first. Your browser can keep up to 12 recent guides for offline reading.</p>'
  return new Response('<!doctype html><html lang="en"><meta charset="utf-8">'+
    '<meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline · Musik Values</title>'+
    '<style>body{background:#111110;color:#f5f2e9;font:19px/1.5 "Times New Roman",Times,serif;margin:8vh auto;padding:0 6%;max-width:38em}a{color:#68dcc2;display:inline-block;padding:6px 0;text-transform:capitalize;overflow-wrap:anywhere}</style>'+
    '<main><h1>Musik Values</h1><p>You’re offline. Reconnect for the full directory and audio.</p>'+
    body+'<p><a href="">Try again</a></p></main></html>',
    {headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})
}

self.addEventListener('fetch',event=>{
  const request=event.request
  if(request.method!=='GET'||request.headers.has('Authorization')||request.headers.has('Range'))return
  const route=routeOf(new URL(request.url))
  if(route===null)return
  const page=request.mode==='navigate'
  const ext=asset.exec(route)?.[1]
  if(!page&&!ext)return
  const name=page?guides:assets
  const mime=page?/^text\/html\b/i:ext==='css'?/^text\/css\b/i:/^(?:text|application)\/javascript\b/i
  // Revalidate pages online. A 404 or other HTTP error is authoritative.
  const isGuide=page&&guide.test(route)
  const network=isGuide?fetch(request,{cache:'no-cache'}):fetch(request)
  if(!page||isGuide){
    event.waitUntil(network.then(response=>remember(request,response.clone(),name,mime)).catch(()=>{}))
  }
  event.respondWith(network.catch(()=>offline(request,name)))
})
