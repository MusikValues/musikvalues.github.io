import type { Candidate } from './world-collect.ts'
import type { Meta } from './romania-bandcamp.ts'

const astralCollections = new Set([
  'Astral Projection - Peace For All Nations - Collection part 1',
  'Cognitive Nebulae Collection Vol- 1',
  'Astral Projection - Cosmic Projections Collection VOL - 1',
  'The Best Of Astral Projection - Vol - 7'
])

// Keep project and guest credits local to the releases that document them.
export function byline(
  p: Candidate, m: Meta, t: Meta['tracks'][number], artist: string, title: string
): { artist: string, title: string } | false | undefined {
  switch (p.host) {
    case 'jsun5':
      if (m.album === 'IRIE' && artist === 'j COLLECTIVE') return { artist, title }
      break
    case 'kellies':
      if (m.album === 'KALIMERA' && artist === 'KELLIES') return { artist: p.artist, title }
      // DEVO wrote the song. Las Kellies perform this version on SHAKING DOG!
      if (m.album === 'SHAKING DOG!' && artist === 'DEVO' && t.url.endsWith('/track/mongoloid')) {
        return { artist: p.artist, title: title + ' (DEVO cover)' }
      }
      break
    case 'alpha':
      if (artist === 'Alpha feat: T.Coop' && t.url.endsWith('/track/ooh-la-la')) return { artist, title }
      break
    case 'coldfairyland':
      if (artist === 'Lin Di' && t.url.endsWith('/track/3am')) return { artist, title }
      break
    case 'minorislands':
      // The two standalone singles preceded the Grief & Gratitude album versions.
      if (artist === 'The VPC Collective' && !m.album &&
        (t.url.endsWith('/track/yarabba-ssalami-god-of-peace') || t.url.endsWith('/track/the-lord-is-my-light'))) {
        return { artist, title }
      }
      break
    case 'personsfromporlock':
      if (artist === 'persons from porlock / Matter' && t.url.endsWith('/track/mana')) return { artist, title }
      break
    case 'varnagl':
      // THE ROAD credits both the project and the artist's full name.
      if ((m.album === 'THE ROAD' && artist === 'VARNA GL / Varna Marianne Nielsen') ||
        (m.album === 'SILA' && artist === 'Greenlandic artist VARNA GL') ||
        (m.album === 'ANERSAAQ' && artist === '@Varna Marianne Nielsen' && t.url.endsWith('/track/anernerit'))) {
        return { artist: p.artist, title }
      }
      break
    case 'thehu': {
      // Some guest credits list the guest's band twice. Keep the affiliation in the title.
      if (m.artist !== 'The HU') break
      const guest = artist.match(/^The HU and (Tyler Glenn|William DuVall|Jacoby Shaddix|Lzzy Hale|LP)(?: featuring (.+) & \2)?$/)
      if (guest && title.includes('feat. ' + guest[1])) return { artist: 'The HU and ' + guest[1], title }
      break
    }
    case 'mythosband':
      if (artist === 'Mythos' && !m.album && ['exilefame', 'abomination', 'titanomakhia-i-remastered']
        .some(slug => t.url.endsWith('/track/' + slug))) return { artist: p.artist, title }
      break
    case 'cedrevolture':
      if (m.album) break
      if (artist === 'CED') return { artist: p.artist, title }
      if (artist === 'CED, Oneknob' && t.url.endsWith('/track/ced-vs-oneknob-roots')) {
        return { artist: 'CED vs OneKnob', title: 'Roots' }
      }
      if (['Ced VS Niemand HZD', 'Ced vs NiemandHZD vs Mixk vs Oneknob',
        'Ced vs OneKnob vs NiemandHZD (Revolture Crew)'].includes(artist)) return { artist, title }
      break
    case 'loharano':
      // Devl puts the ISRC in the artist field. Koaitra also appears on Bae Nosy.
      if (m.artist === 'LohArano' && m.album === 'Devl' && artist === 'FXQ252200019' && title === 'Koaitra') {
        return { artist: p.artist, title }
      }
      break
    case 'exxosmetkakola':
      if (m.album === 'Wòch Goumé a Vyé Nèg' && artist === 'Star Jee & Exxos') return { artist, title }
      break
    case 'astralprojection': {
      if ((m.album === 'SFX – The Unreleased Tracks 89-94' || m.album === 'S.F.X. – Rainbirds') &&
        /^SFX\s+\(\s*Astral Projection\s*\)$/.test(artist)) return { artist: 'SFX (Astral Projection)', title }
      if (!m.album && artist === 'Avi Nissim, Lior Perlmutter, Ofer Dikovsky' &&
        title === 'Astral Projection & Oforia - The Highest Mountain') {
        return { artist: 'Astral Projection & Oforia', title: 'The Highest Mountain' }
      }
      if (artist !== 'Avi Nissim & Lior Perlmutter' || !astralCollections.has(m.album ?? '')) break
      const act = title.match(/^(Astral Projection(?: & Oforia| ft Yehoram Gaon| Feat Fatali)?) - (.+)$/i)
      if (act) return { artist: /^Astral Projection$/i.test(act[1]) ? p.artist : act[1], title: act[2] }
      // Earlier remix releases in the catalog keep the original act in the title.
      if (/Astral Projection (Remix|Rmx)\b/i.test(title)) return { artist: p.artist, title }
      break
    }
    case 'uochitoki':
      if (m.album === 'Litost' && artist === 'Uochi Toki Collective') return { artist, title }
      if (m.album === 'Cystema Solari' && artist === 'Uochi Toki + Nadja') {
        return { artist, title: title.replace(/^0[1-4] /, '') }
      }
      if (m.album === 'Shuriken EP (Uochi Toki + Surgical Beat Bros)' && title.startsWith('03 Uochi Toki - ')) {
        return { artist: p.artist, title: title.slice('03 Uochi Toki - '.length) }
      }
      break
    case 'sparkleingrey': {
      // Tracks 14–26 reprise tracks 1–13 in order, naming each remixer and version.
      const position = t.position
      if (m.album !== 'The Echoes of Thiiings / Fadiiing Echoes' || m.artist !== p.artist ||
        !position || position < 14 || position > 26) break
      const original = m.tracks.find(track => track.position === position - 13)
      if (original?.artist === p.artist && title.startsWith(original.title + ' [')) return { artist, title }
      break
    }
    case 'bbkidz':
      if (m.album === 'El disco del Invierno' && artist === 'Boom Boom Kidz') return { artist: p.artist, title }
      if (m.album === 'Hola Mi Nombre Es... Boom Vaan Kinder' && artist === 'BOOM BOOM KID aka BOOM VAAN KINDER') {
        return { artist, title }
      }
      break
    case 'thesupersonicos':
      if (artist === 'Tito y sus Supersónicos' && /^Popular vol\. (?:[1-9]|10)\b.*\(2016\)$/i.test(m.album ?? '')) {
        return { artist, title }
      }
      break
    case 'abortionofficial':
      // THE PAST AWAITS YOU reissues the two EP sequences as tracks 1–6 and 11–15.
      // Match the titles on the earlier EPs for the two spelling variants on the reissue.
      if (m.album === 'THE PAST AWAITS YOU' && artist === 'ABORTION') {
        if (t.position === 3 && title === 'DROB BY DROP') return { artist: p.artist, title: 'DROP BY DROP' }
        if (t.position === 11 && title === 'END OF JOURNEY') return { artist: p.artist, title: 'END OF THE JOURNEY' }
      }
      if ((artist === 'ABORTION / DIN ADDICT split 7"EP' && m.album === 'split 7"EP w/DIN ADDICT' &&
        t.position && t.position <= 6) ||
        (artist === 'ABORTION / PER CAPITA' && m.album === 'split 7"ep (w/ PER CAPITA)' &&
        t.position && t.position <= 5)) return { artist: p.artist, title }
      break
    case 'whomadewho':
      if (m.artist === p.artist && /^Synchronicity(?: I{1,3})?$/.test(m.album ?? '') &&
        artist.startsWith('WhoMadeWho / ')) return { artist, title }
      break
    case 'aulietnotranss':
      if (artist === 'Auļi un Tautumeitas' && m.album === 'Lai māsiņa rotājās!') return { artist, title }
      break
    case 'indivisiondnb':
      if (artist === 'Sigurt ft Jett' && title === 'Colourful (Indivision 2020 Remix)') return { artist, title }
      break
    case 'hightoneofficial':
      if (artist === 'High Tone meets Improvisators Dub' && m.album === 'Highvisators (w/ bonus track)') {
        return { artist, title }
      }
      break
    case 'mumband':
      if (m.artist === 'múm' && /^múm w\/ (Kylie Minogue|Jónsi|Styrofoam|Phonem|Christian Kleine|Arovane)$/i.test(artist)) {
        return { artist, title }
      }
      break
    case 'imandralake':
      if (!m.album && title.endsWith('(Imandra Lake rmx)')) return { artist, title }
      break
    case 'wonkactk':
      if (artist === 'Wonka CTK' && title.startsWith('Wonka - ')) return { artist: p.artist, title: title.slice('Wonka - '.length) }
      if (artist === 'Wonka Mechoz' && t.url.endsWith('/track/wonka-mechoz-space')) return { artist: 'Wonka & Mechoz', title: 'Space' }
      break
    case 'mikkim':
      if (artist === 'MikkiM vs.The Clash' && title === 'Robber Hood') return { artist: 'MikkiM vs. The Clash', title }
      break
    case 'siela':
      if (artist === 'Siela&4Strings' && t.url.endsWith('/track/naktis-5')) return { artist: 'Siela & 4Strings', title }
      break
    case 'rootsradics':
      if (artist === 'ROOTS RADICS w/ PRINCE FARI' && t.url.endsWith('/track/109-jah-do-that')) {
        return { artist, title: 'Jah Do That' }
      }
      break
    case 'nurnbergminsk':
      if (artist === 'Nürnberg (feat. Чёрная Речка)' && t.url.endsWith('/track/serca')) return { artist, title }
      break
    case 'tashigyalpo':
      // This Thimphu soundtrack single spells the composer's name Gyelpo.
      if (artist === 'Tashi Gyelpo' && t.url.endsWith('/track/the-ascension')) return { artist, title }
      break
    case 'esplendorgeometrico':
      // The split explicitly labels the two sides E.G. and M.S.B.
      if (m.album === 'CONTROL REMOTO 1.0 +' && artist === 'ESPLENDOR GEOMÉTRICO / MOST SIGNIFICANT BEAT' &&
        title.startsWith('E.G.: ')) return { artist: p.artist, title: title.slice('E.G.: '.length) }
      if (m.album === 'EN-CO-D-eSPLENDOR' && artist === 'ESPLENDOR GEOMETRICO (REMIXED)' &&
        /\b(?:remixed|reconstructed|mix) by /i.test(title)) return { artist: p.artist, title }
      if (artist === 'POUPEES ELECTRIQUES' && title === 'Semimagnetismo (Esplendor Geométrico remix)') {
        return { artist, title }
      }
      break
    case 'forgottensunrise':
      if (!m.album && /(?:\(Forgotten Sunrise Remix| Remix by Forgotten Sunrise)\)$/i.test(title)) {
        return { artist, title }
      }
      if (artist === 'Forgotten Sunrise Syndrone' && title === 'Full Live at Darkland Fire Festival') return { artist, title }
      break
    case 'filmmaker':
      if (m.artist !== p.artist) break
      if ((m.album === 'Remixes 2' || m.album === 'Remixes 3') && title.includes('(Filmmaker Remix)')) {
        return { artist, title }
      }
      // Counterspell names each guest mix after its corresponding Filmmaker original.
      if (m.album === 'Counterspell' && m.tracks.some(original =>
        original.artist === p.artist && title === original.title + ' (' + artist + ' Remix)')) {
        return { artist: p.artist, title }
      }
      break
  }
}
