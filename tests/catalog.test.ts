import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  byId, cabinets, families, familyKey, familyOf, forGenre, genres, isFamily, newStyles,
  labelOf, links, related, scopeFor, sectionLinks, sections, subgenres, tintOf,
  topicNames, type Section
} from '../src/lib/catalog.ts'
import { desks, feeds, type Feed } from '../src/lib/feeds.ts'
import snapshot from '../src/data/news.json' with { type: 'json' }
import type { Snapshot } from '../scripts/feeds.ts'
import expansion from '../src/data/expansion.json' with {type:'json'}
import guideStyles from '../src/data/review-guides.json' with {type:'json'}

test('every new style is discoverable in the directory with its own references and related pages', () => {
  assert.deepEqual(newStyles,new Set(guideStyles.map(style=>style.id)))
  for (const style of [...expansion,...guideStyles]) {
    assert.equal(familyKey(style.id), style.parent ?? style.id)
    for (const other of style.related) {
      assert.ok(related(style.id).includes(other), style.id + ' / ' + other)
      assert.ok(related(other).includes(style.id))
    }
    const topics = new Set(links.filter(l=>l.genres.includes(style.id)).flatMap(l=>l.topics))
    assert.deepEqual(topics, new Set(Object.keys(topicNames)), style.name)
  }
})

test('every style has a unique route, one family and a consistent label and color', () => {
  assert.ok(families.length)
  assert.equal(byId.size, genres.length)
  for (const family of families) {
    assert.ok(isFamily(family.id))
    assert.ok(family.children.length, family.name)
    assert.ok(tintOf(family.id), family.name)
    for (const genre of [family, ...family.children]) {
      assert.equal(byId.get(genre.id), genre)
      assert.equal(labelOf(genre.id), genre.name)
      assert.equal(familyOf(genre.id), family)
      assert.equal(familyKey(genre.id), family.id)
      assert.equal(tintOf(genre.id), tintOf(family.id))
      assert.equal(isFamily(genre.id), genre === family)
    }
  }
})

test('family pages collect all child resources and explain their scope', () => {
  for (const family of families) {
    const resources = forGenre(family.id)
    const children = new Set(family.children.map(child => child.id))
    for (const link of links) {
      const child = link.genres.find(id => children.has(id))
      const direct = link.genres.includes(family.id)
      if (!link.genres.length) continue
      assert.equal(resources.includes(link), direct || !!child, family.id + ' / ' + link.id)
      if (direct || child) {
        assert.equal(scopeFor(link, family.id), direct ? family.name : labelOf(child!))
      }
    }
  }
})

test('subgenres prioritize direct sources, then family references, then shared material', () => {
  const shared = links.filter(link => !link.genres.length)
  for (const { id, name } of subgenres) {
    const family = familyOf(id)
    const direct = links.filter(link => link.genres.includes(id))
    const broader = links.filter(link => link.genres.includes(family.id) && link.genres.every(isFamily))
    assert.ok(direct.length, 'No direct source for ' + name)
    assert.deepEqual(forGenre(id).map(link => link.id),
      [...direct, ...broader, ...shared].map(link => link.id), name)
    for (const link of direct) assert.equal(scopeFor(link, id), name)
    for (const link of broader) assert.equal(scopeFor(link, id), family.name)
    for (const link of shared) assert.equal(scopeFor(link, id), 'Shared reference')
  }
})

test('related links connect genres without importing another style’s reading list', () => {
  assert.ok(related('dub-techno').includes('dub'))
  assert.ok(related('romanian-folk').includes('bulgarian-folk'))
  for (const [id, other] of [
    ['romanian-folk', 'dub-techno'], ['dub-techno', 'romanian-folk'],
    ['romanian-folk', 'bulgarian-folk'], ['dub-techno', 'techno'], ['dub-techno', 'dub']
  ]) {
    const resources = forGenre(id)
    assert.ok(!resources.some(link => link.genres.includes(other) && !link.genres.includes(id)),
      id + ' inherited unrelated resources from ' + other)
  }
})

