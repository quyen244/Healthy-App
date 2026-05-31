import { useEffect } from 'react'
import { useApp } from '../context/AppContext'

export default function NarratorToast() {
  const { narratorMessage, narratorLoading, clearNarrator } = useApp()

  useEffect(() => {
    if (!narratorMessage) return
    const t = setTimeout(clearNarrator, 7000)
    return () => clearTimeout(t)
  }, [narratorMessage, clearNarrator])

  if (!narratorMessage && !narratorLoading) return null

  return (
    <div className="fixed top-14 left-3 right-3 z-50 animate-narrator-slide pointer-events-none">
      <div
        className="glass-card border-yellow-400/40 p-3 pointer-events-auto"
        style={{ background: 'rgba(120, 80, 10, 0.55)' }}
      >
        <div className="flex items-start gap-2">
          <span className="text-lg flex-shrink-0 animate-float">📜</span>
          <div className="flex-1 min-w-0">
            <p className="pixel-text text-yellow-400 text-[9px] mb-1 tracking-wide">THE NARRATOR SPEAKS:</p>
            {narratorLoading ? (
              <div className="flex gap-1 items-center h-5">
                {[0, 0.2, 0.4].map((delay, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-none pixelated"
                    style={{
                      background: '#fbbf24',
                      animation: `dotPulse 1.2s ease-in-out ${delay}s infinite`,
                    }}
                  />
                ))}
              </div>
            ) : (
              <p className="text-white/95 text-[13px] font-sans leading-relaxed italic">
                &ldquo;{narratorMessage}&rdquo;
              </p>
            )}
          </div>
          <button
            onClick={clearNarrator}
            className="pixel-text text-white/40 text-[10px] hover:text-white/80 flex-shrink-0 mt-0.5 leading-none"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  )
}
