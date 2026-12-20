// Read-only triage across all teams' source files. Only this report is regenerated.
import {writeFileSync} from 'node:fs'
import {artists,crews,recordings,profiles,scenes,teknoArtists} from '../src/lib/romania.ts'
import {sources} from './romania-discography.ts'
import archive from '../src/data/romania-discography.json' with {type:'json'}
import creditAudit from '../src/data/romania-credit-audit.json' with {type:'json'}
import labels from '../src/data/romania-shared.json' with {type:'json'}
import identities from '../src/data/romania-label-identities.json' with {type:'json'}
import {platform} from '../src/lib/music.ts'
import {recordingKey} from '../src/lib/recording-dates.ts'
import {recordingVersion} from '../src/lib/romania-versions.ts'
import {releaseReviews,reviewedReleases,otherReviews} from '../src/lib/romania-reviews.ts'

const rows=recordings
const link=(text:string,url:string)=>'['+text.replace(/[[\]|]/g,'')+']('+url.replaceAll(')','%29')+')'
const local=(s:string)=>'http://127.0.0.1:4386/romania/?'+s+'#recordings'
const az=(a:string,b:string)=>a.localeCompare(b,'ro')
const directory=Object.entries(archive.profiles)
const team=Object.entries(scenes).map(([id,label])=>{
  const tracks=rows.filter(r=>r.scene===id)
  const names=[...new Set(tracks.flatMap(r=>r.people))].sort(az)
  const sparse=names.filter(name=>tracks.filter(t=>t.people.includes(name)).length===1)
  const pages=directory.map(([,p])=>p).filter(p=>p.scene===id)
  const total=pages.reduce((n,p)=>n+p.total,0)
  const pending=pages.reduce((n,p)=>n+p.pending.length,0)
  const review=pages.reduce((n,p)=>n+p.unlinked.filter(u=>!reviewedReleases.has(u)).length,0)
  return {id,label,names,sparse,tracks,total,pending,review,profiles:pages.length}
})
const outstanding=directory.filter(([,p])=>p.pending.length).sort(([,a],[,b])=>Number(b.scene==='tekno')-Number(a.scene==='tekno')||az(a.artist,b.artist))
const partial=directory.filter(([,p])=>p.unlinked.length)
const listed=new Set(Object.keys(archive.listings??{}))
const catalogs=[...sources()]
const undiscovered=catalogs.filter(([host])=>!listed.has(host))
const shared=catalogs.filter(([host])=>listed.has(host)&&!Object.hasOwn(archive.profiles,host))
const labelPages=new Map(labels.pages.map(p=>[p.host,p]))
const reviewed=labels.pages.reduce((n,p)=>n+p.checked,0)
const pendingLabels=shared.filter(([host])=>!labelPages.has(host))
const unchecked=outstanding.reduce((t,[,p])=>t+p.pending.length,0)
const absent=profiles.filter(p=>!artists.includes(p.artist)&&!crews.some(c=>c.profile===p.profile||c.source===p.profile))
const invalid=rows.filter(r=>!r.style||!scenes[r.scene]||!r.date||!platform(r.url))
const total=directory.reduce((sum,[,p])=>sum+p.total,0)
const playback=new Set(rows.flatMap(r=>[r.url,...r.alternates??[]]))
const versions=new Set(rows.map(recordingKey))
const labelVersions=new Set(labels.additions.map(r=>recordingKey(recordingVersion(r))))
const missingLabelVersions=[...labelVersions].filter(key=>!versions.has(key))
const merged=archive.additions.filter(r=>!playback.has(r.url))
const missing=merged.filter(r=>!versions.has(recordingKey(recordingVersion(r))))
const scheduled=Object.entries(archive.upcoming??{}).sort((a,b)=>a[1].localeCompare(b[1]))
const packs=Object.entries(archive.packs??{})
const blocked=Object.entries(archive.unavailable??{}).filter(([url])=>!reviewedReleases.has(url))
const excluded=new Map(Object.entries(archive.excluded??{}))
const withoutStream=[...reviewedReleases.values()].flatMap(r=>r.missing??[])
const byReason=(reason:string)=>[...excluded].flatMap(([url,items])=>items
  .filter(t=>t.reason===reason&&!reviewedReleases.has(url)).map(t=>({...t,release:url})))
