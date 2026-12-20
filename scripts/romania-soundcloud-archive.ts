// Public SoundCloud listings only. --list prints the visible catalogue for
// review. Individual profiles and playlists can show only part of a collection.
import {setTimeout as pause} from 'node:timers/promises'
import {readFile, writeFile, rename} from 'node:fs/promises'
import {publicPage, soundCloudCards, cover, type Card} from './romania-soundcloud.ts'
import {recordingKey, type DatedRecording} from '../src/lib/recording-dates.ts'
import producers from '../src/data/romania-producers.json' with {type:'json'}

const origin='https://soundcloud.com/'
const archive=new URL('../src/data/romania-soundcloud-archive.json',import.meta.url)
const accounts=new Set([
  'pnx-snk','bombastek','bence-vremir','qwentek-1312','rekon23','choof_snk','angel_one-snk',
  'djonixsnk','alan-vecellio','fit23hz','barbarcrew','casi-kzm','amekka314','amkteknomode',
  'widivo','projectmorpheus','bagatek23','user-456734928','soliskru','tinu-cova','noktribe',
  'as-teka','mystik23','zsolt-kedei','arketcraft','keyrist','kukilla','trolltekk',
  ...producers.map(r=>r.profile.match(/^https:\/\/soundcloud\.com\/([\w-]+)$/)?.[1]).filter((s):s is string=>!!s)
])
export function collectionPaths(html:string,account:string){
  const page=html.match(/<noscript>([\s\S]*?)<\/noscript>/i)?.[1]??''
  const paths=new Set<string>()
  for(const [,path,owner] of page.matchAll(/<a itemprop="url" href="\/(([\w-]+)\/sets\/[\w-]+)">/g)){
    if(owner===account)paths.add(path)
  }
  return [...paths]
}
let lastStart=0
async function get(path:string){
  await pause(Math.max(0,lastStart+1250-Date.now()))
  lastStart=Date.now()
  return publicPage(origin+path)
}
export async function* publicCatalogue(profiles:string[],mode:'tracks'|'collections'){
  for(const account of profiles){
    const cards=new Map<string,Card>()
    const collections=new Set<string>()
    const partial:string[]=[]
    for(const suffix of mode==='tracks'?['tracks','popular-tracks']:['sets','albums']){
      const html=await get(account+'/'+suffix)
      for(const row of soundCloudCards(html,account))cards.set(row.url,row)
      for(const path of collectionPaths(html,account))collections.add(path)
    }
    for(const path of collections){
      const html=await get(path)
      const rows=soundCloudCards(html,account)
      const total=Number(html.match(/itemprop="numTracks" content="(\d+)"/)?.[1])
      if(total>rows.length)partial.push(path+' ('+rows.length+'/'+total+' by owner)')
      for(const row of rows)cards.set(row.url,row)
    }
    yield {account,collections:collections.size,partial,cards:[...cards.values()]}
  }
}
// Curation is deliberate. A profile may contain other people's songs and a
// SoundCloud tag can be unrelated to the track. Never invent credits from it.
export function archiveGaps(cards:Card[],existing:DatedRecording[]){
  const known=new Set(existing.map(r=>r.url))
  const pending:Card[]=[]
  for(const card of cards){
    if(known.has(card.url))continue
    known.add(card.url)
    pending.push(card)
  }
  return pending.sort((a,b)=>b.date.localeCompare(a.date)||a.url.localeCompare(b.url))
}

export function verifyArchive(rows:DatedRecording[]){
  const urls=new Set<string>(),names=new Set<string>()
  for(const row of rows){
    const key=recordingKey(row)
    if(urls.has(row.url)||names.has(key))throw Error('Duplicate recording '+row.url)
    if(!/^https:\/\/soundcloud\.com\/[\w-]+\/[\w-]+$/.test(row.url)||!row.artist||!row.title||
      !row.source.startsWith('https://')||!row.note||!row.date||row.dateType!=='upload'||
      new Date(row.date).toISOString().slice(0,10)!==row.date||!['Live','Track','DJ set'].includes(row.format??'')){
      throw Error('Invalid recording '+row.url)
    }
    urls.add(row.url)
    names.add(key)
  }
}

// --covers visits only individual pages missing artwork. A full --verify
// compares dates and URLs too. Preserve missing pages for human review.
async function checkPages(active:string[],rows:DatedRecording[],onlyCovers:boolean){
  const max=Number(process.argv.find(arg=>arg.startsWith('--limit='))?.slice(8)??Infinity)
  let count=0,images=0
  for(const row of rows){
    if(onlyCovers&&row.image||!active.includes(row.url.split('/')[3]))continue
    if(count>=max)break
    count++
    const html=await get(row.url.slice(origin.length))
    const card=soundCloudCards(html,row.url.split('/')[3]).find(c=>c.url===row.url)
    if(!card||card.date!==row.date){
      console.warn('Check missing or changed recording',row.url)
      continue
    }
    const image=cover(html,row.url)
    if(image&&image!==row.image){row.image=image;images++}
  }
  if(images){
    const staging=new URL(archive.href+'.tmp')
    await writeFile(staging,'[\n'+rows.map(row=>'  '+JSON.stringify(row)).join(',\n')+'\n]\n')
    await rename(staging,archive)
  }
  console.log(count,'pages checked,',images,'covers refreshed')
}

async function main(){
  const requested=process.argv.find(s=>s.startsWith('--profiles='))?.slice(11).split(',')
  const active=requested??[...accounts]
  if(active.some(id=>!/^[\w-]+$/.test(id)))throw Error('Use profile names only')
  if(process.argv.includes('--covers')||process.argv.includes('--verify')){
    const rows:DatedRecording[]=JSON.parse(await readFile(archive,'utf8'))
    verifyArchive(rows)
    await checkPages(active,rows,process.argv.includes('--covers'))
    return
  }
  const list=process.argv.includes('--list')
  const cards:Card[]=[]
  for(const mode of ['tracks','collections'] as const){
    if(process.argv.includes('--tracks-only')&&mode==='collections')continue
    for await(const result of publicCatalogue(active,mode)){
      if(list)console.log(JSON.stringify(result))
      else{
        cards.push(...result.cards)
        if(mode==='tracks'&&!result.cards.length)console.warn('No visible uploads',result.account)
        for(const entry of result.partial)console.warn('Partial or mixed playlist',entry)
      }
    }
  }
  if(!list){
    const {recordings}=await import('../src/lib/romania.ts')
    const existing:DatedRecording[]=JSON.parse(await readFile(archive,'utf8'))
    for(const card of archiveGaps(cards,[...existing,...recordings]))console.log(JSON.stringify(card))
  }
}
if(import.meta.main)await main()
