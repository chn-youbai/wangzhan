import React, { useEffect, useRef, useState } from 'react'
import {
  Send,
  Settings,
  Plus,
  Copy,
  Check,
  Square,
  Trash2,
  Sparkles,
  X,
} from 'lucide-react'
import { QUICK_PRACTICE_PROMPTS } from '../../data/essaySystem'
import {
  AI_PRESETS,
  checkEdgeProxyStatus,
  loadAiConfig,
  requestEssayAi,
  saveAiConfig,
} from '../../utils/essayAi'
import './essay.css'

const FOLLOWUP_CHIPS = [
  '按这套方案直接展开成一篇 850 字完整考场示范文，并标注「引议提联结」',
  '把框架改写成「逻辑式范式（诚然—但是—须知—主张）」',
  '第 3 段思辨再挖深一层（加入过度分析或反面假设）',
  '换一个更高级、更有张力的立意角度重新构思',
]

function renderInlineBold(text) {
  const parts = String(text).split(/(\*\*[^*\n]+?\*\*)/g)
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  )
}

function SimpleMarkdown({ text }) {
  const lines = String(text || '').split('\n')
  const blocks = []
  let listBuf = []

  const flushList = () => {
    if (listBuf.length) {
      blocks.push(
        <ul key={`ul-${blocks.length}`}>
          {listBuf.map((item, idx) => (
            <li key={idx}>{renderInlineBold(item)}</li>
          ))}
        </ul>
      )
      listBuf = []
    }
  }

  lines.forEach((raw, idx) => {
    const line = raw.trim()
    if (!line) {
      flushList()
      return
    }
    if (/^#{1,4}\s+/.test(line)) {
      flushList()
      blocks.push(<h4 key={`h-${idx}`}>{renderInlineBold(line.replace(/^#{1,4}\s+/, ''))}</h4>)
      return
    }
    if (/^[-*•]\s+/.test(line)) {
      listBuf.push(line.replace(/^[-*•]\s+/, ''))
      return
    }
    flushList()
    blocks.push(<p key={`p-${idx}`}>{renderInlineBold(line)}</p>)
  })
  flushList()
  return <div className="ai-md-body">{blocks}</div>
}

function createEmptySession() {
  return {
    id: `sess-${Date.now()}`,
    title: '新作文实战',
    updatedAt: new Date().toISOString(),
    messages: [],
  }
}

export default function EssayAiCoachView({ essayState, onUpdateEssayState, draftPrompt, onConsumeDraft }) {
  const sessions = essayState.sessions || []
  const [activeSessionId, setActiveSessionId] = useState(() => sessions[0]?.id || null)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copiedIdx, setCopiedIdx] = useState(-1)
  const [showSettings, setShowSettings] = useState(false)

  const [aiConfig, setAiConfig] = useState(() => loadAiConfig())
  const [proxyStatus, setProxyStatus] = useState({ checked: false, configured: false, model: null })
  const abortRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    let alive = true
    checkEdgeProxyStatus().then((st) => {
      if (alive) setProxyStatus({ checked: true, ...st })
    })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (draftPrompt) {
      setInput(draftPrompt)
      onConsumeDraft?.()
    }
  }, [draftPrompt, onConsumeDraft])

  const activeSession = sessions.find((s) => s.id === activeSessionId) || null
  const messages = activeSession?.messages || []

  const upsertSession = (session) => {
    const exists = sessions.some((s) => s.id === session.id)
    const next = exists
      ? sessions.map((s) => (s.id === session.id ? session : s))
      : [session, ...sessions].slice(0, 20)
    onUpdateEssayState({ sessions: next })
    setActiveSessionId(session.id)
  }

  const handleNewSession = () => {
    if (loading) abortRef.current?.abort()
    setActiveSessionId(null)
    setError('')
    setInput('')
  }

  const handleDeleteSession = (id) => {
    const next = sessions.filter((s) => s.id !== id)
    onUpdateEssayState({ sessions: next })
    if (activeSessionId === id) setActiveSessionId(next[0]?.id || null)
  }

  const handleSend = async (overrideText) => {
    const text = String(overrideText ?? input).trim()
    if (!text || loading) return
    setError('')
    setInput('')

    const baseSession = activeSession || createEmptySession()
    const userMsg = { role: 'user', content: text, at: Date.now() }
    const nextMessages = [...baseSession.messages, userMsg]
    const updatedSession = {
      ...baseSession,
      title: baseSession.messages.length === 0 ? text.slice(0, 18) : baseSession.title,
      updatedAt: new Date().toISOString(),
      messages: nextMessages,
    }
    upsertSession(updatedSession)

    setLoading(true)
    const controller = new AbortController()
    abortRef.current = controller

    try {
      const res = await requestEssayAi({
        config: aiConfig,
        history: nextMessages,
        signal: controller.signal,
      })
      const assistantMsg = {
        role: 'assistant',
        content: res.content,
        model: res.model,
        at: Date.now(),
      }
      upsertSession({
        ...updatedSession,
        updatedAt: new Date().toISOString(),
        messages: [...nextMessages, assistantMsg],
      })
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 60)
    } catch (err) {
      if (err?.name !== 'AbortError') {
        setError(err?.message || '请求失败，请检查 AI 设置或网络。')
      }
    } finally {
      setLoading(false)
      abortRef.current = null
    }
  }

  const handleCopy = async (idx, content) => {
    try {
      await navigator.clipboard.writeText(content)
      setCopiedIdx(idx)
      setTimeout(() => setCopiedIdx(-1), 1400)
    } catch {
      // ignore clipboard errors
    }
  }

  const handlePresetChange = (presetId) => {
    const preset = AI_PRESETS.find((p) => p.id === presetId)
    if (!preset) return
    setAiConfig((prev) => ({
      ...prev,
      presetId: preset.id,
      mode: preset.mode,
      baseUrl: preset.mode === 'proxy' ? '/api/essay-chat' : (preset.baseUrl || prev.baseUrl),
      model: preset.mode === 'proxy' ? prev.model : (preset.model || prev.model),
    }))
  }

  const handleSaveSettings = (e) => {
    e.preventDefault()
    saveAiConfig(aiConfig)
    setShowSettings(false)
    setError('')
  }

  const isReady =
    aiConfig.mode === 'proxy'
      ? proxyStatus.configured
      : Boolean(aiConfig.apiKey?.trim() && aiConfig.baseUrl?.trim())

  const statusLabel =
    aiConfig.mode === 'proxy'
      ? proxyStatus.configured
        ? `云端默认已就绪 (${proxyStatus.model || 'EdgeOne'})`
        : '云端未配置 Key（点右侧设置）'
      : `本地直连 · ${aiConfig.model || '未填模型'}`

  return (
    <div className="ai-chat-shell">
      {/* Status & Controls */}
      <section className="card essay-hero">
        <div className="ai-status-bar">
          <div>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={17} color="var(--accent)" /> AI 议论文实战教练
            </h2>
            <p className="section-desc" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span
                className="ai-status-dot"
                style={{ background: isReady ? 'var(--success)' : 'var(--warning)' }}
              />
              <span>{statusLabel}</span>
            </p>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="icon-btn" onClick={handleNewSession}>
              <Plus size={14} /> 新题目
            </button>
            <button className="icon-btn" onClick={() => setShowSettings(true)}>
              <Settings size={14} /> AI 设置
            </button>
          </div>
        </div>

        {sessions.length > 0 && (
          <div className="ai-session-list" style={{ marginTop: 10 }}>
            {sessions.map((s) => (
              <div
                key={s.id}
                className={`ai-session-pill ${activeSessionId === s.id ? 'active' : ''}`}
              >
                <button
                  className="ai-session-title"
                  onClick={() => {
                    setActiveSessionId(s.id)
                    setError('')
                  }}
                >
                  {s.title}
                </button>
                <button
                  onClick={() => handleDeleteSession(s.id)}
                  title="删除会话"
                  style={{ display: 'inline-flex', color: 'var(--text-muted)' }}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Empty Welcome / Quick Prompts */}
      {messages.length === 0 ? (
        <section className="card">
          <h3 className="section-title" style={{ marginBottom: 4 }}>发一道作文题，立刻按你的 50–55 分体系拆解</h3>
          <p className="section-desc" style={{ marginBottom: 12 }}>
            AI 已内置你的「真问题张力 + 引议提联结 + 议联议结微引擎 + 8 大万能素材 + 典雅句式库」。你可以直接粘贴任何真题，也可以点下方模拟题马上试跑：
          </p>
          <div className="essay-grid-2">
            {QUICK_PRACTICE_PROMPTS.map((q) => (
              <button
                key={q.title}
                className="essay-subcard"
                style={{ textAlign: 'left' }}
                onClick={() => handleSend(q.prompt)}
              >
                <h4>{q.title}</h4>
                <p>{q.prompt.slice(0, 68)}…</p>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <div className="ai-messages">
          {messages.map((m, idx) =>
            m.role === 'user' ? (
              <div className="ai-bubble user" key={idx}>
                {m.content}
              </div>
            ) : (
              <div className="ai-bubble assistant" key={idx}>
                <div className="ai-bubble-head">
                  <span>实战教练 · {m.model || '体系输出'}</span>
                  <button className="essay-copy-btn" onClick={() => handleCopy(idx, m.content)}>
                    {copiedIdx === idx ? <Check size={12} /> : <Copy size={12} />}
                    {copiedIdx === idx ? '已复制' : '复制全文'}
                  </button>
                </div>
                <SimpleMarkdown text={m.content} />
                {idx === messages.length - 1 && !loading && (
                  <div className="ai-followup-bar">
                    {FOLLOWUP_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        className="ai-chip-btn"
                        onClick={() => handleSend(chip)}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          )}
          {loading && (
            <div className="ai-bubble assistant" style={{ color: 'var(--text-muted)' }}>
              正在结合你的「理性思辨框架机器」构思 50–55 分实战方案…
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      )}

      {error && (
        <div className="callout-box callout-trap" role="alert">
          <strong>调用提示：</strong>{error}
          <div style={{ marginTop: 6 }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setShowSettings(true)}>
              打开 AI 设置
            </button>
          </div>
        </div>
      )}

      {/* Composer */}
      <form
        className="ai-composer"
        onSubmit={(e) => {
          e.preventDefault()
          handleSend()
        }}
      >
        <textarea
          placeholder="粘贴作文题材料，或发一段你写的开头/分论点让我按 50–55 分标准逐句修改…（Enter 发送，Shift+Enter 换行）"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSend()
            }
          }}
        />
        <div className="ai-composer-foot">
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            支持多轮追问、换立意、写 850 字范文、批改草稿
          </span>
          {loading ? (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => abortRef.current?.abort()}
            >
              <Square size={13} /> 停止生成
            </button>
          ) : (
            <button type="submit" className="btn btn-primary btn-sm" disabled={!input.trim()}>
              <Send size={14} /> 发送实战
            </button>
          )}
        </div>
      </form>

      {/* AI Settings Modal */}
      {showSettings && (
        <div className="modal-backdrop" onClick={() => setShowSettings(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="section-header">
              <h3 className="section-title">AI 实战接口设置</h3>
              <button className="icon-btn" onClick={() => setShowSettings(false)}><X size={15} /></button>
            </div>
            <form onSubmit={handleSaveSettings}>
              <label className="field-label">接入方式 / 模型预设</label>
              <select
                className="input"
                style={{ marginBottom: 10 }}
                value={aiConfig.presetId}
                onChange={(e) => handlePresetChange(e.target.value)}
              >
                {AI_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>

              <div className="callout-box callout-note" style={{ marginBottom: 12, fontSize: '0.8rem' }}>
                {AI_PRESETS.find((p) => p.id === aiConfig.presetId)?.hint}
              </div>

              {aiConfig.mode === 'direct' && (
                <>
                  <label className="field-label">接口地址（Base URL）</label>
                  <input
                    className="input"
                    required
                    placeholder="https://api.deepseek.com/chat/completions"
                    value={aiConfig.baseUrl}
                    onChange={(e) => setAiConfig({ ...aiConfig, baseUrl: e.target.value })}
                    style={{ marginBottom: 10 }}
                  />
                  <label className="field-label">模型名称（Model）</label>
                  <input
                    className="input"
                    required
                    placeholder="deepseek-chat"
                    value={aiConfig.model}
                    onChange={(e) => setAiConfig({ ...aiConfig, model: e.target.value })}
                    style={{ marginBottom: 10 }}
                  />
                  <label className="field-label">API Key（仅存在当前浏览器，不会随学习记录导出）</label>
                  <input
                    className="input"
                    type="password"
                    required
                    placeholder="sk-..."
                    value={aiConfig.apiKey}
                    onChange={(e) => setAiConfig({ ...aiConfig, apiKey: e.target.value })}
                    style={{ marginBottom: 14 }}
                  />
                </>
              )}

              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowSettings(false)}>
                  取消
                </button>
                <button type="submit" className="btn btn-primary">
                  保存设置
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
