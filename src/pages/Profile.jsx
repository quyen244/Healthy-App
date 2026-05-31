import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { updateProfile, loadData } from '../lib/storage'
import GlassCard from '../components/GlassCard'
import PixelAvatar from '../components/PixelAvatar'

const ACHIEVEMENTS = [
  { id: 'first_breath', label: 'First Breath', icon: '🌬️', desc: 'Complete first breathing session' },
  { id: 'streak_7',     label: '7-Day Streak', icon: '🔥', desc: '7 days in a row' },
  { id: 'mood_master',  label: 'Mood Master',  icon: '💜', desc: 'Log mood 10 times' },
  { id: 'habit_hero',   label: 'Habit Hero',   icon: '⚡', desc: 'Complete all habits in a day' },
  { id: 'level_5',      label: 'Rising Hero',  icon: '⭐', desc: 'Reach level 5' },
  { id: 'level_10',     label: 'Legend',       icon: '👑', desc: 'Reach level 10' },
]

function StatBox({ label, value, color = 'text-white' }) {
  return (
    <GlassCard className="p-3 text-center">
      <p className={`pixel-text text-[24px] ${color}`}>{value}</p>
      <p className="pixel-text text-white/50 text-[9px] mt-1">{label}</p>
    </GlassCard>
  )
}

function StreakCalendar({ lastActive, streak }) {
  const today = new Date()
  return (
    <div className="flex flex-wrap gap-1">
      {Array.from({ length: 30 }, (_, i) => {
        const d = new Date(today)
        d.setDate(d.getDate() - (29 - i))
        const key = d.toISOString().slice(0, 10)
        const daysAgo = 29 - i
        const active = lastActive && daysAgo < streak
        return (
          <div key={key} className="w-5 h-5 pixelated border border-white/10"
            style={{ background: active ? '#fbbf24' : 'rgba(255,255,255,0.06)', boxShadow: active ? '0 0 4px #fbbf2466' : 'none' }} />
        )
      })}
    </div>
  )
}

