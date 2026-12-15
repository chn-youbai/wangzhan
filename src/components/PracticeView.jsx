import React, { useState } from 'react'
import { ArrowRight, ChevronRight, Lightbulb, Shuffle, RotateCcw } from 'lucide-react'
import { PRACTICE } from '../data/practice'
import { TOPICS } from '../data/knowledgeBase'
import { mixedSet, checkNumber, recordAttempt } from '../utils/practice'
import MathText from './MathText'
import './practice.css'

const labels = { solo: '独立答对', hint: '提示后答对', missed: '需要重做', proof: '推导卡住' }
const topicName = q => TOPICS.find(t => t.id === q.topicId).name
const byTopic = new Map(TOPICS.map(t => [t.id, PRACTICE.filter(q => q.topicId === t.id)]))
const sibling = q => PRACTICE.find(p => p.topicId === q.topicId && p.id !== q.id)
const status = (r, now) => !r ? '未练' : !r.streak ? '待重做' : r.due <= now ? '到期' : '已答对'

function Problem({ question: q, onRecord, onCards, onNext, last }) {
  const [inputs, setInputs] = useState(['', ''])
  const [hint, setHint] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const checks = q.parts.map((p, i) => checkNumber(inputs[i], p.answer))
  function submit(e) {
    e.preventDefault()
    if (result) return
    if (checks.includes(null)) {
      setError('两问都请填写数字或分数（分母不能为 0）。暂时不会可以直接看解析。')
      return
    }
    finish(checks.every(Boolean) ? (hint ? 'hint' : 'solo') : 'missed')
  }
  function finish(value) {
    setResult(value)
    onRecord(q, value)
  }
  return (
    <form className="card workbook" onSubmit={submit}>
      <div className="problem-stem"><MathText text={q.stem} /></div>
      <p className="section-desc">先在纸上写出过程。这里只核对数值，可填整数、有限小数或分数。</p>
      {q.parts.map((p, i) => (
        <div className="sub-question" key={i}>
          <label>
            <b>（{i + 1}）</b><MathText text={p.prompt} />
            <input className="input" aria-label={'第' + (i + 1) + '问'} placeholder="填写数值" autoComplete="off"
              maxLength={40} value={inputs[i]} readOnly={!!result}
              onChange={e => {
                setInputs(inputs.map((v, j) => i === j ? e.target.value : v))
                setError('')
              }} />
          </label>
          {result && <div className="solution">
            <b style={{color: checks[i] ? 'var(--success)' : 'var(--danger)'}}>
              {checks[i] ? '正确' : '参考值'}　{p.answer}
            </b>
            <div><MathText text={p.solution} /></div>
          </div>}
        </div>
      ))}
      {result ? <>
        <div className="callout-box callout-note" role="status">
          <strong>{labels[result]} · {q.skill}</strong>
          <div>{result === 'solo' ? '请对照推导，尤其检查取值范围与证明是否完整。' : '已加入重做，10 分钟后优先安排。'}</div>
          <small>考法参考《经典重点册》{q.reference} 页 · 原创练习</small>
        </div>
        <div className="practice-actions">
          {result === 'solo' && <button type="button" className="btn btn-secondary" onClick={() => finish('proof')}>推导卡住，加入重做</button>}
          <button type="button" className="btn btn-secondary" onClick={() => onCards(q)}>复习相关卡片</button>
          <button type="button" className="btn btn-primary" onClick={onNext}>{last ? '本轮小结' : '下一题'} <ArrowRight size={16}/></button>
        </div>
      </> : <>
        {hint && <div className="callout-box callout-action"><MathText text={q.hint} /></div>}
        {error && <p role="alert" className="bad-input">{error}</p>}
        <div className="practice-actions">
          {!hint && <button type="button" className="btn btn-secondary" onClick={() => setHint(true)}><Lightbulb size={16}/>提示</button>}
          <button type="button" className="btn btn-secondary" onClick={() => finish('missed')}>不会，记为错题</button>
          <button className="btn btn-primary" type="submit">核对答案</button>
        </div>
      </>}
    </form>
  )
}

