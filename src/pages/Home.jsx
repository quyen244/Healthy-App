import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import GlassCard from '../components/GlassCard'
import PixelAvatar from '../components/PixelAvatar'
import ChronicleScroll from '../components/ChronicleScroll'

const ROOMS = [
  { path: '/breathe', icon: '🌬️', label: 'BREATHE',  color: '#60a5fa' },
  { path: '/mood',    icon: '💜',  label: 'MOOD',     color: '#a78bfa' },
  { path: '/quests',  icon: '⚔️',  label: 'QUESTS',   color: '#fbbf24' },
  { path: '/habits',  icon: '✅',  label: 'HABITS',   color: '#4ade80' },
  { path: '/profile', icon: '✨',  label: 'PROFILE',  color: '#f472b6' },
]

// ─── Scene elements ───────────────────────────────────────────────────────────

function PixelCloud({ style }) {
  return (
    <div className="absolute pixelated opacity-70 animate-cloud-drift" style={style}>
      <div style={{
        width: 48, height: 16,
        background: 'white',
        boxShadow: '8px 0 0 white, -8px 0 0 white, 0 -8px 0 white, 8px -8px 0 white, 16px -8px 0 white, -8px -8px 0 white',
        imageRendering: 'pixelated',
      }} />
    </div>
  )
}

function MountainRange({ bottomPct, heightPct, svgPoints, color }) {
  return (
    <div className="absolute left-0 right-0 pixelated pointer-events-none"
      style={{ bottom: `${bottomPct}%`, height: `${heightPct}%` }}>
      <svg width="100%" height="100%" viewBox="0 0 400 100"
        preserveAspectRatio="none" style={{ imageRendering: 'pixelated', display: 'block' }}>
        <polygon points={`${svgPoints} 400,100 0,100`} fill={color} />
      </svg>
    </div>
  )
}

function PixelTree({ x, scale = 1 }) {
  return (
    <div className="absolute bottom-0 pixelated pointer-events-none"
      style={{ left: x, transform: `scale(${scale})`, transformOrigin: 'bottom center' }}>
      <div style={{ width: 8, height: 24, background: '#92400e', margin: '0 auto', imageRendering: 'pixelated' }} />
      <div style={{
        position: 'absolute', bottom: 20, left: -12,
        width: 32, height: 32, background: '#16a34a',
        clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', imageRendering: 'pixelated',
      }} />
      <div style={{
        position: 'absolute', bottom: 30, left: -8,
        width: 24, height: 24, background: '#22c55e',
        clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', imageRendering: 'pixelated',
      }} />
    </div>
  )
}

