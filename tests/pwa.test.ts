import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const source=readFileSync('public/sw.js','utf8')
const scope='https://example.test/music/'
const route='genres/dub-techno/'
const guide='<main id="main">Dub techno</main>'

function worker(blocked=false){
  type RequestInfo={url:string,mode:string,headers:Headers,method:string}
  type Event={request:RequestInfo,waitUntil:(work:Promise<void>)=>void,respondWith:(work:Promise<Response>)=>void}
  let handler:(event:Event)=>void
  let online:Response|undefined
  const stores=new Map<string,Map<string,Response>>()
  const caches={async open(name:string){
    if(blocked)throw Error('Storage disabled')
    if(!stores.has(name))stores.set(name,new Map())
    const data=stores.get(name)!
    return {
      keys:()=>Array.from(data.keys(),url=>({url})),
      put:({url}:RequestInfo,response:Response)=>{data.delete(url);data.set(url,response)},
      delete:({url}:RequestInfo)=>data.delete(url),
      match:({url}:RequestInfo)=>data.get(url)?.clone()
    }
  }}
  const self={registration:{scope},addEventListener:(name:string,fn:typeof handler)=>{if(name==='fetch')handler=fn}}
  runInNewContext(source,{URL,Headers,Response,Date,self,caches,fetch:async()=>{
    if(!online)throw Error('Offline')
    return online
  }})
  const request=async(file:string,reply?:Response,mode='navigate',method='GET')=>{
    online=reply
    let response:Promise<Response>|undefined
    const work:Promise<void>[]=[]
    handler({
      request:{url:new URL(file,scope).href,method,headers:new Headers(),mode},
      waitUntil:task=>work.push(task),respondWith:result=>{response=result}
    })
    await Promise.all(work)
    return response
  }
  return {request,stores}
}
const html=(text=guide,policy='public')=>new Response(text,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':policy}})

test('only unfiltered, public guides and local interface assets enter the scoped cache',async()=>{
  const {request,stores}=worker()
  for(const file of ['https://third.party/'+route,'/elsewhere/'+route,route+'?q=private']){
    assert.equal(await request(file,html()),undefined)
  }
  assert.equal(await request(route,html(),'navigate','POST'),undefined)
  for(const file of ['country.json','library.json','_astro/sound.12345678.wav','search/catalog.json']){
    assert.equal(await request(file,html(),'cors'),undefined)
  }
  for(const page of ['saved/','latest/','market/','scenes/ro/'])await request(page,html())
  assert.equal(stores.size,0)
  assert.match(await (await request(''))!.text(),/Open a guide online first/)
  for(const page of ['explore/','timeline/']){
    await request(page,html())
    assert.match(await (await request(page))!.text(),/Offline copy.*Dub techno/)
    assert.equal(await request(page+'?genre=acid',html()),undefined)
  }
  const css='_astro/Site.12345678.css'
  await request(css,new Response('body{}',{headers:{'Content-Type':'text/css'}}),'cors')
  assert.equal(await (await request(css,undefined,'cors'))?.text(),'body{}')
})

test('network wins, including changed or withdrawn guides and private responses',async()=>{
  const {request}=worker()
  assert.equal(await (await request(route,html()))?.text(),guide)
  assert.match(await (await request(route))!.text(),/Offline copy.*Dub techno/)
  assert.match(await (await request(''))!.text(),/music\/genres\/dub-techno\//)
  await request(route,html('<main>Revision</main>'))
  assert.match(await (await request(route))!.text(),/Revision/)
  assert.equal((await request(route,new Response('Gone',{status:404})))?.status,404)
  for(const policy of ['private','no-store']){
    await request(route,html(guide,policy))
    assert.doesNotMatch(await (await request(route))!.text(),/Dub techno/)
  }
  assert.equal(await (await worker(true).request(route,html()))?.text(),guide)
})

test('recent guides are bounded and expired copies cannot be opened offline',async()=>{
  const {request,stores}=worker()
  for(let n=0;n<14;n++)await request('genres/style-'+n+'/',html())
  const pages=[...stores.values()][0]
  assert.equal(pages.size,12)
  assert.ok(!pages.has(scope+'genres/style-1/'))
  const old='genres/style-13/'
  pages.get(scope+old)!.headers.set('X-MV-Cached','1')
  assert.doesNotMatch(await (await request(old))!.text(),/Dub techno|style-13/)
  assert.ok(!pages.has(scope+old))
})
