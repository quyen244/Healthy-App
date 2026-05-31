import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { loadData } from '../lib/storage'
import { getDailyChronicle } from '../lib/ai'
import GlassCard from '../components/GlassCard'
import PixelAvatar from '../components/PixelAvatar'

const ROOMS = [
  { path: '/breathe', icon: '🌬️', label: 'BREATHE', desc: 'Breathing exercises', color: 'from-blue-500/30 to-cyan-500/30' },
  { path: '/mood', icon: '💜', label: 'MOOD', desc: 'Journal your feelings', color: 'from-purple-500/30 to-pink-500/30' },
  { path: '/quests', icon: '⚔️', label: 'QUESTS', desc: 'Daily missions', color: 'from-yellow-500/30 to-orange-500/30' },
  { path: '/habits', icon: '✅', label: 'HABITS', desc: 'Track your wellness', color: 'from-green-500/30 to-emerald-500/30' },
  { path: '/profile', icon: '✨', label: 'PROFILE', desc: 'Your hero stats', color: 'from-indigo-500/30 to-violet-500/30' },
]

function PixelCloud({ style }) {
  return (
    <div className="absolute pixelated opacity-80 animate-cloud-drift" style={style}>
      <div style={{
        width: 48, height: 16,
        background: 'white',
        boxShadow: '8px 0 0 white, -8px 0 0 white, 0 -8px 0 white, 8px -8px 0 white, 16px -8px 0 white, -8px -8px 0 white',
        imageRendering: 'pixelated',
      }} />
    </div>
  )
}

function PixelTree({ x, scale = 1 }) {
  return (
    <div className="absolute bottom-0 pixelated" style={{ left: x, transform: `scale(${scale})`, transformOrigin: 'bottom center' }}>
      <div style={{ width: 8, height: 24, background: '#92400e', margin: '0 auto', imageRendering: 'pixelated' }} />
      <div style={{
        position: 'absolute', bottom: 20, left: -12,
        width: 32, height: 32, background: '#16a34a',
        imageRendering: 'pixelated',
        boxShadow: '4px 0 0 #16a34a, -4px 0 0 #16a34a',
        clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
      }} />
      <div style={{
        position: 'absolute', bottom: 30, left: -8,
        width: 24, height: 24, background: '#22c55e',
        imageRendering: 'pixelated',
        clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
      }} />
    </div>
  )
}

function PixelFlower({ x, color = '#fb7185' }) {
  return (
    <div className="absolute bottom-0 pixelated" style={{ left: x }}>
      <div style={{ width: 4, height: 12, background: '#22c55e', margin: '0 auto', imageRendering: 'pixelated' }} />
      <div style={{
        position: 'absolute', bottom: 10, left: -4,
        width: 12, height: 8, background: color,
        imageRendering: 'pixelated',
        borderRadius: '50%',
      }} />
    </div>
  )
}