function PixelPine({ x, scale = 1 }) {
  return (
    <div className="absolute bottom-0 pixelated pointer-events-none"
      style={{ left: x, transform: `scale(${scale})`, transformOrigin: 'bottom center' }}>
      <div style={{ width: 6, height: 18, background: '#78350f', margin: '0 auto', imageRendering: 'pixelated' }} />
      <div style={{ position: 'absolute', bottom: 14, left: -10, width: 26, height: 16, background: '#166534', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', imageRendering: 'pixelated' }} />
      <div style={{ position: 'absolute', bottom: 22, left: -8,  width: 22, height: 14, background: '#15803d', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', imageRendering: 'pixelated' }} />
      <div style={{ position: 'absolute', bottom: 30, left: -6,  width: 18, height: 12, background: '#22c55e', clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', imageRendering: 'pixelated' }} />
    </div>
  )
}

function PixelFlower({ x, color = '#fb7185' }) {
  return (
    <div className="absolute bottom-0 pixelated pointer-events-none" style={{ left: x }}>
      <div style={{ width: 4, height: 12, background: '#22c55e', margin: '0 auto', imageRendering: 'pixelated' }} />
      <div style={{ position: 'absolute', bottom: 10, left: -4, width: 12, height: 8, background: color, borderRadius: '50%', imageRendering: 'pixelated' }} />
    </div>
  )
}

function PixelRock({ x, size = 1 }) {
  return (
    <div className="absolute pixelated pointer-events-none"
      style={{ left: x, bottom: '33%', transform: `scale(${size})`, transformOrigin: 'bottom center' }}>
      <div style={{
        width: 20, height: 11, background: '#64748b', imageRendering: 'pixelated',
        clipPath: 'polygon(0 100%, 12% 20%, 28% 0%, 58% 8%, 78% 0%, 95% 25%, 100% 100%)',
      }} />
      <div style={{
        position: 'absolute', top: 1, left: 3, width: 7, height: 4,
        background: '#94a3b8', imageRendering: 'pixelated',
        clipPath: 'polygon(0 100%, 20% 0%, 80% 10%, 100% 100%)',
      }} />
    </div>
  )
}

function Stream() {
  return (
    <div className="absolute left-0 right-0 pointer-events-none animate-water-shimmer"
      style={{ bottom: '32.5%', height: 28, zIndex: 2 }}>
      <svg width="100%" height="100%" viewBox="0 0 400 28"
        preserveAspectRatio="none" style={{ imageRendering: 'pixelated', display: 'block' }}>
        {/* River bed */}
        <path d="M0 18 Q80 10 160 18 Q240 26 320 18 Q360 12 400 18"
          stroke="rgba(56,189,248,0.35)" strokeWidth="14" fill="none" />
        {/* Mid highlight */}
        <path d="M0 18 Q80 10 160 18 Q240 26 320 18 Q360 12 400 18"
          stroke="rgba(186,230,253,0.55)" strokeWidth="5" fill="none" />
        {/* Shimmer dots */}
        <path d="M20 16 Q60 12 100 16 Q140 20 180 16 Q220 12 260 16 Q300 20 340 16 Q370 13 400 16"
          stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" fill="none" strokeDasharray="18,14" />
      </svg>
    </div>
  )
}

function StarField({ count = 22 }) {
  const stars = useMemo(() => Array.from({ length: count }, (_, i) => ({
    x: `${(i * 43 + 7) % 97 + 1}%`,
    y: `${(i * 29 + 5) % 52}%`,
    delay: `${((i * 0.45) % 3).toFixed(1)}s`,
    size: i % 4 === 0 ? 3 : 2,
  })), [count])

  return (
    <>
      {stars.map((s, i) => (
        <div key={i} className="absolute animate-twinkle pointer-events-none"
          style={{ left: s.x, top: s.y, animationDelay: s.delay }}>
          <div style={{ width: s.size, height: s.size, background: 'white', opacity: 0.85, imageRendering: 'pixelated' }} />
        </div>
      ))}
    </>
  )
}

function Fireflies({ count = 7 }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="absolute animate-firefly pointer-events-none"
          style={{
            left: `${(i * 17 + 8) % 78}%`,
            bottom: `${34 + (i * 7) % 20}%`,
            animationDelay: `${(i * 0.55).toFixed(1)}s`,
          }}>
          <div style={{
            width: 4, height: 4, borderRadius: '50%',
            background: '#fde68a',
            boxShadow: '0 0 6px #fde68a, 0 0 14px #fbbf2455',
          }} />
        </div>
      ))}
    </>
  )
}

function Birds() {
  return (
    <>
      {[0, 1, 2].map(i => (
        <div key={i} className="absolute animate-bird-fly pointer-events-none"
          style={{ top: `${7 + i * 5}%`, animationDuration: `${14 + i * 6}s`, animationDelay: `${i * -7}s` }}>
          <svg width="14" height="7" viewBox="0 0 14 7"
            style={{ imageRendering: 'pixelated', opacity: 0.6, display: 'block' }}>
            <path d="M0 4 Q3.5 0 7 4 Q10.5 0 14 4" stroke="#374151" strokeWidth="1.5" fill="none" />
          </svg>
        </div>
      ))}
    </>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const navigate = useNavigate()
  const { profile, equippedItems } = useApp()

  const hour = new Date().getHours()
  const isDawn   = hour >= 5  && hour < 12
  const isDay    = hour >= 12 && hour < 18
  const isEvening = hour >= 18 && hour < 21
  const isNight  = hour >= 21 || hour < 5

  const skyGradient = isDawn
    ? 'from-orange-300 via-pink-200 to-blue-300'
    : isDay
    ? 'from-sky-300 via-blue-200 to-cyan-200'
    : isEvening
    ? 'from-orange-500 via-pink-400 to-purple-500'
    : 'from-indigo-900 via-purple-900 to-slate-900'

  const greeting = isDawn ? 'Good Morning' : isDay ? 'Good Afternoon' : isEvening ? 'Good Evening' : 'Good Night'

  const mountainFar  = isNight ? 'rgba(18,24,55,0.85)'  : 'rgba(95,120,170,0.55)'
  const mountainNear = isNight ? 'rgba(8,28,14,0.92)'   : 'rgba(22,78,36,0.72)'

  const equipment = {
    hat:       equippedItems?.hat       || null,
    outfit:    equippedItems?.outfit    || null,
    accessory: equippedItems?.accessory || null,
  }

  return (
    <div className="relative w-full h-full overflow-hidden">

      {/* 1. Sky */}
      <div className={`absolute inset-0 bg-gradient-to-b ${skyGradient}`} />

      {/* 2. Stars / fireflies (night) */}
      {isNight && <StarField count={24} />}
      {isNight && <Fireflies count={7} />}

      {/* 3. Birds (day/dawn) */}
      {(isDawn || isDay) && <Birds />}

      {/* 4. Far mountains */}
      <MountainRange
        bottomPct={33} heightPct={30}
        svgPoints="0,80 25,28 50,55 75,15 100,48 130,8 165,42 200,18 230,55 260,22 295,62 325,18 355,50 400,32"
        color={mountainFar}
      />

      {/* 5. Near mountains */}
      <MountainRange
        bottomPct={33} heightPct={22}
        svgPoints="0,100 18,50 45,75 72,22 105,60 135,15 165,55 200,30 235,68 265,38 300,72 335,30 370,65 400,45"
        color={mountainNear}
      />

      {/* 6. Sun / Moon */}
      <div className="absolute pixelated pointer-events-none"
        style={{
          top: '8%', right: '13%',
          width: 30, height: 30,
          background: isNight || isEvening ? '#e2e8f0' : '#fbbf24',
          boxShadow: isNight || isEvening
            ? '0 0 22px rgba(226,232,240,0.65)'
            : '0 0 32px rgba(251,191,36,0.75)',
          imageRendering: 'pixelated',
        }}
      />

      {/* 7. Clouds */}
      {!isNight && (
        <>
          <PixelCloud style={{ top: '7%',  left: '8%',  animationDuration: '26s' }} />
          <PixelCloud style={{ top: '14%', left: '52%', animationDuration: '18s', animationDelay: '-8s' }} />
          <PixelCloud style={{ top: '5%',  left: '73%', animationDuration: '32s', animationDelay: '-16s' }} />
        </>
      )}

      {/* 8. Stream (at ground line) */}
      <Stream />

      {/* 9. Ground */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: '33%' }}>
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, #4ade80 0%, #16a34a 40%, #15803d 100%)',
          imageRendering: 'pixelated',
        }} />
        {/* Jagged grass top edge */}
        <div className="absolute top-0 left-0 right-0 flex gap-0">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} style={{
              flex: 1,
              height: i % 3 === 0 ? 12 : i % 2 === 0 ? 8 : 6,
              background: '#4ade80',
              imageRendering: 'pixelated',
            }} />
          ))}
        </div>
      </div>

      {/* 10. Trees (rendered after ground so they sit on top) */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: '40%' }}>
        <PixelTree x="4%"  scale={1.2} />
        <PixelTree x="11%" scale={0.85} />
        <PixelPine x="17%" scale={1.0} />
        <PixelPine x="77%" scale={0.95} />
        <PixelTree x="82%" scale={1.1} />
        <PixelPine x="88%" scale={0.85} />
        <PixelTree x="92%" scale={0.9} />
      </div>

      {/* 11. Rocks */}
      <PixelRock x="28%" size={1.0} />
      <PixelRock x="58%" size={0.75} />
      <PixelRock x="70%" size={1.1} />

      {/* 12. Flowers */}
      <PixelFlower x="22%" color="#fb7185" />
      <PixelFlower x="27%" color="#fbbf24" />
      <PixelFlower x="44%" color="#4ade80" />
      <PixelFlower x="63%" color="#c084fc" />
      <PixelFlower x="67%" color="#67e8f9" />

      {/* 13. Greeting + Chronicle (top UI) */}
      <div className="absolute top-4 left-3 right-3 z-10 flex flex-col gap-2">
        <div className="flex justify-center">
          <GlassCard className="px-4 py-2 text-center">
            <p className="pixel-text text-white text-[12px]">{greeting}, {profile.name}!</p>
          </GlassCard>
        </div>
        <ChronicleScroll />
      </div>

      {/* 14. Avatar */}
      <div className="absolute z-10 flex flex-col items-center"
        style={{ bottom: '31%', left: '50%', transform: 'translateX(-50%)' }}>
        <PixelAvatar level={profile.level} animate size={96} equipment={equipment} />
        <div className="mt-1 glass-card px-2 py-1">
          <span className="pixel-text text-yellow-300 text-[11px]">★ LV {profile.level}</span>
        </div>
      </div>

      {/* 15. Navigation */}
      <div className="absolute bottom-2 left-0 right-0 z-10 px-3">
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {ROOMS.map(({ path, icon, label, color }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex-shrink-0 flex flex-col items-center gap-1.5 px-4 py-2.5 pixel-btn"
              style={{ background: color + '22', borderColor: color + '66', color, minWidth: 70 }}
            >
              <span className="text-xl">{icon}</span>
              <span className="pixel-text text-[9px]">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
