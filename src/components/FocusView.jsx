import React, { useMemo } from 'react'
import { Target, Flame, ArrowRight, Trash2 } from 'lucide-react'
import { PRACTICE } from '../data/practice'
import MathText from './MathText'
import { INITIAL_CATEGORIES, INITIAL_TEACHER_CHECKLIST } from '../data/knowledgeBase'

export default function FocusView({
  topicId,
  now,
  onPractice,
  allCards,
  userState,
  onGoToCategoryCards,
  onClearErrorLogs,
}) {
  const categories = useMemo(
    () => INITIAL_CATEGORIES.filter((c) => c.topicId === topicId),
    [topicId]
  )

  const topicErrors = useMemo(
    () => userState.errorLogs.filter((e) => e.topicId === topicId),
    [userState.errorLogs, topicId]
  )

  // Aggregate error counts by tag
  const tagStats = useMemo(() => {
    const map = {}
    for (const err of topicErrors) {
      map[err.tag] = (map[err.tag] || 0) + 1
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1])
  }, [topicErrors])

  const retry = PRACTICE.filter(q => q.topicId === topicId && userState.practice[q.id]?.streak === 0)
  const review = PRACTICE.filter(q => q.topicId === topicId && userState.practice[q.id]?.due <= now)
  const suggested = retry[0] || review[0]
  const weakCategories = useMemo(() => {
    return categories
      .map((cat) => {
        const cards = allCards.filter(c => c.categoryId === cat.id)
        const weakCards = cards.filter(c =>
          ['forgot', 'fuzzy'].includes(userState.cardProgress[c.id]?.lastResult)
        ).length
        const recentErrors = topicErrors.filter(e =>
          e.categoryId === cat.id && Date.parse(e.createdAt) > now - 7 * 86400000
        ).length
        const allQs = [...cat.questions, ...(userState.customQuestions?.[cat.id] || [])]
        const stuckCount = allQs.filter(
          (q) => userState.questionNotes[q.id]?.status === 'stuck'
        ).length
        const score = weakCards * 2 + stuckCount * 2 + (weakCards ? recentErrors : 0)
        return { cat, weakCards, stuckCount, score, cards }
      })
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
  }, [categories, topicErrors, userState, allCards, now])

  const checklistTodo = useMemo(() => {
    return INITIAL_TEACHER_CHECKLIST.filter((item) => {
      if (item.topicId !== topicId) return false
      const st = userState.checklistStatus[item.id] || item.defaultStatus
      return st !== 'mastered'
    })
  }, [topicId, userState.checklistStatus])

  const topTarget = weakCategories[0]

  return (
    <div>
      {suggested && <section className="card">
        <div className="section-header">
          <h2 className="section-title">{retry.length ? '实练待重做 · ' + retry.length : '实练到期复习'}</h2>
          <button className="btn btn-primary btn-sm" onClick={() => onPractice(suggested.id)}>去实练</button>
        </div>
        {suggested.skill} · {suggested.id.endsWith('base') ? '基础' : '变式'}
      </section>}
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <Target size={18} color="var(--danger)" />
          <h2 className="section-title">刷卡与归类建议</h2>
        </div>

        {topTarget ? (
          <div>
            <p style={{ margin: '6px 0 10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              当前最值得优先拿下的是：
              <strong style={{ color: 'var(--text-primary)' }}>
                {' '}
                <MathText text={topTarget.cat.title} />
              </strong>
              （遗忘或模糊 {topTarget.weakCards} 张，卡壳 {topTarget.stuckCount} 题）
            </p>
            {topTarget.cards.length > 0 ? <button
              className="btn btn-primary btn-sm"
              onClick={() => onGoToCategoryCards(topTarget.cat.id)}
            >
              集中刷这类抽认卡 <ArrowRight size={14} />
            </button> : <p className="section-desc">请在归类页重看该类卡壳题。</p>}
          </div>
        ) : (
          <p className="section-desc">当前板块暂无明显薄弱项，继续保持每日刷卡即可。</p>
        )}
      </div>

      {/* Error Tag Diagnosis */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="section-header">
          <div>
            <h3 className="section-title">错因分布诊断</h3>
            <p className="section-desc">
              刷卡点“忘了/模糊”时记录的卡点会汇总到这里，帮你看清到底是概念不清还是算错。
            </p>
          </div>
          {topicErrors.length > 0 && (
            <button className="btn btn-secondary btn-sm" onClick={() => onClearErrorLogs(topicId)}>
              <Trash2 size={13} /> 清空本板块记录
            </button>
          )}
        </div>

        {tagStats.length === 0 ? (
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', padding: '8px 0' }}>
            暂无错因记录。在刷卡时记录卡点后，这里会显示各类错因的占比。
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {tagStats.map(([tag, count]) => {
              const pct = Math.round((count / topicErrors.length) * 100)
              return (
                <div key={tag}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: 4 }}>
                    <span style={{ fontWeight: 600 }}>{tag}</span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      {count} 次 ({pct}%)
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${pct}%`, background: 'var(--danger)' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Unmastered Checklist Summary */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
          <Flame size={16} color="var(--warning)" />
          <h3 className="section-title">尚未稳固的考法 ({checklistTodo.length})</h3>
        </div>
        {checklistTodo.length === 0 ? (
          <p className="section-desc">本板块所有考法均已标记为“已稳”！</p>
        ) : (
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {checklistTodo.map((item) => (
              <li key={item.id} style={{ marginBottom: 6 }}>
                <strong>
                  <MathText text={item.name} />
                </strong>{' '}
                —{' '}
                <span style={{ color: 'var(--text-muted)' }}>
                  <MathText text={item.note} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
