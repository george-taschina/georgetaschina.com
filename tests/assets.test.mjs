import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const expected = [
  ['public/images/george-portrait.jpg', 40000],
  ['public/images/chefhub-live.webp', 15000],
  ['public/share.jpg', 30000],
]

test('real images exist and are non-trivial in size', () => {
  for (const [file, minBytes] of expected) {
    assert.ok(existsSync(file), `${file} missing`)
    assert.ok(statSync(file).size >= minBytes, `${file} smaller than expected`)
  }
})

test('images have exact required pixel dimensions', () => {
  const py = [
    'from PIL import Image',
    'import json',
    "sizes = {",
    "  'p': list(Image.open('public/images/george-portrait.jpg').size),",
    "  'c': list(Image.open('public/images/chefhub-live.webp').size),",
    "  's': list(Image.open('public/share.jpg').size),",
    "}",
    'print(json.dumps(sizes))',
  ].join('\n')
  const out = JSON.parse(execFileSync('python3', ['-c', py], { encoding: 'utf8' }))
  assert.deepEqual(out.p, [960, 1440])
  assert.deepEqual(out.c, [1280, 800])
  assert.deepEqual(out.s, [1200, 630])
})

test('dead section components are removed', () => {
  assert.equal(existsSync('app/components/sections/HeroSection.vue'), false)
  assert.equal(existsSync('app/components/sections'), false)
})
