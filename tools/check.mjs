import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const catalog = readFileSync(new URL('../assets/catalog.js', import.meta.url), 'utf8')
const [categories, sources, records, dates] = catalog.trim().split(/^const \w+ = /m).slice(1).map(s => JSON.parse(s))
const paths = new Set()
const page = new Set()
const verifyStamp = stamp => {
  assert.match(stamp, /^\d{14}$/)
  const [y, mo, d, h, mi, s] = stamp.match(/^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)$/).slice(1).map(Number)
  const parsed = new Date(Date.UTC(y, mo - 1, d, h, mi, s))
  assert.equal(parsed.toISOString().replace(/\D/g, '').slice(0, 14), stamp)
}
dates.forEach(verifyStamp)
assert.deepEqual(dates, [...new Set(dates)].sort())
for (const r of records) {
  assert.ok(r.title && r.series && r.type && categories[r.group])
  assert.ok(!paths.has(r.path), r.path)
  assert.match(r.path, /^\/(?:lib|game2?|books|research|comics|works|horoscope|snowtalk|SectTalk|home_under\.asp)(?:\/[a-zA-Z\d._-]*)*(?:#\d+)?$/)
  assert.doesNotMatch(r.path, /\.\.|\/\//)
  assert.doesNotMatch(r.title, /[<>�@]/)
  verifyStamp(r.stamp)
  if (r.published) {
    assert.match(r.published, /^\d{4}-\d\d(-\d\d)?$/)
    assert.ok(!isNaN(Date.parse(r.published)))
  }
  paths.add(r.path)
  page.add(r.path.split('#')[0])
}
for (const r of records.filter(r => r.via)) {
  const src = sources[r.via]
  assert.ok(records.some(s => s.title === src.title && s.path === src.path && s.stamp === src.stamp))
}
const app = readFileSync(new URL('../assets/site.js', import.meta.url), 'utf8')
for (const [,stamp] of app.matchAll(/'(\d{14})':/g)) assert.ok(dates.includes(stamp))
console.log('館藏', paths.size, '筆，網頁路徑', page.size, '條，首頁時間點', dates.length, '筆')
