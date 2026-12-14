import React, { useMemo, useState } from 'react'
import { ChevronDown, ChevronRight, Lightbulb, Plus, AlertCircle, BookOpen, Check, X } from 'lucide-react'
import MathText from './MathText'
import { INITIAL_CATEGORIES } from '../data/knowledgeBase'

function QuestionScaffold({ question, savedNote, onSaveNote }) {
  const [selectedOpt, setSelectedOpt] = useState(null)
  const [revealedSteps, setRevealedSteps] = useState(0)
  const [showFullAnswer, setShowFullAnswer] = useState(false)
  const [noteInput, setNoteInput] = useState(savedNote?.myNote || '')
  const [savedToast, setSavedToast] = useState(false)

  const handleSave = () => {
    onSaveNote(question.id, {
      myNote: noteInput,
      status: savedNote?.status || 'ok',
    })
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 1500)
  }

  return (
    <div
      style={{
        borderTop: '1px solid var(--border)',
        paddingTop: 14,
        marginTop: 14,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
        <span className="badge badge-neutral">
          <MathText text={question.source} />
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            className={`badge ${savedNote?.status === 'ok' ? 'badge-success' : 'badge-neutral'}`}
            onClick={() => onSaveNote(question.id, { myNote: noteInput, status: 'ok' })}
          >
            <Check size={12} /> 会做了
          </button>
          <button
            className={`badge ${savedNote?.status === 'stuck' ? 'badge-danger' : 'badge-neutral'}`}
            onClick={() => onSaveNote(question.id, { myNote: noteInput, status: 'stuck' })}
          >
            <X size={12} /> 还卡壳
          </button>
        </div>
      </div>

      <div style={{ fontSize: '0.94rem', fontWeight: 500, whiteSpace: 'pre-line', marginBottom: 12 }}>
        <MathText text={question.stem} />
      </div>

      {/* Step 1: 1-second First Reaction Micro-Quiz */}
      {question.firstStepQuiz && (
        <div className="callout-box callout-note" style={{ marginBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: '0.82rem', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Lightbulb size={15} color="var(--accent)" />
            <span>第一步引导（先别算，选你的第一反应）：</span>
          </div>
          <div style={{ fontSize: '0.86rem', marginBottom: 8 }}>
            <MathText text={question.firstStepQuiz.prompt} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {question.firstStepQuiz.options.map((opt, idx) => {
              let cls = 'quiz-option'
              if (selectedOpt !== null) {
                if (idx === question.firstStepQuiz.correctIndex) cls += ' correct'
                else if (idx === selectedOpt) cls += ' wrong'
              }
              return (
                <button key={idx} className={cls} onClick={() => setSelectedOpt(idx)}>
                  <MathText text={opt} />
                </button>
              )
            })}
          </div>
          {selectedOpt !== null && (
            <div style={{ marginTop: 8, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <strong>解析：</strong>
              <MathText text={question.firstStepQuiz.explain} />
            </div>
          )}
        </div>
      )}

      {/* Step 2: Progressive Scaffolding Steps */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
        {question.steps?.length > 0 && revealedSteps < question.steps.length && (
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setRevealedSteps((n) => n + 1)}
          >
            提示第 {revealedSteps + 1}/{question.steps.length} 步
          </button>
        )}
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => {
            setRevealedSteps(question.steps?.length || 0)
            setShowFullAnswer((v) => !v)
          }}
        >
          {showFullAnswer ? '收起完整答案' : '直接看完整解法与答案'}
        </button>
      </div>

      {revealedSteps > 0 && (
        <div className="callout-box callout-action" style={{ marginBottom: 10 }}>
          {question.steps.slice(0, revealedSteps).map((st, idx) => (
            <div key={idx} style={{ marginBottom: idx < revealedSteps - 1 ? 6 : 0 }}>
              <strong>Step {idx + 1}：</strong>
              <MathText text={st} />
            </div>
          ))}
        </div>
      )}

      {showFullAnswer && (
        <div className="callout-box callout-trap" style={{ marginBottom: 10 }}>
          {question.trap && (
            <div style={{ marginBottom: 6 }}>
              <strong>避坑红线：</strong>
              <MathText text={question.trap} />
            </div>
          )}
          <div>
            <strong>最终答案：</strong>
            <MathText text={question.answer} />
          </div>
        </div>
      )}

      {/* Step 3: User's Own Thinking Area */}
      <div style={{ marginTop: 10 }}>
        <label className="field-label">我的思考 / 这题我卡在哪了</label>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            className="input"
            placeholder="记下你的第一反应或易错点（自动保存到本地）"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            onBlur={handleSave}
          />
          <button className="btn btn-secondary btn-sm" onClick={handleSave} style={{ flexShrink: 0 }}>
            {savedToast ? '已存' : '保存'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ClassifyView({
  topicId,
  userState,
  onSaveCategoryNote,
  onSaveQuestionNote,
  onAddCustomQuestion,
  onPracticeCategoryCards,
}) {
  const categories = useMemo(
    () => INITIAL_CATEGORIES.filter((c) => c.topicId === topicId),
    [topicId]
  )

  const [openCatId, setOpenCatId] = useState(categories[0]?.id || null)

  React.useEffect(() => {
    setOpenCatId(categories[0]?.id || null)
  }, [topicId, categories])
  const [addingToCatId, setAddingToCatId] = useState(null)
  const [newStem, setNewStem] = useState('')
  const [newSource, setNewSource] = useState('')
  const [newSteps, setNewSteps] = useState('')
  const [newAnswer, setNewAnswer] = useState('')

  const handleAddQuestionSubmit = (e) => {
    e.preventDefault()
    if (!addingToCatId || !newStem.trim()) return
    onAddCustomQuestion(addingToCatId, {
      id: `q-custom-${Date.now()}`,
      source: newSource.trim() || '我的卷子积累',
      stem: newStem.trim(),
      steps: newSteps.trim() ? newSteps.split('\n').filter(Boolean) : [],
      answer: newAnswer.trim() || '待补充',
      trap: '自己积累的同类题，重点复盘切入点',
    })
    setNewStem('')
    setNewSource('')
    setNewSteps('')
    setNewAnswer('')
    setAddingToCatId(null)
  }

  return (
    <div>
      <div className="card" style={{ marginBottom: 12 }}>
        <h2 className="section-title">同类题归类 & 思考脚手架</h2>
        <p className="section-desc">
          每类题先用“1秒第一反应”唤醒思路，再逐层看提示，最后写下你自己的通法。点右侧按钮可随时把新做的卷子题加进来。
        </p>
      </div>

      {categories.map((cat) => {
        const isOpen = openCatId === cat.id
        const customQs = userState.customQuestions[cat.id] || []
        const allQs = [...cat.questions, ...customQs]
        const catNote = userState.categoryNotes[cat.id] || {}

        return (
          <div className="card" key={cat.id}>
            <button
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                textAlign: 'left',
                gap: 10,
              }}
              onClick={() => setOpenCatId(isOpen ? null : cat.id)}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                    <MathText text={cat.title} />
                  </span>
                  {cat.isGapFill && <span className="badge badge-warning">补漏盲区</span>}
                  <span className="badge badge-neutral">{allQs.length} 题</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
                  <MathText text={cat.triggerRule} />
                </div>
              </div>
              {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
            </button>

            {isOpen && (
              <div style={{ marginTop: 14 }}>
                {/* Core Method & Red Lines */}
                <div className="callout-box callout-action" style={{ marginBottom: 10 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--accent)', marginBottom: 4 }}>
                    核心解题动作
                  </div>
                  <div style={{ whiteSpace: 'pre-line' }}>
                    <MathText text={cat.coreMethod} />
                  </div>
                </div>

                {cat.redLines?.length > 0 && (
                  <div className="callout-box callout-trap" style={{ marginBottom: 12 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--warning)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
                      <AlertCircle size={14} /> 易错红线
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {cat.redLines.map((line, i) => (
                        <li key={i} style={{ marginBottom: 3 }}>
                          <MathText text={line} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* User's own summary for this category */}
                <div style={{ marginBottom: 12 }}>
                  <label className="field-label">我总结的这一类“自建通法 / 口诀”</label>
                  <textarea
                    className="textarea"
                    rows={2}
                    placeholder="用你自己的大白话记下来：遇到这类型我先干嘛、最怕错哪..."
                    value={catNote.methodNote || ''}
                    onChange={(e) =>
                      onSaveCategoryNote(cat.id, { ...catNote, methodNote: e.target.value })
                    }
                  />
                </div>

                {/* Action bar */}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => onPracticeCategoryCards(cat.id)}
                  >
                    <BookOpen size={14} /> 只刷这类抽认卡
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => setAddingToCatId(cat.id)}
                  >
                    <Plus size={14} /> 往此类加一道卷子题
                  </button>
                </div>

                {/* Questions */}
                {allQs.length === 0 ? (
                  <div
                    style={{
                      marginTop: 14,
                      padding: 14,
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-page)',
                      fontSize: '0.84rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    这一类暂时还是骨架，等你把做过的卷子题发给我，或点上方“往此类加一道卷子题”直接录入。
                  </div>
                ) : (
                  allQs.map((q) => (
                    <QuestionScaffold
                      key={q.id}
                      question={q}
                      savedNote={userState.questionNotes[q.id]}
                      onSaveNote={onSaveQuestionNote}
                    />
                  ))
                )}
              </div>
            )}
          </div>
        )
      })}

      {/* Add Question Modal */}
      {addingToCatId && (
        <div className="modal-backdrop" onClick={() => setAddingToCatId(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 12px', fontSize: '1.05rem' }}>录入一道同类型题</h3>
            <form onSubmit={handleAddQuestionSubmit}>
              <label className="field-label">题目来源（如：二模卷第8题）</label>
              <input
                className="input"
                placeholder="我的卷子积累"
                value={newSource}
                onChange={(e) => setNewSource(e.target.value)}
                style={{ marginBottom: 10 }}
              />

              <label className="field-label">题干内容（支持 LaTeX 公式，用 $...$ 包裹） *</label>
              <textarea
                className="textarea"
                rows={3}
                required
                placeholder="例如：$(x - \frac{1}{x})^6$ 展开式中常数项是 ______。"
                value={newStem}
                onChange={(e) => setNewStem(e.target.value)}
                style={{ marginBottom: 10 }}
              />

              <label className="field-label">解题步骤（每行一步，可选）</label>
              <textarea
                className="textarea"
                rows={3}
                placeholder="第一步：写通项..."
                value={newSteps}
                onChange={(e) => setNewSteps(e.target.value)}
                style={{ marginBottom: 10 }}
              />

              <label className="field-label">答案（可选）</label>
              <input
                className="input"
                placeholder="例如：$-20$"
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
                style={{ marginBottom: 16 }}
              />

              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setAddingToCatId(null)}>
                  取消
                </button>
                <button type="submit" className="btn btn-primary">
                  存入归类库
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
