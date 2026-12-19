import React, { useMemo, useState } from 'react'
import { Copy, Check, Bookmark, Plus, Search, Sparkles } from 'lucide-react'
import { LANGUAGE_BANK } from '../../data/essaySystem'
import './essay.css'

export default function EssayLanguageView({ essayState, onUpdateEssayState }) {
  const [copiedKey, setCopiedKey] = useState('')
  const [dictQuery, setDictQuery] = useState('')
  const [customNote, setCustomNote] = useState('')

  const mastered = essayState.masteredPatterns || []
  const personalPhrases = essayState.personalPhrases || []

  const filteredDict = useMemo(() => {
    const q = dictQuery.trim().toLowerCase()
    if (!q) return LANGUAGE_BANK.plainToElevated
    return LANGUAGE_BANK.plainToElevated.filter((row) =>
      [row.plain, row.scene, ...row.elevated].join(' ').toLowerCase().includes(q)
    )
  }, [dictQuery])

  const copyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(''), 1400)
    } catch {
      // ignore clipboard errors
    }
  }

  const toggleMastered = (key) => {
    const next = mastered.includes(key) ? mastered.filter((x) => x !== key) : [...mastered, key]
    onUpdateEssayState({ masteredPatterns: next })
  }

  const handleAddPhrase = (e) => {
    e.preventDefault()
    const trimmed = customNote.trim()
    if (!trimmed) return
    onUpdateEssayState({
      personalPhrases: [{ id: `phr-${Date.now()}`, text: trimmed }, ...personalPhrases],
    })
    setCustomNote('')
  }

  return (
    <div className="essay-stack">
      <section className="card essay-hero">
        <h2 className="section-title">防词穷表达库 · 中性高级质感锤炼</h2>
        <p className="section-desc" style={{ marginBottom: 10 }}>
          专治“道理懂但憋不出词”：先查大白话平替词典，再用逻辑过渡句把段落咬合起来。
        </p>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          {LANGUAGE_BANK.rules.map((r, i) => (
            <li key={i} style={{ marginBottom: 4 }}>{r}</li>
          ))}
        </ul>
      </section>

      {/* Plain-to-Elevated Dictionary */}
      <section className="card">
        <div className="section-header" style={{ marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={17} color="var(--accent)" />
            <h3 className="section-title">大白话 → 50–55 分高质感平替词典</h3>
          </div>
        </div>
        <div style={{ position: 'relative', marginBottom: 12 }}>
          <Search
            size={15}
            style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
          />
          <input
            className="input"
            style={{ paddingLeft: 32 }}
            placeholder="搜你想说的大白话，如：极端、既要又要、功利、表面、没主见..."
            value={dictQuery}
            onChange={(e) => setDictQuery(e.target.value)}
          />
        </div>
        <div className="essay-stack">
          {filteredDict.map((row) => (
            <div className="essay-subcard" key={row.plain}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                <span className="badge badge-danger">❌ 想说：{row.plain}</span>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{row.scene}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {row.elevated.map((expr) => (
                  <div key={expr} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: '0.87rem', fontWeight: 600, color: 'var(--text-primary)' }}>✅ {expr}</span>
                    <button
                      className="essay-copy-btn"
                      onClick={() => copyText(expr, expr)}
                      style={{ flexShrink: 0 }}
                    >
                      {copiedKey === expr ? <Check size={12} /> : <Copy size={12} />}
                      {copiedKey === expr ? '已复制' : '复制'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* High-frequency Sentence Patterns */}
      <section className="card">
        <div className="section-header">
          <div>
            <h3 className="section-title">7 大高频逻辑与思辨句式</h3>
            <p className="section-desc">已内化 {mastered.length} / {LANGUAGE_BANK.sentencePatterns.length} 个句式</p>
          </div>
        </div>
        <div className="essay-stack">
          {LANGUAGE_BANK.sentencePatterns.map((p) => {
            const isMastered = mastered.includes(p.category)
            return (
              <div className="essay-subcard" key={p.category}>
                <div className="essay-template-head">
                  <span className="badge badge-accent">{p.category}</span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      className="essay-copy-btn"
                      onClick={() => copyText(p.category, p.formula)}
                    >
                      {copiedKey === p.category ? <Check size={12} /> : <Copy size={12} />}
                      {copiedKey === p.category ? '已复制' : '复制公式'}
                    </button>
                    <button
                      className="essay-copy-btn"
                      style={isMastered ? { color: 'var(--success)', borderColor: 'var(--success)' } : undefined}
                      onClick={() => toggleMastered(p.category)}
                    >
                      <Bookmark size={12} fill={isMastered ? 'currentColor' : 'none'} />
                      {isMastered ? '已顺手' : '标记顺手'}
                    </button>
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 4 }}>{p.formula}</div>
                <p style={{ marginBottom: 4 }}>示范：{p.example}</p>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>效果：{p.effect}</div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 3-tier Quote Bank */}
      <section className="card">
        <h3 className="section-title" style={{ marginBottom: 4 }}>三阶精简名言库（背熟这 12 句足够覆盖 90% 考题）</h3>
        <p className="section-desc" style={{ marginBottom: 10 }}>按功能调用：典籍立论、哲人思辨、文人升华。</p>
        <div className="essay-stack">
          {LANGUAGE_BANK.quotes.map((tier) => (
            <div className="essay-subcard" key={tier.tier}>
              <h4>{tier.tier}</h4>
              {tier.items.map((q) => (
                <div className="essay-quote-item" key={q.quote}>
                  <div className="essay-template-head">
                    <strong style={{ fontSize: '0.88rem' }}>“{q.quote}” ——{q.source}</strong>
                    <button className="essay-copy-btn" onClick={() => copyText(q.quote, `“${q.quote}”`)}>
                      {copiedKey === q.quote ? <Check size={12} /> : <Copy size={12} />}
                    </button>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>适用：{q.useFor}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Polished Phrases */}
      <section className="card">
        <h3 className="section-title" style={{ marginBottom: 8 }}>高质感思辨词组速查（点击即复制）</h3>
        <div className="essay-stack">
          {LANGUAGE_BANK.polishedPhrases.map((g) => (
            <div key={g.group}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>
                {g.group}
              </div>
              <div className="essay-tag-list" style={{ marginTop: 0 }}>
                {g.words.map((w) => (
                  <button
                    key={w}
                    className="badge badge-neutral"
                    onClick={() => copyText(w, w)}
                    title="点击复制词组"
                  >
                    {copiedKey === w ? '✓ ' : ''}{w}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Personal Phrase Notebook */}
      <section className="card">
        <h3 className="section-title">我的个人高频表达本</h3>
        <p className="section-desc" style={{ marginBottom: 10 }}>
          在 AI 对话里碰到特别顺手的高级替换词，随时存进这里（自动保存到本地并支持 JSON 备份）。
        </p>
        <form onSubmit={handleAddPhrase} style={{ display: 'flex', gap: 8 }}>
          <input
            className="input"
            placeholder="输入一句你最顺手的高质感句式或词组..."
            value={customNote}
            onChange={(e) => setCustomNote(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-sm" style={{ flexShrink: 0 }}>
            <Plus size={14} /> 存入
          </button>
        </form>
        {personalPhrases.length > 0 && (
          <div className="essay-stack" style={{ marginTop: 10 }}>
            {personalPhrases.map((item) => (
              <div className="essay-subcard" key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: '0.86rem' }}>{item.text}</span>
                <button
                  className="essay-copy-btn"
                  onClick={() => copyText(item.id, item.text)}
                >
                  {copiedKey === item.id ? <Check size={12} /> : <Copy size={12} />}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
