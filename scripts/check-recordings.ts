// Optional link health check. Query public oEmbed metadata, never a media stream.
import {readFileSync,appendFileSync,existsSync,mkdirSync} from 'node:fs'
import {setTimeout as pause} from 'node:timers/promises'
import {fullIndex} from '../src/lib/genre-index.ts'
import {musicFor} from '../src/lib/music.ts'
const file='tmp/music-availability.jsonl'
async function main(){
  const seen=new Set<string>()
  if(existsSync(file)&&!process.argv.includes('--refresh'))for(const line of readFileSync(file,'utf8').trim().split('\n')){
    if(line)seen.add(JSON.parse(line)[0])
  }
  const pending=new Set<string>()
  const add=(id?:string|null)=>{if(id&&/^[-\w]{11}$/.test(id)&&!seen.has(id))pending.add(id)}
  for(const g of fullIndex)for(const p of Object.values(musicFor(g.id)).flat()){
    if(p.direct?.url.startsWith('https://www.youtube.com/watch?'))add(new URL(p.direct.url).searchParams.get('v'))
  }
  const max=Number(process.argv.find(arg=>arg.startsWith('--limit='))?.split('=')[1]||30)
  const queue=Array.from(pending).slice(0,max)
  mkdirSync('tmp',{recursive:true})
  let errors=0,count=0,unavailable=0
  async function work(){
    while(queue.length&&errors<5){
      const id=queue.shift()!
      try{
        const url='https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)
        const r=await fetch(url,{signal:AbortSignal.timeout(9000),credentials:'omit',redirect:'manual'})
        if([302,429].includes(r.status)){queue.length=0;console.warn('Stopped on HTTP',r.status);await r.body?.cancel();return}
        if(r.ok){
          const {title,author_name}=await r.json()
          if(!title||!author_name)throw Error('Missing credit')
          appendFileSync(file,JSON.stringify([id,200,title,author_name])+'\n')
          count++
        }else{
          await r.body?.cancel()
          if(![401,403,404].includes(r.status))throw Error('HTTP '+r.status)
          unavailable++
          appendFileSync(file,JSON.stringify([id,r.status])+'\n')
          if(!count&&unavailable>=4)queue.length=0
        }
      }catch(error){if(++errors<4)console.warn(id,String(error))}
      await pause(450)
    }
  }
  await Promise.all([work(),work()])
  console.log(count,'checked,',unavailable,'restricted or missing,',errors,'failed')
}
if(import.meta.main)await main()
