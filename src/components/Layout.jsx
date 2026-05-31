import { useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import XPBar from './XPBar'

const NAV = [
  { path: '/', icon: '🏠', label: 'Home' },
  { path: '/breathe', icon: '🌬️', label: 'Breathe' },
  { path: '/mood', icon: '💜', label: 'Mood' },
  { path: '/quests', icon: '⚔️', label: 'Quests' },
  { path: '/habits', icon: '✅', label: 'Habits' },
  { path: '/profile', icon: '👤', label: 'Profile' },
]

export default function Layout({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { profile } = useApp()

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="relative z-20 flex items-center justify-between px-4 py-2 glass-card-dark">
        <div className="flex items-center gap-3">
          <span className="pixel-text text-yellow-300 text-[12px]">🔥 {profile.streak}d</span>
          <XPBar totalXP={profile.totalXP} level={profile.level} />
        </div>
        <span className="pixel-text text-white/60 text-[11px] truncate max-w-[140px]">
          {profile.name}
        </span>
      </div>

      {/* Main content */}
      <div className="flex-1 relative overflow-hidden">
        {children}
      </div>

      {/* Bottom nav */}
      <nav className="relative z-20 glass-card-dark flex items-center justify-around px-2 py-2">
        {NAV.map(({ path, icon, label }) => {
          const active = location.pathname === path
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center gap-1 px-2 py-1 transition-all duration-150
                ${active ? 'scale-110' : 'opacity-60 hover:opacity-90'}`}
            >
              <span className="text-[27px]">{icon}</span>
              <span className={`pixel-text text-[9px] ${active ? 'text-yellow-300' : 'text-white'}`}>
                {label}
              </span>
              {active && (
                <div className="w-1 h-1 bg-yellow-300 mx-auto" />
              )}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
