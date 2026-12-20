import React, { useMemo, useState } from 'react'
import { Search, Star, Plus, Copy, Check, X } from 'lucide-react'
import { UNIVERSAL_MATERIALS } from '../../data/essaySystem'
import './essay.css'

const CORE = new Set('paoding miao zhu cao zou you zhong shi lu du exam news'.split(' ').map(id => 'mat-' + id))
const TIER_FILTERS = ['全部', '优先掌握', '经典文本', '情境推演', '零背诵·日常现象', '压舱石·只需记25字']

export default function EssayMaterialsView({ essayState, onUpdateEssayState }) {
  const [query, setQuery] = useState('')
  const [tierFilter, setTierFilter] = useState('全部')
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
      if (tierFilter === '优先掌握' ? !CORE.has(m.id) : tierFilter !== '全部' && m.tier !== tierFilter) return false
      if (!q) return true
      const hay = [m.name, m.tier, m.domain, m.coreFact, m.transfer, m.limit, ...(m.themes || []), m.integrationDemo].join(' ').toLowerCase()
      return q.split(/[，、。\s,]+/).filter(Boolean).every(word => hay.includes(word))
    })
  }, [allMaterials, query, tierFilter, onlyFav, favorites])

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
      tier: '自建素材',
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
            <h2 className="section-title">零背诵焦虑 · 轻素材调用库</h2>
            <p className="section-desc">
              内置 {UNIVERSAL_MATERIALS.length} 条素材。先练「优先掌握」的 12 条，再按题目补例。多个关键词可用空格分开。
            </p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowAdd(true)}>
            <Plus size={14} /> 补充素材
          </button>
        </div>

        <div className="essay-seg-tabs" style={{ marginTop: 10, marginBottom: 8, flexWrap: "wrap" }}>
          {TIER_FILTERS.map((t) => (
            <button
              key={t}
              className={`essay-seg-btn ${tierFilter === t ? 'active' : ''}`}
              onClick={() => setTierFilter(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1 1 200px' }}>
            <Search
              size={15}
              style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              className="input"
              style={{ paddingLeft: 32 }}
              placeholder="搜主题或现象，如：AI、短视频、规则、创新、快与慢..."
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

      <section className="card">
        <div className="essay-tag-list">
          {['静中有争','越急越要稳','成长','责任','判断','关怀','创新','全部'].map(t =>
            <button type="button" key={t} className="badge badge-neutral" onClick={()=>{setOnlyFav(false);setTierFilter('全部');setQuery(t==='全部'?'':t)}}>{t}</button>)}
        </div>
        <p className="section-desc" aria-live="polite">匹配 {filtered.length} 条</p>
        <details style={{lineHeight:1.85}}>
          <summary style={{cursor:'pointer'}}>从一句事例写到一段论证</summary>
          <p>先写判断，再选具体动作。例后任选下列一条接着推，最后写出这一步对题目意味着什么。</p>
          <p><strong>追因</strong>　烛之武为何替秦国打算？秦伯能决定撤军，郑国的困境却未必是秦伯的顾虑。立场决定了哪句话能打动人。</p>
          <p><strong>推果</strong>　拔高禾苗损伤根系，根系受损又使后续生长失去支撑。急于证明进步，反倒透支了继续进步的条件。</p>
          <p><strong>比较</strong>　郭橐驼栽树时细致，栽后克制。前者帮助扎根，后者避免伤根。两种相反的动作，依据的是同一个标准。</p>
          <p><strong>拓展</strong>　邹忌先问家人为何赞美自己，再想到君王身边的人也有所顾忌。由个人推到治理，中间靠的是相似的利害关系。</p>
          <p>用 6 分钟写出真问题和三段首句，32 分钟完成正文，最后 2 分钟核对材料限定、字数和结尾。只看三段首句时，应能读出判断如何推进。</p>
        </details>
        <details style={{lineHeight:1.85}}>
          <summary style={{cursor:'pointer'}}>实战拆解 · 静中有争，越急越要稳</summary>
          <p>按回忆片段练习。“静”里藏着怎样的进取？时间越紧，审慎为何越值得？</p>
          <h3>所争愈切，所守愈稳</h3>
          <p>【开头】一个人急于赶路，旁人教他走快些，原是常情。可越到紧要关头，我们听到的叮嘱往往是一个“稳”字。乍看，静似乎少了争的锐气，稳似乎负了急的催促。细想却会发现，正因所争之事不容有失，人才格外需要守住判断的从容。</p>
          <p>【追因】仓促行动有一种诱惑。事情未必已有进展，忙碌起来的人却先获得了一点安心。于是，本该用来辨认方向的心力，反倒用来证明自己没有停步。静下来的第一件事，是分清眼下哪一步能改变结果，哪一步仅能宽慰自己。</p>
          <p>【比较】同样是走了十分钟弯路，离交卷尚有一小时，犹可回头。若这十分钟恰是考试的最后十分钟，代价便是放弃了其他所有可能。时间越紧，错误越难补救。此时值得稳住的，恰是决定把最后几分钟交给哪一道题的判断。</p>
          <p>【反驳】可是，机会稍纵即逝，等到万无一失，岂不也会误事？郑国被围，烛之武当夜出城，行动何其迅疾。他见秦伯，却从秦国的利害从容说起。郑国的危急足以催他连夜赶路，却不能成为秦伯退兵的理由。该赶的是路，该想透的是打动对方的那句话。</p>
          <p>【收束】衡量一个人有没有尽力去争，不能只看他把脚步催得多快。局面越急，越须辨清何处容不得错，何处又等不得。静中有争，争的是事情真正的转机。急中求稳，稳的是把握转机的判断。</p>
          <p className="section-desc">扩写练习　用曹刿替换烛之武。写清他等的信号是什么、何时停止等待。再把这段发给 AI 陪练，请它只检查推理。</p>
        </details>
      </section>
      {filtered.length === 0 ? (
        <section className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
          没有找到匹配的素材，试试换个主题词或切回“全部”。
        </section>
      ) : (
        filtered.map((m) => {
          const isFav = favorites.includes(m.id)
          return (
            <section className="card" key={m.id}>
              <div className="section-header" style={{ marginBottom: 6 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 3 }}>
                    <span className={`badge ${m.tier === '零背诵·日常现象' ? 'badge-success' : 'badge-accent'}`}>
                      {m.tier || '素材'}
                    </span>
                    <span className="section-desc" style={{ margin: 0 }}>{m.domain}</span>
                  </div>
                  <h3 className="section-title" style={{ fontSize: '0.96rem' }}>
                    {m.name}
                  </h3>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    className="essay-copy-btn"
                    onClick={() => copyText(m.id, [m.coreFact, m.integrationDemo, m.transfer, m.limit].filter(Boolean).join('\n'))}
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
                <strong>{m.transfer ? '例后分析' : '自然融入示范'}</strong>
                <div style={{ marginTop: 4 }}>{m.integrationDemo}</div>
              </div>

              {m.transfer && <details style={{marginBottom:12,lineHeight:1.8}}>
                <summary style={{cursor:'pointer'}}>换题用法与论证边界</summary>
                <p>{m.transfer}</p><p><strong>注意　</strong>{m.limit}</p>
              </details>}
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
                placeholder="例如：开源社区协作 / 某次社会热点"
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
                placeholder="正因……所以才……"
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
