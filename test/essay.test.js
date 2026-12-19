import test from 'node:test'
import assert from 'node:assert/strict'
import {
  ESSAY_CORE_PHILOSOPHY,
  IDEATION_SYSTEM,
  FRAMEWORK_SYSTEM,
  UNIVERSAL_MATERIALS,
  LANGUAGE_BANK,
  buildEssaySystemPrompt,
} from '../src/data/essaySystem.js'
import { normalizeChatEndpoint } from '../src/utils/essayAi.js'
import { getDefaultState } from '../src/utils/storage.js'

test('essay system data is complete and well-structured', () => {
  assert.equal(ESSAY_CORE_PHILOSOPHY.coreTenets.length, 3)
  assert.equal(IDEATION_SYSTEM.singleKeywordModels.length, 5)
  assert.equal(IDEATION_SYSTEM.multiKeywordModels.length, 4)
  assert.equal(FRAMEWORK_SYSTEM.macroSkeleton.length, 5)
  assert.equal(FRAMEWORK_SYSTEM.noExampleExpansion.methods.length, 4)
  assert.equal(UNIVERSAL_MATERIALS.length, 8)
  assert.equal(new Set(UNIVERSAL_MATERIALS.map((m) => m.id)).size, 8)
  for (const m of UNIVERSAL_MATERIALS) {
    assert.ok(m.coreFact.length > 10 && m.themes.length >= 4 && m.integrationDemo.length > 20, m.id)
  }
  assert.ok(LANGUAGE_BANK.sentencePatterns.length >= 6)
  assert.equal(LANGUAGE_BANK.quotes.length, 3)
})

test('essay AI system prompt encodes the complete 50-55 framework and materials', () => {
  const prompt = buildEssaySystemPrompt()
  for (const needle of ['50–55', '真问题', '内在张力', '议—联—议—结', '敦煌研究院', '亚当·斯密', '40 分钟']) {
    assert.ok(prompt.includes(needle), `missing ${needle}`)
  }
})

test('normalizeChatEndpoint handles trailing slashes and /v1 suffixes', () => {
  assert.equal(
    normalizeChatEndpoint('https://api.siliconflow.cn/v1/'),
    'https://api.siliconflow.cn/v1/chat/completions'
  )
  assert.equal(
    normalizeChatEndpoint('https://api.deepseek.com/chat/completions'),
    'https://api.deepseek.com/chat/completions'
  )
})

test('default user state initializes essay section cleanly', () => {
  const state = getDefaultState()
  assert.ok(state.essay)
  assert.deepEqual(state.essay.favoriteMaterials, [])
  assert.deepEqual(state.essay.sessions, [])
})
