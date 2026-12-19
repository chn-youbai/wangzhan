import React, { useEffect, useMemo, useState } from 'react'
import PracticeView from './components/PracticeView'
import {
  PenLine,
  Layers,
  FolderKanban,
  ClipboardCheck,
  Target,
  DatabaseBackup,
  Compass,
  BookOpen,
  Feather,
  Sparkles,
  LayoutList,
} from 'lucide-react'
import { TOPICS, INITIAL_FLASHCARDS } from './data/knowledgeBase'
import { loadUserState, saveUserState, scheduleNextCard, getDefaultState } from './utils/storage'
import FlashcardView from './components/FlashcardView'
import ClassifyView from './components/ClassifyView'
import ChecklistView from './components/ChecklistView'
import FocusView from './components/FocusView'
import BackupModal from './components/BackupModal'
import EssayIdeationView from './components/essay/EssayIdeationView'
import EssayFrameworkView from './components/essay/EssayFrameworkView'
import EssayMaterialsView from './components/essay/EssayMaterialsView'
import EssayLanguageView from './components/essay/EssayLanguageView'
import EssayAiCoachView from './components/essay/EssayAiCoachView'

const MATH_TABS = [
  { id: 'practice', label: '实练', Icon: PenLine },
  { id: 'flashcards', label: '刷卡', Icon: Layers },
  { id: 'classify', label: '归类', Icon: FolderKanban },
  { id: 'checklist', label: '查漏', Icon: ClipboardCheck },
  { id: 'focus', label: '攻克', Icon: Target },
]

const ESSAY_TABS = [
  { id: 'essay-ai', label: 'AI实战', Icon: Sparkles },
  { id: 'essay-ideation', label: '立意', Icon: Compass },
  { id: 'essay-framework', label: '框架', Icon: LayoutList },
  { id: 'essay-materials', label: '素材', Icon: BookOpen },
  { id: 'essay-language', label: '句式', Icon: Feather },
]

