import type { Candidate } from './world-collect.ts'
import type { Meta } from './romania-bandcamp.ts'

// On these releases the mix or tribute credit was entered in the artist field.
// Retain the qualifier even when the original and the remix share a title.
const mikkiMixes = new Map([
  ['loving-time-chong-x-remix', 'MikkiM (Chong X remix)'],
  ['janie-jones-trip', 'MikkiM (The Clash Tribute)'],
  ['rub-a-dub-tek-2', 'MikkiM (Cocojammin Remix)'],
  ['grrrlz-in-moombahton', 'Mikkim (Chong X and Babylon Rocker remix)'],
  ['k-i-n-o', 'MikkiM (RATM remix)']
])

export function teknoReview(
  p: Candidate, m: Meta, t: Meta['tracks'][number], artist: string, title: string
): { artist: string, title: string } | false | undefined {
  switch (p.host) {
    case 'vandal-kaotik': {
      if (artist === 'Vandal Kaotik Soundsystem') {
        const pair = title.match(/^(.+?) - (.+)$/)
        if (!pair) break
        if (pair[1] === 'Vandal') return { artist: p.artist, title: pair[2] }
        if (/^Vandal (?:& |Ft: )| (?:Vs|&) Vandal$/.test(pair[1]) || pair[2].includes('(Vandal Remix)')) {
          return { artist: pair[1], title: pair[2] }
        }
      }
      if (['Vandal & The DSC (Stivs and Ed Cox)', 'Vandal & YT',
        'Vandal & The Wicked Squad Ft Demolition Man', 'Vandal & Greedy'].includes(artist)) {
        return { artist, title }
      }
      break
    }
    case 'mikkim': {
      const slug = t.url.split('/track/')[1]
      if (slug === 'topcorn' && artist === 'MikkiM Ft. Rapture - Topcorn') {
        return { artist: 'MikkiM Ft. Rapture', title: 'Topcorn' }
      }
      if (slug === 'dub-pistols-boom-mikkim-remix' && artist === 'Dub Pistols - Boom (MikkiM Remix)') {
        return { artist: 'Dub Pistols', title: 'Boom (MikkiM Remix)' }
      }
      if (artist === mikkiMixes.get(slug)) {
        const qualifier = artist.slice(artist.indexOf('('))
        return { artist: p.artist, title: title.endsWith(qualifier) ? title : title + ' ' + qualifier }
      }
      if (artist === 'MikkiM feat.Turner' || artist === 'MikkiM feat.buman') {
        return { artist: artist.replace('feat.', 'feat. '), title }
      }
      if ((m.album === 'Unity' && artist === 'MikkiM and Hornsman Coyote') ||
        (m.album === 'Singles and Live' && artist === 'MikkiM and Fast Food Orchestra')) {
        return { artist, title }
      }
      const remix = title.match(/^(Rocker T|M-Beat Ft\. General Levy|See-I) - (.+MikkiM (?:Raggatek )?Remix.*)$/)
      if (artist === 'MikkiM' && remix) return { artist: remix[1], title: remix[2] }
      // These singles have the same guest credits as their album counterparts.
      if (title === 'Hustler (Acid Mix)' && artist === 'MikkiM Ft. Berise') return { artist: 'MikkiM & Berise', title }
      if (title === 'Bassline Party' && artist === 'MikkiM Ft. Earl 16,Spee & Turner') {
        return { artist: 'MikkiM Ft. Earl 16, MC Spee & MC Turner', title }
      }
      if (title === 'Left Hand Skank' && artist === 'MikkiM feat. Berise & Feline') return { artist: 'MikkiM Ft. Berise & Feline', title }
      if (title === 'Rub a Dub Rock' && artist === 'MikkiM featuring Benjammin') return { artist: 'MikkiM feat. Benjammin', title }
      break
    }
    case 'ratzotek': {
      // The title repeats the duo, often in reverse order. Keep the full
      // published artist names, including the longer Jad-zz Deejay credit.
      const pair = title.match(/^(?:Kalbo x Ratzotek|Jad-zz [x&] Ratzotek|Ratzotek x Jad-zz|Ratzotek Vs Anonyma) - (.+)$/)
      if (pair && /^Ratzotek, (?:Kalbo|Jad-zz Deejay|Anonyma)$/i.test(artist)) return { artist, title: pair[1] }
      break
    }
    case 'enkosound':
      if (artist === 'Latspat Narri Nerro, Enko' && title === 'Narri Nerro feat. Enko - Arbeitslosentribe') return { artist, title: 'Arbeitslosentribe' }
      if (artist === 'IND & Enko' && title === 'Enko & IND - Devastation') return { artist, title: 'Devastation' }
      if (title === 'Collision - First One Out (Enko RMX)') return { artist: 'Collision', title: 'First One Out (Enko RMX)' }
      break
    case 'teknoizer': {
      if (artist !== 'TEKNOIZER') break
      const pair = title.match(/^(TeKnoizer and Repo666|T3KN01Z3R-vs-MR\.DJ|FeeD) - (.+)$/)
      if (pair && (pair[1] !== 'FeeD' || pair[2].includes('Mix By TeKnoizer'))) return { artist: pair[1], title: pair[2] }
      break
    }
    case 'nakkore':
      if (title === 'Yūkan - Nakkore & Diuko303') return { artist: 'Nakkore & Diuko303', title: 'Yūkan' }
      if (title === 'FILIBUSTIER - Nakkore VS AcidVars VS Manolo') return { artist, title: 'FILIBUSTIER' }
      if (title === 'Nakkore X Acid Vars - The Day of Riot') return { artist, title: 'The Day of Riot' }
      if (title === 'Nakkore x NKH NTH - Eskalaborn') return { artist, title: 'Eskalaborn' }
      break
    case 'wonkactk':
      if (title === 'Sifres - The Acid House ( WONKA REMIX)') return { artist: 'Sifres', title: 'The Acid House ( WONKA REMIX)' }
      break
  }
}
