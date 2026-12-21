// Public preview origin only. The Cloudflare tunnel is started separately.
import {createServer} from 'node:http'
import {createHash} from 'node:crypto'
import {readdir,readFile,writeFile,rename,mkdir,lstat} from 'node:fs/promises'
import {extname,join} from 'node:path'
import {gzipSync} from 'node:zlib'
import {setTimeout as delay} from 'node:timers/promises'

const marker='tmp/world-share-ready.json'
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.jpg':'image/jpeg','.xml':'application/xml','.txt':'text/plain','.webmanifest':'application/manifest+json','.png':'image/png'}
const allowed=/^\/(?:(?:[a-z0-9_-]+\/)*index\.html|_astro\/[\w.-]+\.(?:js|css)|(?:country|library|checks|discover)\.json|local\/[A-Z]{2}\.json|search\/[a-zA-Z0-9-]+\.json|mv\.svg|social\/[a-z-]+\.jpg|robots\.txt|sitemap\.xml|sw\.js|manifest\.webmanifest|icon-(?:192|512)\.png)$/
async function snapshot(){
  const pages=new Map()
  const digest=createHash('sha256')
  async function load(folder,prefix){
    if((await lstat(folder)).isSymbolicLink())throw Error('Unexpected public symlink')
    const list=await readdir(folder,{withFileTypes:true})
    for(const entry of list.sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0)){
      const file=join(folder,entry.name),url=prefix+entry.name
      if(entry.isSymbolicLink()||entry.name.startsWith('.'))throw Error('Unexpected public entry '+url)
      if(entry.isDirectory()){await load(file,url+'/');continue}
      if(!entry.isFile()||!allowed.test(url))throw Error('Unexpected public file '+url)
      const body=await readFile(file)
      const jpeg=url.endsWith('.jpg')
      if(jpeg&&(!body.subarray(0,3).equals(Buffer.from([255,216,255]))||body.includes('Exif\0\0')||body.includes('http://ns.adobe.com/xap/')))throw Error('Unexpected image metadata '+url)
      const png=url.endsWith('.png')
      if(png&&(!body.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))||['tEXt','iTXt','zTXt','eXIf'].some(t=>body.includes(t))))throw Error('Unexpected icon metadata '+url)
      const content=png?'':body.toString()
      if((!jpeg&&/\b[a-z]:\\+[^\\\s]/i.test(content))||/Artwork stuff|-----BEGIN PRIVATE KEY-----|file:\/\/\//i.test(content))throw Error('Private reference '+url)
      digest.update(url+'\0'+body.length+'\0').update(body)
      pages.set(url,{type:types[extname(url)],body})
    }
  }
  await load('dist','/')
  for(const name of ['','genres/','soundnews/','scenes/','research/styles/']){
    if(!pages.has('/'+name+'index.html'))throw Error('Incomplete build')
  }
  return {pages,id:digest.digest('hex')}
}

async function prepare(){
  if(process.env.SITE_BASE&&process.env.SITE_BASE!=='/')return
  const {pages,id}=await snapshot()
  await mkdir('tmp',{recursive:true})
  const staging=marker+'.'+process.pid+'.tmp'
  await writeFile(staging,JSON.stringify({id}))
  await rename(staging,marker)
  console.log('Verified preview ready',id.slice(0,12),pages.size,'static files')
}
async function serve(){
  let current
  async function reload(){
    const {id}=JSON.parse(await readFile(marker,'utf8'))
    if(current?.id===id)return
    const next=await snapshot()
    if(next.id!==id)throw Error('Files differ from the last successful build')
    current=next
    console.log('Serving verified preview',id.slice(0,12),current.pages.size,'static files')
  }
  await reload()
  const server=createServer((req,res)=>{
    res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive')
    res.setHeader('X-Content-Type-Options','nosniff')
    res.setHeader('Referrer-Policy','no-referrer')
    res.setHeader('Cache-Control','private, no-store')
    res.setHeader('X-MV-Build',current.id.slice(0,12))
    if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return}
    let path
    try{path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400);res.end();return}
    if(path.endsWith('/'))path+='index.html'
    const page=current.pages.get(path)
    if(!page){res.writeHead(404);res.end();return}
    const binary=['image/jpeg','image/png'].includes(page.type)
    const compress=!binary&&/\bgzip\b/.test(req.headers['accept-encoding']??'')&&page.body.length>1024
    const data=compress?(page.gz??=gzipSync(page.body,{level:4})):page.body
    if(compress)res.setHeader('Content-Encoding','gzip')
    res.writeHead(200,{'Content-Type':page.type+(binary?'':'; charset=utf-8'),'Content-Length':data.length,'Vary':'Accept-Encoding'})
    res.end(req.method==='HEAD'?undefined:data)
  })
  // Allow the previous origin to release its port after the replacement is ready.
  const port=Number(process.env.MV_PREVIEW_PORT||4390)
  for(let tries=0;;tries++){
    try{
      await new Promise((resolve,reject)=>{
        server.once('error',reject)
        server.listen(port,'127.0.0.1',()=>{server.off('error',reject);resolve()})
      })
      break
    }catch(error){
      server.removeAllListeners('listening')
      if(error.code!=='EADDRINUSE'||tries>=480)throw error
      if(tries===0)console.log('Snapshot ready, waiting for port',port)
      await delay(250)
    }
  }
  console.log('Preview running on loopback',port)
  for(;;){
    await delay(1800)
    try{await reload()}catch(error){console.warn('Retaining previous preview:',error.message);await delay(10000)}
  }
}
if(process.argv.includes('--prepare'))await prepare()
else await serve()
