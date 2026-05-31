import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { logBreathingSession, completeQuest, getQuests } from '../lib/storage'
import GlassCard from '../components/GlassCard'
import PixelAvatar from '../components/PixelAvatar'

const TECHNIQUES = {
  box: {
    label: 'Box Breathing',
    desc: '4-4-4-4',
    phases: [
      { name: 'INHALE', duration: 4, color: '#60a5fa' },
      { name: 'HOLD', duration: 4, color: '#a78bfa' },
      { name: 'EXHALE', duration: 4, color: '#fb923c' },
      { name: 'HOLD', duration: 4, color: '#a78bfa' },
    ],
    cycles: 4,
    xp: 50,
  },
  '478': {
    label: '4-7-8',
    desc: '4-7-8',
    phases: [
      { name: 'INHALE', duration: 4, color: '#60a5fa' },
      { name: 'HOLD', duration: 7, color: '#a78bfa' },
      { name: 'EXHALE', duration: 8, color: '#fb923c' },
    ],
    cycles: 4,
    xp: 60,
  },
  wimhof: {
    label: 'Wim Hof',
    desc: '2-0-4',
    phases: [
      { name: 'INHALE', duration: 2, color: '#60a5fa' },
      { name: 'EXHALE', duration: 4, color: '#fb923c' },
    ],
    cycles: 6,
    xp: 70,
  },
}

export default function Breathe() {
  const navigate = useNavigate()
  const { profile, awardXP, refresh, triggerNarrator } = useApp()
  const [selected, setSelected] = useState(null)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const [phaseIdx, setPhaseIdx] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [countdown, setCountdown] = useState(0)
  const intervalRef = useRef(null)

  const tech = selected ? TECHNIQUES[selected] : null
  const phase = tech ? tech.phases[phaseIdx] : null

  useEffect(() => {
    if (!running || !tech) return
    setCountdown(tech.phases[phaseIdx].duration)
    const tick = () => {
      setCountdown(prev => {
        if (prev <= 1) {
          const nextPhase = (phaseIdx + 1) % tech.phases.length
          const isNewCycle = nextPhase === 0
          const nextCycle = isNewCycle ? cycle + 1 : cycle
          if (isNewCycle && nextCycle >= tech.cycles) {
            setRunning(false)
            setDone(true)
            handleComplete()
            return 0
          }
          setPhaseIdx(nextPhase)
          setCycle(nextCycle)
          setCountdown(tech.phases[nextPhase].duration)
          return tech.phases[nextPhase].duration
        }
        return prev - 1
      })
    }
    intervalRef.current = setInterval(tick, 1000)
    return () => clearInterval(intervalRef.current)
  }, [running, phaseIdx, tech])

  function handleComplete() {
    logBreathingSession(selected)
    const quests = getQuests()
    const breathingQuest = quests.daily.find(q => q.type === 'breathing' && !q.completed)
    if (breathingQuest) completeQuest(breathingQuest.id)
    awardXP(tech.xp)
    refresh()
    triggerNarrator('breathing')
  }

  function startSession() {
    setPhaseIdx(0)
    setCycle(0)
    setDone(false)
    setRunning(true)
    setCountdown(tech.phases[0].duration)
  }

  function reset() {
    clearInterval(intervalRef.current)
    setRunning(false)
    setDone(false)
    setPhaseIdx(0)
    setCycle(0)
  }

  const breatheScale = phase?.name === 'INHALE' ? 'scale-125' : phase?.name === 'EXHALE' ? 'scale-75' : 'scale-100'

  const bgColor = phase?.color || '#1e293b'

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-start overflow-hidden transition-colors duration-1000"
      style={{ background: `linear-gradient(135deg, ${bgColor}88, #0f172a)` }}
    >
      {/* Back button */}
      <button onClick={() => navigate('/')} className="absolute top-3 left-3 z-10 pixel-btn bg-white/10 text-white border-white/30 px-2 py-1">
        ← BACK
      </button>

      <div className="mt-10 text-center">
        <h1 className="pixel-text text-white text-[18px] mb-1">BREATHING ROOM</h1>
      </div>

      {!selected && (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 px-4 w-full">
          <p className="pixel-text text-white/60 text-[12px] mb-2">CHOOSE TECHNIQUE</p>
          {Object.entries(TECHNIQUES).map(([key, t]) => (
            <GlassCard key={key} onClick={() => setSelected(key)} className="w-full max-w-xs p-4 flex justify-between items-center">
              <div>
                <p className="pixel-text text-white text-[13px]">{t.label}</p>
                <p className="text-white/60 text-[15px] font-sans mt-1">{t.desc} · {t.cycles} cycles</p>
              </div>
              <span className="pixel-text text-yellow-300 text-[12px]">+{t.xp}XP</span>
            </GlassCard>
          ))}
        </div>
      )}

      {selected && !done && (
        <div className="flex-1 flex flex-col items-center justify-center gap-6 w-full">
          {/* Breathing circle */}
          <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
            <div
              className={`absolute rounded-full transition-all duration-1000 ease-in-out ${running ? breatheScale : ''}`}
              style={{
                width: 160, height: 160,
                background: `radial-gradient(circle, ${bgColor}cc, ${bgColor}44)`,
                border: `3px solid ${bgColor}`,
                boxShadow: `0 0 40px ${bgColor}88`,
              }}
            />
            <div className="relative z-10 text-center">
              {running ? (
                <>
                  <p className="pixel-text text-white text-[15px]">{phase?.name}</p>
                  <p className="pixel-text text-yellow-300 text-[45px] mt-2">{countdown}</p>
                </>
              ) : (
                <p className="pixel-text text-white/60 text-[13px]">READY</p>
              )}
            </div>
          </div>

          {/* Cycle counter */}
          {running && (
            <div className="flex gap-2">
              {Array.from({ length: tech.cycles }).map((_, i) => (
                <div key={i} className="w-3 h-3 border border-white/40 pixelated"
                  style={{ background: i < cycle ? '#a78bfa' : 'transparent' }} />
              ))}
            </div>
          )}

          {/* Avatar breathing */}
          <div className={`transition-transform duration-1000 ${running && phase?.name === 'INHALE' ? 'scale-110' : 'scale-100'}`}>
            <PixelAvatar level={profile.level} animate={false} size={64} />
          </div>

          {/* Controls */}
          <div className="flex gap-3">
            {!running && (
              <button onClick={startSession} className="pixel-btn bg-purple-600 text-white border-purple-300 px-4 py-2 text-[13px]">
                START
              </button>
            )}
            <button onClick={() => { reset(); setSelected(null) }} className="pixel-btn bg-white/10 text-white border-white/30 px-4 py-2 text-[13px]">
              BACK
            </button>
          </div>
        </div>
      )}

      {done && (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 px-4">
          <div className="animate-quest-complete text-center">
            <p className="pixel-text text-green-400 text-[21px]">SESSION COMPLETE!</p>
            <p className="pixel-text text-yellow-300 text-[15px] mt-2">+{tech.xp} XP EARNED</p>
          </div>
          <PixelAvatar level={profile.level} animate size={96} />
          <div className="flex gap-3 mt-4">
            <button onClick={() => { reset(); setSelected(null) }} className="pixel-btn bg-purple-600 text-white border-purple-300 px-3 py-2 text-[12px]">
              AGAIN
            </button>
            <button onClick={() => navigate('/')} className="pixel-btn bg-white/10 text-white border-white/30 px-3 py-2 text-[12px]">
              HOME
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
