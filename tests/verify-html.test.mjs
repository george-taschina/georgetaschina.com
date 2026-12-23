import test from 'node:test'
import assert from 'node:assert/strict'
import { verifyPageHtml, EXPECTED_H1 } from '../scripts/verify-html.mjs'

function goodHtml(lang) {
  const canonical = lang === 'it' ? 'https://georgetaschina.com/' : 'https://georgetaschina.com/en'
  const ld = JSON.stringify({ '@type': 'Person', sameAs: ['https://github.com/george-taschina'] })
  return `<!DOCTYPE html>
<html lang="${lang}"><head>
<title>George Cosmin Taschina</title>
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="it" href="https://georgetaschina.com/">
<link rel="alternate" hreflang="en" href="https://georgetaschina.com/en">
<link rel="alternate" hreflang="x-default" href="https://georgetaschina.com/">
<script type="application/ld+json">${ld}</script>
</head><body>
<h1 class="display-title">${EXPECTED_H1[lang]}</h1>
<a href="https://github.com/george-taschina">GitHub</a>
<img src="/images/george-portrait.jpg" alt="">
<img src="/images/chefhub-live.webp" alt="">
</body></html>`
}

test('valid pages pass with zero errors', () => {
  assert.deepEqual(verifyPageHtml(goodHtml('it'), 'it'), [])
  assert.deepEqual(verifyPageHtml(goodHtml('en'), 'en'), [])
})

test('wrong html lang fails', () => {
  assert.ok(verifyPageHtml(goodHtml('en'), 'it').length > 0)
  assert.ok(verifyPageHtml(goodHtml('it'), 'en').length > 0)
})

test('missing H1 or wrong H1 fails', () => {
  assert.ok(verifyPageHtml(goodHtml('it').replace(/<h1[\s\S]*?<\/h1>/, ''), 'it').length > 0)
  assert.ok(verifyPageHtml(goodHtml('it').replace(EXPECTED_H1.it, 'Wrong'), 'it').length > 0)
})

test('phone number in body or JSON-LD telephone fails', () => {
  assert.ok(verifyPageHtml(goodHtml('it').replace('</body>', '<a href="tel:+393661056834">call</a></body>'), 'it').length > 0)
  assert.ok(verifyPageHtml(goodHtml('it').replace('</body>', '+39 366 105 6834</body>'), 'it').length > 0)
  const badLd = `<script type="application/ld+json">${JSON.stringify({ telephone: '+39 366 105 6834' })}</script>`
  assert.ok(verifyPageHtml(goodHtml('it').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, badLd), 'it').length > 0)
})

test('malformed JSON-LD fails cleanly without throwing', () => {
  const html = goodHtml('it').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">{bad</script>')
  assert.ok(Array.isArray(verifyPageHtml(html, 'it')) && verifyPageHtml(html, 'it').length > 0)
})

test('forbidden old-site strings fail', () => {
  const poisons = [
    'https://fonts.googleapis.com/css2?family=Geist',
    'Voucher Digitalizzazione',
    '8 years of production',
    'Book a discovery call',
    '/assets/motion/motion.js',
    'painterly-landscape',
    'People handbook',
    'AI Sartoriale',
    'Polisportiva Fresonara',
    'chefhub.jpeg',
  ]
  for (const p of poisons) {
    const html = goodHtml('it').replace('</body>', `<p>${p}</p></body>`)
    assert.ok(verifyPageHtml(html, 'it').length > 0, `expected failure for ${p}`)
  }
})

test('missing hreflang or canonical fails, and Instagram presence is rejected', () => {
  assert.ok(verifyPageHtml(goodHtml('it').replace(/<link rel="alternate" hreflang="en"[^>]*>/, ''), 'it').length > 0)
  assert.ok(verifyPageHtml(goodHtml('it').replace(/<link rel="canonical"[^>]*>/, ''), 'it').length > 0)
  assert.ok(verifyPageHtml(goodHtml('it').replace('</body>', '<a href="https://instagram.com/example">Instagram</a></body>'), 'it').length > 0)
})

test('wrong-locale canonical fails even if domain matches', () => {
  const wrongCanonicalEn = goodHtml('en').replace('href="https://georgetaschina.com/en"', 'href="https://georgetaschina.com/"')
  assert.ok(verifyPageHtml(wrongCanonicalEn, 'en').length > 0)
})

test('body anchor hreflang attributes cannot fake missing link alternate tags', () => {
  const withoutLinks = goodHtml('it')
    .replace(/<link rel="alternate"[^>]*>/g, '')
    .replace('</body>', '<a hreflang="it">a</a><a hreflang="en">b</a><a hreflang="x-default">c</a></body>')
  assert.ok(verifyPageHtml(withoutLinks, 'it').length > 0)
})
