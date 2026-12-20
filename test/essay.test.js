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
import { AI_PROVIDERS, getDefaultAiConfig, normalizeChatEndpoint } from '../src/utils/essayAi.js'
import { getDefaultState } from '../src/utils/storage.js'

test('essay system data is complete for Guangdong logical-flow system', () => {
  assert.equal(ESSAY_CORE_PHILOSOPHY.coreTenets.length, 3)
  assert.equal(IDEATION_SYSTEM.singleKeywordModels.length, 5)
  assert.equal(IDEATION_SYSTEM.multiKeywordModels.length, 4)
  assert.equal(FRAMEWORK_SYSTEM.macroSkeleton.length, 5)
  assert.equal(FRAMEWORK_SYSTEM.modes.length, 5)
  assert.equal(FRAMEWORK_SYSTEM.noExampleExpansion.methods.length, 4)
  assert.ok(UNIVERSAL_MATERIALS.length >= 60)
  assert.equal(new Set(UNIVERSAL_MATERIALS.map((m) => m.id)).size, UNIVERSAL_MATERIALS.length)
  const additions = UNIVERSAL_MATERIALS.filter(m => ['情境推演','经典文本'].includes(m.tier))
  assert.ok(additions.length >= 50 && additions.every(m => m.transfer && m.limit))
  assert.ok(additions.filter(m => m.themes.includes('越急越要稳')).length >= 5)
  for (const m of UNIVERSAL_MATERIALS) {
    assert.ok(m.tier && m.coreFact.length > 10 && m.themes.length >= 4 && m.integrationDemo.length > 20, m.id)
  }
  assert.ok(LANGUAGE_BANK.plainToElevated.length >= 8)
  assert.ok(LANGUAGE_BANK.sentencePatterns.length >= 6)
  assert.equal(LANGUAGE_BANK.quotes.length, 3)
})

test('essay AI system prompt supports both direct plan and coaching modes', () => {
  const planPrompt = buildEssaySystemPrompt('plan')
  const coachPrompt = buildEssaySystemPrompt('coach')
  for (const needle of ['广东高考', '50–55', '逻辑式', '防词穷', '亚当·斯密', '40 分钟']) {
    assert.ok(planPrompt.includes(needle), `plan missing ${needle}`)
  }
  assert.ok(coachPrompt.includes('陪练与改稿模式'))
  assert.ok(coachPrompt.includes('大白话 → 50–55 分高质感替换'))
})

test('AI config defaults to Gemini and supports switching to GPT', () => {
  const cfg = getDefaultAiConfig()
  assert.equal(cfg.activeProvider, 'gemini')
  assert.deepEqual(
    AI_PROVIDERS.map((p) => p.id),
    ['gemini', 'openai']
  )
  assert.equal(
    normalizeChatEndpoint('https://api.openai.com/v1/'),
    'https://api.openai.com/v1/chat/completions'
  )
})

test('default user state initializes essay section cleanly', () => {
  const state = getDefaultState()
  assert.ok(state.essay)
  assert.deepEqual(state.essay.favoriteMaterials, [])
  assert.deepEqual(state.essay.sessions, [])
})
