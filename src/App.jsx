import React, { useEffect, useMemo, useState } from 'react'
import { Layers, FolderKanban, ClipboardCheck, Target, DatabaseBackup } from 'lucide-react'
import { TOPICS, INITIAL_FLASHCARDS } from './data/knowledgeBase'
import { loadUserState, saveUserState, scheduleNextCard, getDefaultState } from './utils/storage'
import FlashcardView from './components/FlashcardView'
import ClassifyView from './components/ClassifyView'
import ChecklistView from './components/ChecklistView'
import FocusView from './components/FocusView'
import BackupModal from './components/BackupModal'

const TABS = [
  { id: 'flashcards', label: '刷卡', Icon: Layers },
  { id: 'classify', label: '归类', Icon: FolderKanban },
  { id: 'checklist', label: '查漏', Icon: ClipboardCheck },
  { id: 'focus', label: '攻克', Icon: Target },
]

export default function App() {
  const [userState, setUserState] = useState(() => loadUserState())
  const [activeTopicId, setActiveTopicId] = useState(TOPICS[0].id)
  const [activeTab, setActiveTab] = useState('flashcards')
  const [cardFilterCatId, setCardFilterCatId] = useState(null)
  const [showBackupModal, setShowBackupModal] = useState(false)

  useEffect(() => {
    saveUserState({ ...userState, updatedAt: new Date().toISOString() })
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

  const handleImportState = (imported) => {
    setUserState({
      ...getDefaultState(),
      ...imported,
    })
  }

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="top-bar-inner">
          <div>
            <h1 className="brand-title">理思 · 高考选填思维工作台</h1>
            <div className="brand-subtitle">{activeTopic.badge}</div>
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

        <nav className="topic-bar" aria-label="知识板块切换">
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
        </nav>
      </header>

      <main className="main-content">
        {activeTab === 'flashcards' && (
          <FlashcardView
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

        {activeTab === 'classify' && (
          <ClassifyView
            topicId={activeTopicId}
            userState={userState}
            onSaveCategoryNote={handleSaveCategoryNote}
            onSaveQuestionNote={handleSaveQuestionNote}
            onAddCustomQuestion={handleAddCustomQuestion}
            onPracticeCategoryCards={handlePracticeCategoryCards}
          />
        )}

        {activeTab === 'checklist' && (
          <ChecklistView
            topicId={activeTopicId}
            userState={userState}
            onToggleStatus={handleToggleChecklistStatus}
          />
        )}

        {activeTab === 'focus' && (
          <FocusView
            topicId={activeTopicId}
            userState={userState}
            onGoToCategoryCards={handlePracticeCategoryCards}
            onClearErrorLogs={handleClearErrorLogs}
          />
        )}
      </main>

      <nav className="bottom-nav" aria-label="功能导航">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`nav-item ${activeTab === id ? 'active' : ''}`}
            onClick={() => setActiveTab(id)}
          >
            <Icon size={20} strokeWidth={activeTab === id ? 2.4 : 1.9} />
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