function ChronicleScroll() {
  const [text, setText] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDailyChronicle(loadData()).then(t => {
      setText(t)
      setLoading(false)
    })
  }, [])

  return (
    <GlassCard
      className="p-3 mx-4"
      style={{ background: 'rgba(120, 80, 10, 0.45)', borderColor: 'rgba(251,191,36,0.35)' }}
    >
      <div className="flex items-start gap-2">
        <span className="text-base flex-shrink-0">📜</span>
        <div className="flex-1 min-w-0">
          <p className="pixel-text text-yellow-400 text-[9px] mb-1">TODAY'S CHRONICLE</p>
          {loading ? (
            <div className="flex gap-1 items-center h-4">
              {[0, 0.2, 0.4].map((delay, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 pixelated"
                  style={{
                    background: '#fbbf24',
                    animation: `dotPulse 1.2s ease-in-out ${delay}s infinite`,
                  }}
                />
              ))}
            </div>
          ) : (
            <p className="text-white/90 text-[12px] font-sans leading-relaxed italic">
              &ldquo;{text}&rdquo;
            </p>
          )}
        </div>
      </div>
    </GlassCard>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const { profile } = useApp()

  const hour = new Date().getHours()
  const isDawn = hour >= 5 && hour < 12
  const isDay = hour >= 12 && hour < 18
  const isEvening = hour >= 18 && hour < 21

  const skyGradient = isDawn
    ? 'from-orange-300 via-pink-200 to-blue-300'
    : isDay
    ? 'from-sky-300 via-blue-200 to-cyan-200'
    : isEvening
    ? 'from-orange-500 via-pink-400 to-purple-500'
    : 'from-indigo-900 via-purple-900 to-slate-900'

  const greeting = isDawn ? 'Good Morning' : isDay ? 'Good Afternoon' : isEvening ? 'Good Evening' : 'Good Night'

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Sky */}
      <div className={`absolute inset-0 bg-gradient-to-b ${skyGradient}`} />

      {/* Pixel clouds */}
      <PixelCloud style={{ top: '8%', left: '10%', animationDuration: '25s' }} />
      <PixelCloud style={{ top: '14%', left: '55%', animationDuration: '18s', animationDelay: '-8s' }} />
      <PixelCloud style={{ top: '6%', left: '75%', animationDuration: '30s', animationDelay: '-15s' }} />

      {/* Sun / Moon */}
      <div
        className="absolute pixelated"
        style={{
          top: '12%', right: '15%',
          width: 32, height: 32,
          background: isEvening || hour >= 21 ? '#e2e8f0' : '#fbbf24',
          boxShadow: isEvening || hour >= 21
            ? '0 0 20px rgba(226,232,240,0.5)'
            : '0 0 30px rgba(251,191,36,0.6)',
          imageRendering: 'pixelated',
        }}
      />

      {/* Ground / grass */}
      <div className="absolute bottom-0 left-0 right-0" style={{ height: '35%' }}>
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, #4ade80 0%, #16a34a 40%, #15803d 100%)',
          imageRendering: 'pixelated',
        }} />
        {/* Grass top edge pixels */}
        <div className="absolute top-0 left-0 right-0 h-2 flex gap-0">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} style={{
              flex: 1, height: i % 3 === 0 ? 12 : i % 2 === 0 ? 8 : 6,
              background: '#4ade80',
              imageRendering: 'pixelated',
            }} />
          ))}
        </div>
      </div>

      {/* Trees */}
      <PixelTree x="5%" scale={1.2} />
      <PixelTree x="12%" scale={0.8} />
      <PixelTree x="80%" scale={1.1} />
      <PixelTree x="88%" scale={0.9} />

      {/* Flowers */}
      <PixelFlower x="20%" color="#fb7185" />
      <PixelFlower x="25%" color="#fbbf24" />
      <PixelFlower x="70%" color="#c084fc" />
      <PixelFlower x="75%" color="#67e8f9" />

      {/* Greeting */}
      <div className="absolute top-4 left-0 right-0 flex justify-center z-10">
        <GlassCard className="px-4 py-2 text-center">
          <p className="pixel-text text-white text-[12px]">{greeting}, {profile.name}!</p>
        </GlassCard>
      </div>

      {/* Avatar — center of world */}
      <div className="absolute z-10 flex flex-col items-center" style={{ bottom: '32%', left: '50%', transform: 'translateX(-50%)' }}>
        <PixelAvatar level={profile.level} animate size={96} />
        <div className="mt-1 glass-card px-2 py-1">
          <span className="pixel-text text-yellow-300 text-[11px]">★ LV {profile.level}</span>
        </div>
      </div>

      {/* Daily Chronicle */}
      <div className="absolute z-10 left-0 right-0" style={{ bottom: 'calc(8px + 96px + 12px)' }}>
        <ChronicleScroll />
      </div>

      {/* Room cards — scrollable horizontal strip */}
      <div className="absolute bottom-2 left-0 right-0 z-10 px-3">
        <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {ROOMS.map(({ path, icon, label, desc, color }) => (
            <GlassCard
              key={path}
              onClick={() => navigate(path)}
              className={`flex-shrink-0 w-28 p-3 bg-gradient-to-br ${color} flex flex-col items-center gap-2`}
            >
              <span className="text-2xl">{icon}</span>
              <span className="pixel-text text-white text-[11px] text-center leading-relaxed">{label}</span>
              <span className="text-white/60 text-[13px] text-center font-sans">{desc}</span>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  )
}
