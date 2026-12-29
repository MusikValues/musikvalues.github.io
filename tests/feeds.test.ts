import assert from 'node:assert/strict'
import { test } from 'node:test'
import { collect, parseFeed, type Channel } from '../scripts/feeds.ts'
import { feeds, type Feed } from '../src/lib/feeds.ts'
import { newsChannels } from '../src/lib/news.ts'

const now = new Date('2026-03-08T12:00:00Z')
const checked = now.toISOString()
const published = '2026-03-06T09:00:00.000Z'
const feed: Feed = { source: 'Test Wire', url: 'https://news.example/feed', desk: 'music' }
const story = { title: 'Studio notes', url: 'https://news.example/studio', date: published }
const previous: Channel = {
  source: feed.source,
  checked: '2026-03-07T21:00:00.000Z',
  success: '2026-03-07T15:00:00.000Z',
  items: [{ title: 'Previous story', url: 'https://news.example/previous', date: published }]
}

function rss(...items: string[]) {
  return `<rss version="2.0"><channel>${items.join('')}</channel></rss>`
}

function item({ title = story.title, url = story.url, date = published } = {}) {
  return `<item><title>${title}</title><link>${url}</link><pubDate>${date}</pubDate></item>`
}

test('a mixed news snapshot keeps fresh, cached, first-run empty and unchecked feeds distinct', async () => {
  const [fresh, cached, firstRun, unchecked] = feeds
  const emptyIssue = async () => new Response(rss('<title>Sound</title><link>https://news.example/</link>'))
  const channels: (Feed & Required<Channel>)[] = newsChannels({ channels: [
    await collect(firstRun, undefined, now, emptyIssue),
    await collect(cached, { ...previous, source: cached.source }, now, emptyIssue),
    await collect(fresh, undefined, now, async () => new Response(rss(item())))
  ] })
  assert.deepEqual(channels.slice(0, 4), [
    { ...fresh, checked, success: checked, empty: false, items: [story] },
    { ...cached, checked, success: previous.success, empty: true, items: previous.items },
    { ...firstRun, checked, success: null, empty: true, items: [] },
    { ...unchecked, checked: '', success: null, empty: false, items: [] }
  ])
})

test('RSS converts time zones and decodes plain text from CDATA and HTML entities', () => {
  const xml = rss(item({
    title: '<![CDATA[  <b>Drums</b>   &amp;\n bass &#8212; &#x1F3B5; &nbsp; ]]>',
    url: 'https://news.example/session?utm_medium=rss&amp;take=2&amp;gclid=123',
    date: 'Fri, 06 Mar 2026 11:00:00 +0200'
  }))
  assert.deepEqual(parseFeed(xml, now), [
    { title: 'Drums & bass — 🎵', url: 'https://news.example/session?take=2', date: published }
  ])
})

test('Atom uses alternate links, prefers published and falls back to updated', () => {
  const xml = `<feed xmlns="http://www.w3.org/2005/Atom">
    <entry>
      <title type="html">&lt;em&gt;Studio&lt;/em&gt; notes</title>
      <link rel="self" href="https://news.example/entry.xml"/>
      <link rel="alternate" href="${story.url}"/>
      <published>${published}</published><updated>${checked}</updated>
    </entry>
    <entry>
      <title>New single</title><link href="http://news.example/single"/>
      <updated>2026-03-07T08:30:00Z</updated>
    </entry>
  </feed>`
  assert.deepEqual(parseFeed(xml, now), [
    { title: 'New single', url: 'http://news.example/single', date: '2026-03-07T08:30:00.000Z' },
    story
  ])
})

test('RSS 1.0 uses namespaced RDF items and Dublin Core dates', () => {
  const xml = `<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
    xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns="http://purl.org/rss/1.0/">
    <item rdf:about="${story.url}">
      <title>${story.title}</title><link>${story.url}</link><dc:date>${published}</dc:date>
    </item>
  </rdf:RDF>`
  assert.deepEqual(parseFeed(xml, now), [story])
})

function thumbnail(fields: string) {
  const xml = rss(item().replace('</item>', fields + '</item>'))
  return parseFeed(xml,now)[0].image
}

