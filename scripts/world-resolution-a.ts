import type { Candidate } from './world-collect.ts'
import type { Meta } from './romania-bandcamp.ts'

// The Esplendor Geométrico storefront also sells releases by other Geometrik artists.
const otherReleases = new Map([
  ['& The Supermoon Orchestra', 'ORFEÓN GAGARIN'],
  ['III', 'DEKATRON'],
  ['SLG3', 'JUAN MANUEL CIDRÓN'],
  ['Dómina Esteléctrica', 'JAVIER HERNANDO'],
  ['JET', 'POUPEES ELECTRIQUES'],
  ['Électriques!', 'POUPEES ELECTRIQUES'],
  ['Azoic Zone', 'FRANCISCO LÓPEZ'],
  ['PEDRERES', 'NAD SPIRO'],
  ['VOCES A "45"', 'ORFEON GAGARIN'],
  ['Plastinka', 'Codachrom']
])
const gooseGameRemixers = new Set(['Sandro Codazzi', 'St.ride', 'Hue', 'TourdeForce', 'Luca Sigurtà', 'My Dear Killer'])

export function resolveA(
  p: Candidate, m: Meta, t: Meta['tracks'][number]
): { artist: string, title: string, evidence: string } | { exclude: string } | undefined {
  const album = m.album ?? ''
  const artist = (t.artist || m.artist).trim()
  const prefix = artist + ' - '
  const title = t.title.startsWith(prefix) ? t.title.slice(prefix.length) : t.title
  if (!artist || !title) return

  switch (p.host) {
    case 'esplendorgeometrico':
      if (/Esplendor Geom[eé]trico|\bE\.G\./i.test(title)) return
      if (album === 'Crónica Técnica' && m.artist === 'Various' && t.artist && artist !== m.artist) {
        return { exclude: artist + ' is the credited performer on the Crónica Técnica compilation.' }
      }
      if ((artist === 'MOST SIGNIFICANT BEAT' && /^Música y Electrónica Vol\.[12]$/.test(album)) ||
        (album === 'CONTROL REMOTO 1.0 +' && title.startsWith('M.S.B.: '))) {
        return { exclude: 'Most Significant Beat is a separate project by Saverio Evangelista and Maurizio Martinucci. https://esplendorgeometrico.bandcamp.com/album/m-sica-y-electr-nica-vol-2' }
      }
      if (album === 'BM01' && artist === 'BIOMECHANICA') {
        return { exclude: 'BioMechanica is a separate collaboration by Francisco López and Arturo Lanz. https://esplendorgeometrico.bandcamp.com/album/bm01' }
      }
      if (otherReleases.get(album) === artist && m.artist === artist) {
        return { exclude: album + ' credits ' + artist + ' on the shared label storefront.' }
      }
      break
    case 'eriksumoband':
      if (album === 'Kék Pelikan (Original Motion Picture Soundtrack)' && artist === 'Miklós Preiszner') {
        return { exclude: 'This Kék Pelikan cue credits Miklós Preiszner individually. The album lists both composers.' }
      }
      if (artist === 'Ambrus Tövisházi' &&
        (album === 'Kék Pelikan (Original Motion Picture Soundtrack)' || album === 'THEY WILL SAVE THE wORLD')) {
        return { artist, title, evidence: 'https://eriksumoband.bandcamp.com/music' }
      }
      if (artist === 'The Gomb' && album === 'Breaks (and Amends)') {
        return { artist, title, evidence: 'https://chirecordings.bandcamp.com/album/breaks-and-amends' }
      }
      if (artist === 'The Gomb' && album === 'Claustrophobic Tape Techno') {
        return { artist, title, evidence: 'https://music.apple.com/us/album/claustrophobic-tape-techno-feat-erik-sumo/1211869486' }
      }
      break
    case 'absolutebodycontrol':
      if (album === 'Not So Cold: A Warm Wave Compilation - complete collection' && m.artist === 'Various Artists' &&
        t.artist && artist !== m.artist && !/Absolute Body Control|\bA\.?B\.?C\b/i.test(t.title)) {
        return { exclude: 'Not So Cold is a multi-artist compilation. This track credits ' + artist + '.' }
      }
      if (t.url.endsWith('/track/prodam-digital-industrial-catalog') && artist === '"link in description"') {
        return { exclude: 'Prodam digital catalog announcement linking to the label directory.' }
      }
      break
    case 'chepang':
      if (album === 'BARRIGA DE VERME' && artist === album && /^[IVX]+$/.test(title)) {
        // Keep the collective's own byline for the Chepang and TEST collaboration.
        return { artist, title, evidence: 'https://cvltnation.com/around-the-world-in-13-songs-the-global-grind-of-chepangs-chatta/' }
      }
      break
    case 'uochitoki':
      if (artist === 'Napo xyzt' && album === 'οφις βατρακοβορος') {
        return { exclude: 'Uochi Toki announced this separate release by Napo xyzt on 9 June 2025. https://uochitoki.bandcamp.com/community' }
      }
      if (artist === 'Laze Biose' && album.startsWith('Scusate, secondo voi il dentifricio')) {
        return { exclude: 'Rico and Napo played in Laze Biose before founding Uochi Toki. https://www.latempesta.org/artista/uochi-toki/' }
      }
      if (album === 'Shuriken EP (Uochi Toki + Surgical Beat Bros)' && /^0[12] Surgical Beat Bros - /.test(title)) {
        return { exclude: 'Tracks 1 and 2 on Shuriken are by Surgical Beat Bros. https://corpoc.bandcamp.com/album/shuriken-split-ep' }
      }
      break
    case 'sparkleingrey':
      if (m.artist === p.artist && album === 'Goose Game' && gooseGameRemixers.has(artist)) {
        return { artist, title, evidence: 'https://www.vitalweekly.net/number-827/' }
      }
      if (artist === 'The Last Five Minutes' && (album === artist || album === 'Live Solstice 2025-12-21')) {
        return { exclude: 'The Last Five Minutes is the separate duo of Alberto Carozzi and Matteo Uggeri. https://tl5m.bandcamp.com/music' }
      }
      if (album === 'The Echoes of Thiiings / Fadiiing Echoes' && title === 'Drone for Grey' &&
        artist === 'Crashcars for the Ravers (Claudio Rocchetti)') {
        return { exclude: 'The label credits this independent bonus track to Crashcars for the Ravers. https://www.aferecords.com/releases/afe060lcd.htm' }
      }
      if ((album === 'Perversions of the Aging Savant' && artist === 'Controlled Bleeding') ||
        (album === 'Whale Heart, Whale Heart' && artist === 'Tex La Homa') ||
        (album === 'The Coldest January' && artist === 'Cría Cuervos')) {
        return { exclude: artist + ' is the sole credited act for this track on the split album ' + album + '.' }
      }
      break
  }
}
