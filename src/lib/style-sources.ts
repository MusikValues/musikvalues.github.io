import {createHash} from 'node:crypto'
import electronic from '../data/style-evidence-electronic.json' with {type:'json'}
import bands from '../data/style-evidence-bands.json' with {type:'json'}
import traditions from '../data/style-evidence-traditions.json' with {type:'json'}
import groups from '../data/style-evidence-groups.json' with {type:'json'}
import tekno from '../data/style-evidence-tekno.json' with {type:'json'}
import dungeon from '../data/style-evidence-dungeon.json' with {type:'json'}
import synth from '../data/style-evidence-synth.json' with {type:'json'}
import ensemble from '../data/style-evidence-ensemble.json' with {type:'json'}
import waveElectronic from '../data/style-evidence-wave-electronic.json' with {type:'json'}
import waveEnsemble from '../data/style-evidence-wave-ensemble.json' with {type:'json'}
import stage from '../data/style-evidence-wave-stage.json' with {type:'json'}
import threads from '../data/style-evidence-wave-threads.json' with {type:'json'}
import acoustic from '../data/style-evidence-round-acoustic.json' with {type:'json'}
import rock from '../data/style-evidence-round-rock.json' with {type:'json'}
import dance from '../data/style-evidence-round-dance.json' with {type:'json'}
import lessons from '../data/style-evidence-round-lessons.json' with {type:'json'}
import global from '../data/style-evidence-round-global.json' with {type:'json'}
import hiphop from '../data/style-evidence-round-hiphop.json' with {type:'json'}
import pop from '../data/style-evidence-round-pop.json' with {type:'json'}
import next_spatial from '../data/style-evidence-next-spatial.json' with {type:'json'}
import next_ensembles from '../data/style-evidence-next-ensembles.json' with {type:'json'}
import next_electronic from '../data/style-evidence-next-electronic.json' with {type:'json'}
import next_acoustic from '../data/style-evidence-next-acoustic.json' with {type:'json'}
import next_bands from '../data/style-evidence-next-bands.json' with {type:'json'}
import next_studies from '../data/style-evidence-next-studies.json' with {type:'json'}
import next_threads from '../data/style-evidence-next-threads.json' with {type:'json'}
import next_african from '../data/style-evidence-next-african.json' with {type:'json'}
import next_pop from '../data/style-evidence-next-pop.json' with {type:'json'}
import next_latin from '../data/style-evidence-next-latin.json' with {type:'json'}
import tideBands from '../data/style-evidence-tide-bands.json' with {type:'json'}
import tideElectronic from '../data/style-evidence-tide-electronic.json' with {type:'json'}
import tideWorld from '../data/style-evidence-tide-world.json' with {type:'json'}
import tideTalk from '../data/style-evidence-tide-talk.json' with {type:'json'}
import tideRecords from '../data/style-evidence-tide-records.json' with {type:'json'}
import tideExtra from '../data/style-evidence-tide-extra.json' with {type:'json'}
import tidePapers from '../data/style-evidence-tide-papers.json' with {type:'json'}
import tideBeats from '../data/style-evidence-tide-beats.json' with {type:'json'}
import tideDictionary from '../data/style-evidence-tide-dictionary.json' with {type:'json'}
import rigPlugins from '../data/style-evidence-rig-plugins.json' with {type:'json'}
import rigStage from '../data/style-evidence-rig-stage.json' with {type:'json'}
import rigSessions from '../data/style-evidence-rig-sessions.json' with {type:'json'}
import rigRecords from '../data/style-evidence-rig-records.json' with {type:'json'}
import rigCommunities from '../data/style-evidence-rig-communities.json' with {type:'json'}
import orbitGear from '../data/style-evidence-orbit-gear.json' with {type:'json'}
import orbitLive from '../data/style-evidence-orbit-live.json' with {type:'json'}
import orbitRock from '../data/style-evidence-orbit-rock.json' with {type:'json'}
import orbitElectronic from '../data/style-evidence-orbit-electronic.json' with {type:'json'}
import orbitStudio from '../data/style-evidence-orbit-studio.json' with {type:'json'}
import orbitPa from '../data/style-evidence-orbit-pa.json' with {type:'json'}
import orbitScholar from '../data/style-evidence-orbit-scholar.json' with {type:'json'}
import relayPlugins from '../data/style-evidence-relay-plugins.json' with {type:'json'}
import relayRecords from '../data/style-evidence-relay-records.json' with {type:'json'}
import relayScholar from '../data/style-evidence-relay-scholar.json' with {type:'json'}
import relaySignal from '../data/style-evidence-relay-signal.json' with {type:'json'}
import relayWorld from '../data/style-evidence-relay-world.json' with {type:'json'}
import relayBands from '../data/style-evidence-relay-bands.json' with {type:'json'}
import relayExtras from '../data/style-evidence-relay-extras.json' with {type:'json'}
import relayCredits from '../data/style-evidence-relay-credits.json' with {type:'json'}
import relayStage from '../data/style-evidence-relay-stage.json' with {type:'json'}
import relayMore from '../data/style-evidence-relay-more.json' with {type:'json'}
import relayScenes from '../data/style-evidence-relay-scenes.json' with {type:'json'}
import relayResearch from '../data/style-evidence-relay-research.json' with {type:'json'}
import relayElectronic from '../data/style-evidence-relay-electronic.json' with {type:'json'}
import pulseStudio from '../data/style-evidence-pulse-studio.json' with {type:'json'}
import pulseBands from '../data/style-evidence-pulse-bands.json' with {type:'json'}
import pulseElectronic from '../data/style-evidence-pulse-electronic.json' with {type:'json'}
import pulseStudies from '../data/style-evidence-pulse-studies.json' with {type:'json'}
import instrumentProfiles from '../data/style-instruments.json' with {type:'json'}
import shared from '../data/style-shared.json' with {type:'json'}
import studies from '../data/style-evidence-round-studies.json' with {type:'json'}
import local from '../data/style-evidence-round-local.json' with {type:'json'}
import credits from '../data/style-credits.json' with {type:'json'}
import youtube from '../data/style-youtube-credits.json' with {type:'json'}
import pointers from '../data/style-sections.json' with {type:'json'}
import articles from '../data/style-article-sections.json' with {type:'json'}
import practice from '../data/style-practice.json' with {type:'json'}
import {styleProfile,indexEntries} from './genre-index.ts'
import {topicNames,type Resource} from './catalog.ts'