test('every genre family leads to practical material, a community and scientific work', () => {
  for (const family of families) {
    const direct = links.filter(link => link.genres.includes(family.id))
    for (const topics of [Object.keys(sections.studio.topics), Object.keys(sections.communities.topics), ['studies']]) {
      assert.ok(direct.some(link => link.topics.some(t => topics.includes(t))), family.name + ' / ' + topics.join(', '))
    }
  }
})

test('every topic is reachable from each genre and its directory section', () => {
  const topics = new Set(Object.keys(topicNames))
  for (const { id } of genres) {
    assert.deepEqual(new Set(forGenre(id).flatMap(link => link.topics)), topics, id)
  }
  for (const key of Object.keys(sections) as Section[]) {
    const sectionTopics = Object.keys(sections[key].topics)
    const expected = links.filter(link => sectionTopics.some(topic => link.topics.includes(topic)))
    assert.deepEqual(sectionLinks(key).map(link => link.id), expected.map(link => link.id), key)
  }
})

test('each soundsystem role has ten distinct plans in the DIY section', () => {
  const diy = sectionLinks('diy')
  for (const role of ['sub', 'kick', 'top']) {
    assert.ok(cabinets[role])
    const plans = diy.filter(link => link.type === role)
    assert.equal(plans.length, 10, role)
    assert.equal(new Set(plans.map(link => link.url)).size, 10, role)
    assert.ok(plans.every(link => link.topics.includes('soundsystem')), role)
  }
})

test('configured feeds cover all desks and families even when sources are offline', () => {
  assert.equal(new Set(feeds.map(feed => feed.source)).size, feeds.length)
  assert.deepEqual(new Set(feeds.map(feed => feed.desk)), new Set(Object.keys(desks)))
  assert.deepEqual(new Set(feeds.flatMap(feed => feed.family ? [feed.family] : [])),
    new Set(families.map(family => family.id)))
  for (const feed of feeds) assert.equal(new URL(feed.url).protocol, 'https:', feed.source)
})

test('news keeps the newest copy, excludes stale items and matches title or family', async t => {
  // Only the in-memory JSON import changes. Tests never refresh or depend on live headlines.
  const data: Snapshot = snapshot
  const saved = data.channels
  t.after(() => { data.channels = saved })
  const now = Date.parse('2026-03-08T12:00:00Z')
  t.mock.method(Date, 'now', () => now)
  const checked = new Date(now).toISOString()
  const item = (slug: string, title: string, days: number) => ({
    url: 'https://news.example/' + slug, title, date: new Date(now - days * 86_400_000).toISOString()
  })
  const channel = (feed: Feed, ...items: ReturnType<typeof item>[]) =>
    ({ source: feed.source, checked, success: checked, items })
  const folk = feeds.find(feed => feed.family === 'folk')!
  const electronic = feeds.find(feed => feed.family === 'electronic')!
  const research = feeds.find(feed => feed.desk === 'research')!
  data.channels = [
    channel(folk, item('folk', 'Songs from the mountains', 4), item('old', 'Romanian folk', 150)),
    channel(electronic, item('synth', 'A new oscillator', 1), item('echo', 'Dub techno sets', 5)),
    channel(research, item('echo', 'DUB TECHNO and audio effects', 2),
      item('other', 'Solar weather', 3), item('field', 'Romanian folk music', 3))
  ]
  const { channels, stories, updates, lastChecked, timestamp } = await import('../src/lib/news.ts')
  assert.deepEqual(channels.map(channel => channel.source), feeds.map(feed => feed.source))
  assert.equal(lastChecked, checked)
  assert.equal(timestamp(checked), '8 Mar 2026 · 12:00 UTC')
  assert.deepEqual(stories.map(s => s.title), [
    'A new oscillator', 'DUB TECHNO and audio effects', 'Romanian folk music', 'Songs from the mountains'
  ])
  for (const story of stories) assert.equal(story.section, desks[story.desk])
  assert.deepEqual(updates('dub-techno').map(s => s.source), [electronic.source, research.source])
  assert.deepEqual(updates('romanian-folk').map(s => s.source), [research.source, folk.source])
})
