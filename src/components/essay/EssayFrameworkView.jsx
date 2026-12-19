import React, { useState } from 'react'
import { Layers, Clock, Copy, Check, BookOpen, Sparkles } from 'lucide-react'
import { ESSAY_CORE_PHILOSOPHY, FRAMEWORK_SYSTEM } from '../../data/essaySystem'
import './essay.css'

export default function EssayFrameworkView() {
  const [modeId, setModeId] = useState(FRAMEWORK_SYSTEM.modes[0].id)
  const [copiedKey, setCopiedKey] = useState('')

  const activeMode = FRAMEWORK_SYSTEM.modes.find((m) => m.id === modeId) || FRAMEWORK_SYSTEM.modes[0]

  const copyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(''), 1400)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="essay-stack">
      {/* Macro Skeleton */}
      <section className="card essay-hero">
        <div className="section-header" style={{ marginBottom: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Layers size={18} color="var(--accent)" />
            <h2 className="section-title">广东逻辑式大骨架：引 — 议 — 提 — 推 — 结</h2>
          </div>
          <span className="badge badge-accent">4 套灵活骨架</span>
        </div>
        <p className="section-desc" style={{ marginBottom: 10 }}>
          广东卷反感死板八股排比，最吃自然推进的逻辑链。按题型从 4 套逻辑骨架中选 1 套，用过渡衔接句把段落咬合起来，彻底告别行文混乱。
        </p>
        {FRAMEWORK_SYSTEM.macroSkeleton.map((row) => (
          <div className="essay-skeleton-row" key={row.code}>
            <span className="essay-code-badge">{row.code}</span>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.92rem' }}>{row.name}</strong>
                <span className="badge badge-neutral">{row.words}</span>
              </div>
              <p className="section-desc" style={{ marginTop: 2 }}>{row.role}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Flexible Logical Modes */}
      <section className="card">
        <h3 className="section-title" style={{ marginBottom: 8 }}>4 套灵活逻辑式骨架 + 1 套极速兜底</h3>
        <div className="essay-seg-tabs">
          {FRAMEWORK_SYSTEM.modes.map((m) => (
            <button
              key={m.id}
              className={`essay-seg-btn ${modeId === m.id ? 'active' : ''}`}
              onClick={() => setModeId(m.id)}
            >
              {m.name}
            </button>
          ))}
        </div>
        <div className="essay-subcard">
          <div className="section-header" style={{ marginBottom: 6 }}>
            <h4>{activeMode.name}</h4>
            <span className="badge badge-success">{activeMode.badge}</span>
          </div>
          <p style={{ marginBottom: 8 }}>{activeMode.summary}</p>
          <ol style={{ margin: 0, paddingLeft: 18, fontSize: '0.85rem' }}>
            {activeMode.structure.map((s, i) => (
              <li key={i} style={{ marginBottom: 4 }}>{s}</li>
            ))}
          </ol>
        </div>
      </section>

      {/* Opening Chain */}
      <section className="card">
        <h3 className="section-title">开头三步思考链条（110–130 字）</h3>
        <div className="callout-box callout-note" style={{ marginTop: 10 }}>
          {FRAMEWORK_SYSTEM.openingChain.steps.map((s, i) => (
            <div key={i} style={{ marginBottom: i < 2 ? 4 : 0 }}>{s}</div>
          ))}
        </div>
        {FRAMEWORK_SYSTEM.openingChain.templates.map((tpl) => (
          <div className="essay-template-box" key={tpl.label}>
            <div className="essay-template-head">
              <strong style={{ fontSize: '0.85rem' }}>{tpl.label}</strong>
              <button className="essay-copy-btn" onClick={() => copyText(tpl.label, tpl.text)}>
                {copiedKey === tpl.label ? <Check size={12} /> : <Copy size={12} />}
                {copiedKey === tpl.label ? '已复制' : '复制模板'}
              </button>
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              {tpl.text}
            </div>
          </div>
        ))}
      </section>

      {/* Body Micro-Engine */}
      <section className="card">
        <h3 className="section-title">中间论述段微引擎：议 — 联 — 议 — 结</h3>
        <div className="callout-box callout-action" style={{ margin: '10px 0 12px' }}>
          <strong>单段闭环：</strong>{FRAMEWORK_SYSTEM.bodyMicroEngine.formula}
        </div>
        <div className="essay-stack">
          {FRAMEWORK_SYSTEM.bodyMicroEngine.steps.map((st) => (
            <div className="essay-subcard" key={st.tag}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <span className="badge badge-accent">{st.tag}</span>
              </div>
              <p style={{ marginBottom: 6, color: 'var(--text-primary)', fontWeight: 500 }}>{st.rule}</p>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', borderLeft: '2px solid var(--border-strong)', paddingLeft: 8 }}>
                示范：{st.demo}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Pure Reasoning Expansion Methods (No example needed) */}
      <section className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <Sparkles size={17} color="var(--accent)" />
          <h3 className="section-title">{FRAMEWORK_SYSTEM.noExampleExpansion.title}</h3>
        </div>
        <p className="section-desc" style={{ marginBottom: 10 }}>
          {FRAMEWORK_SYSTEM.noExampleExpansion.desc}
        </p>
        <div className="essay-stack">
          {FRAMEWORK_SYSTEM.noExampleExpansion.methods.map((m) => (
            <div className="essay-subcard" key={m.name}>
              <h4>{m.name}</h4>
              <p style={{ marginBottom: 6 }}>{m.detail}</p>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                {m.bullets.map((b, i) => (
                  <li key={i} style={{ marginBottom: 3 }}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Ending Chain */}
      <section className="card">
        <h3 className="section-title">结尾三步思考链条（90–120 字）</h3>
        <div className="callout-box callout-note" style={{ marginTop: 10 }}>
          {FRAMEWORK_SYSTEM.endingChain.steps.map((s, i) => (
            <div key={i} style={{ marginBottom: i < 2 ? 4 : 0 }}>{s}</div>
          ))}
        </div>
        {FRAMEWORK_SYSTEM.endingChain.templates.map((tpl) => (
          <div className="essay-template-box" key={tpl.label}>
            <div className="essay-template-head">
              <strong style={{ fontSize: '0.85rem' }}>{tpl.label}</strong>
              <button className="essay-copy-btn" onClick={() => copyText(tpl.label, tpl.text)}>
                {copiedKey === tpl.label ? <Check size={12} /> : <Copy size={12} />}
                {copiedKey === tpl.label ? '已复制' : '复制模板'}
              </button>
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              {tpl.text}
            </div>
          </div>
        ))}
      </section>

      {/* Sample Dissection */}
      <section className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
          <BookOpen size={17} color="var(--accent)" />
          <h3 className="section-title">{FRAMEWORK_SYSTEM.sampleDissection.title}</h3>
        </div>
        <p className="section-desc" style={{ marginBottom: 10 }}>
          {FRAMEWORK_SYSTEM.sampleDissection.context}
        </p>
        <div className="essay-stack">
          {FRAMEWORK_SYSTEM.sampleDissection.segments.map((seg) => (
            <div className="essay-subcard" key={seg.label}>
              <span className="badge badge-accent" style={{ marginBottom: 6 }}>{seg.label}</span>
              <p style={{ color: 'var(--text-primary)', lineHeight: 1.75 }}>{seg.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 40-min Exam Pacing */}
      <section className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <Clock size={17} color="var(--accent)" />
          <h3 className="section-title">40 分钟考场时间配速表</h3>
        </div>
        {ESSAY_CORE_PHILOSOPHY.pacingPlan.map((p) => (
          <div className="essay-skeleton-row" key={p.phase}>
            <span className="badge badge-neutral" style={{ minWidth: 78, justifyContent: 'center' }}>{p.phase}</span>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{p.task}</div>
          </div>
        ))}
      </section>
    </div>
  )
}
