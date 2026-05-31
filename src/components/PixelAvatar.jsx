const AVATAR_LEVELS = {
  default: { body: '#60a5fa', hair: '#92400e', skin: '#fcd34d', outfit: '#3b82f6' },
  evolved: { body: '#a78bfa', hair: '#7c3aed', skin: '#fcd34d', outfit: '#6d28d9' },
  master: { body: '#fbbf24', hair: '#f59e0b', skin: '#fcd34d', outfit: '#d97706' },
}

export default function PixelAvatar({ level = 1, animate = true, size = 128 }) {
  const style = level >= 10 ? AVATAR_LEVELS.master : level >= 5 ? AVATAR_LEVELS.evolved : AVATAR_LEVELS.default
  const crown = level >= 10

  const px = size / 16

  return (
    <div
      className={`relative pixelated ${animate ? 'animate-idle' : ''}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        style={{ imageRendering: 'pixelated' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Shadow */}
        <ellipse cx="8" cy="15.5" rx="4" ry="0.5" fill="rgba(0,0,0,0.3)" />

        {/* Crown (level 10+) */}
        {crown && (
          <>
            <rect x="5" y="1" width="6" height="1" fill="#fbbf24" />
            <rect x="5" y="0" width="1" height="1" fill="#fbbf24" />
            <rect x="7" y="0" width="1" height="1" fill="#fbbf24" />
            <rect x="10" y="0" width="1" height="1" fill="#fbbf24" />
          </>
        )}

        {/* Hair */}
        <rect x="4" y={crown ? 2 : 1} width="8" height="3" fill={style.hair} />

        {/* Head / skin */}
        <rect x="4" y="4" width="8" height="5" fill={style.skin} />

        {/* Eyes */}
        <rect x="5" y="5" width="2" height="2" fill="#1e293b" />
        <rect x="9" y="5" width="2" height="2" fill="#1e293b" />
        <rect x="6" y="5" width="1" height="1" fill="white" />
        <rect x="10" y="5" width="1" height="1" fill="white" />

        {/* Smile */}
        <rect x="6" y="8" width="4" height="1" fill="#1e293b" />
        <rect x="5" y="7" width="1" height="1" fill="#1e293b" />
        <rect x="10" y="7" width="1" height="1" fill="#1e293b" />

        {/* Body / outfit */}
        <rect x="3" y="9" width="10" height="5" fill={style.outfit} />

        {/* Arms */}
        <rect x="1" y="9" width="2" height="4" fill={style.skin} />
        <rect x="13" y="9" width="2" height="4" fill={style.skin} />

        {/* Legs */}
        <rect x="4" y="14" width="3" height="2" fill="#1e293b" />
        <rect x="9" y="14" width="3" height="2" fill="#1e293b" />

        {/* Glow effect (level 10+) */}
        {crown && (
          <rect x="2" y="2" width="12" height="12" fill="rgba(251,191,36,0.1)" />
        )}

        {/* Level 5+ evolved aura */}
        {level >= 5 && level < 10 && (
          <rect x="3" y="3" width="10" height="10" fill="rgba(167,139,250,0.08)" />
        )}
      </svg>
    </div>
  )
}
