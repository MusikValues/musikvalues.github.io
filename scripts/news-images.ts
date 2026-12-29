import {setTimeout as pause} from 'node:timers/promises'
import {feeds} from '../src/lib/feeds.ts'
import type {Snapshot,Headline} from './feeds.ts'
import {inspect} from './resource-images.ts'

// Only open articles on the configured publisher's own HTTPS origin.
// Feeds and images remain independent: an unavailable preview cannot drop a story.
export async function newsImages(snapshot:Snapshot,previous:Snapshot,limit=3,lookup=inspect){
  const cached=new Map(previous.channels.flatMap(c=>c.items.map(i=>[i.url,i.image] as const)))
  const jobs=new Map<string,Headline[]>()
  for(const channel of snapshot.channels){
    const feed=feeds.find(f=>f.source===channel.source)
    if(!feed || channel.success!==channel.checked)continue
    const origin=new URL(feed.url).origin
    const items=jobs.get(origin)??[]
    for(const story of channel.items){
      if(story.image)continue
      const saved=cached.get(story.url)
      if(saved){story.image=saved;continue}
      if(items.length>=limit || !story.url.startsWith(origin+'/')) continue
      if(['research','community'].includes(feed.desk)||origin==='https://forum.juce.com'||origin==='https://www.audiosciencereview.com')continue
      items.push(story)
    }
    if(items.length)jobs.set(origin,items)
  }
  const queue=[...jobs]
  const worker=async()=>{
    while(queue.length){
      const [origin,items]=queue.shift()!
      const allow=(url:URL)=>url.protocol==='https:' && url.origin===origin && !url.username && !url.password
      for(const [index,story] of items.entries()){
        if(index>0)await pause(600)
        try {
          const image=await lookup(new URL(story.url),AbortSignal.timeout(4500),allow)
          if(image)story.image=image
        }catch{ /* The publisher icon will be used. */ }
      }
    }
  }
  await Promise.all(Array.from({length:7},worker))
}
