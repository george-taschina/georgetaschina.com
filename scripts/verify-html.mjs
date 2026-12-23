export const EXPECTED_H1 = {
  it: 'Costruisco agenti AI che sanno quando fermarsi.',
  en: 'I build AI agents that know when to stop.',
}

const FORBIDDEN_SUBSTRINGS = [
  '+39 366',
  '366 105 6834',
  '3661056834',
  'tel:+39',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'geist',
  'book a discovery call',
  'voucher',
  'sartoriale',
  'polisportiva',
  '8 anni',
  '8 years',
  '20–30%',
  '20-30%',
  'parental leave',
  'people handbook',
  'painterly-landscape',
  '/assets/motion/',
  '/assets/backgrounds/',
  '/assets/layout/',
  '/assets/moments/',
  'chefhub.jpeg',
  'main_title.webp',
  'contact-me.webp',
]

/**
 * Verify server-rendered HTML for one locale. Returns a list of problem strings
 * (empty array = pass).
 * @param {string} html
 * @param {'it' | 'en'} lang
 * @returns {string[]}
 */
export function verifyPageHtml(html, lang) {
  const errors = []
  const expectedLang = lang === 'it' ? 'it' : 'en'

  const htmlTag = html.match(/<html\b[^>]*>/i)
  const langMatch = htmlTag ? htmlTag[0].match(/\blang=["']([^"']+)["']/i) : null
  if (!htmlTag || !langMatch || langMatch[1] !== expectedLang) {
    errors.push(`expected <html lang="${expectedLang}">`)
  }

  const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)
  if (!h1Match || !h1Match[1].includes(EXPECTED_H1[expectedLang])) {
    errors.push(`expected H1 "${EXPECTED_H1[expectedLang]}" in SSR HTML`)
  }

  const getAttr = (tag, name) => {
    const m = tag.match(new RegExp(`\\b${name}=["']([^"']+)["']`, 'i'))
    return m ? m[1] : null
  }
  const linkTags = html.match(/<link\b[^>]*>/gi) || []
  const links = linkTags.map((tag) => ({
    rel: getAttr(tag, 'rel'),
    href: getAttr(tag, 'href'),
    hreflang: getAttr(tag, 'hreflang'),
  }))

  const expectedCanonical = expectedLang === 'it' ? 'https://georgetaschina.com/' : 'https://georgetaschina.com/en'
  const canonicals = links.filter((l) => l.rel === 'canonical')
  if (canonicals.length !== 1 || canonicals[0].href !== expectedCanonical) {
    errors.push(`expected exactly one canonical link to ${expectedCanonical}`)
  }

  for (const [hl, expectedHref] of [['it', 'https://georgetaschina.com/'], ['en', 'https://georgetaschina.com/en'], ['x-default', 'https://georgetaschina.com/']]) {
    if (!links.some((l) => l.rel === 'alternate' && l.hreflang === hl && l.href === expectedHref)) {
      errors.push(`missing <link rel="alternate" hreflang="${hl}" href="${expectedHref}">`)
    }
  }

  if (!html.includes('https://www.instagram.com/georgee_littlepocket')) {
    errors.push('missing Instagram URL')
  }

  if (!html.includes('/images/george-portrait.jpg')) {
    errors.push('missing /images/george-portrait.jpg reference')
  }

  const ldBlocks = [...html.matchAll(/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi)]
  if (ldBlocks.length === 0) {
    errors.push('missing JSON-LD block')
  } else {
    for (const m of ldBlocks) {
      const raw = m[1]
      if (raw.includes('"telephone"')) {
        errors.push('JSON-LD contains telephone')
      }
      try {
        JSON.parse(raw)
      } catch {
        errors.push('JSON-LD failed JSON.parse')
      }
    }
  }

  const lower = html.toLowerCase()
  for (const needle of FORBIDDEN_SUBSTRINGS) {
    if (lower.includes(needle.toLowerCase())) {
      errors.push(`forbidden content found: ${needle}`)
    }
  }

  return errors
}
