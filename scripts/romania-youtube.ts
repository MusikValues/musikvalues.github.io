// Public YouTube Atom feeds and watch-page metadata only. No account or API key.
import {readFileSync,writeFileSync,renameSync} from 'node:fs'
import {XMLParser} from 'fast-xml-parser'
import tekno from '../src/data/romania-tekno.json' with {type:'json'}
import electronic from '../src/data/romania-electronic.json' with {type:'json'}
import bands from '../src/data/romania-bands.json' with {type:'json'}
import roots from '../src/data/romania-roots.json' with {type:'json'}
import expansion from '../src/data/romania-scenes-expansion.json' with {type:'json'}

type Stamp={date:string,dateType:'release'|'upload'}
type Recording=Stamp & {
  artist:string,title:string,genre:string,scene:string,source:string,url:string,
  note:string,city?:string,format:'Track'|'Live'|'DJ set',image?:string
}
interface Snapshot {checked:string,dates:Record<string,Stamp>,additions:Recording[],profiles:string[]}
type Channel={id:string,handle:string,artist:string,genre:string,scene:string,city?:string,aliases?:string[]}
const base='https://www.youtube.com/'
const output=new URL('../src/data/romania-youtube.json',import.meta.url)
const seeds=[...tekno,...electronic,...bands,...roots]
// The reviewed release dates in the snapshot come from the artists' own catalogs.
// Ouroboros: https://mentalreaper.bandcamp.com/track/madmatik-mental-reaper-ouroboros
// Not a Love Song: https://uzitracks.bandcamp.com/track/uzi-pneumatix-not-a-love-song
// Kom' in Tribe: https://vremir.bandcamp.com/album/kom-in-time
// Original Version: https://pneumatix.bandcamp.com/track/injektah-original-version-pneumatix-kukilla-remix
const watch=/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/
// Pin reviewed artist channels by ID. A label, radio show or festival hosting
// a seed video is never automatically treated as an artist's channel.
const channels:Channel[]=[
  {id:'UC4rH5d0eUzf1pSuJkkBjT7A',handle:'whitewallsofficial',artist:'White Walls',genre:'progressive-metal',scene:'heavy'},
  {id:'UCIFnCUWZKtWw3Li-D5RZGbg',handle:'Pneumatix.sleepnot',artist:'Pneumatix',genre:'free-tekno',scene:'tekno',city:'Bucharest'},
  {id:'UCzkugxn_iDnILo2KzheeYuQ',handle:'ThePastruga',artist:'Nicolae Feraru',genre:'romanian-folk',scene:'roots'},
  {id:'UCxCk-7iff1sjJb5nHq0L_eQ',handle:'FormatiaAlbatros',artist:'Formația Albatros',genre:'manele',scene:'roots'},
  // Barbar SoundSystem is shared. Only accept explicitly credited KZM recordings.
  {id:'UCMydNgQrRKCCva2OQZhMz5w',handle:'barbarcrew9129',artist:'KZM',genre:'free-tekno',scene:'tekno',city:'Timișoara'},
  {id:'UCXdbV-fwIPbBvX4fbrKaKqg',handle:'elnegroromania',artist:'El Negro',genre:'reggae',scene:'dub'},
  {id:'UCCTmfaFFvZQ2RLQBnXLnopg',handle:'vremirbence6056',artist:'vremir',genre:'free-tekno',scene:'tekno',city:'Cluj-Napoca'},
  {id:'UCcEYZqd7PkcuDPikfFxH8pQ',handle:'BasskaRo',artist:'BASSKA',genre:'reggae',scene:'dub',city:'Bucharest'},
  {id:'UCjZRvpGU6Txvbi77A3wmAhQ',handle:'BNBofficialTV',artist:'Blue Nipple Boy',genre:'reggae',scene:'dub'},
  {id:'UCLyuj1RWXYwtAWlwfZ1bj6w',handle:'TVPistolcucapse',artist:'Pistol cu Capse',genre:'punk',scene:'punk',city:'Bucharest'},
  {id:'UChJyo1nyAFfQBoHn06vYBzw',handle:'ImplantPentruRefuzTM',artist:'Implant Pentru Refuz',genre:'alternative-metal',scene:'heavy',city:'Timișoara'},
  {id:'UCsCXCCZK6-bl0IsG8a9aldA',handle:'trupaZOB',artist:'ZOB',genre:'punk',scene:'punk'},
  {id:'UClx5CxoC18zH2wv_y1dat0w',handle:'NeavasileRomania',artist:'Nea Vasile & Taraful de la Mârșa',
    aliases:['Nea Vasile și Taraful de la Mârșa'],genre:'romanian-folk',scene:'roots',city:'Mârșa'},
  {id:'UCCW8vowbZ4T6sH2K1SAaGRQ',handle:'ShukarFanfare',artist:'Fanfara Shukar',
    aliases:['Fanfare Shukar din Zece Prăjini','Fanfara Shukar din Zece Prăjini'],genre:'brass-band',scene:'roots',city:'Zece Prăjini'},
  {id:'UCi5aPXnYz2LvIXmI-U7O6dA',handle:'Exolight',artist:'Exolight',genre:'trance',scene:'psy'},
  {id:'UCbRNmoAnRf4JAmzkvTfdo3A',handle:'NikolaussMusic',artist:'Nikolauss',genre:'trance',scene:'psy'}
]
const profile=(c:Channel)=>base+'@'+c.handle
const normal=(s:string)=>s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\d]/gu,'')
const credit=(r:{artist:string,title:string})=>normal(r.artist)+'/'+normal(r.title.replace(/\s*[\[(](?:tekno remix|official video|official audio|original mix)[\])]/ig,''))
const xml=new XMLParser({ignoreAttributes:false,attributeNamePrefix:'@',parseTagValue:false})

