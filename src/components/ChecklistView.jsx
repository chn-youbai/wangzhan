import React, { useMemo } from 'react'
import { CheckCircle2, AlertTriangle, CircleDashed } from 'lucide-react'
import MathText from './MathText'
import { INITIAL_TEACHER_CHECKLIST } from '../data/knowledgeBase'

const STATUS_META = {
  mastered: { label: '已稳', cls: 'badge-success', Icon: CheckCircle2 },
  blindspot: { label: '有盲区', cls: 'badge-warning', Icon: AlertTriangle },
  todo: { label: '待补漏', cls: 'badge-danger', Icon: CircleDashed },
}

const NEXT_STATUS = {
  todo: 'blindspot',
  blindspot: 'mastered',
  mastered: 'todo',
}

export default function ChecklistView({ topicId, userState, onToggleStatus }) {
  const items = useMemo(
    () => INITIAL_TEACHER_CHECKLIST.filter((item) => item.topicId === topicId),
    [topicId]
  )

  const getStatus = (item) => userState.checklistStatus[item.id] || item.defaultStatus

  const masteredCount = items.filter((i) => getStatus(i) === 'mastered').length
  const blindCount = items.filter((i) => getStatus(i) === 'blindspot').length
  const todoCount = items.filter((i) => getStatus(i) === 'todo').length

  return (
    <div>
      <div className="card" style={{ marginBottom: 12 }}>
        <h2 className="section-title">知识体系查漏 · 全量考法清单</h2>
        <p className="section-desc">
          把你整理的题和完整考法清单逐项核对，点击右侧状态标签即可切换（待补漏 → 有盲区 → 已稳）。
        </p>

        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <span className="badge badge-success">已稳 {masteredCount}</span>
          <span className="badge badge-warning">有盲区 {blindCount}</span>
          <span className="badge badge-danger">待补漏 {todoCount}</span>
        </div>
      </div>

      {items.map((item) => {
        const status = getStatus(item)
        const meta = STATUS_META[status]
        const StatusIcon = meta.Icon

        return (
          <div
            className="card"
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>
                <MathText text={item.name} />
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 3 }}>
                <MathText text={item.note} />
              </div>
            </div>
            <button
              className={`badge ${meta.cls}`}
              style={{ padding: '7px 11px', flexShrink: 0, fontSize: '0.8rem' }}
              onClick={() => onToggleStatus(item.id, NEXT_STATUS[status])}
            >
              <StatusIcon size={14} /> {meta.label}
            </button>
          </div>
        )
      })}
    </div>
  )
}
