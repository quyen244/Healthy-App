import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { logMood, getMoodHistory, completeQuest, getQuests } from '../lib/storage'
import GlassCard from '../components/GlassCard'

const TAGS = [
  { id: 'happy', label: 'Happy', emoji: '😊' },
  { id: 'neutral', label: 'Neutral', emoji: '😐' },
  { id: 'sad', label: 'Sad', emoji: '😔' },
  { id: 'stressed', label: 'Stressed', emoji: '😤' },
  { id: 'anxious', label: 'Anxious', emoji: '😰' },
  { id: 'tired', label: 'Tired', emoji: '😴' },
]

function moodColor(score) {
  if (score <= 2) return '#ef4444'
  if (score <= 4) return '#f97316'
  if (score <= 6) return '#eab308'
  if (score <= 8) return '#22c55e'
  return '#3b82f6'
}

function moodLabel(score) {
  if (score <= 2) return 'TERRIBLE'
  if (score <= 4) return 'LOW'
  if (score <= 6) return 'OKAY'
  if (score <= 8) return 'GOOD'
  return 'GREAT!'
}

function MoodHeatmap({ logs }) {
  const today = new Date()
  const cells = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today)
    d.setDate(d.getDate() - (29 - i))
    const key = d.toISOString().slice(0, 10)
    const log = logs.filter(l => l.date.slice(0, 10) === key)
    const avg = log.length ? Math.round(log.reduce((a, b) => a + b.score, 0) / log.length) : 0
    return { key, score: avg, hasEntry: log.length > 0 }
  })

  return (
    <div className="flex flex-wrap gap-1">
      {cells.map(({ key, score, hasEntry }) => (
        <div
          key={key}
          title={key}
          className="w-5 h-5 pixelated border border-white/10"
          style={{
            background: hasEntry ? moodColor(score) : 'rgba(255,255,255,0.08)',
            boxShadow: hasEntry ? `0 0 4px ${moodColor(score)}66` : 'none',
          }}
        />
      ))}
    </div>
  )
}

