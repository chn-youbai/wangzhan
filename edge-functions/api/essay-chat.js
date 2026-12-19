/**
 * 腾讯云 EdgeOne Pages 边缘函数：/api/essay-chat
 *
 * 在 EdgeOne Pages 控制台 -> 项目设置 -> 环境变量 中配置：
 * - AI_API_KEY: 必填，大模型 API Key（兼容 DeepSeek / 硅基流动 / 智谱 / Gemini OpenAI 兼容端点 / OpenAI）
 * - AI_BASE_URL: 可选，默认 https://api.deepseek.com/chat/completions
 * - AI_MODEL: 可选，默认 deepseek-chat
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  })
}

export function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS })
}

export function onRequestGet({ env }) {
  const configured = Boolean(env?.AI_API_KEY)
  return jsonResponse({
    configured,
    model: configured ? (env.AI_MODEL || 'deepseek-chat') : null,
  })
}

export async function onRequestPost({ request, env }) {
  const apiKey = env?.AI_API_KEY
  if (!apiKey) {
    return jsonResponse(
      {
        error:
          '云端尚未配置 AI_API_KEY 环境变量。请在 EdgeOne Pages 控制台配置，或在页面右上角「AI 设置」中填入你自己的 API Key。',
      },
      503
    )
  }

  let body
  try {
    body = await request.json()
  } catch {
    return jsonResponse({ error: '请求体不是有效的 JSON' }, 400)
  }

  const messages = Array.isArray(body?.messages) ? body.messages : null
  if (!messages || messages.length === 0) {
    return jsonResponse({ error: '缺少对话消息 messages' }, 400)
  }

  const baseUrl = (env.AI_BASE_URL || 'https://api.deepseek.com/chat/completions').trim()
  const model = (env.AI_MODEL || 'deepseek-chat').trim()

  try {
    const upstream = await fetch(baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: messages.slice(-24),
        temperature: typeof body.temperature === 'number' ? body.temperature : 0.7,
        stream: false,
      }),
    })

    const text = await upstream.text()
    let parsed
    try {
      parsed = JSON.parse(text)
    } catch {
      parsed = null
    }

    if (!upstream.ok) {
      const msg = parsed?.error?.message || parsed?.message || text.slice(0, 200) || `HTTP ${upstream.status}`
      return jsonResponse({ error: `上游模型返回错误：${msg}` }, upstream.status)
    }

    const content = parsed?.choices?.[0]?.message?.content
    if (!content) {
      return jsonResponse({ error: '模型返回为空，请稍后重试。' }, 502)
    }

    return jsonResponse({ content, model: parsed?.model || model })
  } catch (err) {
    return jsonResponse({ error: `请求上游 AI 接口失败：${err?.message || '网络异常'}` }, 502)
  }
}
