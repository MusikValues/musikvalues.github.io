import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import {contactEmail,donationProfile} from '../src/lib/support.ts'
import { links } from '../src/lib/catalog.ts'
import { fullIndex } from '../src/lib/genre-index.ts'
import { recordings } from '../src/lib/romania.ts'
import { countries } from '../src/lib/countries.ts'
import {scienceFor} from '../src/lib/science.ts'
import {sceneFor} from '../src/lib/world.ts'
import {market} from '../src/lib/market.ts'
import {toolLibrary} from '../src/lib/free-tools.ts'
import {collectionLibrary} from '../src/lib/collections.ts'
import {evidenceLibrary} from '../src/lib/style-sources.ts'
import {instrumentLibrary} from '../src/lib/listening.ts'
import {directorySections} from '../src/lib/directory-sections.ts'
import {writeFileSync} from 'node:fs'
import {publicSite} from '../src/lib/seo.ts'

const base = (process.env.SITE_BASE || '/').replace(/\/$/, '') + '/'
const pages = readdirSync('dist', { recursive: true, encoding: 'utf8' }).filter(file => file.endsWith('.html'))
if(existsSync('dist/social'))throw Error('Social artwork is not part of this release')
const seen = new Set<string>()
const urls=new Set<string>()
const profile=donationProfile(process.env.PUBLIC_DONATION_URL)
const contact=readFileSync('dist/contact/index.html','utf8')
const donations=readFileSync('dist/donations/index.html','utf8')
if(!contact.includes('href="mailto:'+contactEmail+'"'))throw Error('Missing public contact link')
for(const id of ['report','feedback-form','feedback-details','feedback-link','feedback-preview','feedback-mail','feedback-copy']){
  if(!contact.includes('id="'+id+'"'))throw Error('Missing contact form control '+id)
}
if(profile ? !donations.includes('href="'+profile.url+'"') : !donations.includes('Donations are not open yet.')){
  throw Error('Donation state does not match the configured profile')
}
function check(target:string, file:string) {
  if (!target.startsWith('/') || seen.has(target)) return
  const path = new URL(target,'https://musik.invalid').pathname
  if (!path.startsWith(base)) throw Error(file + ' links outside the site base at ' + path)
  const expected = join('dist', decodeURIComponent(path.slice(base.length)), path.endsWith('/') ? 'index.html' : '')
  if (!existsSync(expected)) throw Error(file + ' links to missing file ' + expected)
  seen.add(target)
}
for (const file of pages) {
  const html = readFileSync(join('dist',file),'utf8')
  const route=file.replaceAll('\\','/').replace(/index\.html$/,'')
  const expectedURL=new URL(base+route,publicSite).href
  const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  if(canonical!==expectedURL||!html.includes('property="og:url" content="'+canonical+'"'))throw Error('Incorrect canonical on '+file)
  const head=html.slice(0,html.indexOf('</head>'))
  if(!html.includes('Artwork still in progress, a real person is managing, and we like the process.')||
      /<canvas\b[^>]*id="art"|class="(?:sleeve|sleeve-art)"/.test(html))throw Error('Unexpected artwork on '+file)
  if(!head.includes('name="twitter:card" content="summary"')||/<meta\b[^>]*(?:og|twitter):image\b/i.test(head)){
    throw Error('Expected a text-only sharing preview on '+file)
  }
  for(const key of ['og:title','og:description','twitter:title','twitter:description']){
    if(!head.includes('"'+key+'" content="')||head.includes('"'+key+'" content=""'))throw Error('Missing '+key+' on '+file)
  }
  const hidden=html.includes('name="robots" content="noindex')
  if(hidden!==(route==='saved/'))throw Error('Unexpected index policy on '+file)
  if(!hidden){
    const ld=html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)?.[1]
    if(!ld||JSON.parse(ld)['@graph'][1].url!==canonical||urls.has(canonical))throw Error('Invalid structured data or duplicate on '+file)
    urls.add(canonical)
  }
  const footer=html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0]
  if(route!=='contact/'&&!footer?.includes('href="'+base+'contact/#report"'))throw Error('Missing feedback form link on '+file)
  if(/^(?:romania|scenes\/[a-z]{2}|genres\/[\w-]+)\/$/.test(route)&&!html.includes('data-feedback-page=')){
    throw Error('Missing artist feedback links on '+file)
  }
  if(!footer?.includes('#software-license-and-content-rights">Source code · MPL 2.0</a>'))throw Error('Missing source code link on '+file)
  for(const page of ['contact','donations']){
    if(!footer?.includes('href="'+base+page+'/"'))throw Error('Missing '+page+' footer link on '+file)
  }
  if (!html.includes('<html lang="en"')) throw Error('Missing English language on ' + file)
  if (/^genres[/\\][^/\\]+[/\\]/.test(file) && (!html.includes('id="listen"')||!html.includes('data-picks='))) {
    throw Error('Missing listening selections on ' + file)
  }
  if(!html.includes('id="local-scene"')||!html.includes('>World</option>'))throw Error('Missing World selector on '+file)
  const styleId=file.match(/^genres[/\\]([^/\\]+)[/\\]index\.html$/)?.[1]
  if(styleId){
    const cards=html.match(/<section id="style-research"[\s\S]*?<\/section>/)?.[0]
    for(const area of scienceFor(styleId)){
      if(!cards?.includes('id="science-'+area.topic+'"'))throw Error('Missing '+area.topic+' for '+styleId)
      for(const r of area.items)if(!cards.includes('href="'+r.url.replaceAll('&','&amp;')+'"'))throw Error('Missing '+r.url+' for '+styleId)
    }
  }
  const music=/^(listen|romania|scenes)[/\\]/.test(file)?html:html.match(/<section id="listen"[\s\S]*?<\/section>/)?.[0]??''
  const country=file.match(/^scenes[/\\]([a-z]{2})[/\\]index\.html$/)?.[1]?.toUpperCase()
  if(country){
    const tracks=sceneFor(country).tracks
    const links=Array.from(html.matchAll(/<a class="play" href="([^"]+)"/g),m=>m[1].replaceAll('&amp;','&'))
    if(links.length!==tracks.length||tracks.some((t,i)=>t.url!==links[i]))throw Error('Incorrect recording order or links in '+file)
  }
  if(/^romania[/\\]index\.html$/.test(file)){
    const data=html.match(/<script\b[^>]*id="record-data"[^>]*>([\s\S]*?)<\/script>/)
    if(!data)throw Error('Missing searchable recording data')
    const catalog=JSON.parse(data[1])
    if(catalog.rows.length!==recordings.length)throw Error('Incomplete searchable recordings')
    for(const [i,r] of recordings.entries()){
      const row=catalog.rows[i]
      if(row.url!==r.url||row.date!==r.date||row.artist!==r.artist||row.title!==r.title||!row.service||
        row.genre!==r.genre||row.scene!==r.scene||!catalog.scenes[row.scene]||catalog.genres[row.genre]?.label!==r.style||
        JSON.stringify(row.names??[row.artist])!==JSON.stringify(r.people)||
        JSON.stringify(row.alternates?.map((t:{url:string})=>t.url)??[])!==JSON.stringify(r.alternates??[])){
        throw Error('Romanian recording mismatch: '+r.url)
      }
      check(catalog.genres[row.genre].url,file)
    }
    const dates=Array.from(html.matchAll(/<article\b[^>]*data-date="([\d-]+)"/g),m=>m[1])
    const expected=recordings.flatMap(r=>r.date?[r.date]:[])
    if(dates.length!==expected.length||dates.some((d,i)=>d!==expected[i]||i>0&&d>dates[i-1])){
      throw Error('Romanian recording dates are missing or out of order')
    }
  }
  if(/(?:youtube\.com\/results|bandcamp\.com\/search|soundcloud\.com\/search)/.test(music)){
    throw Error('External listening search on '+file)
  }
  for (const [,url] of html.matchAll(/\b(?:src|href)="(\/[^"]*)"/g)) check(url, file)
}
const home=readFileSync('dist/index.html','utf8')
if(!home.includes('id="welcome"')||!home.includes('href="'+base+'genres/"'))throw Error('Missing start page or genre directory link')
check(base+'genres/','home')
check(base+'soundnews/','home')
const library: {url:string, id:string, title:string}[] = JSON.parse(readFileSync('dist/library.json', 'utf8'))
if (library.length !== fullIndex.length + links.length + countries.length + market.length + 2 + toolLibrary.length + collectionLibrary.length + directorySections.length + evidenceLibrary.length + instrumentLibrary.length) throw Error('Incomplete library index')
for(const guide of instrumentLibrary){
  if(!library.some(r=>r.id===guide.id&&r.url===guide.url))throw Error('Missing instrument guide '+guide.title)
}
for(const section of directorySections)check(base+section.id+'/','Directory')
for(const name of ['manifest.webmanifest','sw.js','icon-192.png','icon-512.png'])check(base+name,'Installable site')
const app=JSON.parse(readFileSync('dist/manifest.webmanifest','utf8'))
if(app.start_url!==base||app.scope!==base||app.name!=='Musik Values')throw Error('Incorrect app manifest')
const shelves=readFileSync('dist/collections/index.html','utf8')
for(const c of collectionLibrary){
  if(!shelves.includes('data-bookmark="'+c.id+'"')||!library.some(r=>r.id===c.id&&r.url===c.url))throw Error('Missing collection '+c.title)
}
for(const e of evidenceLibrary){
  if(!library.some(r=>r.id===e.id&&r.url===e.url))throw Error('Missing editorial source '+e.title)
  const page=readFileSync('dist/genres/'+e.styles[0]+'/index.html','utf8')
  if(!page.includes('data-bookmark="'+e.id+'"'))throw Error('Missing genre source '+e.title)
}
const toolsHTML=readFileSync('dist/free-tools/index.html','utf8')
for(const t of toolLibrary){
  if(!library.some(r=>r.id===t.id&&r.url===t.url)||!toolsHTML.includes('data-bookmark="'+t.id+'"'))throw Error('Missing tool '+t.title)
}
const manifest=JSON.parse(readFileSync('dist/search/catalog.json','utf8'))
for(const [file] of Object.values(manifest.prefixes) as [string,number][])check(base+'search/'+file+'.json','Universal Search')
check(base+'market/','library.json')
const directory=readFileSync('dist/market/index.html','utf8')
const bookmarks=new Set(Array.from(directory.matchAll(/data-bookmark="(market-[^"]+)"/g),m=>m[1].replaceAll('&#39;',"'")))
const indexed=new Map(library.map(m=>[m.id,m.url]))
for(const row of market){
  if(!bookmarks.has(row.id)||indexed.get(row.id)!==row.url)throw Error('Missing market entry '+row.name)
}
for(const c of countries){
  if(!directory.includes('value="'+c.code+'"'))throw Error('Missing market location '+c.code)
  if(!library.some(r=>r.title===c.name&&r.url===base+c.route))throw Error('Missing local scene '+c.code)
  check(base+c.route,'library.json')
  const local=JSON.parse(readFileSync(join('dist','local',c.code+'.json'),'utf8'))
  if(local.code!==c.code||local.count!==(c.code==='RO'?recordings.length:sceneFor(c.code).tracks.length))throw Error('Invalid local snapshot '+c.code)
}
check(base+'romania/','library.json')
if(!library.some(r=>r.id==='soundnews'&&r.url===base+'soundnews/'))throw Error('Missing SoundNews search entry')
check(base+'soundnews/','library.json')
if (new Set(library.map(row=>row.id)).size!==library.length) throw Error('Duplicate search index ID')
for(const style of fullIndex) {
  const path = base + 'genres/' + style.id + '/'
  if (!library.some(item => item.id === 'style-' + style.id && item.url === path)) {
    throw Error('Missing genre in search index at ' + path)
  }
  check(path, 'library.json')
}
// Use the checked HTML, including new genre and country routes, as the source of truth.
const locations=[...urls].sort().map(url=>'  <url><loc>'+url.replaceAll('&','&amp;').replaceAll("'",'&apos;')+'</loc></url>')
writeFileSync('dist/sitemap.xml',['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...locations,'</urlset>',''].join('\n'))
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+new URL(base+'sitemap.xml',publicSite).href+'\n')
console.log(urls.size+' canonical pages listed in sitemap.xml')
console.log(pages.length + ' English pages, ' + seen.size + ' internal targets and ' + library.length + ' search entries checked.')
