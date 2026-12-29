import assert from 'node:assert/strict'
import { test } from 'node:test'
import { mergeNews } from '../scripts/merge-news.ts'

const source = 'Audio Science Review'
const day = '2026-12-29T22:27:36.651Z'
const later = '2026-12-29T22:39:03.900Z'
const older = '2026-12-19T10:47:44.927Z'
const items = [{ title: 'Recent thread', url: 'https://forum.example/item', date: day }]
const verified = { source, checked: day, success: day, items }

test('a later failed check preserves the newest verified stories without claiming success', () => {
  const failed = { source, checked: later, success: older, items: [] }
  const expected = { channels: [{ ...verified, checked: later }] }
  assert.deepEqual(mergeNews({ channels: [verified] }, { channels: [failed] }), expected)
  assert.deepEqual(mergeNews({ channels: [failed] }, { channels: [verified] }), expected)
})

test('an empty edition keeps its status until a newer issue succeeds', () => {
  const empty = { source, checked: later, empty: true, success: null, items: [] }
  assert.deepEqual(mergeNews({ channels: [verified] }, { channels: [empty] }),
    { channels: [{ ...verified, checked: later, empty: true }] })
  const recovered = { ...verified, checked: later, success: later }
  assert.deepEqual(mergeNews({ channels: [{ ...empty, checked: older }] }, { channels: [recovered] }),
    { channels: [recovered] })
})

test('a cache miss is idempotent and other publications stay independent', () => {
  const other = { ...verified, source: 'Another feed' }
  const committed = { channels: [verified] }
  assert.deepEqual(mergeNews(committed, committed), committed)
  assert.deepEqual(mergeNews(committed, { channels: [other] }), { channels: [verified, other] })
})
