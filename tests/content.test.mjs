import test from 'node:test'
import assert from 'node:assert/strict'
import { content as it } from '../app/lib/content.it.ts'
import { content as en } from '../app/lib/content.en.ts'

function shape(value) {
  if (Array.isArray(value)) {
    return ['array', value.length, ...value.map(shape)]
  }
  if (value !== null && typeof value === 'object') {
    return ['object', ...Object.keys(value).sort().map((k) => [k, shape(value[k])])]
  }
  return typeof value
}

test('hero introduces George and gives the main work the emphasis', () => {
  assert.equal(it.hero.kicker, 'Ciao, sono George.')
  assert.equal(it.hero.title, 'Ingegnere software dal 2019.')
  assert.equal(en.hero.kicker, "Hi, I'm George.")
  assert.equal(en.hero.title, 'Software engineer since 2019.')
  assert.ok(!it.hero.title.includes("'"))
  assert.ok(!en.hero.title.includes("'"))
  assert.ok(it.hero.title.includes('dal 2019'))
  assert.ok(en.hero.title.includes('since 2019'))
  assert.equal(it.hero.secondaryCta, 'Vedi i progetti')
  assert.equal(en.hero.secondaryCta, 'See my work')
})

test('locales have identical structure', () => {
  assert.deepEqual(shape(it), shape(en))
})

test('collections and pinned off-duty/principle items match spec', () => {
  assert.equal(it.work.openSourceHeading, 'Progetti open source')
  assert.equal(en.work.openSourceHeading, 'Open-source projects')
  for (const c of [it, en]) {
    assert.equal(c.work.roles.length, 6)
    assert.deepEqual(c.offDuty.items.map((x) => x.id), ['table', 'food', 'cat', 'wow'])
    assert.equal(c.principles.items.length, 3)
    assert.deepEqual(c.work.stories.map((s) => s.id), ['chefhub', 'tryhackme'])
    assert.deepEqual(c.dnd.presetLabels ? Object.keys(c.dnd.presetLabels) : [], ['hurry', 'trap', 'offtopic'])
  }
  assert.equal(it.offDuty.items[2].title, 'Prof')
  assert.match(it.offDuty.items[2].body, /Prof/)
  assert.equal(en.offDuty.items[2].title, 'Prof')
  assert.match(en.offDuty.items[2].body, /Prof/)
  assert.match(it.offDuty.items[1].body, /cen/i)
  assert.doesNotMatch(it.offDuty.items[1].body, /schnitzel|schnitz|cozze/i)
  for (const c of [it, en]) {
    assert.equal(c.offDuty.items[2].link, undefined)
    assert.equal(c.offDuty.items[3].link, undefined)
    assert.equal(c.offDuty.items[1].link, undefined)
  }
  assert.ok(!JSON.stringify(it).toLowerCase().includes('instagram'))
  assert.ok(!JSON.stringify(en).toLowerCase().includes('instagram'))
})

test('career numbers follow George confirmed facts', () => {
  for (const c of [it, en]) {
    const fleequid = c.work.roles.find((r) => r.company === 'Fleequid')
    const rivelo = c.work.roles.find((r) => r.company === 'Rivelo')
    assert.ok(fleequid.detail.includes('+20%'))
    assert.ok(!fleequid.detail.includes('30%') && !fleequid.detail.includes('20–30%'))
    assert.ok(!rivelo.detail.includes('%'))
    assert.match(rivelo.detail, /GCP/)
    assert.match(rivelo.detail, /Kubernetes/)
    const thmStory = JSON.stringify(c.work.stories[1])
    assert.ok(!thmStory.includes('20%') && !thmStory.includes('30%'))
  assert.equal(c.dnd.judgePrefix, c === it ? 'Valutazione automatica' : 'Automated rating')
  assert.ok(typeof c.work.openSourceHeading === 'string' && c.work.openSourceHeading.length > 0)
}
})

test('forbidden personal info and old sales claims are absent', () => {
  const all = JSON.stringify(it) + JSON.stringify(en)
  const banned = /366 105 6834|3661056834|tel:\+39|Voucher|AI Sartoriale|Polisportiva|8 anni|8 Years|8 years|20–30%|20-30%|Book a discovery call|guitar|chitarra|MerdGatto|schnitzel|instagram/i
  assert.doesNotMatch(all, banned)
  assert.ok(all.includes('dal 2019') && all.includes('since 2019'))
  const chefImg = it.work.stories[0].image
  assert.equal(chefImg.src, '/images/chefhub-live.webp')
  assert.equal(chefImg.width, 1280)
  assert.equal(chefImg.height, 800)
  assert.equal(en.work.stories[0].image.src, '/images/chefhub-live.webp')
})

test('contact doors and links match two-door model without phone', () => {
  assert.equal(it.contact.doorAMailto, 'mailto:g.taschina@georgetaschina.com?subject=Progetto')
  assert.equal(en.contact.doorAMailto, 'mailto:g.taschina@georgetaschina.com?subject=Project')
  assert.equal(it.contact.heading, 'Parliamone.')
  assert.equal(en.contact.heading, "Let's talk.")
  for (const c of [it, en]) {
    assert.equal(c.contact.socialLinks.length, 3)
    assert.ok(!JSON.stringify(c.contact).toLowerCase().includes('instagram'))
    assert.equal(c.contact.locationLine, 'Castellazzo Bormida (AL), Italia')
  }
})

test('D&D demo is secondary to work and personal sections', async () => {
  const { readFile } = await import('node:fs/promises')
  const page = await readFile(new URL('../app/components/GeorgePage.vue', import.meta.url), 'utf8')
  assert.ok(page.indexOf('<WorkStories') < page.indexOf('<DndDemo'))
  assert.ok(page.indexOf('<OffDuty') < page.indexOf('<DndDemo'))
  const hero = await readFile(new URL('../app/components/HeroSection.vue', import.meta.url), 'utf8')
  assert.match(hero, /href="#work"/)
  assert.doesNotMatch(hero, /href="#dnd-demo"/)
})
