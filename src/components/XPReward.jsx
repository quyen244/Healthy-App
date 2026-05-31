import { useEffect, useState } from 'react'

export default function XPReward({ amount, onDone }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      onDone?.()
    }, 1200)
    return () => clearTimeout(t)
  }, [onDone])

  if (!visible) return null

  return (
    <div className="pointer-events-none fixed inset-0 flex items-center justify-center z-50">
      <div className="animate-xp-pop pixel-text text-yellow-300 text-2xl pixel-shadow">
        +{amount} XP
      </div>
    </div>
  )
}