export default function App() {
  const [userState, setUserState] = useState(() => loadUserState())
  const [subject, setSubject] = useState('math')
  const [activeTopicId, setActiveTopicId] = useState(TOPICS[0].id)
  const [activeTab, setActiveTab] = useState('practice')
  const [activeEssayTab, setActiveEssayTab] = useState('essay-ai')
  const [essayDraftPrompt, setEssayDraftPrompt] = useState('')
  const [initialId, setInitialId] = useState(null)
  const [sessionKey, setSessionKey] = useState(0)
  const [saveFailed, setSaveFailed] = useState(false)
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const tick = () => setNow(Date.now())
    const id = setInterval(tick, 10000)
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    if (subject === 'math') {
      document.querySelector('.topic-chip.active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }, [subject, activeTopicId, activeTab, activeEssayTab])
  const [cardFilterCatId, setCardFilterCatId] = useState(null)
  const [showBackupModal, setShowBackupModal] = useState(false)

  useEffect(() => {
    setSaveFailed(!saveUserState({ ...userState, updatedAt: new Date().toISOString() }))
  }, [userState])

  const activeTopic = useMemo(
    () => TOPICS.find((t) => t.id === activeTopicId) || TOPICS[0],
    [activeTopicId]
  )

  const allCards = useMemo(
    () => [...INITIAL_FLASHCARDS, ...(userState.customFlashcards || [])],
    [userState.customFlashcards]
  )

  const handleRateCard = (cardId, rating) => {
    setUserState((prev) => {
      const nextProgress = scheduleNextCard(prev.cardProgress[cardId], rating)
      return {
        ...prev,
        cardProgress: {
          ...prev.cardProgress,
          [cardId]: nextProgress,
        },
      }
    })
  }

  const handleAddCustomCard = (newCard) => {
    setUserState((prev) => ({
      ...prev,
      customFlashcards: [newCard, ...(prev.customFlashcards || [])],
    }))
  }

  const handleLogError = ({ topicId, categoryId, tag, note }) => {
    setUserState((prev) => ({
      ...prev,
      errorLogs: [
        {
          id: `err-${Date.now()}`,
          topicId,
          categoryId,
          tag,
          note,
          createdAt: new Date().toISOString(),
        },
        ...(prev.errorLogs || []),
      ],
    }))
  }

  const handleClearErrorLogs = (topicId) => {
    setUserState((prev) => ({
      ...prev,
      errorLogs: (prev.errorLogs || []).filter((e) => e.topicId !== topicId),
    }))
  }

  const handleSaveCategoryNote = (catId, noteObj) => {
    setUserState((prev) => ({
      ...prev,
      categoryNotes: {
        ...prev.categoryNotes,
        [catId]: noteObj,
      },
    }))
  }

  const handleSaveQuestionNote = (questionId, noteObj) => {
    setUserState((prev) => ({
      ...prev,
      questionNotes: {
        ...prev.questionNotes,
        [questionId]: noteObj,
      },
    }))
  }

  const handleAddCustomQuestion = (catId, questionObj) => {
    setUserState((prev) => {
      const existing = prev.customQuestions?.[catId] || []
      return {
        ...prev,
        customQuestions: {
          ...prev.customQuestions,
          [catId]: [questionObj, ...existing],
        },
      }
    })
  }

  const handleToggleChecklistStatus = (itemId, nextStatus) => {
    setUserState((prev) => ({
      ...prev,
      checklistStatus: {
        ...prev.checklistStatus,
        [itemId]: nextStatus,
      },
    }))
  }

  const handlePracticeCategoryCards = (catId) => {
    setCardFilterCatId(catId)
    setActiveTab('flashcards')
  }

  const handleUpdateEssayState = (patch) => {
    setUserState((prev) => ({
      ...prev,
      essay: {
        ...getDefaultState().essay,
        ...(prev.essay || {}),
        ...patch,
      },
    }))
  }

  const handleImportState = (imported) => {
    setInitialId(null)
    setSessionKey(key => key + 1)
    const defaults = getDefaultState()
    setUserState({
      ...defaults,
      ...imported,
      essay: {
        ...defaults.essay,
        ...(imported?.essay && typeof imported.essay === 'object' ? imported.essay : {}),
      },
    })
  }

  const currentNavTabs = subject === 'math' ? MATH_TABS : ESSAY_TABS
  const currentTabId = subject === 'math' ? activeTab : activeEssayTab

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="top-bar-inner">
          <div>
            <h1 className="brand-title">{subject === 'math' ? '高考数学' : '议论文体系'}</h1>
            <div className="brand-subtitle">
              {subject === 'math'
                ? (activeTab === 'practice' ? '双问训练 · ' + TOPICS.length + ' 个专题' : activeTopic.badge)
                : '理性思辨 · 50–55 分考场框架机器'}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="subject-switch" role="tablist" aria-label="学科切换">
              <button
                role="tab"
                aria-selected={subject === 'math'}
                className={`subject-pill ${subject === 'math' ? 'active' : ''}`}
                onClick={() => setSubject('math')}
              >
                数学
              </button>
              <button
                role="tab"
                aria-selected={subject === 'essay'}
                className={`subject-pill ${subject === 'essay' ? 'active' : ''}`}
                onClick={() => setSubject('essay')}
              >
                作文
              </button>
            </div>
            <button
              className="icon-btn"
              onClick={() => setShowBackupModal(true)}
              title="数据备份与同步"
            >
              <DatabaseBackup size={16} />
              <span>备份</span>
            </button>
          </div>
        </div>

        {subject === 'math' && activeTab !== 'practice' && <nav className="topic-bar" aria-label="知识板块切换">
          {TOPICS.map((t) => (
            <button
              key={t.id}
              className={`topic-chip ${activeTopicId === t.id ? 'active' : ''}`}
              onClick={() => {
                setActiveTopicId(t.id)
                setCardFilterCatId(null)
              }}
            >
              {t.name}
            </button>
          ))}
        </nav>}
      </header>

      <main className="main-content">
        {saveFailed && <p className="bad-input" role="alert">浏览器未能保存进度，请在离开前导出备份。</p>}

        {/* Math Views */}
        <div hidden={subject !== 'math' || activeTab !== 'practice'}>
          <PracticeView
            key={sessionKey}
            initialId={initialId}
            now={now}
            records={userState.practice}
            onSave={(id, record) => setUserState(prev => ({
              ...prev, practice: { ...prev.practice, [id]: record },
            }))}
            onCards={q => {
              setActiveTopicId(q.topicId)
              handlePracticeCategoryCards(q.categoryId)
            }}
          />
        </div>
        {subject === 'math' && activeTab === 'flashcards' && (
          <FlashcardView
            key={activeTopicId + ':' + cardFilterCatId}
            now={now}
            topicId={activeTopicId}
            allCards={allCards}
            userState={userState}
            onRateCard={handleRateCard}
            onAddCustomCard={handleAddCustomCard}
            onLogError={handleLogError}
            filterCategoryId={cardFilterCatId}
            onClearFilter={() => setCardFilterCatId(null)}
          />
        )}

        {subject === 'math' && activeTab === 'classify' && (
          <ClassifyView
            topicId={activeTopicId}
            userState={userState}
            onSaveCategoryNote={handleSaveCategoryNote}
            onSaveQuestionNote={handleSaveQuestionNote}
            onAddCustomQuestion={handleAddCustomQuestion}
            onPracticeCategoryCards={handlePracticeCategoryCards}
          />
        )}

        {subject === 'math' && activeTab === 'checklist' && (
          <ChecklistView
            topicId={activeTopicId}
            userState={userState}
            onToggleStatus={handleToggleChecklistStatus}
          />
        )}

        {subject === 'math' && activeTab === 'focus' && (
          <FocusView
            now={now}
            allCards={allCards}
            onPractice={id => {
              setInitialId(id)
              setSessionKey(key => key + 1)
              setActiveTab('practice')
            }}
            topicId={activeTopicId}
            userState={userState}
            onGoToCategoryCards={handlePracticeCategoryCards}
            onClearErrorLogs={handleClearErrorLogs}
          />
        )}

        {/* Essay Views */}
        <div hidden={subject !== 'essay' || activeEssayTab !== 'essay-ai'}>
          <EssayAiCoachView
            essayState={userState.essay || getDefaultState().essay}
            onUpdateEssayState={handleUpdateEssayState}
            draftPrompt={essayDraftPrompt}
            onConsumeDraft={() => setEssayDraftPrompt('')}
          />
        </div>

        {subject === 'essay' && activeEssayTab === 'essay-ideation' && (
          <EssayIdeationView
            onSendToAi={(draft) => {
              setEssayDraftPrompt(draft)
              setActiveEssayTab('essay-ai')
            }}
          />
        )}

        {subject === 'essay' && activeEssayTab === 'essay-framework' && (
          <EssayFrameworkView />
        )}

        {subject === 'essay' && activeEssayTab === 'essay-materials' && (
          <EssayMaterialsView
            essayState={userState.essay || getDefaultState().essay}
            onUpdateEssayState={handleUpdateEssayState}
          />
        )}

        {subject === 'essay' && activeEssayTab === 'essay-language' && (
          <EssayLanguageView
            essayState={userState.essay || getDefaultState().essay}
            onUpdateEssayState={handleUpdateEssayState}
          />
        )}
      </main>

      <nav className="bottom-nav" aria-label="功能导航">
        {currentNavTabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`nav-item ${currentTabId === id ? 'active' : ''}`}
            onClick={() => {
              if (subject === 'math') {
                if (id !== activeTab) setActiveTab(id)
              } else {
                if (id !== activeEssayTab) setActiveEssayTab(id)
              }
            }}
          >
            <Icon size={20} strokeWidth={currentTabId === id ? 2.4 : 1.9} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {showBackupModal && (
        <BackupModal
          userState={userState}
          onImportState={handleImportState}
          onClose={() => setShowBackupModal(false)}
        />
      )}
    </div>
  )
}
