import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { getTodayHabits, updateHabit, completeQuest, getQuests } from '../lib/storage'
import GlassCard from '../components/GlassCard'

const HABITS_CONFIG = [
  { key: 'water', label: 'Water', icon: '💧', goal: 8, unit: 'glasses', color: '#60a5fa', step: 1 },
  { key: 'sleep', label: 'Sleep', icon: '🌙', goal: 8, unit: 'hours', color: '#a78bfa', step: 1 },
  { key: 'exercise', label: 'Exercise', icon: '⚡', goal: 30, unit: 'min', color: '#4ade80', step: 5 },
  { key: 'screenFree', label: 'Screen-Free', icon: '🌿', goal: 60, unit: 'min', color: '#fb923c', step: 10 },
  { key: 'gratitude', label: 'Gratitude', icon: '✨', goal: 3, unit: 'things', color: '#fbbf24', step: 1 },
]

function HabitCard({ config, value, onChange }) {
  const pct = Math.min((value / config.goal) * 100, 100)
  const done = value >= config.goal

  return (
    <GlassCard className={`p-4 ${done ? 'border-green-400/50' : ''}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{config.icon}</span>
          <div>
            <p className="pixel-text text-white text-[12px]">{config.label.toUpperCase()}</p>
            <p className="text-white/50 text-[13px] font-sans">Goal: {config.goal} {config.unit}</p>
          </div>
        </div>
        {done && <span className="pixel-text text-green-400 text-[12px]">✓ DONE</span>}
      </div>

      {/* Pixel progress bar */}
      <div className="h-4 bg-black/40 border border-white/20 mb-2">
        <div
          className="h-full transition-all duration-300"
          style={{ width: `${pct}%`, background: done ? '#4ade80' : config.color, boxShadow: `0 0 8px ${config.color}66` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <span className="pixel-text text-[12px]" style={{ color: config.color }}>
          {value}/{config.goal} {config.unit}
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => onChange(Math.max(0, value - config.step))}
            className="pixel-btn bg-white/10 text-white border-white/30 w-9 h-9 flex items-center justify-center text-[18px]"
          >−</button>
          <button
            onClick={() => onChange(Math.min(config.goal * 2, value + config.step))}
            className="pixel-btn text-white border-white/30 w-9 h-9 flex items-center justify-center text-[18px]"
            style={{ background: config.color + '55', borderColor: config.color + '80' }}
          >+</button>
        </div>
      </div>

      {/* Weekly streak squares */}
      <div className="flex gap-1 mt-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="flex-1 h-3 pixelated border border-white/20"
            style={{ background: i === 6 && done ? '#fbbf24' : 'rgba(255,255,255,0.06)' }} />
        ))}
      </div>
    </GlassCard>
  )
}

export default function Habits() {
  const navigate = useNavigate()
  const { awardXP, refresh, triggerNarrator, customHabits, removeCustomHabit } = useApp()
  const [habits, setHabits] = useState(getTodayHabits)
  const [bonusAwarded, setBonusAwarded] = useState(false)

  const allDone = HABITS_CONFIG.every(h => habits[h.key] >= h.goal)

  useEffect(() => {
    if (allDone && !bonusAwarded) {
      setBonusAwarded(true)
      const quests = getQuests()
      const habitQuest = quests.daily.find(q => q.type === 'water' && !q.completed)
      if (habitQuest) completeQuest(habitQuest.id)
      awardXP(30)
      refresh()
      triggerNarrator('habits')
    }
  }, [allDone])

  function handleChange(key, value) {
    updateHabit(key, value)
    setHabits(prev => ({ ...prev, [key]: value }))
    const quests = getQuests()
    const match = quests.daily.find(q => q.type === key && !q.completed)
    if (match && value >= HABITS_CONFIG.find(h => h.key === key)?.goal) {
      completeQuest(match.id)
      refresh()
    }
  }

  const completed = HABITS_CONFIG.filter(h => habits[h.key] >= h.goal).length

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #14532d88, #0f172a)' }}>

      <button onClick={() => navigate('/')} className="absolute top-3 left-3 z-10 pixel-btn bg-white/10 text-white border-white/30 px-2 py-1">
        ← BACK
      </button>

      <div className="mt-10 px-4 text-center">
        <h1 className="pixel-text text-white text-[18px]">HABIT TRACKER</h1>
      </div>

      {/* Summary */}
      <div className="px-4 mt-4">
        <GlassCard className="p-3 flex items-center justify-between">
          <span className="pixel-text text-white text-[12px]">TODAY</span>
          <div className="flex gap-1">
            {HABITS_CONFIG.map(h => (
              <div key={h.key} className="w-4 h-4 pixelated border border-white/20"
                style={{ background: habits[h.key] >= h.goal ? h.color : 'transparent' }} />
            ))}
          </div>
          <span className="pixel-text text-yellow-300 text-[12px]">{completed}/5</span>
        </GlassCard>
      </div>

      {allDone && (
        <div className="mx-4 mt-2">
          <GlassCard className="p-2 text-center bg-green-500/20 border-green-400/40">
            <p className="pixel-text text-green-400 text-[12px]">🌟 ALL HABITS DONE! +30 XP</p>
          </GlassCard>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
        {HABITS_CONFIG.map(config => (
          <HabitCard
            key={config.key}
            config={config}
            value={habits[config.key] || 0}
            onChange={val => handleChange(config.key, val)}
          />
        ))}

        {customHabits.length > 0 && (
          <>
            <div className="flex items-center gap-2 mt-1">
              <span className="pixel-text text-cyan-400 text-[11px]">⚒️ CUSTOM HABITS</span>
              <div className="flex-1 h-px bg-white/20" />
            </div>
            {customHabits.map(config => (
              <div key={config.key} className="relative">
                <HabitCard
                  config={config}
                  value={habits[config.key] || 0}
                  onChange={val => handleChange(config.key, val)}
                />
                <button
                  onClick={() => removeCustomHabit(config.key)}
                  className="absolute top-2 right-2 pixel-text text-white/30 hover:text-red-400 text-[11px] leading-none"
                >
                  ✕
                </button>
              </div>
            ))}
          </>
        )}

        <button
          onClick={() => navigate('/habit-forge')}
          className="pixel-btn w-full py-3 text-[12px] mt-1"
          style={{ background: 'rgba(120,80,10,0.35)', borderColor: 'rgba(251,191,36,0.4)', color: '#fde68a' }}
        >
          ⚒️ FORGE NEW HABIT
        </button>
      </div>
    </div>
  )
}
