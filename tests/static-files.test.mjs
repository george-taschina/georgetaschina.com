import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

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
  assert.ok(!/red[- ]thread|basting-thread/i.test(doc), 'CLAUDE.md must not reference removed red-thread motif')
  assert.ok(doc.includes('verify-browser.mjs'))
  assert.ok(doc.includes('hero-settle'))
})

test('.dockerignore protects Alpine build stage from host node_modules and .output', () => {
  assert.ok(existsSync('.dockerignore'), '.dockerignore missing')
  const lines = readFileSync('.dockerignore', 'utf8').split('\n').map((l) => l.trim()).filter(Boolean)
  for (const needed of ['node_modules', '.output', '.nuxt', '.git']) {
    assert.ok(lines.includes(needed), `.dockerignore missing ${needed}`)
  }
})

test('fallback favicon PNGs and ICO match navy GT design, not old black mark', () => {
  const py = [
    'from PIL import Image',
    'import json',
    'out = {}',
    "for n in ['favicon-16x16.png', 'favicon-32x32.png', 'apple-touch-icon.png']:",
    "    im = Image.open('public/' + n).convert('RGB')",
    "    out[n] = list(im.getpixel((im.size[0] - 3, 2)))",
    "ico = Image.open('public/favicon.ico')",
    "raw_sizes = ico.ico.sizes() if callable(getattr(ico.ico, 'sizes', None)) else ico.ico.sizes",
    "out['ico_sizes'] = sorted([list(s) for s in raw_sizes])",
    "f32 = Image.open('public/favicon-32x32.png').convert('RGB')",
    "out['f32_center'] = list(f32.getpixel((16, 16)))",
    'print(json.dumps(out))',
  ].join('\n')
  const out = JSON.parse(execFileSync('python3', ['-c', py], { encoding: 'utf8' }))
  assert.deepEqual(out['favicon-32x32.png'], [23, 35, 61])
  assert.deepEqual(out['apple-touch-icon.png'], [23, 35, 61])
  assert.ok(out.ico_sizes.some(([w, h]) => w === 32 && h === 32), `favicon.ico sizes: ${JSON.stringify(out.ico_sizes)}`)
  assert.notDeepEqual(out.f32_center, [0, 0, 0])
})