export default function Mood() {
  const navigate = useNavigate()
  const { awardXP, refresh, triggerNarrator } = useApp()
  const [score, setScore] = useState(5)
  const [tags, setTags] = useState([])
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [view, setView] = useState('log')
  const logs = getMoodHistory(30)

  function toggleTag(id) {
    setTags(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id])
  }

  function handleSubmit() {
    logMood(score, tags, note)
    const quests = getQuests()
    const moodQuest = quests.daily.find(q => q.type === 'mood' && !q.completed)
    if (moodQuest) completeQuest(moodQuest.id)
    awardXP(20)
    refresh()
    setSubmitted(true)
    triggerNarrator('mood')
  }

  const barWidth = `${(score / 10) * 100}%`
  const color = moodColor(score)

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #4c1d9588, #0f172a)' }}>

      <button onClick={() => navigate('/')} className="absolute top-3 left-3 z-10 pixel-btn bg-white/10 text-white border-white/30 px-2 py-1">
        ← BACK
      </button>

      <div className="mt-10 px-4 text-center">
        <h1 className="pixel-text text-white text-[18px]">MOOD JOURNAL</h1>
      </div>

      {/* Tab toggle */}
      <div className="flex gap-2 px-4 mt-4 justify-center">
        {['log', 'history'].map(v => (
          <button key={v} onClick={() => setView(v)}
            className={`pixel-btn px-3 py-1 text-[12px] border ${view === v ? 'bg-purple-600 text-white border-purple-300' : 'bg-white/10 text-white/60 border-white/20'}`}>
            {v.toUpperCase()}
          </button>
        ))}
      </div>

      {view === 'log' && !submitted && (
        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
          {/* RPG Mood bar */}
          <GlassCard className="p-4">
            <div className="flex justify-between mb-2">
              <span className="pixel-text text-white text-[12px]">MOOD HP</span>
              <span className="pixel-text text-[12px]" style={{ color }}>{moodLabel(score)}</span>
            </div>
            <div className="mood-bar-track mb-3">
              <div className="mood-bar-fill" style={{ width: barWidth, background: `linear-gradient(90deg, #ef4444, ${color})` }} />
            </div>
            <input
              type="range" min={1} max={10} value={score}
              onChange={e => setScore(Number(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
            <div className="flex justify-between mt-1">
              <span className="pixel-text text-white/40 text-[9px]">1</span>
              <span className="pixel-text text-white text-[12px]">{score}/10</span>
              <span className="pixel-text text-white/40 text-[9px]">10</span>
            </div>
          </GlassCard>

          {/* Emoji tags */}
          <GlassCard className="p-4">
            <p className="pixel-text text-white/60 text-[11px] mb-3">HOW ARE YOU FEELING?</p>
            <div className="grid grid-cols-3 gap-2">
              {TAGS.map(({ id, label, emoji }) => (
                <button key={id} onClick={() => toggleTag(id)}
                  className={`flex flex-col items-center gap-1 p-2 border transition-all duration-150
                    ${tags.includes(id) ? 'border-purple-400 bg-purple-500/30' : 'border-white/20 bg-white/5'}`}>
                  <span className="text-xl">{emoji}</span>
                  <span className="pixel-text text-white text-[9px]">{label.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Note */}
          <GlassCard className="p-4">
            <p className="pixel-text text-white/60 text-[11px] mb-2">ADD A NOTE (OPTIONAL)</p>
            <input
              type="text"
              maxLength={100}
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="How was your day?"
              className="w-full bg-transparent border border-white/30 text-white px-3 py-2 text-[16px] font-sans outline-none focus:border-purple-400"
            />
          </GlassCard>

          <button onClick={handleSubmit}
            className="pixel-btn bg-purple-600 text-white border-purple-300 py-3 text-[13px] w-full">
            LOG MOOD · +20 XP
          </button>
        </div>
      )}

      {view === 'log' && submitted && (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 px-4">
          <div className="animate-quest-complete text-center">
            <p className="pixel-text text-green-400 text-[21px]">LOGGED!</p>
            <p className="pixel-text text-yellow-300 text-[13px] mt-2">+20 XP EARNED</p>
          </div>
          <div className="text-5xl">{TAGS.find(t => tags.includes(t.id))?.emoji || '💜'}</div>
          <div className="flex gap-3 mt-4">
            <button onClick={() => { setSubmitted(false); setTags([]); setNote(''); setScore(5) }}
              className="pixel-btn bg-purple-600 text-white border-purple-300 px-3 py-2 text-[12px]">
              LOG AGAIN
            </button>
            <button onClick={() => navigate('/')}
              className="pixel-btn bg-white/10 text-white border-white/30 px-3 py-2 text-[12px]">
              HOME
            </button>
          </div>
        </div>
      )}

      {view === 'history' && (
        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
          <GlassCard className="p-4">
            <p className="pixel-text text-white/60 text-[11px] mb-3">LAST 30 DAYS</p>
            <MoodHeatmap logs={logs} />
            <div className="flex justify-between mt-3">
              <span className="pixel-text text-white/40 text-[9px]">LOW</span>
              <span className="pixel-text text-white/40 text-[9px]">HIGH</span>
            </div>
          </GlassCard>

          <div className="flex flex-col gap-2">
            {logs.slice(-7).reverse().map((log, i) => (
              <GlassCard key={i} className="p-3 flex items-center justify-between">
                <div>
                  <span className="pixel-text text-white/60 text-[9px]">{log.date.slice(0, 10)}</span>
                  <p className="pixel-text mt-1 text-[12px]" style={{ color: moodColor(log.score) }}>
                    {moodLabel(log.score)}
                  </p>
                  {log.note && <p className="text-white/40 text-[13px] font-sans mt-1">{log.note}</p>}
                </div>
                <span className="pixel-text text-white text-[21px]">{log.score}/10</span>
              </GlassCard>
            ))}
            {logs.length === 0 && (
              <p className="pixel-text text-white/40 text-[12px] text-center mt-8">NO ENTRIES YET</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
