// Optional, manual refresh of public preview metadata for catalog articles.
// Only HTML headers are inspected. No images are fetched or stored here.
const publishers = new Set(`
  ableton.com learningmusic.ableton.com attackmagazine.com elektronauts.com
  ds.mpg.de ich.unesco.org folkways.si.edu artsandculture.google.com
  izotope.com jazzguitar.be juce.com forum.juce.com telefunken-elektroakustik.com
  ericasynths.lv hoqs.com.au speakerplans.com freespeakerplans.com
  musicradar.com soundonsound.com daily.redbullmusicacademy.com mixonline.com
  premierguitar.com theguardian.com kvraudio.com reverb.com guitarworld.com
  reverbmachine.com tapeop.com splice.com arturia.com ra.co mixmag.net
  toontrack.com native-instruments.com edmprod.com redbullmusicacademy.com
  audiotechnology.com prosoundweb.com drumeo.com studiobrootle.com
  frontiersin.org acousticguitar.com impactsoundworks.com musictech.com
  grammy.com instructables.com livedesignonline.com djtechtools.com
  udiscovermusic.com loc.gov blogs.loc.gov countrymusichalloffame.org
  roland.com articles.roland.com loudersound.com waves.com realworldrecords.com
  beatportal.com meyersound.com gearnews.com pitchfork.com daily.bandcamp.com
  reasonstudios.com masteringthemix.com bluenote.com recordingmag.com
  abbeyroad.com worldmusiccentral.org smithsonianmag.com berklee.edu
  arts.gov thesession.org nps.gov citizen-dj.labs.loc.gov rhino.com
  music.apple.com aionfx.com ukf.com philharmonia.co.uk netlabelarchive.org
`.trim().split(/\s+/))