const batches=[electronic,bands,traditions,groups,tekno,dungeon,synth,ensemble,waveElectronic,waveEnsemble,stage,threads,
  acoustic,rock,dance,lessons,global,hiphop,pop,studies,local,
  next_spatial,next_ensembles,next_electronic,next_acoustic,next_bands,next_studies,next_threads,next_african,next_pop,next_latin,
  tideBands,tideElectronic,tideWorld,tideTalk,tideRecords,tideExtra,tidePapers,tideBeats,tideDictionary,
  rigPlugins,rigStage,rigSessions,rigRecords,rigCommunities,
  orbitGear,orbitLive,orbitRock,orbitElectronic,orbitStudio,orbitPa,orbitScholar,
  relayPlugins,relayRecords,relayScholar,relaySignal,relayWorld,relayBands,relayExtras,relayCredits,relayStage,relayMore,
  relayScenes,relayResearch,relayElectronic,pulseStudio,pulseBands,pulseElectronic,pulseStudies]
const dedicated=batches.flat().map(({genre,...r})=>({...r,genres:[genre]}))
// Some references cover multiple named styles. Keep one bookmark and one URL check.
const byAddress=new Map(dedicated.map(r=>[r.url,r]))
const contextualNotes=new Map<string,string>()
for(const {genre,url,note} of shared){
  const record=byAddress.get(url)
  if(!record||record.genres.includes(genre))throw Error('Invalid shared source '+genre+' '+url)
  record.genres.push(genre)
  if(note)contextualNotes.set(genre+'|'+url,note)
}
export function sourceForStyle(item:Resource,genre:string){
  const note=contextualNotes.get(genre+'|'+item.url)
  return note ? {...item,note} : item
}
export const editorial:Resource[]=[...dedicated,...credits,...youtube].map(r=>({
  ...r,id:'evidence-'+createHash('sha256').update(r.url).digest('hex').slice(0,20)
}))
// Keep the evidence for the instrument next to the software or wiring example.
const originals=new Map([
  ['gaana','https://www.chennaifirst.in/2018/06/22/22-12/'],
  ['benga','https://nation.africa/kenya/life-and-style/lifestyle/from-nyatiti-to-ipod-retracing-the-benga-rhythm--578472'],
  ['mento','https://www.worldareggae.com/interviews/interview-with-dr-carl-malcolm-one-of-the-founding-fathers-of-jamaican-music/'],
  ['mchiriku','https://recyclart.be/uploads/fichiers/evenements/bio-jagwa-music.pdf#page=2']
])
export const instrumentHistory=new Map([...relayPlugins,...pulseStudio].flatMap(({genre,topics,url})=>{
  if(!originals.has(genre)||!topics.includes('vst')&&!(genre==='gaana'&&topics.includes('cables')))return []
  const original=editorial.find(s=>s.url===originals.get(genre)&&s.genres.includes(genre))
  if(!original)throw Error('Missing instrument history for '+genre)
  return [[url,original] as const]
}))
export const evidenceLibrary=editorial.map(({genres,topics,note,...r})=>({
  ...r,styles:genres,text:[note,...topics.map(t=>topicNames[t]),...genres].join(' ')
}))

