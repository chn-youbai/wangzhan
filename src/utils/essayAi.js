import { buildEssaySystemPrompt } from '../data/essaySystem.js'

const AI_CONFIG_KEY = 'lisi_essay_ai_config_v2'

export const AI_PROVIDERS = [
  {
    id: 'gemini',
    label: 'Google Gemini',
    shortLabel: 'Gemini',
    defaultBaseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    defaultModel: 'gemini-2.5-flash',
    envKeyName: 'GEMINI_API_KEY',
    hint: '默认主力。云端在 EdgeOne 配置 GEMINI_API_KEY 即可免填；也可在此填 Google AI Studio API Key 本地直连。',
  },
  {
    id: 'openai',
    label: 'OpenAI GPT',
    shortLabel: 'GPT',
    defaultBaseUrl: 'https://api.openai.com/v1/chat/completions',
    defaultModel: 'gpt-4o-mini',
    envKeyName: 'OPENAI_API_KEY',
    hint: '可随时切换到 GPT 对比立意与表达。支持官方 OpenAI 或任意兼容中转地址（Base URL）。',
  },
]

export function getDefaultAiConfig() {
  return {
    activeProvider: 'gemini',
    providers: {
      gemini: {
        mode: 'proxy',
        baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
        model: 'gemini-2.5-flash',
        apiKey: '',
      },
      openai: {
        mode: 'proxy',
        baseUrl: 'https://api.openai.com/v1/chat/completions',
        model: 'gpt-4o-mini',
        apiKey: '',
      },
    },
  }
}

export function loadAiConfig() {
  const defaults = getDefaultAiConfig()
  try {
    const raw = localStorage.getItem(AI_CONFIG_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    return {
      activeProvider: parsed?.activeProvider === 'openai' ? 'openai' : 'gemini',
      providers: {
        gemini: { ...defaults.providers.gemini, ...(parsed?.providers?.gemini || {}) },
        openai: { ...defaults.providers.openai, ...(parsed?.providers?.openai || {}) },
      },
    }
  } catch {
    return defaults
  }
}

export function saveAiConfig(config) {
  try {
    localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(config))
    return true
  } catch {
    return false
  }
}

export async function checkEdgeProxyStatus() {
  try {
    const res = await fetch('/api/essay-chat', { method: 'GET' })
    if (!res.ok) {
      return {
        available: false,
        gemini: { configured: false, model: null },
        openai: { configured: false, model: null },
      }
    }
    const data = await res.json()
    return {
      available: true,
      gemini: data?.gemini || { configured: false, model: null },
      openai: data?.openai || { configured: false, model: null },
    }
  } catch {
    return {
      available: false,
      gemini: { configured: false, model: null },
      openai: { configured: false, model: null },
    }
  }
}

export function normalizeChatEndpoint(url) {
  const clean = String(url || '').trim().replace(/\/+$/, '')
  if (!clean) return ''
  if (clean.endsWith('/chat/completions')) return clean
  if (clean.endsWith('/v1')) return `${clean}/chat/completions`
  return clean
}

export async function requestEssayAi({ config, history, coachMode = 'plan', signal }) {
  const providerId = config.activeProvider === 'openai' ? 'openai' : 'gemini'
  const pCfg = config.providers?.[providerId] || getDefaultAiConfig().providers[providerId]

  const messages = [
    { role: 'system', content: buildEssaySystemPrompt(coachMode) },
    ...(history.length <= 23 ? history : [history[0], ...history.slice(-22)]).map((m) => ({ role: m.role, content: m.content })),
  ]

  if (pCfg.mode === 'proxy') {
    const res = await fetch('/api/essay-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provider: providerId, messages, temperature: 0.7 }),
      signal,
    })
    const data = await res.json().catch(() => null)
    if (!res.ok) {
      throw new Error(
        data?.error ||
          `云端 ${providerId === 'openai' ? 'GPT' : 'Gemini'} 接口暂不可用（HTTP ${res.status}），可点右上角「AI 设置」填入你自己的 API Key。`
      )
    }
    if (!data?.content) throw new Error('云端返回内容为空，请重试。')
    return { content: data.content, model: data.model || (providerId === 'openai' ? 'GPT' : 'Gemini') }
  }

  const endpoint = normalizeChatEndpoint(pCfg.baseUrl)
  if (!endpoint) throw new Error('请先在「AI 设置」中填写接口地址（Base URL）。')
  if (!pCfg.apiKey?.trim()) throw new Error('请先在「AI 设置」中填入 API Key（仅保存在当前浏览器本地）。')
  if (!pCfg.model?.trim()) throw new Error('请先在「AI 设置」中填写模型名称（Model）。')

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${pCfg.apiKey.trim()}`,
    },
    body: JSON.stringify({
      model: pCfg.model.trim(),
      messages: messages.slice(-24),
      temperature: 0.7,
      stream: false,
    }),
    signal,
  })

  const text = await res.text()
  let parsed = null
  try {
    parsed = JSON.parse(text)
  } catch {
    parsed = null
  }

  if (!res.ok) {
    const msg = parsed?.error?.message || parsed?.message || text.slice(0, 180) || `HTTP ${res.status}`
    throw new Error(`调用失败（${res.status}）：${msg}`)
  }

  const content = parsed?.choices?.[0]?.message?.content
  if (!content) throw new Error('模型未返回有效文本，请检查模型名称或稍后重试。')
  return { content, model: parsed?.model || pCfg.model.trim() }
}
