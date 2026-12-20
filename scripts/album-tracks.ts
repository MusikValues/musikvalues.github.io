import {readFileSync,appendFileSync,existsSync,mkdirSync} from 'node:fs'
import {setTimeout as pause} from 'node:timers/promises'
import {links} from '../src/lib/catalog.ts'
import recordings from '../src/data/recordings.json' with {type:'json'}
import sessions from '../src/data/picks-sessions.json' with {type:'json'}
import {articleImage} from './resource-images.ts'
const file='tmp/music-album-tracks.jsonl'
export type Track={title:string;url:string;duration:number;artist?:string}
export type Album={tracks:Track[];image?:string;artist?:string}
export function extractAlbum(html:string,source:string):Album|undefined{
  const data=html.match(/data-tralbum="([^"]+)"/)?.[1]
  if(!data)return
  const {trackinfo,artist}=JSON.parse(data.replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&amp;','&'))
  const tracks:Track[]=[]
  for(const t of trackinfo??[]){
    if(!t.file||!t.title||!/^\/track\/[\w-]+$/.test(t.title_link)||!t.duration)continue
    tracks.push({title:t.title,url:new URL(t.title_link,source).href,duration:Math.round(t.duration),artist:t.artist})
  }
  return {artist,image:articleImage(html,source),tracks}
}
export function albums(){
  const seen=new Map<string,Album>()
  if(existsSync(file))for(const line of readFileSync(file,'utf8').trim().split('\n')){
    if(line){const [url,items]=JSON.parse(line);seen.set(url,items)}
  }
  return seen
}
async function main(){
  const seen=albums()
  mkdirSync('tmp',{recursive:true})
  const todo=new Set<string>()
  for(const url of [...recordings.map(row=>row[3]),...sessions.map(([id])=>links.find(l=>l.id===id)?.url)]){
    if(url&&/^https:\/\/[a-z\d-]+\.bandcamp\.com\/album\/[\w-]+$/.test(url)&&!seen.has(url))todo.add(url)
  }
  let errors=0,count=0
  const queue=Array.from(todo)
  async function work(){
    while(queue.length&&errors<10){
      const url=queue.shift()!
      try{
        const r=await fetch(url,{headers:{'User-Agent':'MusikValues/0.1 (public album track references)'},redirect:'manual',signal:AbortSignal.timeout(14000)})
        if([403,429].includes(r.status)){queue.length=0;console.warn('Stopped on HTTP',r.status);await r.body?.cancel();return}
        if(!r.ok)throw Error('HTTP '+r.status)
        const album=extractAlbum(await r.text(),url)
        if(!album)throw Error('Missing track metadata')
        appendFileSync(file,JSON.stringify([url,album])+'\n')
        count++
      }catch(error){if(++errors<4)console.warn(url,String(error))}
      await pause(1800)
    }
  }
  await work()
  console.log(count,'checked,',errors,'failed')
}
if(import.meta.main)await main()