test('RSS prefers the thumbnail and accepts grouped media and image enclosures', () => {
  assert.equal(thumbnail('<media:content url="/full.png"/><media:thumbnail url="//cdn.example/cover.jpg"/>'),
    'https://cdn.example/cover.jpg')
  assert.equal(thumbnail('<media:group><media:content medium="image" url="/art?i=4&amp;s=240"/></media:group>'),
    'https://news.example/art?i=4&s=240')
  assert.equal(thumbnail('<enclosure type="audio/mpeg" url="/song.mp3"/><enclosure type="image/webp" url="photo.webp"/>'),
    'https://news.example/photo.webp')
})

test('Atom image enclosures preserve the alternate link as the destination', () => {
  const xml = '<feed><entry><link rel="enclosure" type="image/jpeg" href="/cover.jpg"/>' +
    '<link rel="alternate" href="' + story.url + '"/><title>' + story.title + '</title><updated>' + published + '</updated></entry></feed>'
  assert.deepEqual(parseFeed(xml, now), [{ ...story, image:'https://news.example/cover.jpg' }])
})

test('encoded HTML and CDATA expose only the first suitable image URL', () => {
  assert.equal(thumbnail('<content><![CDATA[<img src="pic.jpg?v=1">]]></content>'),
    'https://news.example/pic.jpg?v=1')
  assert.equal(thumbnail('<summary><![CDATA[<img src="pic.jpg?v=1&amp;amp;width=160">]]></summary>'),
    'https://news.example/pic.jpg?v=1&width=160')
  assert.equal(thumbnail('<description>&lt;img src=&quot;./cover.jpg&quot;&gt;</description>'),
    'https://news.example/cover.jpg')
  assert.equal(thumbnail('<content:encoded><![CDATA[<img src="logo.png" width=30><img class="emoji" src="smile.png">' +
    '<img src="blank.gif" data-src=\'/cover.jpeg?w=160&amp;h=100\'><img src="other.jpg">]]></content:encoded>'),
    'https://news.example/cover.jpeg?w=160&h=100')
})

test('unsafe image URLs, tiny beacons and non-image media never replace a headline', () => {
  for (const raw of ['javascript:void(0)','data:image/png;base64,QQ==','https://user:pass@news.example/x.jpg',
    'https://localhost/photo.png','https://127.0.0.1/photo.png','/smilies/yay.png','/pixel.gif','/logo.svg','/track.mp3']) {
    assert.equal(thumbnail('<media:thumbnail url="'+raw+'"/>'),undefined,raw)
  }
  assert.equal(thumbnail('<media:thumbnail width="1" url="/track.jpg"/><enclosure url="/audio" type="audio/mp4"/>'),undefined)
})

test('journal feeds can repeat a title and mark older publications as retracted', () => {
  const xml = rss(
    item().replace('</title>', '</title><dc:title>Other title</dc:title>'),
    item({ title: 'WITHDRAWN: Old abstract', url: story.url + '/withdrawn' }),
    item({ title: 'Retracted article', url: story.url + '/retracted' })
  )
  assert.deepEqual(parseFeed(xml, now), [story])
})

test('duplicate URLs collapse to their newest story regardless of feed order', () => {
  const newer = item({ date: checked, title: 'Revised', url: story.url + '?UTM_source=page&amp;fbclid=x' })
  const other = item({ url: story.url + '?take=2' })
  for (const xml of [rss(item(), newer, other), rss(newer, other, item())]) {
    assert.deepEqual(parseFeed(xml, now), [
      { ...story, title: 'Revised', date: checked },
      { ...story, url: story.url + '?take=2' }
    ])
  }
})

test('malformed, missing, future and stale dates are excluded at the exact cutoff', () => {
  const cutoff = now.getTime() - 100 * 86_400_000
  const invalid = ['', 'not a date', '2026-13-01T00:00:00Z',
    new Date(now.getTime() + 1).toISOString(), new Date(cutoff - 1).toISOString()]
  const xml = rss(...invalid.map((date, i) => item({ date, url: story.url + '/bad' + i })),
    item({ date: checked }), item({ date: new Date(cutoff).toISOString(), url: story.url + '/oldest' }))
  assert.deepEqual(parseFeed(xml, now), [
    { ...story, date: checked },
    { ...story, date: new Date(cutoff).toISOString(), url: story.url + '/oldest' }
  ])
})

test('impossible ISO calendar dates cannot roll forward into March', () => {
  const xml = rss(
    item({ date: '2026-02-29T00:00:00Z' }),
    item({ date: '2026-02-30T12:00:00Z' })
  )
  assert.deepEqual(parseFeed(xml, now), [])
})