function validDate(raw:unknown,now:Date){
  if(typeof raw!=='string')return
  const day=raw.slice(0,10)
  const date=new Date(day+'T00:00:00Z')
  return /^\d{4}-\d\d-\d\d(?:T|$)/.test(raw)&&Number.isFinite(date.valueOf())&&
    date.toISOString().slice(0,10)===day&&Date.parse(raw)<=now.getTime()?day:undefined
}

// Keep the publisher's calendar day even when UTC would shift it into tomorrow.
export function videoDate(html:string,now:Date):Stamp|undefined{
  const description=html.match(/"shortDescription":("(?:[^"\\]|\\.)*")/)?.[1]
  if(description){
    const release=description.match(/(?:^"|\\n)Released on: *(\d{4}-\d\d-\d\d)(?=\\n|"$)/)?.[1]
    if(release&&validDate(release,now))return {date:release,dateType:'release'}
  }
  const dates=new Map<string,string>()
  for(const [tag] of html.matchAll(/<meta\b[^<>]{1,2048}>/gi)){
    const prop=tag.match(/\bitemprop=["'](datePublished|uploadDate)["']/i)?.[1]
    const date=validDate(tag.match(/\bcontent=["']([^"']+)["']/i)?.[1]??'',now)
    if(prop&&date)dates.set(prop.toLowerCase(),date)
  }
  const date=dates.get('datepublished')??dates.get('uploaddate')
  return date?{date,dateType:'upload'}:undefined
}

// Match the credits used on the artist's channel. Leave uncredited videos,
// multi-artist sets and ambiguous titles for manual review.
function songTitle(line:string,owner:Channel){
  const credits=[owner.artist,...(owner.aliases??[])].map(normal)
  const split=line.trim().match(/^(.+?)\s*[-–—|▲]\s+(.+)$/)
    ??line.trim().match(/^(.+?)\s+["“„]([^"”]+)["”]$/)
  if(!split)return
  const [,first,last]=split
  const [main,guest]=first.split(/\s+feat\.?\s+/i,2)
  let title=credits.includes(normal(main))?last:
    owner.scene==='roots'&&credits.includes(normal(last))?first:undefined
  if(!title)return
  title=title.replace(/\s*[\[(]official (?:music )?(?:video|audio)[^\p{L}\d\])]*[\])]$/iu,'').trim()
  if(guest)title+=' (feat. '+guest+')'
  return title
}

export function channelCandidates(input:string,channelId:string,now:Date){
  const owner=channels.find(c=>c.id===channelId)
  const found:{url:string,title:string,live:boolean,genre:string}[]=[]
  if(!owner||/<!DOCTYPE|<!ENTITY/i.test(input))return found
  const feed=xml.parse(input).feed
  if(!feed?.entry)return found
  for(const item of [feed.entry].flat()){
    const id=item?.['yt:videoId']
    if(item?.['yt:channelId']!==channelId||typeof id!=='string'||!/^[\w-]{11}$/.test(id))continue
    const url=base+'watch?v='+id
    if(item.link?.['@href']!==url||!validDate(item.published??'',now)||
      Date.parse(item.published)<now.getTime()-100*86400000)continue
    const title=typeof item.title==='string'?songTitle(item.title,owner):undefined
    if(!title||title.length>130)continue
    const check=owner.scene==='psy'?title.replace(/\((?:original|extended) mix\)$/i,''):title
    if(!check.trim()||/[#<>]|https?:|\b(?:colaj|mix|yearmix|guestmix|set|playlist|compilation|interviu|interview|concert|festival|promo|preview|trailer|teaser|shorts?|album|vol|sample[s]?|pack|vst|tutorial|making|repetiție|unmastered|no master|how to|new single|highlights|tour|anniversary|stream|rehearsal|bilete|turneu)\b/i.test(check))continue
    const description=String(item['media:group']?.['media:description']??'')
    if(/\b(?:tracklist|unfinished|not finished|full album)\b/i.test(description))continue
    const live=/\blive\b/i.test(title)||/\blive (?:at|la|@)/i.test(description)
    const genre=owner.artist==='Implant Pentru Refuz'&&/\bac(?:ou|u)stic\b/i.test(title)?'acoustic-rock':
      /\bfrenchcore\b/i.test(title)?'frenchcore':/\bhardtek\b/i.test(title)?'hardtek':owner.genre
    found.push({url,title,live,genre})
  }
  return found
}

export async function refreshYouTube(previous:Snapshot,now:Date,request=fetch,recheck=false):Promise<Snapshot>{
  const dates:Snapshot['dates']={}
  const additions=[...previous.additions]
  // Expansion entries carry their editorial dates already. Use them for
  // duplicate detection without overriding release dates with upload dates.
  const known=[...seeds,...expansion,...additions]
  const seen=new Set(known.map(r=>r.url))
  const credits=new Set(known.map(credit))
  let stopped=false,success=0,failures=0
  async function load(url:string){
    if(stopped)return
    try{
      const response=await request(url,{signal:AbortSignal.timeout(10000),credentials:'omit',redirect:'manual'})
      if(!response.ok){
        await response.body?.cancel()
        if([403,429].includes(response.status))stopped=true
        throw Error('HTTP '+response.status)
      }
      return await response.text()
    }catch(error){
      if(++failures>=3)stopped=true
      console.warn('YouTube',url,String(error).slice(0,90))
    }
  }
  for(const {url} of seeds){
    if(!watch.test(url))continue
    const prior=previous.dates[url]
    if(prior)dates[url]=prior
    // Keep an earlier release verified on the artist's record page even if
    // a distributor subsequently published the same recording on YouTube.
    if(prior&&(!recheck||prior.dateType==='release'))continue
    const html=await load(url)
    const stamp=html&&videoDate(html,now)
    if(stamp){dates[url]=stamp;success++}
  }
  for(const channel of channels){
    const feed=await load(base+'feeds/videos.xml?channel_id='+channel.id)
    if(!feed||!feed.includes(channel.id))continue
    try{
      const candidates=channelCandidates(feed,channel.id,now)
      success++
      for(const {url,title,live,genre} of candidates){
        const {artist,scene,city}=channel
        const key=credit({artist,title})
        if(seen.has(url)||credits.has(key))continue
        const html=await load(url)
        if(!html||!html.includes('"externalChannelId":"'+channel.id+'"'))continue
        const seconds=Number(html.match(/"lengthSeconds":"(\d+)"/)?.[1])
        const stamp=videoDate(html,now)
        if(!stamp||!(seconds>=90&&seconds<=900))continue
        additions.push({artist,title,url,source:profile(channel),genre,scene,city,
          note:artist+' shared '+title+' on '+(artist==='KZM'?'Barbar SoundSystem’s':'the artist’s')+' YouTube channel.',
          ...stamp,format:live?'Live':'Track',image:'https://i.ytimg.com/vi/'+url.slice(-11)+'/mqdefault.jpg'})
        seen.add(url)
        credits.add(key)
      }
    }catch(error){console.warn('YouTube',channel.artist,String(error).slice(0,90))}
  }
  if(!success)return previous
  additions.sort((a,b)=>b.date.localeCompare(a.date)||a.url.localeCompare(b.url))
  return {checked:now.toISOString(),dates,additions,profiles:channels.map(profile)}
}
if(import.meta.main){
  const previous:Snapshot=JSON.parse(readFileSync(output,'utf8'))
  const next=await refreshYouTube(previous,new Date(),fetch,process.argv.includes('--recheck'))
  if(next!==previous){
    const temp=new URL(output.href+'.tmp')
    writeFileSync(temp,JSON.stringify(next,null,2)+'\n')
    renameSync(temp,output)
  }
  console.log('YouTube:',Object.keys(next.dates).length,'dated,',next.additions.length,'additional recordings,',next.profiles.length,'channels')
}