function eligible(url:URL) {
  return url.protocol==='https:' && !url.username && !url.password && !url.port &&
    !/\.(?:pdf|mp\d|wav|png|jpe?g|gif|zip)\/?$/i.test(url.pathname) &&
    (publishers.has(url.hostname.replace(/^www\./,'')) ||
     /^[a-z\d-]+\.bandcamp\.com$/.test(url.hostname) && /^\/(album|track)\//.test(url.pathname))
}

function previewURL(raw:string,page:string) {
  try {
    const url=new URL(raw.trim().replace(/&(?:amp|#38|#x26);/gi,'&'),page)
    if (url.protocol!=='https:' || url.username || url.password || url.port ||
        !/^[a-z\d.-]+\.[a-z]{2,}$/i.test(url.hostname) ||
        /\.(?:local|localhost|internal|lan|home|invalid|test|arpa)$/.test(url.hostname) ||
        url.href.length>2048 || url.pathname==='/' ||
        /(?:pixel|spacer|tracking|transparent\.gif|\.html?$|\.pdf$)/i.test(url.pathname)) return
    return url.href
  } catch { return }
}

export function articleImage(html:string,page:string):string|undefined {
  const head=html.slice(0,160_000).split(/<\/head\s*>|<body\b/i,1)[0]
    .replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>/gi,'')
  let secondary:string|undefined
  for (const [tag] of head.matchAll(/<(?:meta|link)\s[^<>]*>/gi)) {
    const attrs=new Map<string,string>()
    for (const [,name,dq,sq,bare] of tag.matchAll(/\s([\w-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
      attrs.set(name.toLowerCase(),dq??sq??bare)
    }
    const key=(attrs.get('property')??attrs.get('name')??attrs.get('rel')??'').toLowerCase()
    if (!/^(?:og:image(?::(?:url|secure_url))?|twitter:image(?::src)?|image_src)$/.test(key)) continue
    const raw=attrs.get('content')??attrs.get('href')
    if (!raw?.trim()) continue
    const image=previewURL(raw,page)
    if (!image) continue
    if (key.startsWith('og:')) return image
    secondary??=image
  }
  return secondary
}

export async function inspect(page:URL,signal:AbortSignal,allow=eligible,redirects=0):Promise<string|undefined> {
  if (!allow(page) || redirects>2) return
  const response=await fetch(page,{signal,redirect:'manual',credentials:'omit',
    headers:{Accept:'text/html','User-Agent':'MusikValues/0.1 (public article previews)'}})
  const reader=response.body?.getReader()
  if (!reader) return
  try {
    if(response.status===429)throw Error('Publisher rate limit')
    const location=response.headers.get('location')
    if (response.status>=300 && response.status<400 && location) {
      const next=new URL(location,page)
      if (next.hostname.replace(/^www\./,'')===page.hostname.replace(/^www\./,'')) {
        return inspect(next,signal,allow,redirects+1)
      }
    }
    if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) return
    const decoder=new TextDecoder()
    let head=''
    while (head.length<160_000) {
      const chunk=await reader.read()
      if (chunk.done) break
      head+=decoder.decode(chunk.value,{stream:true})
      if (/<\/head\s*>|<body\b/i.test(head)) break
    }
    return articleImage(head,page.href)
  } finally { await reader.cancel().catch(()=>{}) }
}

async function main(){
  const {links}=await import('../src/lib/catalog.ts')
  const {readFile,writeFile}=await import('node:fs/promises')
  const {setTimeout:pause}=await import('node:timers/promises')
  const music=process.argv.includes('--music')
  const country=process.argv.includes('--romania')
  const file=new URL(country?'../src/data/romania-images.json':music?'../src/data/recording-images.json':'../src/data/resource-images.json',import.meta.url)
  const sources=country?(await import('../src/lib/romania.ts')).recordings.map(({url})=>({id:url,url})):
    music?[...new Set((await import('../src/data/recordings.json',{with:{type:'json'}})).default
    .map(row=>row[3]))].map(url=>({id:url,url})):links
  const old:Record<string,string>=JSON.parse(await readFile(file,'utf8'))
  const images:Record<string,string>={}
  const remaining=process.argv.includes('--remaining')
  const counts=new Map<string,number>()
  const jobs:{id:string,page:URL,host:string}[]=[]
  for (const link of remaining?[...sources].reverse():sources) {
    const page=new URL(link.url)
    if (!eligible(page)) continue
    if (old[link.id]) {
      images[link.id]=old[link.id]
      if (!process.argv.includes('--refresh')) continue
    }
    const host=page.hostname.endsWith('.bandcamp.com')?'bandcamp.com':page.hostname.replace(/^www\./,'')
    const count=counts.get(host)??0
    if (count>=(country||music?420:24) || jobs.length>=420) continue
    counts.set(host,count+1)
    jobs.push({id:link.id,page,host})
  }
  const next=new Map<string,number>()
  const attempts=jobs.length
  let responses=0
  const worker=async()=>{
    while (jobs.length) {
      const index=jobs.findIndex(job=>(next.get(job.host)??0)<=Date.now())
      if (index===-1) { await pause(250); continue }
      const [{id,page,host}]=jobs.splice(index,1)
      next.set(host,Infinity)
      try {
        const image=await inspect(page,AbortSignal.timeout(6000))
        responses++
        if (image) images[id]=image
      } catch (error) {
        if(error instanceof Error&&error.message==='Publisher rate limit'){
          for(let i=jobs.length-1;i>=0;i--)if(jobs[i].host===host)jobs.splice(i,1)
          console.warn('Paused remaining preview checks for',host)
        }
        if (attempts-jobs.length<=10) console.warn(host,String(error))
      } finally { next.set(host,Date.now()+1000) }
    }
  }
  await Promise.all(Array.from({length:10},worker))
  if (attempts && !responses) throw Error('Publishers unavailable. Leaving saved metadata unchanged.')
  const sorted=Object.fromEntries(Object.entries(images).sort(([a],[b])=>a.localeCompare(b)))
  await writeFile(file,JSON.stringify(sorted,null,2)+'\n')
  console.log(attempts+' articles checked, '+Object.keys(sorted).length+' saved preview URLs.')
}

if (import.meta.main) await main()