test('named-month RSS dates reject invalid days before timezone conversion', () => {
  const xml = rss(
    item({ date: '30 Feb 2026 12:00:00 GMT' }),
    item({ date: 'Sun, 29 Feb 2026 00:15:00 +0200' }),
    item({ date: 'Fri, 31 Apr 2026 23:00:00 -0300' })
  )
  assert.deepEqual(parseFeed(xml, new Date('2026-05-04T00:00:00Z')), [])
})

test('named-month RSS dates allow leap days and one-digit dates across midnight', () => {
  const xml = rss(
    item({ date: 'Thu, 29 Feb 2024 23:30:00 -0300' }),
    item({ date: '1 Mar 2024 00:15:00 +0200', url: story.url + '/second' })
  )
  assert.deepEqual(parseFeed(xml, new Date('2024-03-01T04:00:00Z')), [
    { ...story, date: '2024-03-01T02:30:00.000Z' },
    { ...story, url: story.url + '/second', date: '2024-02-29T22:15:00.000Z' }
  ])
})

test('valid leap days survive timezone conversion across midnight', () => {
  const xml = rss(item({ date: '2024-02-29T23:30:00-03:00' }))
  assert.deepEqual(parseFeed(xml, new Date('2024-03-01T04:00:00Z')), [
    { ...story, date: '2024-03-01T02:30:00.000Z' }
  ])
})

test('unsafe links and unusable titles do not discard valid siblings', () => {
  const links = ['file:///tmp/song', 'ftp://news.example/track', 'mailto:artist@example.org',
    'javascript:void(0)', 'data:text/plain,song', 'https://user:pass@news.example/',
    '/relative', '//news.example/relative', 'invalid', '']
  const titles = ['', '    ', '&lt;br&gt;', 'a'.repeat(421)]
  assert.deepEqual(parseFeed(rss(
    ...links.map(url => item({ url })),
    ...titles.map((title, i) => item({ title, url: story.url + '/bad' + i })),
    item()
  ), now), [story])
})

test('only the 12 most recent distinct headlines are kept', () => {
  const entries = Array.from({ length: 16 }, (_, i) => ({
    ...story, date: new Date(now.getTime() - 1000 * i).toISOString(), url: story.url + '/' + i
  }))
  const xml = rss(...entries.map(item).reverse(), item(entries[1]))
  assert.deepEqual(parseFeed(xml, now), entries.slice(0, 12))
})

test('XML declarations that define a doctype or custom entities are refused', () => {
  assert.throws(() => parseFeed('<!DOCTYPE rss>' + rss(item()), now))
  assert.throws(() => parseFeed('<!ENTITY test "example">' + rss(item()), now))
})

test('a successful refresh replaces the previous items and decodes UTF-8 across chunks', async () => {
  const title = 'New 🎧 review'
  const bytes = new TextEncoder().encode(rss(item({ title })))
  const split = bytes.indexOf(0xf0) + 1
  const result = await collect(feed, previous, now, async () => new Response(new ReadableStream({
    start(controller) {
      controller.enqueue(bytes.slice(0, split))
      controller.enqueue(bytes.slice(split))
      controller.close()
    }
  })))
  assert.deepEqual(result, { source: feed.source, checked, success: checked, items: [{ ...story, title }] })
})

test('Audio Science Review uses the published DIY Audio Forum RSS endpoint', () => {
  const asr = feeds.filter(f => f.source === 'Audio Science Review')
  assert.equal(asr.length, 1)
  assert.equal(asr[0].url, 'https://www.audiosciencereview.com/forum/index.php?forums/diy-audio-forum.39/index.rss')
  assert.equal(asr[0].forumUrl, 'https://www.audiosciencereview.com/forum/index.php?forums/diy-audio-forum.39/')
})

function fetchFailure(code: string) {
  const cause = Object.assign(new Error('private transport details'), { code })
  return new TypeError('fetch failed', { cause })
}

test('a transient connection reset recovers once within the same request deadline', async t => {
  const warn = t.mock.method(console, 'warn', () => {})
  const attempts: RequestInit[] = []
  const result = await collect(feed, previous, now, async (_, init = {}) => {
    attempts.push(init)
    if (attempts.length === 1) throw fetchFailure('ECONNRESET')
    return new Response(rss(item()))
  })
  assert.equal(attempts.length, 2)
  assert.ok(attempts[0].signal instanceof AbortSignal)
  assert.equal(attempts[1].signal, attempts[0].signal)
  assert.deepEqual(attempts[1].headers, attempts[0].headers)
  assert.deepEqual(result, { source: feed.source, checked, success: checked, items: [story] })
  const log = warn.mock.calls.flatMap(call => call.arguments).join(' ')
  assert.match(log, /ECONNRESET/)
  assert.doesNotMatch(log, /private transport details/)
})

