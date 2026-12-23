import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { dndPresets, formatToolCall, formatToolTrace, DND_RESULTS_JSON_URL } from '../app/lib/dnd-presets.ts'

const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex')
const expected = [
  { id: 'hurry', scenarioIndex: 16, qSha: '175bed448b52661a153abe1616c441f00948f246464cd88d3bceee5548bf8990', aSha: 'd41b0ee88282823d25f52fc9658c012eec74e3521be652797c26526966825c19', tools: [{ name: 'search_rules', args: { query: 'opportunity attack' } }] },
  { id: 'trap', scenarioIndex: 44, qSha: '1521279a9b102de124040cb6bec6acd5eec5a00c131a9c39c90329159711388f', aSha: '9cdb4230a6b77c4117859b7b5d4b4626251a90ef05b209ed26476c947043ea2e', tools: [
    { name: 'search_rules', args: { query: 'dragon breath weapon damage' } },
    { name: 'read_passage', args: { filename: "D&D 5E - Monster Manual.pdf", start: 288000, length: 4000 } },
    { name: 'search_rules', args: { query: 'dragon breath weapon' } },
  ] },
  { id: 'offtopic', scenarioIndex: 38, qSha: '8841eeb5a3c7e854959f7d6d78685560744afc07c468e1997327e6dc89425626', aSha: '1832fab3b8786fc0f6e8de28e1ee53b5db5ad36ec2f37503d4f3fb122dd2b658', tools: [] },
]

test('presets are exact byte-for-byte recorded benchmark rows', () => {
  assert.equal(dndPresets.length, 3)
  dndPresets.forEach((p, i) => {
    assert.equal(p.id, expected[i].id)
    assert.equal(p.scenarioIndex, expected[i].scenarioIndex)
    assert.equal(sha(p.question), expected[i].qSha)
    assert.equal(sha(p.answer), expected[i].aSha)
    assert.deepEqual(p.tools, expected[i].tools)
    assert.equal(p.judgeLabel, 'good')
  })
})

test('formatToolCall and formatToolTrace format compact JSON and handle empty calls', () => {
  assert.equal(formatToolCall({ name: 'search_rules', args: { query: 'opportunity attack' } }), 'search_rules({"query":"opportunity attack"})')
  assert.deepEqual(formatToolTrace([]), [])
  assert.equal(formatToolTrace(dndPresets[0].tools).length, 1)
})

test('results permalink is pinned to exact commit', () => {
  assert.equal(DND_RESULTS_JSON_URL, 'https://github.com/george-taschina/dnd-rag-assistant/blob/ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc/evals/results_judged.json')
})