type Pointer=[heading:string,keyword:string,context:'guide'|'history']
export interface Direction {title:string;url:string;source:string;keyword:string}
const byGenre=new Map(indexEntries.map(g=>[g.id,g]))
const byPair=new Map<string,Direction>()
type Practice=[string,Record<string,[string,string]>,Record<string,[string,string]>]
const extended=new Map((practice as Practice[]).map(([id,extra,projects])=>[id,{extra,projects}]))
export function projectFor(id:string,topic:string){return extended.get(id)?.projects[topic]}
export const profileSources: {title:string;url:string;area:string}[]=[]
for(const [id,slug,sections] of pointers as [string,string,Record<string,Pointer>][]){
  const entry=byGenre.get(id)
  const base=entry&&styleProfile(entry)
  if(!entry||!base||base.split('/').at(-1)!==slug)throw Error('Stale profile '+id)
  profileSources.push({title:entry.name+' · Melodigging',url:base,area:'Style profiles'})
  const directions={...sections}
  for(const [topic,[title,keyword]] of Object.entries(extended.get(id)?.extra??{})){
    directions[topic]??=[title,keyword,'guide']
  }
  for(const [topic,[title,keyword,context]] of Object.entries(directions)){
    if(!title||!Object.hasOwn(topicNames,topic))throw Error('Bad profile section '+id+'/'+topic)
    const source='Melodigging · '+(context==='guide'?'Track guide':'History')
    // Encode the fragment delimiter as well as URI punctuation in a heading.
    const url=base+'#:~:text='+encodeURIComponent(title).replaceAll('-','%2D')
    byPair.set(id+'/'+topic,{title,url,keyword,source})
  }
}
type ArticlePointer=[heading:string,keyword:string,anchor:string]
const seenProfiles=new Set(profileSources.map(r=>r.url))
for(const [id] of instrumentProfiles as [string,string,unknown[]][]){
  const entry=byGenre.get(id)!
  const url=styleProfile(entry)!
  if(!seenProfiles.has(url)){
    profileSources.push({title:entry.name+' · Melodigging',url,area:'Style profiles'})
    seenProfiles.add(url)
  }
}
for(const [id,sections] of articles as [string,Record<string,ArticlePointer>][]){
  const entry=byGenre.get(id)
  if(!entry)throw Error('Missing genre '+id)
  for(const [topic,[title,keyword,anchor]] of Object.entries(sections)){
    const key=id+'/'+topic
    const base=anchor ? entry.wiki&&'https://en.wikipedia.org/wiki/'+entry.wiki : styleProfile(entry)
    if(!base||!title||!keyword||byPair.has(key)||!Object.hasOwn(topicNames,topic))throw Error('Invalid reading pointer '+key)
    if(!seenProfiles.has(base)){
      profileSources.push({title:entry.name+(anchor?' · Wikipedia':' · Melodigging'),url:base,area:'Style profiles'})
      seenProfiles.add(base)
    }
    const url=anchor?base+'#'+encodeURIComponent(anchor):base+'#:~:text='+encodeURIComponent(title).replaceAll('-','%2D')
    byPair.set(key,{title,keyword,url,source:anchor?'Wikipedia · Genre article':'Melodigging · History'})
  }
}
export function directionFor(id:string,topic:string){return byPair.get(id+'/'+topic)}
