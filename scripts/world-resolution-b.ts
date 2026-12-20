import type {Candidate} from './world-collect.ts'
import type {Meta} from './romania-bandcamp.ts'

type Resolution={artist:string,title:string,evidence:string}|{exclude:string}

// Only called for held rows. A side project keeps its own name, even when
// the connection to the local catalogue is through a single band member.
export function resolveB(p:Candidate,m:Meta,t:Meta['tracks'][number]):Resolution|undefined{
  const album=m.album??''
  const artist=(t.artist||m.artist).trim()
  const prefix=artist+' - '
  const title=(t.title.startsWith(prefix)?t.title.slice(prefix.length):t.title).trim()
  const credit=(evidence:string,name=artist,song=title)=>({artist:name,title:song,evidence})
  const other=(act:string)=>({exclude:'The release credits this recording to '+act+' without a performance or production credit for '+p.artist+'.'})
  switch(p.host){
    case 'blacktyechi':
      if(artist==='Milky Uchiha x Yxng Wxzop'&&t.url.endsWith('/track/soda'))
        return {exclude:'The two performers are credited separately. The track lists BiigDog as producer and Yxng Huncho as mastering engineer. Black Tye Chi has no listed credit.'}
      break
    case 'senyawaofficial':
      if(artist==='Bing Renang'&&album==='Alkisah (Jakarta Edition)'&&t.url.endsWith('/alkisah-i-bing-renang-version'))
        return credit('https://senyawaofficial.bandcamp.com/album/alkisah-jakarta-edition')
      break
    case 'giovannifromspotts':
      if(artist==='Elevated Ra$tas'&&t.url.endsWith('/9-elevated-ra-tas-aztecs-prod-danneh-ka-h'))
        return credit(t.url,artist,'Aztecs (Prod. Danneh Ka$h)')
      if(artist==='Elevated Rude Bwoyz'&&t.url.endsWith('/12-elevated-rude-bwoyz-matthew-27-3-6-prod-zenas-jones'))
        return credit(t.url,artist,'Matthew 27: 3-6 (Prod. Zenas Jones)')
      break
    case 'wonkactk':
      if(artist==='KUK'&&t.url.endsWith('/kuk-attitude-funk101'))return credit(t.url,artist,'Attitude #FUNK101')
      break
    case 'abortionofficial':
      // The digital listing contains only side A. The vinyl tracklist starts
      // Sedem Minút Strachu after Abortion’s fourteenth track.
      if(album==='ABORTION split w/SEDEM MINÚT STRACHU split 12"LP'&&t.position&&t.position<=14&&
        m.tracks[0]?.title.startsWith('Nenávisť je prekliatie')&&m.tracks[13]?.title.startsWith('Ty Nie Si Môj Brat'))
        return credit('https://www.metal-archives.com/albums/Abortion/Abortion_-_Sedem_Min%C3%BAt_Strachu/1374342',p.artist)
      break
    case 'osamaqureshi':
      if(artist==='Kaan Phaard x Clownoxia'&&title==='ESC THE MATRIX')return credit('https://osamaqureshi.bandcamp.com/')
      if(artist==='JJ'&&title==='Haar Gaya (Osama Qureshi Remix)')return credit(t.url)
      if(album==='History By Days (Mixtape)'&&artist==='Osama Qurreshi'&&title==='Oyasuminasai')
        return credit('History By Days credits Osama Qureshi on the surrounding tracks and uses the spelling Qurreshi on track 4.',p.artist)
      break
    case 'kendoyllsimpson':
      if(artist==='TR Shine'&&title==='Soca Dan Dada')return credit('https://www.youtube.com/watch?v=hIH5LJ3Jwkc')
      if(artist==='Horace Bryce'&&title==='Cling To Hope')
        return credit('https://music.amazon.com/tracks/B00DJRECIC','Horace Bryce & Kendoyll Simpson')
      break
    case 'exxosmetkakola':
      if(album==='Karukéra Crew EP'&&artist==='Karukéra Crew')return credit('https://riddimkilla.com/karukera-crew/')
      break
    case 'shaskee':
      if(album==='repertoire'&&artist==='mysticalstranger')return credit('https://shaskee.bandcamp.com/')
      if(album==='quikbatch'&&artist==='masarim')return credit('https://plantshoppe.neocities.org/poolhouse/shaskee')
      break
    case 'msomali':
      if(artist==='Vitamin Music'&&['Kazi yangu','Uongo'].includes(title))return credit(t.url,p.artist)
      if(artist==='Big Chanto'&&title==='X Hanuniwi ft. Big Chanto')
        return credit('https://mdundo.com/song/4802654','Msomali ft. Big Chanto','X Hanuniwi')
      break
    case 'hiddenorchestra':
      if(artist==='Joe Acheson'&&album==='Marconi & The Lizard')return credit('https://hiddenorchestra.bandcamp.com/album/marconi-the-lizard')
      break
    case 'hidriaspacefolk':
      if(artist==='Hidria Space Horse'&&album==='I Remember Giants - Whisperer Of Secrets')
        return credit('https://hidriaspacefolk.bandcamp.com/album/i-remember-giants-whisperer-of-secrets')
      if(artist==='Man from Hidria'&&album==='Clouds and Oceans')
        return credit('https://www.hidriaspacefolk.st/solo-project-album-of-hidria-member-out/')
      break
    case 'gehlektek':
      if(artist==='GLT'&&title==='909')return credit('https://gehlektek.bandcamp.com/track/909')
      break
    case 'noutheretik':
      if(album==='Le Diable Au Corps Remixes 07'&&['harry Potar','Roland.K','Anticeptik'].includes(artist)&&title.includes('(Remix By '))
        return credit('https://lediableaucorps.bandcamp.com/album/le-diable-au-corps-remixes-07',p.artist)
      break
    case 'vitametmortem':
      if(album==='FLAGELATION - Prostitute of darkness'&&artist.startsWith('Flagelation is a proyect of Julián Trujillo'))
        return credit('https://vitametmortem.bandcamp.com/album/flagelation-prostitute-of-darkness','Flagelation')
      if(album==='Death & Darkness (Vitam Et Mortem & Infernal Split)'&&/^Infernal - /i.test(title))return other('Infernal')
      break
    case 'godstower':
      if(artist==='Chemical Warfare'&&album==='Demolition Tape (Demo 1992)')
        return credit('https://www.metal-archives.com/bands/Chemical_Warfare/10462')
      break
    case 'ovmegacvrse':
      if(artist==='omegacvrse'&&title==='Redeption')return credit('https://ovmegacvrse.bandcamp.com/track/redeption',p.artist)
      break
    case 'mumband':
      if(album==='Smell Memory (Split Single)'&&artist==='Kronos Quartet')
        return credit('https://morrmusic.com/releases/yesterday-was-dramatic-today-is-ok','Kronos Quartet with Samuli Kosminen')
      if(album==='Random Summer (Split Single)'&&artist==='Hauschka')
        return {exclude:'Hauschka performs this separate interpretation of Random Summer. The múm recording is on the other side.'}
      break
    case 'bbkidz':
      if(album==='El disco de la Primavera'&&artist==='lost chikitos')return credit('https://bbkidz.bandcamp.com/album/el-disco-de-la-primavera')
      if(artist==='lost chikitos'&&title==='complete album - 13 songs')
        return {exclude:'This single stream bundles all 13 songs of Sonido Marabunta and provides no separate song links.'}
      break
    case 'khadaver':
      if(album==='DMZ: Demos & Rarities'&&artist==='Mainframe Cadaver')return credit('https://khadaver.bandcamp.com/album/dmz-demos-rarities')
      break
    case 'zuriaakecn':
      if(album==='狼王 / For the Motherwolf'&&artist==='YN GIZARM')
        return credit('https://pestproductions.bandcamp.com/album/autumn-of-sad-ode-siming-of-loulan')
      if(album==='The Epical Trilogy of Vorlaufen I: Night Master'&&artist==='VARUNA')
        return credit('https://zuriaakecn.bandcamp.com/album/the-epical-trilogy-of-vorlaufen-i-night-master')
      break
    case 'psicorragia':
      if(artist==='Artist various'&&((album==='Mires Of Sorrow: A Tribute To My Dying Bride'&&title==='Your River')||
        (album==='Death Rules Supreme, A Tribute to Mortem'&&title==='Unguy Maman, Mother of Disease')))
        return credit('https://www.metal-archives.com/bands/Psicorragia/3742',p.artist)
      break
    case 'filmmaker':
      if(album==='Various IV'&&['Renderer','GLYF','Riff Raider'].includes(artist))return credit('https://filmmaker.bandcamp.com/album/various-iv')
      if(album==='Remixes 2'&&artist==='Dot Drama'&&title==='Surcos (DJ Shulgin Remix)')return credit('https://filmmaker.bandcamp.com/album/remixes-2')
      if(album==='DDS08'&&artist==='Petros Spatharos'||album==='DATA BOMBING EP'&&artist==='Wachita China')return other(artist)
      break
    case 'tuathadedanann':
      if(album==='Vertentes de lá e cá'&&artist==='Braia'&&title==='Vertente')return credit('https://www.braia.net.br/release/vertente/')
      break
    case 'bcuc':
      if(album==='BCUC Elektronikalizer 10"Dubplate'&&artist==='gaudi'&&title==='Thonga Lami')
        return credit('https://bcuc.bandcamp.com/track/thonga-lami',p.artist,'Thonga Lami (Gaudi Remix)')
      break
    case 'hualun':
      if(album==='大象 / 大峡谷里赞美诗'&&artist==='花伦')return credit('https://hualun.bandcamp.com/album/-',p.artist)
      break
    case 'utulive':
      if(album==='Straight Outta Space'&&/^(Prisma|Ocelot|Kronuz|Sirtja|Shunpo|Sanathana|Keluk|Yobott|Pet Peeve) - /.test(title))
        return other(title.split(' - ')[0])
      break
    case 'brilfight4':
      if(album==="Class'chic Productions"&&t.position&&[1,2,3,5,6,8,9,10,11,12,15,16,17].includes(t.position)&&!title.includes('Bril'))
        return {exclude:'This Class’chic compilation track names another act and gives no individual credit to Bril Fight 4.'}
      break
    case 'fantomislandstudios':
      if(album==='Climbing the Ladder'&&/^Reading: /.test(title))
        return {exclude:'This is a spoken reading on Climbing the Ladder, outside the music track list.'}
      break
    case 'rexurgirhc':
      if(album==='Latinoamérica Hardcore MMXXI'&&['X HASTA EL FINAL X','Pariah','Back On Course'].includes(artist))return other(artist)
      break
    case 'pestpocken':
      if(album==='Pestpocken / Bad Nasty Split-LP'&&title.endsWith(' (Bad Nasty)'))return other('Bad Nasty')
      break
    case 'kavaliking':
      if(album==='SOCIAL INTROVERT II'&&artist==='XXXTENTACION'&&title==='TILLDEATHDOUSPART')return other(artist)
      break
    case 'thesupersonicos':
      if(album==='Split Leo y sus Supersónicos - Monkelis (2017)'&&artist==='Monkelis')return other(artist)
      break
    case 'xerxesthedark':
      if(album==='Quantum Bang'&&artist==='Müldeponie')return other(artist)
      break
    case 'aztillaz':
      if(album==='V.A - Freddy, Marcelo y Juan ¡A la calle!'&&t.position!==5&&title.includes(' - '))return other(title.split(' - ')[0])
      break
    case 'vexo':
      if(album==='Funeral Psalms of Forgotten Despair'&&title.startsWith('Vurilanda - '))return other('Vurilanda')
      break
    case 'pleasantry':
      if(album==='Pleasantry and Starry Eyed Cadet Split EP'&&title.startsWith('Starry Eyed Cadet - '))return other('Starry Eyed Cadet')
      break
    case 'kasaiallstars':
      if(album.normalize('NFC')==='Around Félicité'&&artist==='Orchestre Symphonique Kimbanguiste')return other(artist)
      break
    case 'luzifer':
      if(album==='ABIGOR, NIGHTBRINGER, THY DARKENED SHADE, MORTUUS - Split-Album'&&['Nightbringer','Thy Darkened Shade','Mortuus'].includes(title))
        return other(title)
      break
    case 'cenotaph666':
      if(album==='The Quadrum Plague Split'&&/^(Mortal Torment|Demoniacal Genuflection|Hatred) - /.test(title))return other(title.split(' - ')[0])
      break
    case 'eschatoslv':
      if(album==='Sestā diena'&&artist==='+K+M+B'&&title==='Pediculus Nomina')return other(artist)
      break
    case 'drudkh':
      if(album==='Thousands of Moons Ago/The Gates'&&artist==='Winterfylleth')return other(artist)
      break
    case 'lebutcherettes':
      if(album==='The Universe b/w When I’m Free'&&artist==='Death Valley Girls')return other(artist)
      break
    case 'ansandur':
      if(album==='Ans. Andur 20'||t.url.endsWith('/track/rekka')||t.url.endsWith('/track/kesk-3'))
        return {exclude:'The Ans. Andur anniversary project credits this tribute performance to '+artist+'.'}
      break
    case 'aulietnotranss':
      if(album==='Māls (Live at Cēsu Pils parks, 2025)'&&/^(Cēsu Kopkoris|Ēriks Krišfelds|Latvian Voices)/.test(artist)||
        album==='Auļo Rīga'&&artist==='Orķestris RĪGA'||album==='Latvju zīmēs rotāties'&&artist==='Anima Saulkrasti Mixed Choir')
        return other(artist)
      break
    case 'imandralake':
      if(album==='Remixes for Seksound'&&['Pia Fraus','Bad Apples'].includes(artist))return other(artist+' with a Bill Wells remix')
      break
    case 'indivisiondnb':
      // These catalogue entries list guest artists on the Indivision Music
      // label, separately from recordings by the duo.
      if((m.artist===artist&&['Jayem','AVW','Headphone Jack','Zadreed x MCB','Zanoii','John Kroon'].includes(artist))||
        (album==='The Lost Girl'&&artist==='Kaiolyn feat Veya'))
        return {exclude:'The Indivision Music release credits '+artist+' as the recording artist. Indivision has no track credit.'}
      break
    case 'driezhas':
      if((album==="Split'as"||album==='20:00.00000 x3')&&/^(donis|inconnu) - /i.test(title))return other(title.split(' - ')[0])
      break
    case 'ocgrind':
      if(album.replaceAll('\u200b','')==='Split OC-Demonio Tallán'&&artist==='Demonio Tallán')return other(artist)
      break
    case 'peterfybori':
      if(album==='Bori X (bővített változat)'&&artist==='Black Bartók'&&title==='Farkas')
        return {exclude:'Black Bartók performs this cover of Farkas. The original and instrumental versions have separate tracks.'}
      break
    case 'dmentecomun':
      if(album==='Todos somos Dmentes'&&['No Recomendable','Serial Asesino','Ni Voz Ni Voto','Procrastinación 1 Yo 0',
        'Conflicto Urbano','Theremyn_4','Ricardo Méndez','AGRIA'].includes(artist))
        return {exclude:'The Todos somos Dmentes tribute credits this cover to '+artist+'.'}
      break
  }
}
