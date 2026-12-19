import React, { useMemo, useState } from 'react'
import { Search, Star, Plus, Copy, Check, X } from 'lucide-react'
import { UNIVERSAL_MATERIALS } from '../../data/essaySystem'
import './essay.css'

export default function EssayMaterialsView({ essayState, onUpdateEssayState }) {
  const [query, setQuery] = useState('')
  const [onlyFav, setOnlyFav] = useState(false)
  const [copiedId, setCopiedId] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ name: '', domain: '', coreFact: '', themes: '', integrationDemo: '' })

  const favorites = essayState.favoriteMaterials || []
  const customMaterials = essayState.customMaterials || []
  const allMaterials = useMemo(() => [...customMaterials, ...UNIVERSAL_MATERIALS], [customMaterials])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allMaterials.filter((m) => {
      if (onlyFav && !favorites.includes(m.id)) return false
      if (!q) return true
      const hay = [m.name, m.domain, m.coreFact, ...(m.themes || []), m.integrationDemo].join(' ').toLowerCase()
      return hay.includes(q)
    })
  }, [allMaterials, query, onlyFav, favorites])

  const toggleFav = (id) => {
    const next = favorites.includes(id) ? favorites.filter((x) => x !== id) : [...favorites, id]
    onUpdateEssayState({ favoriteMaterials: next })
  }

  const copyText = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      setTimeout(() => setCopiedId(''), 1400)
    } catch {
      // ignore clipboard errors
    }
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.coreFact.trim()) return
    const item = {
      id: `mat-custom-${Date.now()}`,
      name: form.name.trim(),
      domain: form.domain.trim() || '自建素材',
      coreFact: form.coreFact.trim(),
      themes: form.themes
        .split(/[,，、\s]+/)
        .map((s) => s.trim())
        .filter(Boolean),
      integrationDemo: form.integrationDemo.trim() || '考场运用时用 1 句话具象化带过，并紧接因果/假设分析句。',
      isCustom: true,
    }
    onUpdateEssayState({ customMaterials: [item, ...customMaterials] })
    setForm({ name: '', domain: '', coreFact: '', themes: '', integrationDemo: '' })
    setShowAdd(false)
  }

  return (
    <div className="essay-stack">
      <section className="card essay-hero">
        <div className="section-header" style={{ marginBottom: 6 }}>
          <div>
            <h2 className="section-title">一材多用 · 8 大通用万能素材库</h2>
            <p className="section-desc">
              拒绝海量死记！吃透这 8 个高复用母体素材，掌握“25 字极简具象化 + 紧扣关键词分析”，以不变应万变。
            </p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowAdd(true)}>
            <Plus size={14} /> 补充素材
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1 1 200px' }}>
            <Search
              size={15}
              style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              className="input"
              style={{ paddingLeft: 32 }}
              placeholder="搜主题或人物，如：创新、快与慢、AI、规则..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button
            className={`btn btn-sm ${onlyFav ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setOnlyFav((v) => !v)}
          >
            <Star size={14} /> 只看收藏 ({favorites.length})
          </button>
        </div>
      </section>

      {filtered.length === 0 ? (
        <section className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
          没有找到匹配的素材，试试换个主题词或取消“只看收藏”。
        </section>
      ) : (
        filtered.map((m) => {
          const isFav = favorites.includes(m.id)
          return (
            <section className="card" key={m.id}>
              <div className="section-header" style={{ marginBottom: 6 }}>
                <div>
                  <h3 className="section-title" style={{ fontSize: '0.96rem' }}>
                    {m.name}
                    {m.isCustom && <span className="badge badge-accent" style={{ marginLeft: 6 }}>自建</span>}
                  </h3>
                  <div className="section-desc">{m.domain}</div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    className="essay-copy-btn"
                    onClick={() => copyText(m.id, `${m.coreFact}\n${m.integrationDemo}`)}
                  >
                    {copiedId === m.id ? <Check size={12} /> : <Copy size={12} />}
                    {copiedId === m.id ? '已复制' : '复制'}
                  </button>
                  <button
                    className="essay-copy-btn"
                    style={isFav ? { color: 'var(--warning)', borderColor: 'var(--warning)' } : undefined}
                    onClick={() => toggleFav(m.id)}
                    title="收藏为考场必背素材"
                  >
                    <Star size={13} fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>

              <div className="callout-box callout-note" style={{ marginBottom: 8 }}>
                <strong>一句话极简原核：</strong>{m.coreFact}
              </div>

              <div className="callout-box callout-action" style={{ marginBottom: 8 }}>
                <strong>「联 + 议」自然融入示范：</strong>
                <div style={{ marginTop: 4 }}>{m.integrationDemo}</div>
              </div>

              <div className="essay-tag-list">
                {(m.themes || []).map((t) => (
                  <button
                    key={t}
                    className="badge badge-neutral"
                    onClick={() => setQuery(t)}
                    title="按此母题筛选"
                  >
                    #{t}
                  </button>
                ))}
              </div>
            </section>
          )
        })
      )}

      {showAdd && (
        <div className="modal-backdrop" onClick={() => setShowAdd(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="section-header">
              <h3 className="section-title">补充我的通用素材</h3>
              <button className="icon-btn" onClick={() => setShowAdd(false)}><X size={15} /></button>
            </div>
            <form onSubmit={handleAdd}>
              <label className="field-label">素材名称 *</label>
              <input
                className="input"
                required
                placeholder="例如：南仁东与“中国天眼”"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={{ marginBottom: 10 }}
              />
              <label className="field-label">一句话极简原核（25–40 字） *</label>
              <textarea
                className="textarea"
                rows={2}
                required
                placeholder="只写核心动作与结果，绝不写冗长生平..."
                value={form.coreFact}
                onChange={(e) => setForm({ ...form, coreFact: e.target.value })}
                style={{ marginBottom: 10 }}
              />
              <label className="field-label">适配主题标签（逗号隔开）</label>
              <input
                className="input"
                placeholder="长期主义，深耕，家国担当"
                value={form.themes}
                onChange={(e) => setForm({ ...form, themes: e.target.value })}
                style={{ marginBottom: 10 }}
              />
              <label className="field-label">「联 + 议」分析句示范（可选）</label>
              <textarea
                className="textarea"
                rows={2}
                placeholder="正因他们……所以才……"
                value={form.integrationDemo}
                onChange={(e) => setForm({ ...form, integrationDemo: e.target.value })}
                style={{ marginBottom: 14 }}
              />
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAdd(false)}>取消</button>
                <button type="submit" className="btn btn-primary">存入素材库</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