export default function Profile() {
  const navigate = useNavigate()
  const { profile, coins, equippedItems, refresh } = useApp()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(profile.name)
  const data = loadData()

  const xpInLevel  = profile.totalXP % 500
  const xpToNext   = 500 - xpInLevel
  const sessionCount = data.breathingSessions?.length || 0
  const moodCount    = data.moodLogs?.length || 0

  const unlockedAchievements = new Set([
    ...(sessionCount > 0      ? ['first_breath'] : []),
    ...(profile.streak >= 7   ? ['streak_7']     : []),
    ...(moodCount >= 10       ? ['mood_master']  : []),
    ...(profile.level >= 5    ? ['level_5']      : []),
    ...(profile.level >= 10   ? ['level_10']     : []),
  ])

  function saveName() {
    updateProfile({ name })
    refresh()
    setEditing(false)
  }

  const evolutionLabel = profile.level >= 10
    ? '👑 LEGENDARY'
    : profile.level >= 5
    ? '⭐ EVOLVED'
    : '🌱 BEGINNER'

  const equipment = {
    hat:       equippedItems?.hat       || null,
    outfit:    equippedItems?.outfit    || null,
    accessory: equippedItems?.accessory || null,
  }

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1e1b4b88, #0f172a)' }}>

      <button onClick={() => navigate('/')} className="absolute top-3 left-3 z-10 pixel-btn bg-white/10 text-white border-white/30 px-2 py-1">
        ← BACK
      </button>

      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4 mt-8">

        {/* Avatar + name + XP */}
        <GlassCard className="p-4 flex flex-col items-center gap-3">
          <PixelAvatar level={profile.level} animate size={96} equipment={equipment} />
          <span className="pixel-text text-yellow-300 text-[12px]">{evolutionLabel}</span>

          {editing ? (
            <div className="flex gap-2 items-center">
              <input value={name} onChange={e => setName(e.target.value)} maxLength={16}
                className="bg-transparent border border-purple-400 text-white px-2 py-1 text-[16px] font-sans outline-none"
                autoFocus />
              <button onClick={saveName} className="pixel-btn bg-purple-600 text-white border-purple-300 px-2 py-1 text-[11px]">SAVE</button>
            </div>
          ) : (
            <button onClick={() => setEditing(true)} className="flex items-center gap-2">
              <span className="pixel-text text-white text-[15px]">{profile.name}</span>
              <span className="text-white/40 text-[13px]">✏️</span>
            </button>
          )}

          {/* Coins + Wardrobe */}
          <div className="flex items-center gap-3 w-full justify-center">
            <GlassCard className="px-4 py-2 flex items-center gap-2">
              <span className="text-lg">🪙</span>
              <span className="pixel-text text-yellow-300 text-[13px]">{coins}</span>
              <span className="pixel-text text-white/40 text-[9px]">COINS</span>
            </GlassCard>
            <button
              onClick={() => navigate('/wardrobe')}
              className="pixel-btn px-4 py-2 text-[11px] text-white"
              style={{ background: 'rgba(109,40,217,0.4)', borderColor: 'rgba(167,139,250,0.6)' }}>
              👗 WARDROBE
            </button>
          </div>

          {/* XP bar */}
          <div className="w-full">
            <div className="flex justify-between mb-1">
              <span className="pixel-text text-white/60 text-[11px]">LV {profile.level}</span>
              <span className="pixel-text text-white/60 text-[11px]">{xpToNext} XP to next</span>
            </div>
            <div className="h-4 bg-black/40 border border-white/20">
              <div className="xp-bar h-full transition-all duration-500" style={{ width: `${(xpInLevel / 500) * 100}%` }} />
            </div>
            <p className="pixel-text text-white/40 text-[9px] mt-1 text-right">{profile.totalXP} total XP</p>
          </div>
        </GlassCard>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <StatBox label="STREAK"    value={`🔥${profile.streak}`} color="text-orange-400" />
          <StatBox label="SESSIONS"  value={sessionCount}            color="text-blue-400" />
          <StatBox label="MOOD LOGS" value={moodCount}               color="text-purple-400" />
        </div>

        {/* Streak calendar */}
        <GlassCard className="p-4">
          <p className="pixel-text text-white/60 text-[11px] mb-3">ACTIVITY · LAST 30 DAYS</p>
          <StreakCalendar lastActive={profile.lastActive} streak={profile.streak} />
        </GlassCard>

        {/* Achievements */}
        <GlassCard className="p-4">
          <p className="pixel-text text-white/60 text-[11px] mb-3">ACHIEVEMENTS</p>
          <div className="grid grid-cols-3 gap-2">
            {ACHIEVEMENTS.map(a => {
              const unlocked = unlockedAchievements.has(a.id)
              return (
                <div key={a.id} className={`flex flex-col items-center gap-1 p-2 border transition-all
                  ${unlocked ? 'border-yellow-400/50 bg-yellow-500/10' : 'border-white/10 opacity-40'}`}>
                  <span className="text-xl" style={{ filter: unlocked ? 'none' : 'grayscale(1)' }}>{a.icon}</span>
                  <span className="pixel-text text-white text-[8px] text-center leading-tight">{a.label}</span>
                </div>
              )
            })}
          </div>
        </GlassCard>

        {/* Evolution path */}
        <GlassCard className="p-4">
          <p className="pixel-text text-white/60 text-[11px] mb-3">EVOLUTION PATH</p>
          <div className="flex justify-between items-center">
            {[
              { label: 'BEGINNER', levels: 'Lv 1-4',  color: '#60a5fa', minLv: 1  },
              { label: 'EVOLVED',  levels: 'Lv 5-9',  color: '#a78bfa', minLv: 5  },
              { label: 'LEGEND',   levels: 'Lv 10+',  color: '#fbbf24', minLv: 10 },
            ].map((stage, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 border-2 flex items-center justify-center pixelated"
                  style={{
                    borderColor: stage.color,
                    background: profile.level >= stage.minLv ? stage.color + '33' : 'transparent',
                  }}>
                  {i === 2 ? '👑' : i === 1 ? '⭐' : '🌱'}
                </div>
                <span className="pixel-text text-[8px] text-white/60">{stage.levels}</span>
                <span className="pixel-text text-[8px]" style={{ color: stage.color }}>{stage.label}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
