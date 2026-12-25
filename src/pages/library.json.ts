import {genres,familyOf,links,topicNames} from '../lib/catalog'
import {genrePath,path} from '../lib/path'
import {crews,scenes,cities,artists} from '../lib/romania'
import {focusFor,suggestedStyles} from '../lib/guides'
import {indexEntries,groups} from '../lib/genre-index'
import {thumbnail} from '../lib/thumbnails'
import {listeningIndex} from '../lib/music'
import {countries} from '../lib/countries'
import {market} from '../lib/market'
import {toolLibrary} from '../lib/free-tools'
import {collectionLibrary} from '../lib/collections'
import {evidenceLibrary} from '../lib/style-sources'
import {instrumentLibrary} from '../lib/listening'
import {directorySections} from '../lib/directory-sections'
import type {APIRoute} from 'astro'
export const GET:APIRoute = () => Response.json([
  ...directorySections.map(s=>({...s,url:path(s.id+'/')})),
  ...toolLibrary,
  ...collectionLibrary,
  ...evidenceLibrary,
  ...instrumentLibrary,
  {id:'market',title:'Market',source:'Music directory',url:path('market/'),marketCountry:'*',text:'Buy sell second-hand gear hire rental recording studios rehearsal rooms and venues'},
  ...market.map(m=>({id:m.id,title:m.name,source:'Market · '+m.categoryName+' · '+m.location,url:m.url,marketCountry:m.country,destinations:m.countries,unchecked:m.audit?.status==='index'||undefined,text:m.kindName+' '+m.description,preview:thumbnail(m)})),
  {id:'soundnews',title:'SoundNews',source:'Sound science',url:path('soundnews/'),text:'Discoveries in acoustics, audio technology, psychoacoustics, hearing, music cognition, research and preprints'},
  ...countries.filter(c=>c.code!=='RO').map(c=>({id:'country-'+c.code.toLowerCase(),title:c.name,source:'Local scenes',url:path(c.route),text:c.profiles.map(p=>p.name).join(' ')})),
  {id:'country-romania',title:'Romania',source:'Underground scenes',url:path('romania/'),text:[...cities,...Object.values(scenes),...artists,...crews.map(c=>c.name+' '+c.text)].join(' ')},
  ...genres.map(g=>({id:'style-'+g.id,title:g.name,source:g.id===familyOf(g.id).id?'Genre':familyOf(g.id).name+' / Subgenre',url:genrePath(g.id),text:[...g.aliases,focusFor(g.id).artist,focusFor(g.id).focus].join(' '),listen:listeningIndex(g.id)})),
  ...indexEntries.map(g=>({id:'style-'+g.id,title:g.name,url:genrePath(g.id),source:groups[g.family]+' / Index entry',text:[g.label,g.actName,g.albumName,...g.region??[]].join(' '),listen:listeningIndex(g.id)})),
  ...links.map(l=>({styles:suggestedStyles(l),id:l.id,title:l.title,url:l.url,source:l.source,preview:thumbnail(l),text:[l.note,...l.topics.map(t=>topicNames[t]),...suggestedStyles(l)].join(' ')}))
])
