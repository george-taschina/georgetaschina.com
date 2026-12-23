import test from 'node:test'
import assert from 'node:assert/strict'
import { getLocalePath, getAlternatePath, buildPersonJsonLd, buildLocaleHead, SITE_ORIGIN } from '../app/lib/seo.ts'

test('locale paths are exact', () => {
  assert.equal(getLocalePath('it'), '/')
  assert.equal(getLocalePath('en'), '/en')
  assert.equal(getAlternatePath('it'), '/en')
  assert.equal(getAlternatePath('en'), '/')
  assert.equal(SITE_ORIGIN, 'https://georgetaschina.com')
})

test('Person JSON-LD includes remaining profiles and no telephone or Instagram', () => {
  const obj = buildPersonJsonLd()
  assert.equal(obj['@type'], 'Person')
  assert.ok(!('telephone' in obj))
  assert.ok(obj.sameAs.includes('https://github.com/george-taschina'))
  assert.ok(!obj.sameAs.some((url) => url.includes('instagram')))
  assert.deepEqual(obj.knowsLanguage, ['it', 'en'])
})

test('locale head has html lang, self canonical and hreflang set', () => {
  const it = buildLocaleHead('it')
  assert.equal(it.htmlAttrs.lang, 'it')
  assert.ok(it.link.some((l) => l.rel === 'canonical' && l.href === 'https://georgetaschina.com/'))
  for (const hl of ['it', 'en', 'x-default']) {
    assert.ok(it.link.some((l) => l.rel === 'alternate' && l.hreflang === hl))
  }
  const en = buildLocaleHead('en')
  assert.equal(en.htmlAttrs.lang, 'en')
  assert.ok(en.link.some((l) => l.rel === 'canonical' && l.href === 'https://georgetaschina.com/en'))
  assert.ok(en.link.some((l) => l.rel === 'alternate' && l.hreflang === 'it' && l.href === 'https://georgetaschina.com/'))
})

test('locale head includes matching PNG and apple touch icon links', () => {
  const head = buildLocaleHead('it')
  assert.ok(head.link.some((l) => l.rel === 'icon' && l.href === '/favicon-32x32.png'))
  assert.ok(head.link.some((l) => l.rel === 'apple-touch-icon' && l.href === '/apple-touch-icon.png'))
})
