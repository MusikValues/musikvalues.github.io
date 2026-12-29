import type { Section } from './catalog.ts'

export const desks = {
  music: 'Genres & releases', performance: 'Performance', composition: 'Songwriting',
  production: 'Production', recording: 'Recording', mixing: 'Mixing & mastering',
  tech: 'Sound design & innovation', research: 'Studies & science news', archives: 'Archives',
  community: 'Forum discussions', diy: 'DIY & speakers', synths: 'Synths', vst: 'Plugins & DSP'
} as const
export type Desk = keyof typeof desks
export const sectionDesks: Record<Section, Desk[]> = {
  studio: ['performance','composition','production','recording','mixing','tech'],
  research: ['research','tech','archives'],
  communities: ['community'],
  diy: ['diy','synths','vst']
}
export type Feed = { source: string; url: string; desk: Desk; family?: string; forumUrl?: string }

export const feeds: Feed[] = [
  { source: 'A Closer Listen', url: 'https://acloserlisten.com/feed/', desk: 'music', family: 'experimental' },
  { source: 'Journal of Gospel Music', url: 'https://journalofgospelmusic.com/feed/', desk: 'music', family: 'gospel' },
  { source: 'Film Music Reporter', url: 'https://filmmusicreporter.com/feed/', desk: 'music', family: 'soundtrack' },
  { source: 'Bandcamp Daily', url: 'https://daily.bandcamp.com/feed', desk: 'music' },
  { source: 'Pitchfork', url: 'https://pitchfork.com/feed/feed-news/rss', desk: 'music' },
  { source: 'Attack Magazine', url: 'https://www.attackmagazine.com/feed/', desk: 'production', family: 'electronic' },
  { source: 'Trommel', url: 'https://trommelmusic.com/feed/', desk: 'music', family:'electronic' },
  { source: 'Inverted Audio', url: 'https://inverted-audio.com/feed/', desk: 'music', family:'electronic' },
  { source: 'The Ransom Note', url: 'https://www.theransomnote.com/feed/', desk: 'music' },
  { source: 'XXL', url: 'https://www.xxlmag.com/feed/', desk: 'music', family: 'hip-hop' },
  { source: 'DancehallMag', url: 'https://www.dancehallmag.com/feed', desk: 'music', family: 'reggae-dub' },
  { source: 'JazzTimes', url: 'https://www.jazztimes.com/feed/', desk: 'music', family: 'jazz' },
  { source: 'The Violin Channel', url: 'https://theviolinchannel.com/feed/', desk: 'performance', family: 'classical' },
  { source: 'Blues Blast Magazine', url: 'https://www.bluesblastmagazine.com/feed/', desk: 'music', family: 'blues' },
  { source: 'KLOF Magazine', url: 'https://klofmag.com/feed/', desk: 'music', family: 'folk' },
  { source: 'Country Universe', url: 'https://www.countryuniverse.net/feed/', desk: 'music', family: 'country' },
  { source: 'Dying Scene', url: 'https://dyingscene.com/feed/', desk: 'music', family: 'punk' },
  { source: 'MetalSucks', url: 'https://www.metalsucks.net/feed/', desk: 'music', family: 'metal' },
  { source: 'Blues Rock Review', url: 'https://bluesrockreview.com/feed', desk: 'music', family: 'rock' },
  { source: 'Rated R&B', url: 'https://ratedrnb.com/feed/', desk: 'music', family: 'rnb-soul' },
  { source: 'Billboard Latin', url: 'https://www.billboard.com/c/music/latin/feed/', desk: 'music', family: 'latin' },
  { source: 'Music In Africa', url: 'https://musicinafrica.net/feed/', desk: 'music', family: 'african' },
  { source: 'Billboard Pop', url: 'https://www.billboard.com/c/music/pop/feed/', desk: 'music', family: 'pop' },
  { source: 'Music Plus India', url: 'https://www.musicplus.in/feed/', desk: 'music', family: 'south-asian' },
  { source: 'Premier Guitar', url: 'https://www.premierguitar.com/feeds/feed.rss', desk: 'performance' },
  { source: 'Songwriting Magazine', url: 'https://www.songwritingmagazine.co.uk/feed/', desk: 'composition' },
  { source: 'Sound On Sound', url: 'https://www.soundonsound.com/rss.xml', desk: 'production' },
  { source: 'Tape Op', url: 'https://tapeop.com/rss', desk: 'recording' },
  { source: 'Production Expert', url: 'https://www.production-expert.com/production-expert-1?format=rss', desk: 'production' },
  { source: 'Mastering The Mix', url: 'https://www.masteringthemix.com/blogs/learn.atom', desk: 'mixing' },
  { source: 'Create Digital Music', url: 'https://cdm.link/feed/', desk: 'tech' },
  { source: 'arXiv · Sound preprints', url: 'https://rss.arxiv.org/rss/cs.SD', desk: 'research' },
  { source: 'Acoustical Society of America · Acoustics.org', url: 'https://acoustics.org/feed/', desk: 'research' },
  { source: 'Acta Acustica', url: 'https://acta-acustica.edpsciences.org/articles/aacus/issue/rss.xml', desk: 'research' },
  { source: 'Empirical Musicology Review', url: 'https://emusicology.org/feed/', desk: 'research' },
  { source: 'MIT News · Music', url: 'https://news.mit.edu/rss/topic/music', desk: 'research' },
  { source: 'Psychology of Music', url: 'https://journals.sagepub.com/action/showFeed?type=etoc&feed=rss&jc=poma', desk: 'research' },
  { source: 'Musicae Scientiae', url: 'https://journals.sagepub.com/action/showFeed?type=etoc&feed=rss&jc=msxa', desk: 'research' },
  { source: 'MusicRadar · Plugins', url: 'https://www.musicradar.com/feeds/tag/plugins', desk: 'vst' },
  { source: 'Library of Congress', url: 'https://blogs.loc.gov/music/feed/', desk: 'archives' },
  { source: 'Elektronauts', url: 'https://www.elektronauts.com/latest.rss', desk: 'community' },
  { source: 'Audio Science Review', desk: 'diy',
    url: 'https://www.audiosciencereview.com/forum/index.php?forums/diy-audio-forum.39/index.rss',
    forumUrl: 'https://www.audiosciencereview.com/forum/index.php?forums/diy-audio-forum.39/' },
  { source: 'Hackaday', url: 'https://hackaday.com/tag/audio/feed/', desk: 'diy' },
  { source: 'Synthtopia', url: 'https://www.synthtopia.com/feed/', desk: 'synths' },
  { source: 'JUCE Forum', url: 'https://forum.juce.com/latest.rss', desk: 'vst' }
]
