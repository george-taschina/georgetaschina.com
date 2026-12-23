import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

test('sitemap lists / and /en with xhtml hreflang alternates', () => {
  const xml = readFileSync('public/sitemap.xml', 'utf8')
  assert.ok(xml.includes('<loc>https://georgetaschina.com/</loc>'))
  assert.ok(xml.includes('<loc>https://georgetaschina.com/en</loc>'))
  assert.ok(xml.includes('xhtml:link'))
  assert.ok(xml.includes('hreflang="it"'))
  assert.ok(xml.includes('hreflang="en"'))
  assert.ok(xml.includes('hreflang="x-default"'))
  assert.ok(xml.includes('2026-12-23'))
})

test('webmanifest matches new palette, lang and valid icons', () => {
  const m = JSON.parse(readFileSync('public/site.webmanifest', 'utf8'))
  assert.equal(m.name, 'George Cosmin Taschina')
  assert.equal(m.lang, 'it')
  assert.equal(m.theme_color, '#FBFAF6')
  assert.equal(m.background_color, '#FBFAF6')
  assert.equal(m.start_url, '/')
  for (const icon of m.icons) {
    assert.ok(existsSync(`public${icon.src}`), `icon missing: ${icon.src}`)
  }
})

test('favicon uses navy and GT with no old bronze or Geist', () => {
  const svg = readFileSync('public/favicon.svg', 'utf8')
  assert.ok(svg.includes('#17233D'))
  assert.ok(svg.includes('>GT<'))
  assert.ok(!svg.includes('#a08672') && !svg.includes('Geist'))
})

test('CLAUDE.md documents new architecture and bans old brief', () => {
  const doc = readFileSync('CLAUDE.md', 'utf8')
  for (const bad of ['Linear, Vercel', 'inspired by Linear', 'Voucher', '366 105 6834', 'telephone', 'sections/']) {
    assert.ok(!doc.includes(bad), `CLAUDE.md still mentions ${bad}`)
  }
  assert.ok(doc.includes('app/pages/en.vue'))
  assert.ok(doc.includes('app/lib/content.it.ts'))
  assert.ok(doc.includes('npm test') || doc.includes('node --test tests/*.test.mjs'))
  assert.ok(doc.includes('2019'))
})
