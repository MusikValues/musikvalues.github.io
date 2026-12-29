import {newsCountries} from '../src/lib/news-regions.ts'
import { setTimeout as delay } from 'node:timers/promises'
import { XMLParser } from 'fast-xml-parser'
import type { Feed } from '../src/lib/feeds.ts'

export interface Headline { title: string; url: string; date: string; image?: string; countries?:string[] }
export interface Channel {
  source: string
  checked: string
  success: string | null
  empty?: boolean
  items: Headline[]
}
export interface Snapshot { channels: Channel[] }

const parser = new XMLParser({
  ignoreAttributes: false, attributeNamePrefix: '@', parseTagValue: false,
  processEntities: false, removeNSPrefix: true
})
const entities: Record<string, string> = {
  lt:'<', gt:'>', amp:'&', quot:'"', apos:"'", nbsp:' ', rsquo:'’', lsquo:'‘',
  ndash:'–', mdash:'—', hellip:'…', rdquo:'”', ldquo:'“'
}
function decode(s: string) {
  return s.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (whole, entity:string) => {
    if (!entity.startsWith('#')) return entities[entity] ?? whole
    const code = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2),16) : Number(entity.slice(1))
    return code >= 32 && code <= 0x10ffff ? String.fromCodePoint(code) : ' '
  })
}
function array<T>(v: T|T[]|undefined): T[] {
  return Array.isArray(v) ? v : v == null ? [] : [v]
}
function value(field: unknown): string {
  if(Array.isArray(field)) return value(field[0])
  if(typeof field === 'string') return field
  if(field && typeof field === 'object' && '#text' in field) return String(field['#text'])
  return ''
}
// Keep only an image URL. Feed markup is never embedded in the site.
function articleImage(item: Record<string,any>, article: URL): string | undefined {
  function candidate(raw: unknown, width?: string, height?: string) {
    if (typeof raw !== 'string' || !raw.trim() || raw.length > 2048) return
    if ([width,height].some(n => n && parseInt(n,10) < 48)) return
    let url: URL
    // Atom HTML sometimes escapes the query delimiter in both XML and HTML.
    try { url = new URL(decode(raw.trim()).replaceAll('&amp;', '&'),article) } catch { return }
    if (url.protocol !== 'https:' || url.username || url.password || url.port || url.href === article.href) return
    if (!url.hostname.includes('.') || /(?:\.local|\.localhost|\.\d+)\.?$/i.test(url.hostname)) return
    if (/(?:^|[.\/_-])(?:pixel|beacon|spacer|blank|tracking|tracker|1x1|gravatar|avatars?|emoji|smilies|smileys?|wp-smiley|favicon|placeholder)(?:[.\/_-]|$)/i.test(url.host+url.pathname)) return
    if (/\.(?:svgz?|mp[34]|mov|webm|wav|m4a|pdf|html?)$/i.test(url.pathname)) return
    return url.href
  }
  const media = [item,...array(item.group)].filter(Boolean)
  const enclosures = [...array(item.enclosure), ...array(item.link).filter(l=>l?.['@rel']==='enclosure')]
  for (const img of [...media.flatMap(m=>array(m.thumbnail)), ...media.flatMap(m=>array(m.content)),
    ...enclosures, ...array(item.image)]) {
    if (!img) continue
    const raw = img['@url'] ?? img['@href'] ?? img['@src'] ?? value(img.url ?? img)
    if (img['@medium'] && img['@medium'] !== 'image') continue
    if (img['@type'] && !/^image\/(?:png|jpe?g|webp|gif|avif)\b/i.test(img['@type'])) continue
    if (!img['@type'] && !img['@medium'] && enclosures.includes(img) && !/\.(?:png|jpe?g|webp|gif|avif)(?:[?#]|$)/i.test(raw)) continue
    if (typeof img === 'string' && (/[<>\s"']/.test(img) || !/\.(?:png|jpe?g|webp|gif|avif)(?:[?#]|$)/i.test(img))) continue
    const image = candidate(raw,img['@width'],img['@height'])
    if (image) return image
  }
  for (const field of [item.encoded,item.content,item.description,item.summary].flat()) {
    const text = value(field)
    const html = /<img\b/i.test(text) ? text : decode(text)
    for (const [tag] of html.matchAll(/<img\b[^<>]{1,8192}>/gi)) {
      const attrs:Record<string,string> = {}
      for (const match of tag.matchAll(/\s(src|data-src|data-lazy-src|width|height|class)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
        attrs[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4]
      }
      if (/\b(?:emoji|smiley|avatar|tracking|pixel)\b/i.test(attrs.class)) continue
      const image = candidate(attrs['data-src'] || attrs['data-lazy-src'] || attrs.src,attrs.width,attrs.height)
      if (image) return image
    }
  }
}
export function parseFeed(xml:string, now: Date): Headline[] {
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) throw Error('Unsupported XML declaration')
  const root = parser.parse(xml)
  const rows = array(root.rss?.channel?.item ?? root.feed?.entry ?? root.RDF?.item)
  const stories = new Map<string,Headline>()
  for(const item of rows) {
    if (!item) continue
    const title = decode(value(item.title)).replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim()
    if (/^(withdrawn|retracted)\b/i.test(title)) continue
    const raw = value(item.pubDate ?? item.published ?? item.updated ?? item.date)
    if (/^\d{4}-\d{2}-\d{2}/.test(raw)) {
      const day = raw.slice(0,10)
      const stamp = new Date(day + 'T00:00:00Z')
      if (!Number.isFinite(stamp.getTime()) || stamp.toISOString().slice(0,10) !== day) continue
    } else {
      // Check the stated calendar day before the RSS timezone can move it across midnight.
      const named = /^(?:[a-z]+,?\s+)?((\d{1,2})\s+[a-z]+\s+\d{2,4})\b/i.exec(raw)
      if (named && new Date(named[1] + ' 00:00:00 GMT').getUTCDate() !== Number(named[2])) continue
    }
    const time = Date.parse(raw)
    if (!title || title.length > 420 || !Number.isFinite(time) || time > now.getTime()) continue
    if (now.getTime()-time > 100*86400000) continue
    const link = array(item.link).find(l => l && (!l['@rel'] || l['@rel'] === 'alternate'))
    let url: URL
    try { url = new URL(decode(link?.['@href'] ?? value(link))) }
    catch { continue }
    if (!['https:','http:'].includes(url.protocol) || url.username || url.password) continue
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_|fbclid|gclid)/i.test(key)) url.searchParams.delete(key)
    }
    const date = new Date(time).toISOString()
    if ((stories.get(url.href)?.date ?? '') < date) {
      const image = articleImage(item,url)
      // Only keep the country codes, never the text or markup of an article.
      const copy=[item.description,item.summary,item.encoded,item.content].map(value)
        .map(s=>decode(s).replace(/<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>/gi,' ').replace(/<[^>]*>/g,' ')).join(' ').replace(/\s+/g,' ').split('This article was written in Ukraine.')[0].slice(0,6000)
      const countries=newsCountries(title+' '+copy)
      const row:Headline={title,url:url.href,date}
      if(image)row.image=image
      if(countries.length)row.countries=countries
      stories.set(url.href,row)
    }
  }
  return [...stories.values()].sort((a,b) => b.date.localeCompare(a.date)).slice(0,12)
}

const temporaryConnections = new Set([
  'EAI_AGAIN', 'ECONNRESET', 'ETIMEDOUT', 'EPIPE', 'ENETUNREACH', 'EHOSTUNREACH',
  'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_HEADERS_TIMEOUT', 'UND_ERR_SOCKET'
])

// Node wraps transport errors. Log only the code, never addresses or the underlying message.
function fetchCode(error: unknown) {
  if (!(error instanceof TypeError) || error.message !== 'fetch failed') return
  const cause = error.cause
  if (!cause || typeof cause !== 'object' || !('code' in cause)) return
  if (typeof cause.code === 'string' && /^[A-Z][A-Z0-9_]{1,63}$/.test(cause.code)) return cause.code
}

async function requestFeed(feed: Feed, request: typeof fetch) {
  // Both retry paths share one deadline and return the second result directly.
  const signal = AbortSignal.timeout(14000)
  const xmlTypes = 'application/rss+xml, application/atom+xml, application/xml, text/xml'
  const accept = xmlTypes + ', */*;q=0.1'
  const read = (types: string) => request(feed.url, {
    signal, headers: { 'User-Agent':'MusikValues/0.1 (RSS reader)', Accept: types }
  })
  let response: Response
  try {
    response = await read(accept)
  } catch (error) {
    const code = fetchCode(error)
    if (signal.aborted || !code || !temporaryConnections.has(code)) throw error
    const wait = new URL(feed.url).hostname === 'rss.arxiv.org' ? 3000 : 300
    console.warn(feed.source, 'Retrying once after ' + code)
    await delay(wait, undefined, {signal})
    signal.throwIfAborted()
    return read(accept)
  }
  if (response.status !== 415) return response
  // Some publishers reject wildcard media types.
  await response.body?.cancel()
  signal.throwIfAborted()
  return read(xmlTypes)
}

export async function collect(feed: Feed, previous: Channel | undefined, now:Date, request = fetch): Promise<Channel> {
  const checked = now.toISOString()
  try {
    const response = await requestFeed(feed, request)
    if (!response.ok || !response.body) throw Error('HTTP ' + response.status)
    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let xml = '', size = 0
    while (true) {
      const part = await reader.read()
      if (part.done) break
      size += part.value.length
      if (size > 3500000) { await reader.cancel(); throw Error('Feed exceeds size limit') }
      xml += decoder.decode(part.value, {stream:true})
    }
    xml+=decoder.decode()
    const items = parseFeed(xml, now)
    // A named channel (e.g. arXiv on a quiet day) can publish an empty issue.
    // Truncated editions and rejected/undated items are still refresh failures.
    if(!items.length&&/<\/channel>\s*<\/rss>\s*$/i.test(xml)&&!/<item\b/i.test(xml)){
      const channel=parser.parse(xml).rss?.channel
      if(channel?.title&&channel.link&&channel.item===undefined){
        return {source:feed.source,checked,empty:true,success:previous?.success??null,items:previous?.items??[]}
      }
    }
    if (!items.length) throw Error('No recent, dated entries')
    return {source:feed.source,checked,success:checked,items}
  } catch (e) {
    const code = fetchCode(e)
    console.warn(feed.source, code ? 'fetch failed (' + code + ')' : e instanceof Error ? e.message : 'Feed unavailable')
    return {source:feed.source,checked,success:previous?.success ?? null,items:previous?.items ?? []}
  }
}
