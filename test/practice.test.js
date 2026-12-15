import test from 'node:test'
import assert from 'node:assert/strict'
import katex from 'katex'
import { build } from 'esbuild'
import { PRACTICE } from '../src/data/practice.js'
import { checkNumber, mixedSet, recordAttempt } from '../src/utils/practice.js'
import { getDefaultState, scheduleNextCard } from '../src/utils/storage.js'

test('each topic has two distinct exercises with valid links, math and answers', async () => {
  const bundle = await build({entryPoints:['src/data/knowledgeBase.js'], bundle:true, write:false, format:'esm'})
  const kb = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
  assert.equal(new Set(PRACTICE.map(q => q.id)).size, PRACTICE.length)
  for (const t of kb.TOPICS) assert.equal(PRACTICE.filter(q => q.topicId === t.id).length, 2)
  for (const q of PRACTICE) {
    assert.ok(kb.INITIAL_CATEGORIES.some(c => c.id === q.categoryId && c.topicId === q.topicId), q.id)
    assert.ok(kb.INITIAL_FLASHCARDS.some(c => c.categoryId === q.categoryId && c.topicId === q.topicId), q.id)
    assert.equal(q.parts.length, 2)
    for (const p of q.parts) assert.equal(checkNumber(p.answer, p.answer), true)
    for (const text of [q.stem, q.hint, ...q.parts.flatMap(p => [p.prompt, p.solution])]) {
      const pieces = text.split('$')
      assert.equal(pieces.length % 2, 1, text)
      pieces.forEach((part, i) => { if (i % 2) katex.renderToString(part, {throwOnError: true}) })
    }
  }
})

test('exact numeric grading accepts equivalent fractions and rejects invalid input', () => {
  for (const input of ['−１／２','-0.5','-.50','1 / -2']) assert.equal(checkNumber(input, '-1/2'), true)
  for (const input of ['','1/0','1/2/3','1+1','foo']) assert.equal(checkNumber(input, '2'), null)
  assert.equal(checkNumber('0.3333333333333333', '1/3'), false)
})

test('assisted or missed answers return after 10 minutes and reset the streak', () => {
  const first = recordAttempt(null, 'solo', 0)
  assert.equal(first.due, 86400000)
  assert.equal(recordAttempt(first, 'solo', 0).due, 3 * 86400000)
  for (const result of ['missed', 'hint', 'proof']) {
    const retry = recordAttempt(first, result, 0)
    assert.equal(retry.due, 600000)
    assert.equal(retry.streak, 0)
    const records = {[PRACTICE[1].id]: retry}
    assert.ok(!mixedSet(records, 599999).includes(PRACTICE[1]))
    const set = mixedSet(records, 600000)
    assert.equal(set[0], PRACTICE[1])
    assert.equal(new Set(set.map(q => q.topicId)).size, 5)
  }
})

test('legacy backups retain cards with a separate practice record', () => {
  const legacy = {cardProgress:{old:scheduleNextCard(null,'good')}}
  const state = {...getDefaultState(), ...legacy}
  assert.equal(state.cardProgress.old.reps, 1)
  assert.deepEqual(state.practice, {})
})
