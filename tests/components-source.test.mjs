import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const read = (p) => readFileSync(p, 'utf8')

test('all page components exist in app/components with expected hooks', () => {
  const comps = ['SiteHeader', 'HeroSection', 'DndDemo', 'WorkStories', 'OffDuty', 'Principles', 'SiteFooter', 'GeorgePage']
  for (const name of comps) {
    assert.ok(existsSync(`app/components/${name}.vue`), `${name}.vue missing`)
  }
  const header = read('app/components/SiteHeader.vue')
  assert.ok(header.includes('data-test="locale-switch"'))

  const demo = read('app/components/DndDemo.vue')
  for (const hook of ['data-test="preset-hurry"', 'data-test="preset-trap"', 'data-test="preset-offtopic"', 'data-test="dnd-question"', 'data-test="dnd-tools"', 'data-test="dnd-no-tools"', 'data-test="dnd-answer"', 'lang="en"']) {
    assert.ok(demo.includes(hook), `DndDemo missing ${hook}`)
  }
  const work = read('app/components/WorkStories.vue')
  assert.ok(!work.includes('loading="lazy"'), 'ChefHub story image must load eagerly (small local webp, no lazy blank/CLS)')
  assert.ok(work.includes('work.openSourceHeading'), 'WorkStories must render the spec openSourceHeading label above repos')
  const qTag = (demo.match(/<p[^>]*data-test="dnd-question"[^>]*>/) || [''])[0]
  assert.ok(qTag.includes('lang="en"'), 'verbatim English question on Italian page must have lang="en"')
  const catCss = (read('app/components/OffDuty.vue').match(/\.cat-note\s*\{[^}]*\}/) || [''])[0]
  assert.ok(catCss.includes('border-left') && catCss.includes('var(--red)'), 'MerdGatto note keeps spec hairline with red left rule')
})

test('pages and app shell use GeorgePage without NuxtLayout', () => {
  const it = read('app/pages/index.vue')
  const en = read('app/pages/en.vue')
  const appVue = read('app/app.vue')
  assert.ok(it.includes('<GeorgePage lang="it" />'))
  assert.ok(!it.includes('layout:') && !it.includes('Book a discovery call'))
  assert.ok(en.includes('<GeorgePage lang="en" />'))
  assert.ok(!appVue.includes('NuxtLayout') && appVue.includes('<NuxtPage'))
})

test('old layouts, kits and assets are removed and config clean', () => {
  const nc = read('nuxt.config.ts')
  assert.ok(!nc.includes('site.css') && !nc.includes('fonts.googleapis'))
  for (const dir of ['app/components/layout', 'app/layouts', 'public/assets', 'app/assets/kit']) {
    assert.equal(existsSync(dir), false, `${dir} should not exist`)
  }
})

function walk(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name)
    return e.isDirectory() ? walk(p) : [p]
  })
}

test('no telephone or phone digits remain anywhere in app/ or nuxt.config.ts', () => {
  const files = [...walk('app'), 'nuxt.config.ts']
  for (const f of files) {
    const txt = read(f)
    assert.doesNotMatch(txt, /telephone|366 105 6834|3661056834|\+39 366/i, `forbidden phone/telephone in ${f}`)
  }
})
