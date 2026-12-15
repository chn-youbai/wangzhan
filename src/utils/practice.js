import { PRACTICE } from '../data/practice.js'

// Compare finite decimals and fractions exactly, without evaluating user input.
function ratio(value) {
  const s = String(value).normalize('NFKC').replace(/[−–]/g, '-').replace(/÷/g, '/').trim()
  if (s.length > 40) return null
  const fraction = s.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/)
  if (fraction && BigInt(fraction[2])) return [BigInt(fraction[1]), BigInt(fraction[2])]
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(s)) return null
  const digits = s.split('.')[1]?.length || 0
  return [BigInt(s.replace('.', '')), 10n ** BigInt(digits)]
}

export function checkNumber(input, answer) {
  const value = ratio(input)
  if (!value) return null
  const [a, b] = ratio(answer)
  return value[0] * b === value[1] * a
}

export function recordAttempt(previous, result, now = Date.now()) {
  const streak = result === 'solo' ? (previous?.streak || 0) + 1 : 0
  const delay = streak ? [1, 3, 7, 14][Math.min(streak - 1, 3)] * 86400000 : 600000
  return {
    attempts: (previous?.attempts || 0) + 1,
    result, streak, lastAt: now, due: now + delay,
  }
}

// Only one problem per topic, so that a worked example cannot give away its variant.
export function mixedSet(records, now = Date.now()) {
  const priority = q => {
    const r = records[q.id]
    if (r?.due <= now) return r.streak ? 1 : 0
    return r ? 3 : 2
  }
  // Shuffle ties while preserving due dates and priority groups.
  const sorted = [...PRACTICE]
  for (let i = sorted.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[sorted[i], sorted[j]] = [sorted[j], sorted[i]]
  }
  sorted.sort((a, b) => priority(a) - priority(b)
    || (records[a.id]?.due || 0) - (records[b.id]?.due || 0))
  const topics = new Set()
  return sorted.filter(q => {
    if (topics.has(q.topicId)) return false
    topics.add(q.topicId)
    return true
  }).slice(0, 5)
}
