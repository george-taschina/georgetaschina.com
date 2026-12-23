#!/usr/bin/env node
// Dependency-free real-browser verifier using installed Chrome via Chrome DevTools Protocol.
// Run with a local server already listening, e.g.:
//   PORT=3105 node .output/server/index.mjs &
//   node scripts/verify-browser.mjs http://127.0.0.1:3105
import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const base = (process.argv[2] || 'http://127.0.0.1:3105').replace(/\/$/, '')
const outDir = process.argv[3] || '/tmp/opencode/shots'
mkdirSync(outDir, { recursive: true })

const profileDir = `/tmp/opencode/chrome-verify-${Date.now()}`
const chrome = spawn('google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  '--remote-debugging-port=0', `--user-data-dir=${profileDir}`,
  '--no-first-run',
  '--window-size=1440,900', 'about:blank',
], { stdio: 'ignore' })

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const failures = []
const report = { screenshots: [], checks: [] }

function ok(cond, name, detail = '') {
  report.checks.push({ name, ok: !!cond, detail })
  if (!cond) failures.push(`${name}${detail ? ' — ' + detail : ''}`)
  console.log(`${cond ? 'PASS' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`)
}

let port = null
let targets = null
try {
  for (let i = 0; i < 60; i++) {
    try {
      if (!port && readFileSync(`${profileDir}/DevToolsActivePort`, 'utf8')) {
        port = Number(readFileSync(`${profileDir}/DevToolsActivePort`, 'utf8').split('\n')[0].trim())
      }
      if (!port) { await sleep(200); continue }
      const r = await fetch(`http://127.0.0.1:${port}/json`)
      targets = await r.json()
      if (targets.some((t) => t.type === 'page')) break
    } catch {}
    await sleep(200)
  }
  if (!targets) throw new Error('Chrome CDP endpoint did not become ready')
} catch (err) {
  chrome.kill('SIGKILL')
  try { rmSync(profileDir, { recursive: true, force: true }) } catch {}
  throw err
}
const page = targets.find((t) => t.type === 'page')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })

let id = 0
const pending = new Map()
const consoleErrors = []
let loadFired = false

ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data)
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg)
    pending.delete(msg.id)
    return
  }
  if (msg.method === 'Runtime.exceptionThrown') {
    consoleErrors.push('exception: ' + JSON.stringify(msg.params.exceptionDetails).slice(0, 300))
  }
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
    const text = (msg.params.args || []).map((a) => a.value ?? a.description ?? '').join(' ')
    // Ignore third-party network noise only if unrelated to our origin; log everything for review
    consoleErrors.push('console.error: ' + text.slice(0, 300))
  }
  if (msg.method === 'Page.loadEventFired') {
    loadFired = true
  }
}

const send = (method, params = {}) => new Promise((res, rej) => {
  const i = ++id
  pending.set(i, (msg) => (msg.error ? rej(new Error(method + ': ' + JSON.stringify(msg.error))) : res(msg.result)))
  ws.send(JSON.stringify({ id: i, method, params }))
})

async function evaluate(expression, timeoutMs = 20000) {
  const call = send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('evaluate timed out after ' + timeoutMs + 'ms')), timeoutMs))
  const r = await Promise.race([call, timeout])
  if (r.exceptionDetails) throw new Error('evaluate failed: ' + JSON.stringify(r.exceptionDetails).slice(0, 300))
  return r.result.value
}

async function navigate(url) {
  loadFired = false
  await send('Page.navigate', { url })
  for (let i = 0; i < 80; i++) {
    if (loadFired) break
    await sleep(100)
  }
  await sleep(1200)
}

