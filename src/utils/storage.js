const STORAGE_KEY = 'lisi_math_workbench_v1'

export function loadUserState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultState()
    const parsed = JSON.parse(raw)
    const defaults = getDefaultState()
    return {
      ...defaults,
      ...parsed,
      essay: {
        ...defaults.essay,
        ...(parsed?.essay && typeof parsed.essay === 'object' ? parsed.essay : {}),
      },
    }
  } catch {
    return getDefaultState()
  }
}

export function saveUserState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch (e) {
    console.error('Failed to save state:', e)
    return false
  }
}

export function getDefaultState() {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    // cardId -> { intervalDays, easeFactor, reps, nextReviewAt, lastResult }
    practice: {},
    cardProgress: {},
    // categoryId -> { reactionNote, methodNote }
    categoryNotes: {},
    // questionId -> { myNote, status: 'unseen' | 'ok' | 'stuck' }
    questionNotes: {},
    // user-added custom questions per category: categoryId -> [...]
    customQuestions: {},
    // user-added custom flashcards: [...]
    customFlashcards: [],
    // checklistId -> 'mastered' | 'blindspot' | 'todo'
    checklistStatus: {},
    // error log entries: [{ id, topicId, categoryId, tag, note, createdAt }]
    errorLogs: [],
    // argumentative essay system state
    essay: {
      favoriteMaterials: [],
      customMaterials: [],
      masteredPatterns: [],
      personalPhrases: [],
      sessions: [],
    },
  }
}

/**
 * Simplified SM-2 spaced repetition scheduler
 * rating: 'forgot' | 'fuzzy' | 'good' | 'easy'
 */
export function scheduleNextCard(prev, rating) {
  const now = Date.now()
  const base = prev || { intervalDays: 0, easeFactor: 2.5, reps: 0 }
  let { intervalDays, easeFactor, reps } = base

  if (rating === 'forgot') {
    reps = 0
    intervalDays = 0 // due immediately / 10 mins
    easeFactor = Math.max(1.3, easeFactor - 0.2)
    return {
      intervalDays,
      easeFactor,
      reps,
      nextReviewAt: now + 10 * 60 * 1000,
      lastResult: rating,
    }
  }

  if (rating === 'fuzzy') {
    reps = Math.max(1, reps)
    intervalDays = 1
    easeFactor = Math.max(1.3, easeFactor - 0.1)
  } else if (rating === 'good') {
    reps += 1
    if (reps === 1) intervalDays = 1
    else if (reps === 2) intervalDays = 3
    else intervalDays = Math.round(intervalDays * easeFactor)
  } else if (rating === 'easy') {
    reps += 1
    easeFactor = Math.min(3.0, easeFactor + 0.15)
    if (reps === 1) intervalDays = 4
    else intervalDays = Math.round(Math.max(3, intervalDays) * easeFactor * 1.2)
  }

  return {
    intervalDays,
    easeFactor,
    reps,
    nextReviewAt: now + intervalDays * 24 * 60 * 60 * 1000,
    lastResult: rating,
  }
}

export function formatIntervalHint(prev, rating) {
  const res = scheduleNextCard(prev, rating)
  if (rating === 'forgot') return '10分钟内'
  if (res.intervalDays <= 1) return '1天后'
  return `${res.intervalDays}天后`
}

export function exportStateAsJson(state) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `lisi-math-backup-${new Date().toISOString().slice(0, 10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}
