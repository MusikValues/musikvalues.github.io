export const publicSite='https://musikvalues.github.io/'

interface PageMeta {
  title:string
  description?:string
  pathname:string
  site?:URL
  base?:string
  images:Record<string,{file:string;alt:string}>
  recording?:{artist:string;title?:string}
}

// Give the section indexes distinct search snippets even when the page only supplies an H1.
const sections:Record<string,[string,string]>={
  'genres/':['Music genres and subgenres','Browse the A–Z index or follow a genre family. Open a style to find recordings, production techniques, research and discussions.'],
  'scenes/':['Local music scenes by country','Choose a country or territory to explore its music. Filter local scenes by genre and follow artists, recordings and archives.'],
  'studio/':['Recording, production and mixing','Follow a track from rehearsal to mastering with guides to performance, composition, sound design, recording and mixing.'],
  'diy/':['DIY synths, plugins and sound systems','Find speaker cabinet plans, synthesizer build guides, audio plugin tutorials and wiring diagrams from the people who made them.'],
  'research/':['Music research and archives','Explore music studies, field recordings, archives and innovations in instrument design. Follow the links to the original research.'],
  'research/styles/':['Music research by genre','Find studies and discoveries by musical style, from the timing of a performance to the design of an instrument. Open each topic to read its sources.'],
  'communities/':['Music forums and communities','Find specialist forums and groups where musicians, producers and engineers share techniques and discuss their work.'],
  'latest/':['Latest music news','Read headlines from music publications and research feeds. Filter by topic, search for a scene or check when a source last updated.'],
  'listen/underground/':['Underground music by genre','Listen to independent artists and small labels across genres. Search by artist or recording and explore the local scenes behind the music.'],
  'listen/commercial/':['Commercial music by genre','Browse major artists and crossover releases by musical style. Search for a recording or compare it with underground selections.'],
  'listen/repertoire/':['Traditional music and historical recordings','Explore repertoire by genre, from field recordings and historical performances to the origins of local scenes.'],
  'saved/':['Saved resources','Return to the recordings, links and music resources you saved in this browser.']
}

function genreSummary(name:string,recording:PageMeta['recording']){
  if(recording?.title){
    const text='Explore '+name+' through “'+recording.title+'” by '+recording.artist+'. Find music credits, research and related styles.'
    if(text.length<=165)return text
  }
  return 'Explore '+name+' through listening selections, music credits and research. Follow the sources and compare related styles.'
}

export function pageMeta({pathname,site,base='/',images,title,description,recording}:PageMeta){
  const root=new URL(base,site??publicSite)
  if(!root.pathname.endsWith('/'))root.pathname+='/'
  // Filter state and campaign tags belong to the same static page.
  const path=pathname.split(/[?#]/)[0]
  const local=path.startsWith(root.pathname)?path.slice(root.pathname.length):path
  const slug=local.replace(/^\/+|index\.html$/g,'').replace(/\/+$/,'')
  const route=slug?slug+'/':''
  const canonical=new URL(route,root).href
  const family=route.split('/')[0]+'/'
  const card=images[route]??images[family]??images['']??{file:'social/cover.jpg',alt:'Musik Values independent music directory'}
  const image=new URL(card.file,root).href
  const genre=family==='genres/'&&route!==family
  const section=sections[route]
  const heading=section?.[0]??(genre?title+' · Music guide':title)
  const pageTitle=route?heading+' — Musik Values':'Musik Values — Independent music directory'
  const summary=recording?genreSummary(title,recording):section?.[1]??description??'Explore music by genre and country with Musik Values.'
  const indexable=route!=='saved/'
  const parent=route==='romania/'?'scenes/':family
  const trail=route?[['Musik Values',root.href]]:[]
  if(parent!==route&&sections[parent])trail.push([sections[parent][0],new URL(parent,root).href])
  if(route)trail.push([title,canonical])
  const website={'@type':'WebSite','@id':root.href+'#website',url:root.href,name:'Musik Values',inLanguage:'en'}
  const page={
    '@type':route==='contact/'?'ContactPage':route&&route!=='donations/'?'CollectionPage':'WebPage',
    '@id':canonical+'#webpage',url:canonical,name:pageTitle,description:summary,inLanguage:'en',
    isAccessibleForFree:true,isPartOf:{'@id':website['@id']},image,
    ...(trail.length?{breadcrumb:{'@type':'BreadcrumbList',itemListElement:trail.map(([name,item],i)=>({
      '@type':'ListItem',position:i+1,name,item
    }))}}:{})
  }
  // An artist or track title can contain markup, including a literal closing script tag.
  const jsonLd=indexable?JSON.stringify({'@context':'https://schema.org','@graph':[website,page]}).replaceAll('<','\\u003c'):undefined
  return {canonical,pageTitle,summary,image,alt:card.alt,indexable,jsonLd}
}
