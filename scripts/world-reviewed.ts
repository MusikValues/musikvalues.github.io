import type {Candidate} from './world-collect.ts'
import type {Meta} from './romania-bandcamp.ts'

type Credit={artist:string;title:string}

// On these albums, multiple positions have the same title but distinct track
// URLs. Use the published position, without guessing whether a take is live.
const repeatedTitles=new Map<string,string[]>([
  ['year5000',["A Great Fire at the Earth's End"]],
  ['nickkuepfer',['Svalbard']],
  ['psychonaut4',['Have a Nice Trip']],
  ['tooh1',["Live in Prosek 97' (live demo)"]],
  ['cenotaph666',['Complete Demo & Rehearsals 94 - 96']],
  ['mourning-beloveth',['A Murderous Circus (Expanded Edition)']],
  ['disembowelment',['Dusk & Deep Sensory Procession into Aural Fate','Disembowelment']],
  ['amduscia',['Existe (Limited Edition)']],
  ['carpathianforest',['The Fucking Evil Years']],
  ['indatamusic',['Indata']],
  ['psicorragia',['Ruina y Muerte... El Génesis']],
  ['vozpropia',['Voz Propia','Los Días Y Las Sombras','Hastío','El Sueño','No Puedo Irme']],
  ['elparque1',['Melico']],
  ['ambersmith',['My little servant']],
  ['azymuth',['Aurora']],
  ['esplendorgeometrico',['Selected Tracks 1: 1992\u200b-\u200b1998 (LP 3 & 4)']]
])

// Keep the same demo credit on the complete edition and the paired issues.
// The Zbraslav set is marked live in the complete edition (tracks 8–16).
function demoTitle(album:string,n:number,title:string){
  let edition:string
  if(album==='Finished! (Demos complete)'){
    if(n<=16)edition=n<=7?'Ritual Murder':'Live in Zbraslav'
    else if(n<=33)edition=n<=24?'Finished':'The Mass'
    else edition=n<=39?'The Fall of Idol':'Jilemnický okultista'
  }else if(album==='Ritual Murder / Live in Zbraslav (Demos)')edition=n<=7?'Ritual Murder':'Live in Zbraslav'
  else if(album==='Finished / The Mass (Demos)')edition=n<=8?'Finished':'The Mass'
  else if(album==='The Fall of Idol / Jilemnický okultista (Demos)')edition=n<=6?'The Fall of Idol':'Jilemnický okultista'
  else return
  return title.replace(/ \(live\)$/i,'')+' ('+edition+(edition==='Live in Zbraslav'?'':' demo')+')'
}

// Track titles on these releases explicitly name the original act before
// the dash and the remixer in the version credit. Retain the latter in full.
const remixes=new Map<string,RegExp>([
  ['koyomojo',/ \(Koyö Remix\)$/],
  ['xexexoxo',/ \(XEXEXOXO Remix\)$/],
  ['samaz',/ Remix by SAMAZ$/],
  ['eimic',/ \(EIMIC remix\)$/],
  ['gehlektek',/ \(GehLekTek Remix\)$/],
  ['hiddenorchestra',/ \(Hidden Orchestra Remix\)$/],
  ['papercutz',/ \(:PAPERCUTZ (?:Remix|Rmx|Rework)\)$/],
  ['keosz',/ \(Keosz remix\)$/],
  ['noutheretik',/Remix By Nout(?: Heretik)?(?:\)|$| - (?:Hardtek|Hardcore) Version$)/i]
])

// Only remove track numbers on albums with a verified numbering pattern.
const numbered=new Map<string,string[]>([
  ['osamaqureshi',['Forgotten Archives From Different Timelines']],
  ['themonkeys3-tm3',['TRIBUTE']],
  ['crystaldistortion',['Live 2026 Sneak Previews']],
  ['stargateamadeus',['Back For The First Time Mixtape']],
  ['netherion',['Sphere Of Terror']],
  ['oydis',['Freaks Of Nature (2017)']],
  ['psychonaut4',['Scrapes From The Past','Beautyfall / სულდაცემა']],
  ['orangesunshine',['Homo Erectus','Love = Acid Space = Hell','Live At Freak Valley 2013 (Digital)']],
  ['aciddivision',['Morphinic Memories 2008-2018 (Album, 2018)']],
  ['amestigon',['THIER','Nebelung, 1384/Split with Hellbound','Remembering Ancient Origins',"And the Dark were unleashed(Demos '94-'95)"]],
  ['rabotnici',['25 МАЈ','Pank Kabare','K.U.R.VI','Mit mir kommen','Ha Ha Jolly Jolly','Unplugged @ Kanal 103',
    'Amore Bene Tutti Prego','Kulturno Umetnicki Rabotnici']]
])

