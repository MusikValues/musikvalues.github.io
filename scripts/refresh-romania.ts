import {execFile} from 'node:child_process'
import {readFile} from 'node:fs/promises'
import {promisify} from 'node:util'

const run=promisify(execFile)
const services=['bandcamp','soundcloud','youtube']
let running=false
const attempts=new Map<string,number>()
export function due(checked:string,attempt:number,now:number){
  return now-(Date.parse(checked)||0)>=6*60*60*1000 && now-attempt>=60*60*1000
}

export async function refreshRomania(mode:'dev'|'scheduled'|'manual'='manual'){
  if(running)return
  running=true
  try{
    await Promise.all(services.map(async service=>{
      try{
        const file='src/data/romania-'+service+'.json'
        const now=Date.now()
        if(mode==='dev'){
          const {checked}=JSON.parse(await readFile(file,'utf8'))
          if(!due(checked,attempts.get(service)??0,now))return
        }
        attempts.set(service,now)
        // Each run reads the latest snapshots from disk, even in a long-lived dev server.
        const args=['scripts/romania-'+service+'.ts']
        if(mode!=='manual'&&service==='bandcamp')args.push('--rotate')
        const {stdout,stderr}=await run(process.execPath,args,{timeout:12*60*1000,windowsHide:true})
        if(stderr)console.warn(stderr.trim())
        if(stdout)console.log(stdout.trim())
        if(service==='bandcamp'&&!stderr.includes('Bandcamp checks paused')){
          const archive=await run(process.execPath,['scripts/romania-archive.ts','--scheduled'],{timeout:8*60*1000,windowsHide:true})
          if(archive.stdout)console.log(archive.stdout.trim())
          if(archive.stderr)console.warn(archive.stderr.trim())
          if(mode==='scheduled'&&!archive.stdout.includes('paused')){
            const world=await run(process.execPath,['scripts/world-refresh.ts'],{timeout:3*60*1000,windowsHide:true})
            if(world.stdout)console.log(world.stdout.trim())
            if(world.stderr)console.warn(world.stderr.trim())
          }
        }
      }catch(error){
        console.warn('Romania – keeping the previous '+service+' snapshot.',String(error).slice(0,320))
      }
    }))
  }finally{running=false}
}
if(import.meta.main)await refreshRomania(process.argv.includes('--scheduled')?'scheduled':'manual')
