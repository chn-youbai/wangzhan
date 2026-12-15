import React, { useMemo, useState } from 'react'
import { RotateCw, Plus, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react'
import MathText, { stripLatexToPlainText } from './MathText'
import { ERROR_TAGS, INITIAL_CATEGORIES } from '../data/knowledgeBase'
import { formatIntervalHint } from '../utils/storage'

export default function FlashcardView({
  now,
  topicId,
  allCards,
  userState,
  onRateCard,
  onAddCustomCard,
  onLogError,
  filterCategoryId,
  onClearFilter,
}) {
  const [flipped, setFlipped] = useState(false)
  const [pendingErrorCard, setPendingErrorCard] = useState(null)
  const [selectedErrorTag, setSelectedErrorTag] = useState(ERROR_TAGS[0])
  const [errorNote, setErrorNote] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)

  // New card form
  const [newFront, setNewFront] = useState('')
  const [newAction, setNewAction] = useState('')
  const [newTrap, setNewTrap] = useState('')
  const [newCatId, setNewCatId] = useState('')

  const categories = useMemo(
    () => INITIAL_CATEGORIES.filter((c) => c.topicId === topicId),
    [topicId]
  )

  const topicCards = useMemo(() => {
    let list = allCards.filter((c) => c.topicId === topicId)
    if (filterCategoryId) {
      list = list.filter((c) => c.categoryId === filterCategoryId)
    }
    return list
  }, [allCards, topicId, filterCategoryId])

  const [extra, setExtra] = useState(null)

  const { dueCards, learnedCount } = useMemo(() => {
    const due = topicCards
      .filter((card) => {
        const p = userState.cardProgress[card.id]
        return !p || !p.nextReviewAt || p.nextReviewAt <= now
      })
      .sort((a, b) => {
        const pa = userState.cardProgress[a.id]?.nextReviewAt || 0
        const pb = userState.cardProgress[b.id]?.nextReviewAt || 0
        return pa - pb
      })
    const learned = topicCards.filter((c) => {
      const p = userState.cardProgress[c.id]
      return p?.nextReviewAt > now && ['good', 'easy'].includes(p.lastResult)
    }).length
    return { dueCards: due, learnedCount: learned }
  }, [topicCards, userState.cardProgress, now])

  const currentCard = extra || dueCards[0] || null

  const categoryTitle = useMemo(() => {
    if (!currentCard) return ''
    return categories.find((c) => c.id === currentCard.categoryId)?.title || '自定义卡片'
  }, [currentCard, categories])

  const handleRate = (rating) => {
    if (!currentCard) return
    onRateCard(currentCard.id, rating)
    if (rating === 'forgot' || rating === 'fuzzy') {
      setPendingErrorCard(currentCard)
      setSelectedErrorTag('没找准第一步切入点')
      setErrorNote('')
    }
    setFlipped(false)
  }

  const handleSaveError = () => {
    if (!pendingErrorCard) return
    onLogError({
      topicId: pendingErrorCard.topicId,
      categoryId: pendingErrorCard.categoryId,
      tag: selectedErrorTag,
      note: errorNote.trim() || stripLatexToPlainText(pendingErrorCard.front).slice(0, 40),
    })
    setPendingErrorCard(null)
  }

  const handleCreateCard = (e) => {
    e.preventDefault()
    if (!newFront.trim() || !newAction.trim()) return
    onAddCustomCard({
      id: `fc-custom-${Date.now()}`,
      topicId,
      categoryId: newCatId || categories[0]?.id || '',
      front: newFront.trim(),
      action: newAction.trim(),
      trap: newTrap.trim() || '注意审题与边界条件',
      isCustom: true,
    })
    setNewFront('')
    setNewAction('')
    setNewTrap('')
    setShowAddModal(false)
  }

  return (
    <div>
      {/* Progress & Filter Header */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="section-header" style={{ marginBottom: 8 }}>
          <div>
            <h2 className="section-title">条件反射抽认卡</h2>
            <p className="section-desc">
              待刷 <strong>{dueCards.length}</strong> 张 · 回忆顺畅 {learnedCount}/{topicCards.length} 张
            </p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowAddModal(true)}>
            <Plus size={15} /> 制卡
          </button>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: topicCards.length ? `${Math.round((learnedCount / topicCards.length) * 100)}%` : '0%',
            }}
          />
        </div>
        {filterCategoryId && (
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-accent">
              正在集中攻克：<MathText text={categories.find((c) => c.id === filterCategoryId)?.title} />
            </span>
            <button className="btn btn-secondary btn-sm" onClick={onClearFilter}>
              查看全部
            </button>
          </div>
        )}
      </div>

      {/* Card Stage */}
      {currentCard ? (
        <div className="flashcard-stage">
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="badge badge-neutral">
                <MathText text={categoryTitle} />
              </span>
              {extra && <span className="badge badge-accent">加练 · 不改排期</span>}
              {currentCard.isCustom && <span className="badge badge-accent">自建卡</span>}
            </div>

            <div className="flashcard-prompt" style={{ whiteSpace: 'pre-line' }}>
              <MathText text={currentCard.front} />
            </div>
          </div>

          {!flipped ? (
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0 0 12px' }}>
                先在脑子里想 3 秒：看到这个特征，第一步动作是什么？坑在哪里？
              </p>
              <button
                className="btn btn-primary"
                style={{ width: '100%', padding: '12px' }}
                onClick={() => setFlipped(true)}
              >
                <RotateCw size={16} /> 翻面核对思路
              </button>
            </div>
          ) : (
            <div>
              <div className="callout-box callout-action" style={{ marginBottom: 10, whiteSpace: 'pre-line' }}>
                <div style={{ fontWeight: 700, color: 'var(--accent)', marginBottom: 4, fontSize: '0.8rem' }}>
                  第一步切入动作
                </div>
                <MathText text={currentCard.action} />
              </div>

              <div className="callout-box callout-trap" style={{ marginBottom: 10, whiteSpace: 'pre-line' }}>
                <div style={{ fontWeight: 700, color: 'var(--warning)', marginBottom: 4, fontSize: '0.8rem' }}>
                  避坑红线
                </div>
                <MathText text={currentCard.trap} />
              </div>

              {userState.categoryNotes[currentCard.categoryId]?.methodNote && (
                <div className="callout-box callout-note" style={{ marginBottom: 10 }}>
                  <div style={{ fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 4, fontSize: '0.8rem' }}>
                    你的自建通法
                  </div>
                  <MathText text={userState.categoryNotes[currentCard.categoryId].methodNote} />
                </div>
              )}

              {extra ? (
                <button className="btn btn-primary" onClick={() => { setExtra(null); setFlipped(false) }}>
                  完成加练 · 保留原排期
                </button>
              ) : <>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 12 }}>
                根据刚才的反应速度打分（系统自动排下次复习时间）：
              </div>
              <div className="rating-grid">
                <button className="rating-btn rating-forgot" onClick={() => handleRate('forgot')}>
                  <strong style={{ color: 'var(--danger)' }}>忘了</strong>
                  <span>{formatIntervalHint(userState.cardProgress[currentCard.id], 'forgot')}</span>
                </button>
                <button className="rating-btn rating-fuzzy" onClick={() => handleRate('fuzzy')}>
                  <strong style={{ color: 'var(--warning)' }}>模糊</strong>
                  <span>{formatIntervalHint(userState.cardProgress[currentCard.id], 'fuzzy')}</span>
                </button>
                <button className="rating-btn rating-good" onClick={() => handleRate('good')}>
                  <strong style={{ color: 'var(--accent)' }}>顺畅</strong>
                  <span>{formatIntervalHint(userState.cardProgress[currentCard.id], 'good')}</span>
                </button>
                <button className="rating-btn rating-easy" onClick={() => handleRate('easy')}>
                  <strong style={{ color: 'var(--success)' }}>秒杀</strong>
                  <span>{formatIntervalHint(userState.cardProgress[currentCard.id], 'easy')}</span>
                </button>
              </div>
              </>}
            </div>
          )}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '36px 20px' }}>
          <CheckCircle2 size={40} color="var(--success)" style={{ marginBottom: 10 }} />
          <h3 style={{ margin: '0 0 6px' }}>本板块当前待刷卡片已清空</h3>
          <p style={{ margin: '0 0 18px', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            科学间隔重复已为你排好下次复习时间。你可以去“归类”里做新题思考，或者手动制新卡。
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-secondary" onClick={() => setShowAddModal(true)}>
              <Plus size={16} /> 新增抽认卡
            </button>
            {topicCards.length > 0 && (
              <button
                className="btn btn-primary"
                onClick={() => {
                  // Force review earliest card
                  const earliest = [...topicCards].sort(
                    (a, b) => (userState.cardProgress[a.id]?.nextReviewAt || 0) - (userState.cardProgress[b.id]?.nextReviewAt || 0)
                  )[0]
                  setExtra(earliest)
                }}
              >
                <Sparkles size={16} /> 提前加练一张
              </button>
            )}
          </div>
        </div>
      )}

      {/* Error Tagging Modal */}
      {pendingErrorCard && (
        <div className="modal-backdrop" onClick={() => setPendingErrorCard(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <AlertTriangle size={18} color="var(--warning)" />
              <h3 style={{ margin: 0, fontSize: '1rem' }}>顺手记一下卡在哪了？（1秒归因）</h3>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '0 0 12px' }}>
              记录具体卡点后，“攻克”看板会自动把同类薄弱项置顶提醒你。
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              {ERROR_TAGS.map((tag) => (
                <button
                  key={tag}
                  className={`badge ${selectedErrorTag === tag ? 'badge-danger' : 'badge-neutral'}`}
                  style={{ padding: '6px 10px', fontSize: '0.8rem' }}
                  onClick={() => setSelectedErrorTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <label className="field-label">补充一句自己的提醒（可选）</label>
            <textarea
              className="textarea"
              rows={2}
              placeholder="例如：又把二项式系数当成系数算了..."
              value={errorNote}
              onChange={(e) => setErrorNote(e.target.value)}
            />
            <div style={{ display: 'flex', gap: 10, marginTop: 14, justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setPendingErrorCard(null)}>
                跳过
              </button>
              <button className="btn btn-primary" onClick={handleSaveError}>
                记入错因档案
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Custom Card Modal */}
      {showAddModal && (
        <div className="modal-backdrop" onClick={() => setShowAddModal(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 12px', fontSize: '1.05rem' }}>制作新抽认卡（支持 LaTeX 公式）</h3>
            <form onSubmit={handleCreateCard}>
              <label className="field-label">所属母题分类</label>
              <select
                className="input"
                style={{ marginBottom: 12 }}
                value={newCatId || categories[0]?.id || ''}
                onChange={(e) => setNewCatId(e.target.value)}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {stripLatexToPlainText(c.title)}
                  </option>
                ))}
              </select>

              <label className="field-label">正面：题干特征 / 核心设问 *</label>
              <textarea
                className="textarea"
                rows={2}
                required
                placeholder="例：看到 $(x-1)^3+(x+1)^4$ 求 $a_3$ 先看什么？"
                value={newFront}
                onChange={(e) => setNewFront(e.target.value)}
                style={{ marginBottom: 12 }}
              />

              <label className="field-label">背面：第一步切入动作 *</label>
              <textarea
                className="textarea"
                rows={2}
                required
                placeholder="例：先看下标顺序！确认 $a_3$ 对应 $x^1$ 还是 $x^3$"
                value={newAction}
                onChange={(e) => setNewAction(e.target.value)}
                style={{ marginBottom: 12 }}
              />

              <label className="field-label">背面：避坑红线（可选）</label>
              <input
                className="input"
                placeholder="例：别惯性以为 $a_3$ 就是 $x^3$"
                value={newTrap}
                onChange={(e) => setNewTrap(e.target.value)}
                style={{ marginBottom: 16 }}
              />

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>
                  取消
                </button>
                <button type="submit" className="btn btn-primary">
                  保存卡片
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