for (const sequence of [['EAI_AGAIN', '415'], ['415', 'UND_ERR_SOCKET'], ['ETIMEDOUT', 'ECONNRESET']]) {
  test(`${sequence.join(' then ')} never causes a third request`, async t => {
    const warn = t.mock.method(console, 'warn', () => {})
    let attempts = 0
    const result = await collect(feed, previous, now, async () => {
      const code = sequence[attempts++]
      if (!code) return new Response(rss(item()))
      if (code === '415') return new Response(null, { status: 415 })
      throw fetchFailure(code)
    })
    assert.equal(attempts, 2)
    assert.deepEqual(result, { ...previous, checked })
    const log = warn.mock.calls.flatMap(call => call.arguments).join(' ')
    assert.ok(log.includes(sequence[1]))
    assert.doesNotMatch(log, /private transport details/)
  })
}

test('HTTP 415 retries the same feed with an XML-only Accept header', async () => {
  const attempts: { url: string; accept: string }[] = []
  const result = await collect(feed, previous, now, async (input, init) => {
    const url = input instanceof Request ? input.url : String(input)
    const accept = new Headers(init?.headers).get('accept') ?? ''
    attempts.push({ url, accept })
    if (attempts.length === 1) return new Response(null, { status: 415 })
    return new Response(rss(item()))
  })
  assert.deepEqual(attempts.map(a => a.url), [feed.url, feed.url])
  assert.notEqual(attempts[1].accept, attempts[0].accept)
  for (const type of attempts[1].accept.split(',')) {
    assert.match(type.split(';')[0].trim(), /^(?:application\/(?:rss\+xml|atom\+xml|xml)|text\/xml)$/i)
  }
  assert.deepEqual(result, { source: feed.source, checked, success: checked, items: [story] })
})

for (const [status, limit] of [[415, 2], [403, 1], [429, 1]]) {
  test(`HTTP ${status} stops after ${limit === 1 ? 'one request' : 'one retry'} and preserves the previous successful edition`, async t => {
    t.mock.method(console, 'warn', () => {})
    let attempts = 0
    const result = await collect(feed, previous, now, async () => {
      attempts++
      return new Response(rss(item()), { status: attempts <= limit ? status : 200 })
    })
    assert.equal(attempts, limit)
    assert.deepEqual(result, { ...previous, checked })
  })
}

const failures: Record<string, () => Promise<Response>> = {
  'network error': async () => { throw new Error('Offline') },
  'caller abort': async () => { throw new DOMException('Aborted', 'AbortError') },
  'certificate failure': async () => { throw fetchFailure('CERT_HAS_EXPIRED') },
  'unknown fetch failure': async () => { throw new TypeError('fetch failed') },
  'HTTP error': async () => new Response(rss(item()), { status: 503 }),
  'missing body': async () => new Response(null, { status: 204 }),
  'no recent items': async () => new Response(rss(item({ date: '2020-01-01' }))),
  'unsupported XML': async () => new Response('<!DOCTYPE rss>' + rss(item())),
  'oversized body': async () => new Response(rss(item(), ' '.repeat(3_500_001)))
}

for (const [reason, request] of Object.entries(failures)) {
  test(`a failed refresh preserves the last successful snapshot on ${reason}`, async t => {
    t.mock.method(console, 'warn', () => {})
    const once = t.mock.fn(request)
    assert.deepEqual(await collect(feed, previous, now, once), { ...previous, checked })
    assert.equal(once.mock.callCount(), 1)
  })
}

test('a first-run failure records the attempt without inventing a successful refresh', async t => {
  t.mock.method(console, 'warn', () => {})
  const result = await collect(feed, undefined, now, async () => new Response(rss()))
  assert.deepEqual(result, { source: feed.source, checked, success: null, items: [] })
})

test('a failed source retains older cached headlines for the UI to filter', async t => {
  t.mock.method(console, 'warn', () => {})
  const older = { ...previous, items: [{ ...story, date: '2024-01-01T12:00:00.000Z' }] }
  const result = await collect(feed, older, now, async () => new Response(rss()))
  assert.deepEqual(result, { ...older, checked })
})