export default function PracticeView({ records, onSave, onCards, initialId, now }) {
  const [queue, setQueue] = useState(() => PRACTICE.filter(q => q.id === initialId))
  const [index, setIndex] = useState(0)
  const [results, setResults] = useState({})
  const [prior, setPrior] = useState(records)
  function start(items) {
    setPrior(records)
    setQueue(items)
    setIndex(0)
    setResults({})
    window.scrollTo(0, 0)
  }
  const q = queue[index]
  if (queue.length) return <div className="practice">
    <div className="section-header">
      <strong>{q ? '双问练习　' + (index + 1) + ' / ' + queue.length : '本轮小结'}</strong>
      <button className="icon-btn" onClick={() => start([])}>返回实练</button>
    </div>
    {q ? <Problem key={q.id} question={q} last={index === queue.length - 1}
      onNext={() => { setIndex(index + 1); window.scrollTo(0, 0) }}
      onRecord={(item, value) => {
        setResults({ ...results, [item.id]: value })
        onSave(item.id, recordAttempt(prior[item.id], value))
      }} onCards={onCards} /> :
      <section className="card">
        <h2 className="section-title">独立答对 {Object.values(results).filter(v => v === 'solo').length} / {queue.length} 题</h2>
        {queue.map(item => <div className="review-row" key={item.id}>
          <div><strong>{item.skill}</strong><div className="section-desc">{topicName(item)} · {labels[results[item.id]]}</div></div>
          <button className="icon-btn" onClick={() => start([sibling(item)])}>同类再练 <ChevronRight size={14}/></button>
        </div>)}
        {queue.some(item => results[item.id] !== 'solo') &&
          <button className="btn btn-primary" onClick={() => start(queue.filter(item => results[item.id] !== 'solo'))}>重做本轮薄弱题</button>}
      </section>}
  </div>

  const retry = PRACTICE.filter(p => records[p.id] && !records[p.id].streak)
  const due = PRACTICE.filter(p => records[p.id]?.due <= now)
  const passed = PRACTICE.filter(p => records[p.id]?.streak).length
  return <div className="practice">
    <section className="card practice-intro">
      <div className="section-header">
        <div><h2 className="section-title">跨专题混练</h2>
          <p className="section-desc">每轮 5 题，优先复习到期题。作答前隐藏考点。</p>
        </div>
        <button className="btn btn-primary" onClick={() => start(mixedSet(records))}><Shuffle size={16}/>开始混练</button>
      </div>
      <div className="progress-track"><div className="progress-fill" style={{width: (100 * passed / PRACTICE.length) + '%'}} /></div>
      <p className="section-desc">最近独立答对 {passed} / {PRACTICE.length} 题　·　到期 {due.length} 题</p>
    </section>
    {retry.length > 0 && <section className="card">
      <div className="section-header">
        <h2 className="section-title">待重做 · {retry.length}</h2>
        <button className="icon-btn" onClick={() => start(retry)}><RotateCcw size={14}/>全部重做</button>
      </div>
      {retry.map(p => <button key={p.id} className="review-row" onClick={() => start([p])}>
        <span>{topicName(p)} · {p.skill}<span className="section-desc">　{labels[records[p.id].result]}</span></span><ChevronRight size={16}/>
      </button>)}
    </section>}
    <section className="card">
      <h2 className="section-title">专题练习</h2>
      <p className="section-desc">每组两题。先独立推导，再换个条件验证思路。</p>
      {TOPICS.filter(t => byTopic.get(t.id).length).map(t => <div className="review-row" key={t.id}>
        <div><strong>{t.name}</strong><div className="section-desc">{byTopic.get(t.id)[0].skill}</div></div>
        <div className="pair-buttons">
          {byTopic.get(t.id).map((p, i) => (
            <button key={p.id} onClick={() => start([p])} data-state={status(records[p.id], now)}>
              {i ? '变式' : '基础'}<small>{status(records[p.id], now)}</small>
            </button>
          ))}
        </div>
      </div>)}
    </section>
  </div>
}
