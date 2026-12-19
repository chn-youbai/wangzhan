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
import { QUICK_PRACTICE_PROMPTS, buildEssaySystemPrompt } from '../../data/essaySystem'
import {
  AI_PROVIDERS,
  checkEdgeProxyStatus,
  loadAiConfig,
  requestEssayAi,
  saveAiConfig,
} from '../../utils/essayAi'
import './essay.css'

const FOLLOWUP_CHIPS = [
  '按这套方案展开成一篇 850 字完整广东逻辑式示范文',
  '把段与段之间的过渡衔接再写顺一点，避免行文跳跃',
  '第 3 段思辨再挖深一层（加入过度分析或反面假设）',
  '我词穷了：把这篇里最关键的 5 个表达再升级得更有思辨质感',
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
  const [coachMode, setCoachMode] = useState('plan') // 'plan' | 'coach'
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copiedIdx, setCopiedIdx] = useState(-1)
  const [promptCopied, setPromptCopied] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [settingsTab, setSettingsTab] = useState('gemini')

  const [aiConfig, setAiConfig] = useState(() => loadAiConfig())
  const [proxyStatus, setProxyStatus] = useState({
    checked: false,
    gemini: { configured: false, model: null },
    openai: { configured: false, model: null },
  })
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
  const activeProviderId = aiConfig.activeProvider === 'openai' ? 'openai' : 'gemini'
  const activeProviderCfg = aiConfig.providers[activeProviderId]

  const switchProvider = (providerId) => {
    const next = { ...aiConfig, activeProvider: providerId }
    setAiConfig(next)
    saveAiConfig(next)
    setError('')
  }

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
        coachMode,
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

  const handleCopyFullPrompt = async () => {
    const topicText = input.trim()
    const full = `${buildEssaySystemPrompt(coachMode)}\n\n---\n\n【我的作文题目 / 练习内容】\n${
      topicText || '（请在这里粘贴你的作文题材料或你写的段落）'
    }`
    try {
      await navigator.clipboard.writeText(full)
      setPromptCopied(true)
      setTimeout(() => setPromptCopied(false), 2000)
    } catch {
      setError('浏览器限制了自动复制，请手动全选复制或换个浏览器重试。')
    }
  }

  const updateProviderField = (providerId, patch) => {
    setAiConfig((prev) => ({
      ...prev,
      providers: {
        ...prev.providers,
        [providerId]: {
          ...prev.providers[providerId],
          ...patch,
        },
      },
    }))
  }

  const handleSaveSettings = (e) => {
    e.preventDefault()
    saveAiConfig(aiConfig)
    setShowSettings(false)
    setError('')
  }

  const activeProxy = proxyStatus[activeProviderId] || { configured: false, model: null }
  const isReady =
    activeProviderCfg.mode === 'proxy'
      ? activeProxy.configured
      : Boolean(activeProviderCfg.apiKey?.trim() && activeProviderCfg.baseUrl?.trim())

  const statusLabel =
    activeProviderCfg.mode === 'proxy'
      ? activeProxy.configured
        ? `云端已就绪 · ${activeProxy.model}`
        : `云端未配 ${activeProviderId === 'openai' ? 'OPENAI_API_KEY' : 'GEMINI_API_KEY'}（可点设置填本地 Key）`
      : `本地直连 · ${activeProviderCfg.model || '未填模型'}`

  const settingsProviderMeta = AI_PROVIDERS.find((p) => p.id === settingsTab) || AI_PROVIDERS[0]
  const settingsProviderCfg = aiConfig.providers[settingsTab]

  return (
    <div className="ai-chat-shell">
      {/* Status & Controls */}
      <section className="card essay-hero">
        <div className="ai-status-bar">
          <div>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={17} color="var(--accent)" /> AI 广东议论文实战
            </h2>
            <p className="section-desc" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span
                className="ai-status-dot"
                style={{ background: isReady ? 'var(--success)' : 'var(--warning)' }}
              />
              <span>{statusLabel}</span>
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <div className="subject-switch" role="tablist" aria-label="选择 AI 模型">
              {AI_PROVIDERS.map((p) => (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={activeProviderId === p.id}
                  className={`subject-pill ${activeProviderId === p.id ? 'active' : ''}`}
                  onClick={() => switchProvider(p.id)}
                >
                  {p.shortLabel}
                </button>
              ))}
            </div>
            <button className="icon-btn" onClick={handleNewSession}>
              <Plus size={14} /> 新题
            </button>
            <button
              className="icon-btn"
              onClick={() => {
                setSettingsTab(activeProviderId)
                setShowSettings(true)
              }}
            >
              <Settings size={14} /> 设置
            </button>
          </div>
        </div>

        {/* Dual Interaction Mode Switch */}
        <div className="essay-seg-tabs" style={{ marginTop: 10, marginBottom: 0 }}>
          <button
            className={`essay-seg-btn ${coachMode === 'plan' ? 'active' : ''}`}
            onClick={() => setCoachMode('plan')}
          >
            直接出 50–55 分全套方案
          </button>
          <button
            className={`essay-seg-btn ${coachMode === 'coach' ? 'active' : ''}`}
            onClick={() => setCoachMode('coach')}
          >
            陪练引导 / 逐句改稿升格
          </button>
          <button
            className="essay-seg-btn"
            onClick={() => {
              setCoachMode('coach')
              setInput('我有点词穷，我想表达的意思是：【在这里写你的大白话】，请给我 3 种符合我体系的中性高级思辨表达并造句：')
            }}
          >
            词穷急救 · 大白话升格
          </button>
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
          <h3 className="section-title" style={{ marginBottom: 4 }}>
            {coachMode === 'plan'
              ? '发一道作文题，直接产出广东逻辑式 50–55 分方案 + 防词穷表达包'
              : '陪练/改稿模式：发题目一起破题，或发你的段落我来捋顺逻辑并升格表达'}
          </h3>
          <p className="section-desc" style={{ marginBottom: 12 }}>
            支持在 <strong>Gemini</strong> 与 <strong>GPT</strong> 间随时切换。可直接粘贴任意真题，或点下方广东/全国模拟题试跑：
          </p>
          <div className="essay-grid-2">
            {QUICK_PRACTICE_PROMPTS.map((q) => (
              <button
                key={q.title}
                className="essay-subcard"
                style={{ textAlign: 'left' }}
                onClick={() => {
                  if (isReady) {
                    handleSend(q.prompt)
                  } else {
                    setInput(q.prompt)
                    setError('')
                  }
                }}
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
                  <span>实战教练 · {m.model || activeProviderId}</span>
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
              正在用 {activeProviderId === 'openai' ? 'GPT' : 'Gemini'} 结合你的广东逻辑式体系思考中…
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      )}

      {error && (
        <div className="callout-box callout-trap" role="alert">
          <strong>调用提示：</strong>{error}
          <div style={{ marginTop: 6 }}>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setSettingsTab(activeProviderId)
                setShowSettings(true)
              }}
            >
              打开 AI 设置
            </button>
          </div>
        </div>
      )}

      {!isReady && (
        <div className="callout-box callout-action">
          <strong>不会接 API？完全没关系，可以直接免配置使用：</strong>
          <div style={{ marginTop: 4, fontSize: '0.84rem' }}>
            在下方输入作文题（或点上面的模拟题），点击 <strong>「免配置：复制专属指令」</strong>，然后直接粘贴到你平时用的 <strong>Gemini / ChatGPT / 豆包 / DeepSeek / Kimi</strong> 聊天框里发送，就能按这套 50–55 分体系和它多轮实战。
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
          placeholder={
            coachMode === 'plan'
              ? '粘贴作文题材料，可点「免配置：复制专属指令」去任何 AI 用，或配好 Key 后点「发送实战」…'
              : '粘贴作文题开始陪练，或发一段你自己写的开头/议论段让我按 50–55 分标准捋顺逻辑、替换大白话…'
          }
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
            当前：{activeProviderId === 'openai' ? 'GPT' : 'Gemini'} · {coachMode === 'plan' ? '直接出方案' : '陪练改稿'}
          </span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleCopyFullPrompt}
            >
              {promptCopied ? <Check size={14} /> : <Copy size={14} />}
              {promptCopied ? '已复制，去粘贴吧' : '免配置：复制专属指令'}
            </button>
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
        </div>
      </form>

      {/* AI Settings Modal */}
      {showSettings && (
        <div className="modal-backdrop" onClick={() => setShowSettings(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="section-header">
              <h3 className="section-title">Gemini / GPT 接口设置</h3>
              <button className="icon-btn" onClick={() => setShowSettings(false)}><X size={15} /></button>
            </div>
            <div className="essay-seg-tabs">
              {AI_PROVIDERS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`essay-seg-btn ${settingsTab === p.id ? 'active' : ''}`}
                  onClick={() => setSettingsTab(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <form onSubmit={handleSaveSettings}>
              <div className="callout-box callout-note" style={{ marginBottom: 12, fontSize: '0.8rem' }}>
                {settingsProviderMeta.hint}
              </div>

              <label className="field-label">连接方式</label>
              <select
                className="input"
                style={{ marginBottom: 10 }}
                value={settingsProviderCfg.mode}
                onChange={(e) => updateProviderField(settingsTab, { mode: e.target.value })}
              >
                <option value="proxy">云端默认（EdgeOne 环境变量 {settingsProviderMeta.envKeyName}）</option>
                <option value="direct">浏览器本地直连（填自己的 API Key）</option>
              </select>

              {settingsProviderCfg.mode === 'direct' && (
                <>
                  <label className="field-label">接口地址（Base URL，支持官方或兼容中转）</label>
                  <input
                    className="input"
                    required
                    placeholder={settingsProviderMeta.defaultBaseUrl}
                    value={settingsProviderCfg.baseUrl}
                    onChange={(e) => updateProviderField(settingsTab, { baseUrl: e.target.value })}
                    style={{ marginBottom: 10 }}
                  />
                  <label className="field-label">模型名称（Model）</label>
                  <input
                    className="input"
                    required
                    placeholder={settingsProviderMeta.defaultModel}
                    value={settingsProviderCfg.model}
                    onChange={(e) => updateProviderField(settingsTab, { model: e.target.value })}
                    style={{ marginBottom: 10 }}
                  />
                  <label className="field-label">API Key（仅存在当前浏览器，不会随学习记录导出）</label>
                  <input
                    className="input"
                    type="password"
                    required
                    placeholder="填入对应平台的 API Key"
                    value={settingsProviderCfg.apiKey}
                    onChange={(e) => updateProviderField(settingsTab, { apiKey: e.target.value })}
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