async function clickSelector(selector) {
  const pt = await evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)})
    if (!el) return null
    el.scrollIntoView({ block: 'center', behavior: 'instant' })
    const r = el.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
  })()`)
  if (!pt) throw new Error('cannot find selector to click: ' + selector)
  await sleep(100)
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pt.x, y: pt.y, button: 'left', clickCount: 1 })
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pt.x, y: pt.y, button: 'left', clickCount: 1 })
  await sleep(250)
}

async function pressKey(key, code, vk, text) {
  await send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key, code, windowsVirtualKeyCode: vk, ...(text ? { text } : {}) })
  if (text) await send('Input.dispatchKeyEvent', { type: 'char', key, code, windowsVirtualKeyCode: vk, text })
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode: vk })
  await sleep(200)
}

async function shot(name, fullPage = false) {
  const params = { format: 'png' }
  if (fullPage) params.captureBeyondViewport = true
  const r = await send('Page.captureScreenshot', params)
  const file = join(outDir, name)
  writeFileSync(file, Buffer.from(r.data, 'base64'))
  report.screenshots.push(file)
}

try {
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Network.enable')
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] })

  await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 800, deviceScaleFactor: 1, mobile: true })
  for (const path of ['/', '/en']) {
    await navigate(base + path)
    const m = await evaluate('({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, h1Visible: document.querySelector("h1").getBoundingClientRect().height > 30 })')
    ok(m.sw <= m.iw && m.h1Visible, `320px narrow pass has no clipping/overflow on ${path}`, JSON.stringify(m))
  }

  // 1. Viewports & locales: overflow + screenshots
  for (const [w, h] of [[390, 844], [768, 1024], [1440, 900]]) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 })
    for (const [path, lang] of [['/', 'it'], ['/en', 'en']]) {
      await navigate(base + path)
      const metrics = await evaluate('({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, lang: document.documentElement.lang })')
      ok(!metrics.sw || metrics.sw <= metrics.iw, `no horizontal overflow ${lang} ${w}x${h}`, JSON.stringify(metrics))
      ok(metrics.lang === lang, `<html lang> is ${lang} on ${path}`, metrics.lang)
      const heroFit = await evaluate(`(() => {
        const sec = document.querySelector('.hero-section').getBoundingClientRect()
        const fig = document.querySelector('.hero-figure').getBoundingClientRect()
        return { secBottom: Math.round(sec.bottom), figBottom: Math.round(fig.bottom), fits: fig.bottom <= sec.bottom - 16 }
      })()`)
      ok(heroFit.fits, `portrait stays inside hero section with margin (${lang} ${w}x${h})`, JSON.stringify(heroFit))
      if (w === 390) {
        const touchBad = await evaluate(`[...document.querySelectorAll('a, button')].filter(el => {
          const r = el.getBoundingClientRect()
          const cs = getComputedStyle(el)
          return r.width > 0 && r.height > 0 && cs.display !== 'none' && r.left >= 0
        }).map(el => ({ text: (el.textContent || '').trim().slice(0, 30), h: Math.round(el.getBoundingClientRect().height) })).filter(x => x.h < 43.5)`)
        ok(touchBad.length === 0, `all visible links/buttons on 390px meet 44px touch height (${lang})`, JSON.stringify(touchBad))
      }
      await shot(`${lang}-${w}-hero.png`, false)
      // Bounded scroll to bottom and back so below-fold layout and any lazy assets settle
      await evaluate(`(async () => {
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
        const steps = 12
        for (let i = 1; i <= steps; i++) { window.scrollTo({ top: (maxY * i) / steps, behavior: 'instant' }); await new Promise(r => setTimeout(r, 40)); }
        window.scrollTo({ top: 0, behavior: 'instant' });
      })()`, 15000)
      await sleep(300)
      const imgsOk = await evaluate(`[...document.images].map(i => ({ src: i.getAttribute('src'), complete: i.complete, w: i.naturalWidth }))`)
      ok(imgsOk.length > 0 && imgsOk.every(i => i.complete && i.w > 0), `all images loaded with naturalWidth > 0 (${lang} ${w})`, JSON.stringify(imgsOk))
      await shot(`${lang}-${w}-full.png`, true)
    }
  }

  await send('Emulation.setDeviceMetricsOverride', { width: 768, height: 1024, deviceScaleFactor: 1, mobile: true })
  await navigate(base + '/')
  const ctaBottom768 = await evaluate(`Math.round(document.querySelector('.hero-body .btn-primary').getBoundingClientRect().bottom)`)
  ok(ctaBottom768 <= 1000, 'tablet 768x1024 shows primary hero CTA within first viewport height', String(ctaBottom768) + 'px')

  await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 900, deviceScaleFactor: 1, mobile: false })
  await navigate(base + '/')
  const gap1024 = await evaluate(`Math.round(document.querySelector('.hero-lead').getBoundingClientRect().top - document.querySelector('h1').getBoundingClientRect().bottom)`)
  ok(gap1024 >= 15 && gap1024 <= 44, '1024px hero gap between H1 and lead is tight (15-44px)', String(gap1024) + 'px')
  const fit1024 = await evaluate(`(() => { const s = document.querySelector('.hero-section').getBoundingClientRect(); const f = document.querySelector('.hero-figure').getBoundingClientRect(); return f.bottom <= s.bottom - 16 })()`)
  ok(fit1024, '1024px portrait stays inside hero section')

  // 2. D&D demo interactions on IT page (1440x900)
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
  await navigate(base + '/')

  const heroGap = await evaluate(`(() => {
    const h1 = document.querySelector('h1').getBoundingClientRect()
    const lead = document.querySelector('.hero-lead').getBoundingClientRect()
    return Math.round(lead.top - h1.bottom)
  })()`)
  ok(heroGap >= 15 && heroGap <= 44, 'desktop hero gap between H1 and lead is tight and intentional (15-44px)', String(heroGap) + 'px')

  const initial = await evaluate(`({
    pressed: document.querySelector('[data-test="preset-hurry"]').getAttribute('aria-pressed'),
    q: document.querySelector('[data-test="dnd-question"]').textContent,
    aLang: document.querySelector('[data-test="dnd-answer"]').getAttribute('lang'),
    a: document.querySelector('[data-test="dnd-answer"]').textContent,
  })`)
  const h1Text = await evaluate(`document.querySelector('h1').textContent`)
  ok(h1Text.includes('George. Ingegnere software dal 2019.'), 'H1 textContent has clean whitespace between greeting and title', h1Text.slice(0, 60))
  const qLang = await evaluate(`document.querySelector('[data-test="dnd-question"]').getAttribute('lang')`)
  ok(qLang === 'en', 'D&D recorded English question has lang="en"', String(qLang))

  ok(initial.pressed === 'true' && initial.q.includes('i wanna hit the dude next to me when he runs away') && initial.aLang === 'en' && initial.a.includes('You can make an opportunity attack'), 'initial preset hurry correct on IT')

  await clickSelector('[data-test="preset-trap"]')
  const trap = await evaluate(`({
    pressed: document.querySelector('[data-test="preset-trap"]').getAttribute('aria-pressed'),
    q: document.querySelector('[data-test="dnd-question"]').textContent,
    tools: document.querySelector('[data-test="dnd-tools"]')?.textContent || '',
    a: document.querySelector('[data-test="dnd-answer"]').textContent,
  })`)
  ok(trap.pressed === 'true' && trap.q.includes('10d10 damage') && trap.tools.includes('search_rules') && trap.tools.includes('Monster Manual') && trap.tools.includes('"start":288000') && trap.a.includes('The Monster Manual does not specify'), 'trap preset updates question, trace and answer together', JSON.stringify({ pressed: trap.pressed }))

  await clickSelector('[data-test="preset-offtopic"]')
  const off = await evaluate(`({
    hasTools: !!document.querySelector('[data-test="dnd-tools"]'),
    noToolsVisible: (() => { const el = document.querySelector('[data-test="dnd-no-tools"]'); return !!el && el.getBoundingClientRect().height > 0 })(),
    noToolsText: document.querySelector('[data-test="dnd-no-tools"]')?.textContent || '',
    a: document.querySelector('[data-test="dnd-answer"]').textContent,
  })`)
  ok(!off.hasTools && off.noToolsVisible && off.noToolsText.includes('non riguarda D&D') && off.a.includes("I don't have information on that"), 'offtopic preset removes tools and shows no-tools message on IT')

  // Keyboard: focus hurry, Tab -> trap, Enter activates trap
  await evaluate(`document.querySelector('[data-test="preset-hurry"]').focus()`)
  await pressKey('Tab', 'Tab', 9)
  const focusInfo = await evaluate(`({ dt: document.activeElement?.getAttribute('data-test'), outline: getComputedStyle(document.activeElement).outlineStyle, outlineWidth: getComputedStyle(document.activeElement).outlineWidth })`)
  ok(focusInfo.dt === 'preset-trap' && focusInfo.outline !== 'none' && focusInfo.outlineWidth !== '0px', 'Tab moves focus to next preset with visible outline', JSON.stringify(focusInfo))
  await pressKey('Enter', 'Enter', 13, '\r')
  const enterState = await evaluate(`document.querySelector('[data-test="preset-trap"]').getAttribute('aria-pressed')`)
  ok(enterState === 'true', 'Enter key activates focused preset')

  // Rapid switching back to hurry
  await clickSelector('[data-test="preset-hurry"]')
  await clickSelector('[data-test="preset-offtopic"]')
  await clickSelector('[data-test="preset-hurry"]')
  const rapid = await evaluate(`({ q: document.querySelector('[data-test="dnd-question"]').textContent, hasTools: !!document.querySelector('[data-test="dnd-tools"]') })`)
  ok(rapid.q.includes('dude next to me') && rapid.hasTools, 'rapid switching back to hurry restores its question and tools')

  // EN page presets
  await navigate(base + '/en')
  await clickSelector('[data-test="preset-offtopic"]')
  const offEn = await evaluate(`document.querySelector('[data-test="dnd-no-tools"]')?.textContent || ''`)
  ok(offEn.includes('not about D&D'), 'offtopic preset shows English no-tools text on /en')
  await clickSelector('[data-test="preset-hurry"]')
  const hurryEn = await evaluate(`document.querySelector('[data-test="dnd-question"]').textContent`)
  ok(hurryEn.includes('dude next to me'), 'hurry preset works on /en')

  // 3. Locale switch via real clicks in both directions (SPA nav + html lang + canonical)
  await navigate(base + '/')
  await clickSelector('[data-test="locale-switch"]')
  await sleep(1000)
  const afterEn = await evaluate(`({ path: location.pathname, lang: document.documentElement.lang, canonical: document.querySelector('link[rel="canonical"]')?.href })`)
  ok(afterEn.path === '/en' && afterEn.lang === 'en' && afterEn.canonical === 'https://georgetaschina.com/en', 'header locale switch navigates IT -> /en and updates html lang + canonical', JSON.stringify(afterEn))

  await clickSelector('[data-test="locale-switch"]')
  await sleep(1000)
  const afterIt = await evaluate(`({ path: location.pathname, lang: document.documentElement.lang, canonical: document.querySelector('link[rel="canonical"]')?.href })`)
  ok(afterIt.path === '/' && afterIt.lang === 'it' && afterIt.canonical === 'https://georgetaschina.com/', 'header locale switch navigates EN -> / and updates html lang + canonical', JSON.stringify(afterIt))

  // 4. Reduced motion
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
  await navigate(base + '/')
  const rm = await evaluate(`(() => {
    const els = [...document.querySelectorAll('.hero-enter, .hero-enter-late, h1, .hero-figure')]
    const opacities = els.map(e => getComputedStyle(e).opacity)
    const h1r = document.querySelector('h1').getBoundingClientRect()
    return { opacities, h1h: h1r.height, allVisible: opacities.every(o => Number(o) >= 0.99), h1Text: document.querySelector('h1').textContent.length > 0 }
  })()`)
  ok(rm.allVisible && rm.h1h > 40 && rm.h1Text, 'reduced motion renders all hero content visible immediately', JSON.stringify(rm))
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] })

  // 5. Computed contrast checks on dark close and pearl panel
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
  await navigate(base + '/')
  const colors = await evaluate(`(() => {
    const c = (sel) => { const el = document.querySelector(sel); const cs = getComputedStyle(el); return { color: cs.color, bg: cs.backgroundColor } }
    return {
      closeH2: c('.dark-close .section-title'),
      closeP: c('.dark-close .door-body'),
      closeLink: c('.dark-close .social-list .link-plain'),
      closeBtn: c('.dark-close .btn-primary'),
      pearlP: c('.answer-pre'),
    }
  })()`)
  ok(colors.closeH2.color === 'rgb(251, 250, 246)' && colors.closeP.color === 'rgb(251, 250, 246)' && colors.closeLink.color === 'rgb(251, 250, 246)', 'dark close headings/paragraphs/links are paper-coloured (not navy-on-navy)', JSON.stringify(colors))
  ok(colors.closeBtn.color === 'rgb(251, 250, 246)' && colors.closeBtn.bg === 'rgb(196, 37, 45)', 'dark close button is paper text on pocket red')

  // 6. Console / runtime errors on our pages
  const ownErrors = consoleErrors.filter((e) => !/favicon/i.test(e))
  ok(ownErrors.length === 0, 'zero browser console errors or uncaught exceptions during verification', ownErrors.slice(0, 5).join(' | '))
} finally {
  writeFileSync(join(outDir, 'browser-report.json'), JSON.stringify({ ...report, failures }, null, 2))
  ws.close()
  chrome.kill('SIGKILL')
  try { rmSync(profileDir, { recursive: true, force: true }) } catch {}
}

if (failures.length) {
  console.error('\nBrowser verification FAILED with ' + failures.length + ' issue(s):')
  for (const f of failures) console.error(' - ' + f)
  process.exit(1)
}
console.log('\nAll browser verification checks passed.')
