#!/usr/bin/env node
import { verifyPageHtml } from './verify-html.mjs'

const base = (process.argv[2] || 'http://127.0.0.1:3105').replace(/\/$/, '')
const failures = []

async function fetchOk(url) {
  return fetch(url, { redirect: 'follow' })
}

for (const [path, lang] of [['/', 'it'], ['/en', 'en']]) {
  const res = await fetchOk(base + path)
  if (res.status !== 200) {
    failures.push(`${path} returned HTTP ${res.status}`)
    continue
  }
  const html = await res.text()
  for (const err of verifyPageHtml(html, lang)) {
    failures.push(`${path}: ${err}`)
  }
  if (path === '/' || path === '/en') {
    for (const m of html.matchAll(/<img\b[^>]*\bsrc="(\/[^"]+)"/g)) {
      const imgRes = await fetchOk(base + m[1])
      if (!imgRes.ok) failures.push(`image ${m[1]} returned HTTP ${imgRes.status}`)
      const buf = await imgRes.arrayBuffer()
      if (buf.byteLength === 0) failures.push(`image ${m[1]} empty body`)
    }
  }
}

const og = await fetchOk(base + '/share.jpg')
if (!og.ok) failures.push(`/share.jpg returned HTTP ${og.status}`)

if (failures.length) {
  console.error('SSR verification FAILED:\n' + failures.map((f) => ' - ' + f).join('\n'))
  process.exit(1)
}
console.log('SSR checks passed for / and /en')
