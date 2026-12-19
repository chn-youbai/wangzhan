import { buildEssaySystemPrompt } from '../data/essaySystem.js'

const AI_CONFIG_KEY = 'lisi_essay_ai_config_v1'

export const AI_PRESETS = [
  {
    id: 'edgeone',
    label: '云端默认（EdgeOne 环境变量）',
    mode: 'proxy',
    baseUrl: '/api/essay-chat',
    model: '云端配置',
    hint: '无需在浏览器填 Key。只需在 EdgeOne Pages 控制台配置 AI_API_KEY（可选 AI_BASE_URL / AI_MODEL）。',
  },
  {
    id: 'deepseek',
    label: 'DeepSeek 官方（国内直连推荐）',
    mode: 'direct',
    baseUrl: 'https://api.deepseek.com/chat/completions',
    model: 'deepseek-chat',
    hint: '在 platform.deepseek.com 获取 API Key，性价比高、中文思辨能力强。',
  },
  {
    id: 'siliconflow',
    label: '硅基流动 SiliconFlow（国内直连）',
    mode: 'direct',
    baseUrl: 'https://api.siliconflow.cn/v1/chat/completions',
    model: 'deepseek-ai/DeepSeek-V3',
    hint: '在 cloud.siliconflow.cn 获取 API Key，支持多种开源/闭源大模型。',
  },
  {
    id: 'zhipu',
    label: '智谱 GLM（国内直连）',
    mode: 'direct',
    baseUrl: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',
    model: 'glm-4-flash',
    hint: '在 open.bigmodel.cn 获取 API Key，glm-4-flash 响应快且额度宽松。',
  },
  {
    id: 'gemini',
    label: 'Google Gemini（OpenAI 兼容接口）',
    mode: 'direct',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    model: 'gemini-2.5-flash',
    hint: '在 Google AI Studio 获取 API Key（需能访问 Google API 的网络环境）。',
  },
  {
    id: 'custom',
    label: '自定义 OpenAI 兼容接口',
    mode: 'direct',
    baseUrl: '',
    model: '',
    hint: '填入任意兼容 /v1/chat/completions 格式的接口地址、模型名与 API Key。',
  },
]

export function getDefaultAiConfig() {
  return {
    presetId: 'edgeone',
    mode: 'proxy',
    baseUrl: '/api/essay-chat',
    model: 'deepseek-chat',
    apiKey: '',
  }
}

export function loadAiConfig() {
  try {
    const raw = localStorage.getItem(AI_CONFIG_KEY)
    if (!raw) return getDefaultAiConfig()
    return { ...getDefaultAiConfig(), ...JSON.parse(raw) }
  } catch {
    return getDefaultAiConfig()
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
    if (!res.ok) return { available: false, configured: false }
    const data = await res.json()
    return { available: true, configured: Boolean(data?.configured), model: data?.model || null }
  } catch {
    return { available: false, configured: false }
  }
}

export function normalizeChatEndpoint(url) {
  const clean = String(url || '').trim().replace(/\/+$/, '')
  if (!clean) return ''
  if (clean.endsWith('/chat/completions')) return clean
  if (clean.endsWith('/v1')) return `${clean}/chat/completions`
  return clean
}

export async function requestEssayAi({ config, history, signal }) {
  const messages = [
    { role: 'system', content: buildEssaySystemPrompt() },
    ...history.map((m) => ({ role: m.role, content: m.content })),
  ]

  if (config.mode === 'proxy') {
    const res = await fetch('/api/essay-chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, temperature: 0.7 }),
      signal,
    })
    const data = await res.json().catch(() => null)
    if (!res.ok) {
      throw new Error(data?.error || `云端接口不可用（HTTP ${res.status}），可点右上角「AI 设置」填入你自己的 API Key。`)
    }
    if (!data?.content) throw new Error('云端返回内容为空，请重试。')
    return { content: data.content, model: data.model || '云端模型' }
  }

  const endpoint = normalizeChatEndpoint(config.baseUrl)
  if (!endpoint) throw new Error('请先在「AI 设置」中填写接口地址（Base URL）。')
  if (!config.apiKey?.trim()) throw new Error('请先在「AI 设置」中填入 API Key（仅保存在当前浏览器本地）。')
  if (!config.model?.trim()) throw new Error('请先在「AI 设置」中填写模型名称（Model）。')

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey.trim()}`,
    },
    body: JSON.stringify({
      model: config.model.trim(),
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
  return { content, model: parsed?.model || config.model.trim() }
}