const credits=byReason('credit'),formats=byReason('format'),guests=byReason('guest')
const summary=[
  '# Romania · catalog work queue','',
  'Run `pnpm tasks:romania` after a data merge. The report reads local snapshots. It does not contact the platforms or start agents. See [the contributor guide](AGENTS.md) for ownership.','',
  '## Integration and verification','',
  '- '+rows.length+' dated recordings, '+new Set(rows.map(r=>r.genre)).size+' styles and '+teknoArtists.length+' tekno artists and collaborators.',
  '- '+(rows.length-new Set(rows.map(r=>r.url)).size)+' repeated URLs, '+(rows.length-new Set(rows.map(recordingKey)).size)+' repeated artist and title keys, '+invalid.length+' rows missing required data.',
  '- '+(total-unchecked)+' of '+total+' releases checked on '+directory.length+' matched Bandcamp artist pages. A checked release can have missing, private or uncredited tracks.',
  '- '+labelPages.size+' of '+shared.length+' shared pages reviewed separately, covering '+reviewed+' releases. Unchecked profiles: '+(undiscovered.length+pendingLabels.length)+'. Profiles without an artist credit or crew entry: '+absent.length+'.','',
  'Across all services the directory contains '+playback.size+' distinct playback links. Of '+archive.additions.length+' artist discography links, '+
    (archive.additions.length-merged.length)+' appear directly and '+(merged.length-missing.length)+' match an existing version by credit and title. '+
    missing.length+' have no matching recording.','',
  ...missing.map(r=>'- '+link(r.artist+' — '+r.title,r.url)),
  '## Scene research','',
  'Use one owner for each active scene. A single credit flags a starting point for research. Some artists have only released one track. Guest credits may refer to artists outside Romania.','',
  '| Scene | Artist credits | Styles | Recordings | With one credit | Bandcamp profiles | Releases checked | Need track review |',
  '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
  ...team.map(t=>'| '+link(t.label,local('scene='+t.id))+' | '+t.names.length+' | '+new Set(t.tracks.map(r=>r.genre)).size+' | '+t.tracks.length+' | '+t.sparse.length+' | '+t.profiles+' | '+(t.total-t.pending)+' / '+t.total+' | '+t.review+' |'),'',
  '## SoundCloud and artist identity review','',
  'Check whether '+link('Golemtek','https://soundcloud.com/golemtek200')+' and '+link('GolemTek_23','https://soundcloud.com/user-950830226')+' are the same act before merging their credits. Their public handles and releases differ.','',
  ...(absent.length?absent.map(p=>'- '+link(p.artist,p.profile)+' · '+link('Scene reference',p.source)):['Every reviewed profile has a matching artist credit or crew entry.']),'',
  '## Bandcamp backfill','',
  ...(!unchecked?['All matched artist pages in this snapshot have been checked. Future-dated releases remain off the listening page until release.','']:[]),
  'Run `pnpm archive:romania` for the next batch. Artist pages with a different label or project name require a separate identity check. Prefer the artist’s own release information.','',
  ...team.filter(t=>t.pending).flatMap(t=>['### '+t.label+' · '+t.pending+' releases pending','',
    ...outstanding.filter(([,p])=>p.scene===t.id).map(([host,p])=>'- '+link(p.artist,host+'/music')+' · '+p.pending.length+' of '+p.total+' releases pending'),'']),
  ...undiscovered.map(([host,a])=>'- '+link(a[0].artist,host+'/music')+' · Check profile and catalog ownership'),'',
  '## Shared labels and projects','',
  labels.additions.length+' reviewed links correspond to '+labelVersions.size+' versions, including overlaps with artist catalogs. '+missingLabelVersions.length+' of these versions are missing from the timeline.','',
  'Check the supporting sources for [label identities](src/data/romania-label-identities.json), [minimal and house](src/data/romania-label-minimal.json), [bass music](src/data/romania-label-bass.json), [regional projects](src/data/romania-label-regional.json) and [other artists](src/data/romania-label-artists.json).','',
  'Counts refer to track positions on checked releases. The selected positions include earlier picks and repeat appearances. The public timeline combines matching versions. Other positions include guest acts, unverified local connections and non-musical entries.','',
  '| Account | Releases checked | Playable positions | Selected | No stream | Future releases | Credit evidence |',
  '| --- | ---: | ---: | ---: | ---: | ---: | --- |',
  ...labels.pages.map(p=>{
    const item=identities[new URL(p.host).hostname.split('.')[0] as keyof typeof identities]
    return '| '+link(p.label,p.host+'/music')+' | '+p.checked+' / '+p.listed+' | '+p.playable+' | '+p.accepted+' | '+p.unavailable+' | '+p.future.length+' | '+link('Source',item.source)+' · '+item.note+' |'
  }),'',
  ...pendingLabels.map(([host])=>'- '+link('Awaiting review',host+'/music')),
  '### Pages without public streams and future releases','',
  ...labels.pages.flatMap(p=>[...p.empty.map(u=>'- '+link(p.label+' · no playable tracks',u)),...p.future.map(u=>'- '+link(p.label+' · future date',u))]),'',
  'See the [track credits](src/data/romania-shared.json), [production credits](src/data/romania-label-production.json) and [original tekno selection](src/data/romania-labels.json).','',
  '## Tekno release checks','',
  ...releaseReviews.map(r=>'- '+r.artist+' · '+link(r.title,r.url)+' · '+r.note+(r.evidence?' '+link('Credits',r.evidence):'')+
    (r.guest?' '+link(r.guest.credit,r.guest.url):'')+(r.missing?' Still unavailable — '+r.missing.join(', '):'')),'',
  '## Other reviewed releases','',
  ...otherReviews.map(r=>'- '+r.artist+' · '+link(r.title,r.url)+' · '+r.note+(r.evidence?' '+link('Source',r.evidence):'')+
    (r.missing?' Still unavailable — '+r.missing.join(', '):'')),'',
  '## Review of the 29 held recordings','',
  ...creditAudit.map(r=>'- '+link(r.artist,r.url)+' · '+r.decision+' · '+r.note+' '+r.evidence.filter(u=>u!==r.url).map((u,i)=>link('Evidence '+(i+1),u)).join(' · ')),'',
  '## Release pages needing individual review','',
  '- '+withoutStream.length+' reviewed titles without a confirmed playback link. See the release notes above.',
  '- '+blocked.reduce((n,[,items])=>n+items.length,0)+' additional track positions with no public stream on the release page.',
  '- '+credits.length+' playable entries awaiting confirmation of an artist credit or local connection.',
  '- '+guests.length+' separate guest or label recordings without a credit for the host artist.',
  '- '+packs.length+' production packs and '+formats.length+' other items outside the recording selection.','',
  '### Upcoming dates reported by the publisher','',
  'The date has been checked. The refresh will revisit these pages on or after the listed day.','',
  ...scheduled.map(([url,date])=>'- '+date+' · '+link(url.split('/').pop()!,url)),'',
  '### Production material','',
  'Loop libraries, individual samples and pack demos are excluded from the recording count.','',
  ...packs.map(([url,n])=>'- '+link(url.split('/').pop()!,url)+' · '+n+' entries'),'',
  '### Previews, spoken material and full-album duplicates','',
  ...formats.map(t=>'- '+link(t.title,t.url)),'',
  '### Separate artists on shared releases','',
  'These tracks have their own artist credits. The source account alone does not establish a connection to a Romanian scene.','',
  ...guests.map(t=>'- '+link(t.title.startsWith(t.artist+' - ')?t.title:t.artist+' — '+t.title,t.url)+' · '+link('Release',t.release)),'',
  '### Titles without a public Bandcamp stream','',
  'These titles are listed by the artist. Look for an equivalent recording or an official upload before adding a playback link. The separate tekno review above covers alternative sources for those seven releases.','',
  ...blocked.map(([url,items])=>'- '+link(url.split('/').pop()!,url)+' · '+items.map(t=>'#'+t.position+' '+t.title).join(' / ')),'',
  '### Partial or shared credits','',
  'At least one track could not be linked automatically. Verify the credited artist, whether playback is public and the version before adding a direct URL.','',
  ...partial.flatMap(([,p])=>p.unlinked.filter(url=>!reviewedReleases.has(url)).flatMap(url=>[
    '- '+p.artist+' · '+link(url.split('/').pop()!,url),
    ...(excluded.get(url)??[]).filter(t=>t.reason==='credit').map(t=>'  - '+link(t.title.startsWith(t.artist+' - ')?t.title:t.artist+' — '+t.title,t.url))
  ])),'',
  '## Artists with one recording in a scene','',
  ...team.flatMap(t=>['### '+t.label,'',t.sparse.map(name=>link(name,local('scene='+t.id+'&artist='+encodeURIComponent(name)))).join(' · ')||'None','']),
  '## Checked artist pages','',
  '| Artist | Scene | Releases checked | Need track review |',
  '| --- | --- | ---: | ---: |',
  ...directory.sort(([,a],[,b])=>az(a.artist,b.artist)).map(([host,p])=>'| '+link(p.artist,host+'/music')+' | '+scenes[p.scene]+' | '+(p.total-p.pending.length)+' / '+p.total+' | '+p.unlinked.filter(u=>!reviewedReleases.has(u)).length+' |'),''
]
writeFileSync('ROMANIA.md',summary.join('\n'))
console.log(summary.slice(6,10).join('\n'))
