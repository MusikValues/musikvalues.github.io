// Offline only. Match reviewed editions against playable tracks cached by the lead.
import {readFileSync, writeFileSync} from 'node:fs'
import {cache, origin} from './world-collect.ts'

type Link = {page:string; url:string}
type Missing = {position:number; artist:string; title:string}
type Group = {url:string; unavailable?:Missing[]}
type Edition = {
  label:string
  listed:number
  positions:number[]
  spelling?:Record<number, [original:string, alternate:string]>
}

const band = origin('theflyingluttenbachers') + '/album/'
const skin = origin('skingraftrecords')
const improved = origin('improvedsequence')
const editions:Record<string, Edition> = {
  'incarceration-by-abstraction': {
    label:improved+'/album/incarceration-by-abstraction-imp010', listed:8, positions:[2,3,4,5,7]
  },
  'the-truth-is-a-fucking-lie': {
    label:skin+'/track/princess-angel-l-s-nipple-clamped', listed:1, positions:[4],
    spelling:{4:['P.A.L.S., Nipple-clamped','Princess Angel L.S., Nipple-clamped']}
  },
  // The artist's positions 7–18 are a different, segmented master.
  'gods-of-chaos': {
    label:skin+'/album/gods-of-chaos', listed:6, positions:[4,5]
  },
  // Both pages describe the 2017 remaster. Never use the original master.
  'revenge': {
    label:skin+'/album/revenge-of-the-flying-luttenbachers-remastered', listed:10, positions:[2,3,4,6,7,8]
  },
  'destroy-all-music': {
    label:skin+'/album/destroy-all-music-revisited', listed:17, positions:[2,3,4,5,7,9,10,11,12,13,15],
    // Same positions and durations on the expanded edition (01:32 and 04:43).
    spelling:{
      3:["Sparrow's Thin Ict","Sparrow's Thin Lot"],
      7:['The Necessary Impossibility of Determinism','The Necessary Impossiblility of Determinism']
    }
  },
  'live-at-wnur-2-6-92': {
    label:improved+'/album/live-at-wnur-2-6-92-imp020', listed:8, positions:[2,3,5,8]
  }
}

const key = (s:string) => s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'')
const credited = (artist:string) => /^(?:the)?flyingluttenbachers$/.test(key(artist))

export function pressings(links:Link[], groups:Group[], pages:ReturnType<typeof cache>){
  const rows:(Link & Missing)[] = []
  for(const [slug, edition] of Object.entries(editions)){
    const page = band+slug
    const {label, listed, positions, spelling} = edition
    if(!links.some(link=>link.page===page && link.url===label))continue
    const source = pages.get(page)
    const alt = pages.get(label)
    if(!source || !('tracks' in source) || !alt || !('tracks' in alt) || alt.listed!==listed)continue
    const missing = groups.find(group=>group.url===page)?.unavailable ?? []
    for(const {position, artist, title} of missing){
      if(!positions.includes(position) || !credited(artist))continue
      if(!source.unavailable?.some(t=>t.position===position && t.artist===artist && t.title===title))continue
      const track = alt.tracks.find(t=>t.position===(listed===1 ? 1 : position))
      if(!track || !credited(track.artist || alt.artist))continue
      const url = track.url
      if(!url.startsWith(new URL(label).origin+'/track/') || !/^https:\/\/[a-z0-9-]+\.bandcamp\.com\/track\/[\w-]+$/.test(url))continue
      if(listed===1 && url!==label)continue
      let name = track.title.replace(/^(?:The )?Flying Luttenbachers\s+[-–—]\s+/i,'')
      if(slug==='revenge')name = name.replace(/\s*\(remastered\)$/i,'')
      const pair = spelling?.[position]
      if(key(name)!==key(title) && !(pair && title===pair[0] && key(name)===key(pair[1])))continue
      if(rows.some(row=>row.url===url || (row.page===page && row.position===position)))continue
      rows.push({page,position,artist,title,url})
    }
  }
  return rows
}

if(import.meta.main){
  const links:Link[] = JSON.parse(readFileSync('tmp/world-label-666.json','utf8'))
  const groups:Group[] = JSON.parse(readFileSync('tmp/world-666.json','utf8'))
  const pages = cache()
  const rows = pressings(links, groups, pages)
  for(const {page,url} of links){
    const alt = pages.get(url)
    console.log(url, alt && 'tracks' in alt ? rows.filter(row=>row.page===page).length+' matched' : 'no cached release')
  }
  if(!rows.length)throw Error('No playable edition matches in cache. Output left unchanged.')
  writeFileSync('src/data/world-pressings.json', JSON.stringify(rows,null,2)+'\n')
  console.log('Saved', rows.length, 'playable edition matches')
}
