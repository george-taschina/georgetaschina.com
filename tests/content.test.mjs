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

test('hero pinned copy matches spec and titles are apostrophe-free', () => {
  assert.equal(it.hero.kicker, 'Ciao, sono George.')
  assert.equal(it.hero.title, 'Costruisco agenti AI che sanno quando fermarsi.')
  assert.equal(en.hero.kicker, "Hi, I'm George.")
  assert.equal(en.hero.title, 'I build AI agents that know when to stop.')
  assert.ok(!it.hero.title.includes("'"))
  assert.ok(!en.hero.title.includes("'"))
  assert.ok(it.hero.lead.includes('dal 2019'))
  assert.ok(en.hero.lead.includes('since 2019'))
  assert.equal(it.hero.photoCaption, 'Pinstripes, perle e bicchiere di plastica.')
  assert.equal(en.hero.photoCaption, 'Pinstripes, pearls, and a plastic cup.')
})

test('locales have identical structure', () => {
  assert.deepEqual(shape(it), shape(en))
})

test('collections and pinned off-duty/principle items match spec', () => {
  assert.equal(it.work.openSourceHeading, 'Anche open source')
  assert.equal(en.work.openSourceHeading, 'Also open source')
  for (const c of [it, en]) {
    assert.equal(c.work.roles.length, 6)
    assert.deepEqual(c.offDuty.items.map((x) => x.id), ['table', 'food', 'cat', 'wow'])
    assert.equal(c.principles.items.length, 3)
    assert.deepEqual(c.work.stories.map((s) => s.id), ['chefhub', 'tryhackme'])
    assert.deepEqual(c.dnd.presetLabels ? Object.keys(c.dnd.presetLabels) : [], ['hurry', 'trap', 'offtopic'])
  }
  assert.equal(it.offDuty.items[2].body, 'Il mio gatto. Su Instagram mi definisco «owner di Prof il MerdGatto», ma chi ha un gatto sa benissimo chi possiede chi.')
  assert.equal(en.offDuty.items[2].body, "My cat. My Instagram bio says I'm his owner — anyone who has a cat knows who owns whom.")
  assert.equal(it.offDuty.items[3].body, 'Gioco anche a World of Warcraft, Shadow Priest: tenere i DoT attivi e non sprecare Insanity è pura igiene mentale.')
  assert.equal(en.offDuty.items[3].body, 'I also play World of Warcraft as a Shadow Priest — keeping DoTs up and not capping Insanity is good housekeeping.')
  for (const c of [it, en]) {
    assert.equal(c.offDuty.items[2].link, undefined)
    assert.equal(c.offDuty.items[3].link, undefined)
    assert.equal(c.offDuty.items[1].link.href, 'https://www.instagram.com/georgee_littlepocket')
  }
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
  assert.equal(c.dnd.judgePrefix, 'LLM-as-a-Judge')
  assert.ok(typeof c.work.openSourceHeading === 'string' && c.work.openSourceHeading.length > 0)
}
})

test('forbidden personal info and old sales claims are absent', () => {
  const all = JSON.stringify(it) + JSON.stringify(en)
  const banned = /366 105 6834|3661056834|tel:\+39|Voucher|AI Sartoriale|Polisportiva|8 anni|8 Years|8 years|20–30%|20-30%|Book a discovery call|guitar|chitarra/i
  assert.doesNotMatch(all, banned)
  assert.ok(all.includes('dal 2019') && all.includes('since 2019'))
  const chefImg = it.work.stories[0].image
  assert.equal(chefImg.src, '/images/chefhub-live.webp')
  assert.equal(chefImg.width, 1280)
  assert.equal(chefImg.height, 800)
  assert.equal(en.work.stories[0].image.src, '/images/chefhub-live.webp')
})

test('contact doors and links match two-door model without phone', () => {
  assert.equal(it.contact.doorAMailto, 'mailto:g.taschina@georgetaschina.com?subject=Progetto%20AI')
  assert.equal(en.contact.doorAMailto, 'mailto:g.taschina@georgetaschina.com?subject=AI%20project')
  assert.equal(it.contact.heading, 'Diciamo ciao.')
  assert.equal(en.contact.heading, 'Say hello.')
  for (const c of [it, en]) {
    assert.equal(c.contact.socialLinks.length, 4)
    assert.equal(c.contact.locationLine, 'Castellazzo Bormida (AL), Italia')
  }
})
