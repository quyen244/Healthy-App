import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { getQuests, completeQuest, loadData } from '../lib/storage'
import { generateAIQuest, completeAIQuest } from '../lib/ai'
import GlassCard from '../components/GlassCard'

function QuestCard({ quest, onComplete }) {
  const [showAnim, setShowAnim] = useState(false)

  function handleComplete() {
    setShowAnim(true)
    setTimeout(() => {
      setShowAnim(false)
      onComplete(quest.id)
    }, 800)
  }

  return (
    <div className="relative">
      {showAnim && (
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <p className="pixel-text text-yellow-300 text-[18px] animate-quest-complete pixel-shadow">
            QUEST COMPLETE!
          </p>
        </div>
      )}
      <GlassCard className={`p-4 flex items-start gap-3 transition-all duration-300
        ${quest.completed ? 'opacity-50' : ''}`}>
        <span className="text-2xl flex-shrink-0">{quest.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="pixel-text text-white text-[12px]">{quest.title}</p>
            {quest.completed && <span className="pixel-text text-green-400 text-[11px]">✓ DONE</span>}
          </div>
          <p className="text-white/60 text-[15px] font-sans">{quest.desc}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="pixel-text text-yellow-300 text-[11px]">+{quest.xp} XP</span>
            {!quest.completed && (
              <button onClick={handleComplete}
                className="pixel-btn bg-purple-600 text-white border-purple-300 px-2 py-1 text-[11px]">
                CLAIM
              </button>
            )}
          </div>
        </div>
      </GlassCard>
    </div>
  )
}

export default function Quests() {
  const navigate = useNavigate()
  const { awardXP, refresh, triggerNarrator } = useApp()
  const [quests, setQuests] = useState({ daily: [], lastReset: null })
  const [allDone, setAllDone] = useState(false)
  const [aiQuest, setAIQuest] = useState(null)
  const [aiQuestLoading, setAIQuestLoading] = useState(true)

  useEffect(() => {
    setQuests(getQuests())
    generateAIQuest(loadData()).then(q => {
      setAIQuest(q)
      setAIQuestLoading(false)
    })
  }, [])

  useEffect(() => {
    if (quests.daily.length > 0 && quests.daily.every(q => q.completed)) {
      setAllDone(true)
    }
  }, [quests])

  function handleComplete(questId) {
    const quest = quests.daily.find(q => q.id === questId)
    if (!quest || quest.completed) return
    const earned = completeQuest(questId)
    if (earned > 0) awardXP(earned)
    setQuests(getQuests())
    refresh()
    triggerNarrator('quest')
  }

  function handleAIQuestComplete() {
    if (!aiQuest || aiQuest.completed) return
    completeAIQuest()
    awardXP(aiQuest.xp)
    setAIQuest(q => ({ ...q, completed: true }))
    refresh()
    triggerNarrator('quest')
  }

  const completedCount = quests.daily.filter(q => q.completed).length
  const totalXP = quests.daily.reduce((a, q) => a + q.xp, 0)
  const earnedXP = quests.daily.filter(q => q.completed).reduce((a, q) => a + q.xp, 0)

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #78350f88, #0f172a)' }}>

      <button onClick={() => navigate('/')} className="absolute top-3 left-3 z-10 pixel-btn bg-white/10 text-white border-white/30 px-2 py-1">
        ← BACK
      </button>

      <div className="mt-10 px-4 text-center">
        <h1 className="pixel-text text-white text-[18px]">QUEST BOARD</h1>
      </div>

      {/* Progress */}
      <div className="px-4 mt-4">
        <GlassCard className="p-3">
          <div className="flex justify-between mb-2">
            <span className="pixel-text text-white text-[12px]">DAILY PROGRESS</span>
            <span className="pixel-text text-yellow-300 text-[12px]">{earnedXP}/{totalXP} XP</span>
          </div>
          <div className="h-4 bg-black/40 border border-white/20">
            <div className="xp-bar h-full transition-all duration-500"
              style={{ width: `${quests.daily.length ? (completedCount / quests.daily.length) * 100 : 0}%` }} />
          </div>
          <p className="pixel-text text-white/60 text-[11px] mt-1 text-right">
            {completedCount}/{quests.daily.length} COMPLETE
          </p>
        </GlassCard>
      </div>

      {allDone && (
        <div className="mx-4 mt-3">
          <GlassCard className="p-3 text-center bg-green-500/20 border-green-400/40">
            <p className="pixel-text text-green-400 text-[13px]">🎉 ALL QUESTS COMPLETE!</p>
            <p className="text-white/60 text-[15px] font-sans mt-1">Come back tomorrow for new quests</p>
          </GlassCard>
        </div>
      )}

      {/* Quest list */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="pixel-text text-yellow-300 text-[12px]">⚔️ DAILY QUESTS</span>
          <div className="flex-1 h-px bg-white/20" />
        </div>
        {quests.daily.map(quest => (
          <QuestCard key={quest.id} quest={quest} onComplete={handleComplete} />
        ))}

        {/* AI Quest */}
        <div className="flex items-center gap-2 mb-1 mt-2">
          <span className="pixel-text text-cyan-400 text-[12px]">✨ AI GAME MASTER</span>
          <div className="flex-1 h-px bg-white/20" />
        </div>
        {aiQuestLoading ? (
          <GlassCard className="p-4" style={{ borderColor: 'rgba(34,211,238,0.3)', background: 'rgba(8,145,178,0.1)' }}>
            <div className="flex items-center gap-3">
              <span className="text-2xl animate-float">🤖</span>
              <div>
                <p className="pixel-text text-cyan-300 text-[12px]">THE AI PONDERS...</p>
                <div className="flex gap-1 mt-2">
                  {[0, 0.2, 0.4].map((delay, i) => (
                    <div key={i} className="w-2 h-2 pixelated" style={{ background: '#67e8f9', animation: `dotPulse 1.2s ease-in-out ${delay}s infinite` }} />
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        ) : aiQuest && (
          <div className="relative">
            {aiQuest.completed && (
              <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                <p className="pixel-text text-cyan-300 text-[15px] animate-quest-complete pixel-shadow">QUEST COMPLETE!</p>
              </div>
            )}
            <GlassCard className={`p-4 flex items-start gap-3 ${aiQuest.completed ? 'opacity-50' : ''}`} style={{ borderColor: 'rgba(34,211,238,0.4)', background: 'rgba(8,145,178,0.12)' }}>
              <span className="text-2xl flex-shrink-0">{aiQuest.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="pixel-text text-cyan-200 text-[12px]">{aiQuest.title}</p>
                  {aiQuest.completed && <span className="pixel-text text-green-400 text-[11px]">✓ DONE</span>}
                  <span className="pixel-text text-cyan-400 text-[9px] ml-auto">AI</span>
                </div>
                <p className="text-white/60 text-[15px] font-sans italic">{aiQuest.desc}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="pixel-text text-yellow-300 text-[11px]">+{aiQuest.xp} XP</span>
                  {!aiQuest.completed && (
                    <button onClick={handleAIQuestComplete} className="pixel-btn px-2 py-1 text-[11px]" style={{ background: 'rgba(8,145,178,0.5)', borderColor: 'rgba(34,211,238,0.6)', color: '#e0f2fe' }}>
                      CLAIM
                    </button>
                  )}
                </div>
              </div>
            </GlassCard>
          </div>
        )}

        {/* Weekly boss */}
        <div className="flex items-center gap-2 mb-1 mt-2">
          <span className="pixel-text text-orange-400 text-[12px]">👑 WEEKLY BOSS</span>
          <div className="flex-1 h-px bg-white/20" />
        </div>
        <GlassCard className="p-4 bg-orange-500/10 border-orange-400/30">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🐉</span>
            <div>
              <p className="pixel-text text-orange-300 text-[12px]">WELLNESS WARRIOR</p>
              <p className="text-white/60 text-[15px] font-sans mt-1">Complete all daily quests 5 days this week</p>
              <p className="pixel-text text-yellow-300 text-[11px] mt-2">+250 XP REWARD</p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
