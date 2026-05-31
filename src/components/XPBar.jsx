export default function XPBar({ totalXP, level }) {
  const xpInLevel = totalXP % 500
  const pct = Math.round((xpInLevel / 500) * 100)

  return (
    <div className="flex items-center gap-2">
      <span className="pixel-text text-yellow-300 text-[8px]">LV{level}</span>
      <div className="relative flex-1 h-4 bg-black/40 border border-white/30" style={{ minWidth: 80 }}>
        <div
          className="xp-bar h-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
        <span className="absolute inset-0 flex items-center justify-center pixel-text text-[6px] text-white">
          {xpInLevel}/500
        </span>
      </div>
    </div>
  )
}