// These exceptions apply to reviewed releases only. A shared page can credit
// another act on individual tracks. Leave unrelated releases to identify().
export function reviewed(p:Candidate,m:Meta,t:Meta['tracks'][number],artist:string,title:string):Credit|false|undefined{
  const album=m.album??''
  const position=t.position
  if(position&&repeatedTitles.get(p.host)?.includes(album)){
    const key=(value:string)=>value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'')
    const repeated=m.tracks.some(other=>(other.position??Infinity)<position&&other.url!==t.url&&key(other.title)===key(t.title))
    if(repeated||p.host==='year5000'&&title==='(Untitled)')return {artist:p.artist,title:title+' (Track '+position+')'}
  }
  if(remixes.get(p.host)?.test(title)){
    const pair=title.replace(/^5\.Craset /,'Craset ').match(/^(.+?)\s*-\s+(.+)$/)
    if(pair)return {artist:artist.includes(', ')?artist:pair[1],title:pair[2]}
  }
  if(artist===p.artist&&numbered.get(p.host)?.includes(album)){
    title=title.replace(/^(?:Track )?\d{1,3}(?:\.\s*|\s*[-–]\s*|\s+)/,'')
    if(p.host==='amestigon')title=title.replace(/^Amestigon-/,'')
    if(p.host==='aciddivision')title=title.replace(/ \[HQ\]$/,'')
    if(album==='Homo Erectus')title=title.replace(/^a4 - /,'')
    if(album==='Unplugged @ Kanal 103')title+=' ('+album+')'
    return {artist,title}
  }
  switch(p.host){
    case 'mastershammer':{
      const demo=t.position&&demoTitle(album,t.position,title)
      if(demo)return {artist:p.artist,title:demo}
      break
    }
    case 'vitametmortem':
      if(album==='Death & Darkness (Vitam Et Mortem & Infernal Split)')
        return /^Vitam Et Mortem - /i.test(t.title)?{artist:p.artist,title:title.replace(/\.wav$/,'')}:false
      break
    case 'luzifer':
      if(album==='ABIGOR, NIGHTBRINGER, THY DARKENED SHADE, MORTUUS - Split-Album')
        return title==='Abigor'?{artist:p.artist,title}:false
      break
    case 'cenotaph666':
      if(album==='The Quadrum Plague Split')return t.title.startsWith('Cenotaph - ')?{artist:p.artist,title}:false
      break
    case 'driezhas':
      if(album==="Split'as"||album==='20:00.00000 x3')
        return /^Driezhas [-–] /i.test(t.title)?{artist:p.artist,title}:false
      break
    case 'keosz':
      if(['SECLUSION EP','INSECURE EP','OVERLORD EP','SOLLICITUS EP'].includes(album)&&/^\d+\.Keosz - /.test(title))
        return {artist,title:title.replace(/^\d+\.Keosz - /,'')}
      break
    case 'papercutz':
    case 'desordenpublico':
    case 'hidriaspacefolk':
      if(/\.(?:wav|aiff)$/i.test(title))return {artist:p.artist,title:title.replace(/\.(?:wav|aiff)$/i,'')}
      break
    case 'brilfight4':
      if(album==="Class'chic Productions"){
        // The label's other acts share this page. Only the following rows
        // name Bril in the performer list or production credit.
        title=title.replace(/^Da Supa Creator - /i,'')
        if(title.startsWith('Ana Sunu Walleu (')&&title.includes('· Bril Fight 4 ·'))return {artist:'Da Supa Creator',title}
        if(title==='Sir Jamal Bril Fight 4 Prod - T Killa Man')return {artist:'Sir Jamal',title:'T Killa Man (Prod. Bril Fight 4)'}
        if(title.startsWith('Bril Fight 4 Feat Mario - '))return {artist:'Bril Fight 4 Feat Mario',title:title.slice('Bril Fight 4 Feat Mario - '.length)}
        if(!title.startsWith('Balvada Feat Bril - '))return false
      }
      if((album==='Bril Fight 4'||album==="Class'chic Productions")&&title.startsWith('Balvada Feat Bril - '))
        return {artist:'Balvada Feat Bril',title:title.slice('Balvada Feat Bril - '.length)}
      if(album==='Bril Fight 4'){
        if(title==='Freestyle Balvada & Bril - Live And Direct')return {artist:'Balvada & Bril',title:'Live And Direct (Freestyle)'}
        if(title==='Gaston & Bril Fight 4... Jonglé Rime (Freestyle)')return {artist:'Gaston & Bril Fight 4',title:'Jonglé Rime (Freestyle)'}
        if(/^(?:Bril )?Fight 4\.\.\. /.test(title))return {artist,title:title.replace(/^(?:Bril )?Fight 4\.\.\. /,'')}
      }
      if(title==="BRIL FIGHT 4-Bril Fight 4 & Kab2Seus (Fuk'n'Kuk) - Niouné")
        return {artist:"Bril Fight 4 & Kab2Seus (Fuk'n'Kuk)",title:'Niouné'}
      if(album==='Analyzik'){
        if(title.startsWith('Bril Fight 4.. ft Gaston - '))return {artist:'Bril Fight 4 ft Gaston',title:title.slice('Bril Fight 4.. ft Gaston - '.length)}
        return {artist,title:title.replace(/^Bril Fight 4(?:\.\.\.)?\s*-?\s*/,'')}
      }
      break
    case 'rexurgirhc':
      if(album==='Latinoamérica Hardcore MMXXI')
        return artist==='Rexurgir'&&title==='Nunca En La Vida'?{artist:p.artist,title}:false
      break
    case 'pestpocken':
      if(album==='Pestpocken / Bad Nasty Split-LP')
        return title.endsWith(' (Pestpocken)')?{artist:p.artist,title:title.replace(/ \(Pestpocken\)$/,'')}:false
      break
    case 'pleasantry':
      if(album==='Pleasantry and Starry Eyed Cadet Split EP')
        return /^Pleasantry - (Coasts|Stumbled)$/.test(title)?{artist:p.artist,title:title.slice('Pleasantry - '.length)}:false
      break
    case 'elclubdetobi':
      if(artist===p.artist&&['Tobismo','Marimbondo','Aldorio','Anselmo'].includes(album)){
        title=title.replace(/^\d{2}\s+(?:-\s+)?/,'')
        // The band's biography identifies Marimbondo as the Teatro Solís concert.
        // https://www.elclubdetobi.com.uy/AMP/bio.php?id=2
        if(album==='Marimbondo')title+=' (Live at Teatro Solís)'
        return {artist,title}
      }
      break
    case 'hokube':
      // The EP credits the original acts. Hokube is the local remixer.
      if(album==='Special Edition - EP'&&['Theme Park','Albert Fallen','Seed To Tree'].includes(artist)&&title.endsWith(' (Special Edition)'))
        return {artist,title}
      break
    case 'giovannifromspotts':
      if(album==='Pumpkin Extended Playlist'||album==='Giovann1 Da Playlist'){
        const track=title.match(/^(?:\d+|BONUS(?: TRACK)?)\s*-\s*Gio\s*-\s*(.+)$/)
        if(!track||!['Gio','BasedGio'].includes(artist))return false
        return {artist:p.artist,title:track[1].replace(/\s*\*Pumpkin EP\*$/,'')}
      }
      if(t.url.endsWith('/gio-pumpkin-single')&&artist==='Gio')return {artist,title:title.replace(/\s*\*Single\*$/,'')}
      break
    case 'jahdoctrine':
      if(album==='Rites of Passage - Jah Doctrine (Promo Use Only)'&&artist===p.artist)
        return {artist,title:title.replace(/^\d{2}\. /,'').replace(/ - Rites of Passage - Jah Doctrine$/,'')}
      if(album==='Echoes of History'&&/^Jah Doctrine(?: Featuring |$)/.test(artist))
        return {artist,title:title.replace(/^(?:Jah Doctrine - )?Echoes of History LP - \d{2} /,'')}
      break
    case 'poetik':
      if(album==='The Ambassador'&&artist===p.artist)return {artist,title:title.replace(/^\d{2} (?:- )?/,'')}
      break
    case 'msomali':
      if((t.url.endsWith('/sina-utajiri')||t.url.endsWith('/kinganganizi'))&&artist.startsWith('Msomali,'))
        return {artist:artist.split(',').filter(Boolean).join(', '),title}
      break
    case 'dedecco':
      // Garikai also releases as Dedecco and DDCCO. Use the same joint credit
      // for the original single and its later appearance on Dedecco Fiz Isso.
      if(title==='Athlas - Cassetete Verbal'&&album==='Dedecco Fiz Isso')
        return {artist:'DDCCO Feat. Athlas',title:'Cassetete Verbal'}
      if(album==='Dedecco Fiz Isso'||album==='Quem Não Tem Mãe Mama Na Avo'){
        title=title.replace(/^\d{2} - /,'')
        const pair=title.match(/^(.+?) - (.+)$/)
        return pair?{artist:pair[1],title:pair[2]}:{artist,title}
      }
      if(t.url.endsWith('/ddcco-feat-seeman-ebenezer-depois-da-quarentena'))
        return {artist:'DDCCO Feat. SeeMan & Ebenezer',title:title.replace(/^DDCCO Feat\. SeeMan & Ebenezer - /,'')}
      if(t.url.endsWith('/g-zus-mcmxvi-prod-dedecco')&&artist==='2023DDCCO'&&title.endsWith('(Prod. Dedecco)'))
        return {artist,title}
      if(artist==='Dedecco Ft. Rambo'&&album==='First Blood')return {artist,title}
      if(['DDCCO Feat. Athlas','Dedecco Feat. Mutuquiress','Dedecco Feat. Extra-T'].includes(artist))return {artist,title}
      break
  }
}
