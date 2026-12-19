import React, { useState } from 'react'
import { Compass, Sparkles, AlertTriangle, Copy, Check, ChevronDown, ChevronRight } from 'lucide-react'
import { ESSAY_CORE_PHILOSOPHY, IDEATION_SYSTEM } from '../../data/essaySystem'
import './essay.css'

export default function EssayIdeationView({ onSendToAi }) {
  const [modelTab, setModelTab] = useState('single')
  const [openTitleCat, setOpenTitleCat] = useState(IDEATION_SYSTEM.titleTemplates[0].category)
  const [copiedKey, setCopiedKey] = useState('')

  const copyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(''), 1400)
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  }

  return (
    <div className="essay-stack">
      {/* Core Philosophy */}
      <section className="card essay-hero">
        <div className="section-header" style={{ marginBottom: 8 }}>
          <div>
            <h2 className="section-title">理性思辨 · 50–55 分立意底层体系</h2>
            <p className="section-desc">{ESSAY_CORE_PHILOSOPHY.examBudget}</p>
          </div>
          <span className="badge badge-accent">{ESSAY_CORE_PHILOSOPHY.targetScore}</span>
        </div>
        <p style={{ margin: '0 0 12px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          {ESSAY_CORE_PHILOSOPHY.gradingReality}
        </p>
        <div className="essay-grid-2">
          {ESSAY_CORE_PHILOSOPHY.coreTenets.map((t) => (
            <div className="essay-subcard" key={t.title}>
              <h4>{t.title}</h4>
              <p>{t.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 6 }}>
            成熟世界观 · 9 大深刻思辨锚点
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {ESSAY_CORE_PHILOSOPHY.worldviewAnchors.map((g) => (
              <div key={g.group} style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span className="badge badge-neutral">{g.group}</span>
                {g.tags.map((tag) => (
                  <span key={tag} className="badge badge-accent">
                    {tag}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-step ideation workflow */}
      <section className="card">
        <div className="section-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Compass size={17} color="var(--accent)" />
            <h3 className="section-title">考场 5 分钟审题立意链条</h3>
          </div>
        </div>
        {IDEATION_SYSTEM.workflow.map((w, idx) => (
          <div className="essay-skeleton-row" key={w.step}>
            <span className="essay-code-badge">{idx + 1}</span>
            <div>
              <strong style={{ fontSize: '0.9rem' }}>{w.step}</strong>
              <p className="section-desc" style={{ marginTop: 2 }}>{w.detail}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Single vs Multi Keyword Models */}
      <section className="card">
        <h3 className="section-title" style={{ marginBottom: 4 }}>分论点构建导航树：关键词数量决定思维路径</h3>
        <p className="section-desc" style={{ marginBottom: 12 }}>
          关键词少（1–2 个）向内挖维度，防车轱辘话；关键词多（≥3 个或二元矛盾）向外联写关系，防浅层“既要又要”。
        </p>
        <div className="essay-seg-tabs">
          <button
            className={`essay-seg-btn ${modelTab === 'single' ? 'active' : ''}`}
            onClick={() => setModelTab('single')}
          >
            单关键词 · 向内挖（5 模型）
          </button>
          <button
            className={`essay-seg-btn ${modelTab === 'multi' ? 'active' : ''}`}
            onClick={() => setModelTab('multi')}
          >
            多关键词 · 向外联（4 关系）
          </button>
        </div>

        <div className="essay-stack">
          {(modelTab === 'single'
            ? IDEATION_SYSTEM.singleKeywordModels
            : IDEATION_SYSTEM.multiKeywordModels
          ).map((m) => (
            <div className="essay-subcard" key={m.id}>
              <div className="section-header" style={{ marginBottom: 6 }}>
                <h4>{m.name}</h4>
                <span className="badge badge-neutral">例：{m.exampleTopic}</span>
              </div>
              <div className="callout-box callout-action" style={{ marginBottom: 8, padding: '8px 10px' }}>
                <strong>公式：</strong>{m.formula}
              </div>
              <ul style={{ margin: '0 0 8px', paddingLeft: 18, fontSize: '0.85rem' }}>
                {m.points.map((pt, i) => (
                  <li key={i} style={{ marginBottom: 3 }}>{pt}</li>
                ))}
              </ul>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                <strong>避坑提示：</strong>{m.tip}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Depth Weapons */}
      <section className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <Sparkles size={17} color="var(--accent)" />
          <h3 className="section-title">基础立意 → 50–55 分深度升维武器库</h3>
        </div>
        <div className="essay-stack">
          {IDEATION_SYSTEM.depthWeapons.map((w) => (
            <div className="essay-subcard" key={w.name}>
              <div className="essay-template-head">
                <strong>{w.name}</strong>
                <button
                  className="essay-copy-btn"
                  onClick={() => copyText(w.name, w.pattern)}
                >
                  {copiedKey === w.name ? <Check size={12} /> : <Copy size={12} />}
                  {copiedKey === w.name ? '已复制' : '复制句式'}
                </button>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600, marginBottom: 4 }}>
                {w.pattern}
              </div>
              <p>{w.demo}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pitfalls */}
      <section className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <AlertTriangle size={17} color="var(--warning)" />
          <h3 className="section-title">立意四大避坑红线</h3>
        </div>
        <div className="essay-grid-2">
          {IDEATION_SYSTEM.pitfalls.map((p) => (
            <div className="callout-box callout-trap" key={p.type}>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>❌ {p.type}</div>
              <div style={{ fontSize: '0.82rem', marginBottom: 4 }}>表现：{p.bad}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--success)' }}>✅ 解法：{p.fix}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Title Templates */}
      <section className="card">
        <div className="section-header">
          <div>
            <h3 className="section-title">5 秒拟题模板库（嵌入关键词即用）</h3>
            <p className="section-desc">中性高级、工整稳妥，考场直接把材料关键词填入【A】【B】。</p>
          </div>
          {onSendToAi && (
            <button
              className="btn btn-primary btn-sm"
              onClick={() => onSendToAi('请结合我的议论文体系，帮我用拟题模板和立意模型拆解一道题：')}
            >
              去 AI 实战演练
            </button>
          )}
        </div>

        {IDEATION_SYSTEM.titleTemplates.map((group) => {
          const isOpen = openTitleCat === group.category
          return (
            <div key={group.category} style={{ borderTop: '1px solid var(--border)', paddingTop: 10, marginTop: 10 }}>
              <button
                style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, fontSize: '0.9rem' }}
                onClick={() => setOpenTitleCat(isOpen ? '' : group.category)}
              >
                <span>{group.category}</span>
                {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>
              {isOpen && (
                <div className="essay-stack" style={{ marginTop: 8 }}>
                  {group.items.map((item) => (
                    <div className="essay-subcard" key={item.template}>
                      <div className="essay-template-head">
                        <strong style={{ fontSize: '0.88rem' }}>{item.template}</strong>
                        <button
                          className="essay-copy-btn"
                          onClick={() => copyText(item.template, item.template)}
                        >
                          {copiedKey === item.template ? <Check size={12} /> : <Copy size={12} />}
                          {copiedKey === item.template ? '已复制' : '复制'}
                        </button>
                      </div>
                      <p>示例：{item.example}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </section>
    </div>
  )
}
