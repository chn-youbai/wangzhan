/**
 * 腾讯云 EdgeOne Pages 边缘函数：/api/essay-chat
 * 支持在 Google Gemini 与 OpenAI GPT 之间按需切换：
 *
 * 在 EdgeOne Pages 控制台 -> 项目设置 -> 环境变量 中配置（按需配一个或两个都配）：
 * - GEMINI_API_KEY: Google Gemini API Key（默认主力）
 * - GEMINI_MODEL: 可选，默认 gemini-2.5-flash
 * - GEMINI_BASE_URL: 可选，默认 https://generativelanguage.googleapis.com/v1beta/openai/chat/completions
 *
 * - OPENAI_API_KEY: OpenAI GPT API Key（可选）
 * - OPENAI_MODEL: 可选，默认 gpt-4o-mini
 * - OPENAI_BASE_URL: 可选，默认 https://api.openai.com/v1/chat/completions
 *
 * （亦兼容旧版通用变量 AI_API_KEY / AI_BASE_URL / AI_MODEL 作为兜底）
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

const DEFAULT_GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions'
const DEFAULT_OPENAI_URL = 'https://api.openai.com/v1/chat/completions'

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  })
}

function resolveProviderConfig(env, provider) {
  if (provider === 'openai') {
    if (env?.OPENAI_API_KEY) {
      return {
        apiKey: env.OPENAI_API_KEY,
        baseUrl: (env.OPENAI_BASE_URL || DEFAULT_OPENAI_URL).trim(),
        model: (env.OPENAI_MODEL || 'gpt-4o-mini').trim(),
      }
    }
  } else {
    if (env?.GEMINI_API_KEY) {
      return {
        apiKey: env.GEMINI_API_KEY,
        baseUrl: (env.GEMINI_BASE_URL || DEFAULT_GEMINI_URL).trim(),
        model: (env.GEMINI_MODEL || 'gemini-2.5-flash').trim(),
      }
    }
  }

  if (env?.AI_API_KEY) {
    return {
      apiKey: env.AI_API_KEY,
      baseUrl: (env.AI_BASE_URL || DEFAULT_GEMINI_URL).trim(),
      model: (env.AI_MODEL || 'gemini-2.5-flash').trim(),
    }
  }

  return null
}

export function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS })
}

export function onRequestGet({ env }) {
  const geminiConfigured = Boolean(env?.GEMINI_API_KEY || env?.AI_API_KEY)
  const openaiConfigured = Boolean(env?.OPENAI_API_KEY || env?.AI_API_KEY)
  return jsonResponse({
    gemini: {
      configured: geminiConfigured,
      model: geminiConfigured ? (env?.GEMINI_MODEL || env?.AI_MODEL || 'gemini-2.5-flash') : null,
    },
    openai: {
      configured: openaiConfigured,
      model: openaiConfigured ? (env?.OPENAI_MODEL || env?.AI_MODEL || 'gpt-4o-mini') : null,
    },
  })
}

export async function onRequestPost({ request, env }) {
  let body
  try {
    body = await request.json()
  } catch {
    return jsonResponse({ error: '请求体不是有效的 JSON' }, 400)
  }

  const provider = body?.provider === 'openai' ? 'openai' : 'gemini'
  const cfg = resolveProviderConfig(env, provider)
  if (!cfg) {
    const varName = provider === 'openai' ? 'OPENAI_API_KEY' : 'GEMINI_API_KEY'
    return jsonResponse(
      {
        error: `云端尚未配置 ${varName} 环境变量。请在 EdgeOne Pages 控制台添加，或点右上角「AI 设置」填入你自己的 API Key。`,
      },
      503
    )
  }

  const messages = Array.isArray(body?.messages) ? body.messages : null
  if (!messages || messages.length === 0) {
    return jsonResponse({ error: '缺少对话消息 messages' }, 400)
  }

  try {
    const upstream = await fetch(cfg.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${cfg.apiKey}`,
      },
      body: JSON.stringify({
        model: cfg.model,
        messages: messages.slice(-24),
        temperature: typeof body.temperature === 'number' ? body.temperature : 0.7,
        stream: false,
      }),
    })

    const text = await upstream.text()
    let parsed = null
    try {
      parsed = JSON.parse(text)
    } catch {
      parsed = null
    }

    if (!upstream.ok) {
      const msg = parsed?.error?.message || parsed?.message || text.slice(0, 220) || `HTTP ${upstream.status}`
      return jsonResponse({ error: `上游模型返回错误：${msg}` }, upstream.status)
    }

    const content = parsed?.choices?.[0]?.message?.content
    if (!content) {
      return jsonResponse({ error: '模型返回为空，请稍后重试。' }, 502)
    }

    return jsonResponse({ content, model: parsed?.model || cfg.model, provider })
  } catch (err) {
    return jsonResponse({ error: `请求上游 AI 接口失败：${err?.message || '网络异常'}` }, 502)
  }
}
