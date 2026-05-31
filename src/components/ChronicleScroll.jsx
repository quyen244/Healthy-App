import { useState, useEffect } from 'react'
import { loadData } from '../lib/storage'
import { getDailyChronicle } from '../lib/ai'
import GlassCard from './GlassCard'
import AIDots from './AIDots'

export default function ChronicleScroll() {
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
      className="p-3"
      style={{ background: 'rgba(120, 80, 10, 0.45)', borderColor: 'rgba(251,191,36,0.35)' }}
    >
      <div className="flex items-start gap-2">
        <span className="text-base flex-shrink-0">📜</span>
        <div className="flex-1 min-w-0">
          <p className="pixel-text text-yellow-400 text-[9px] mb-1">TODAY'S CHRONICLE</p>
          {loading
            ? <AIDots className="h-4" />
            : <p className="text-white/90 text-[12px] font-sans leading-relaxed italic">&ldquo;{text}&rdquo;</p>
          }
        </div>
      </div>
    </GlassCard>
  )
}
