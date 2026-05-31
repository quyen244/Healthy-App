import { SHOP_ITEMS } from '../lib/storage'

const AVATAR_LEVELS = {
  default: { hair: '#92400e', skin: '#fcd34d', outfit: '#3b82f6' },
  evolved: { hair: '#7c3aed', skin: '#fcd34d', outfit: '#6d28d9' },
  master:  { hair: '#f59e0b', skin: '#fcd34d', outfit: '#d97706' },
}

function HatLayer({ hatId, hairY }) {
  if (!hatId) return null
  switch (hatId) {
    case 'hat_flower':
      return (
        <>
          <rect x="6" y={hairY}     width="1" height="1" fill="#22c55e" />
          <rect x="9" y={hairY}     width="1" height="1" fill="#22c55e" />
          <rect x="5" y={hairY - 1} width="3" height="1" fill="#fb7185" />
          <rect x="6" y={hairY - 2} width="1" height="1" fill="#fbbf24" />
          <rect x="8" y={hairY - 1} width="3" height="1" fill="#c084fc" />
          <rect x="9" y={hairY - 2} width="1" height="1" fill="#fbbf24" />
        </>
      )
    case 'hat_golden':
      return (
        <>
          <rect x="5"  y={hairY - 1} width="6" height="1" fill="#fbbf24" />
          <rect x="5"  y={hairY - 2} width="1" height="1" fill="#fbbf24" />
          <rect x="7"  y={hairY - 2} width="1" height="1" fill="#fbbf24" />
          <rect x="10" y={hairY - 2} width="1" height="1" fill="#fbbf24" />
        </>
      )
    case 'hat_wizard':
      return (
        <>
          <rect x="3" y={hairY - 1} width="10" height="1" fill="#4c1d95" />
          <rect x="5" y={hairY - 2} width="6"  height="1" fill="#5b21b6" />
          <rect x="6" y={hairY - 3} width="4"  height="1" fill="#6d28d9" />
          <rect x="7" y={hairY - 4} width="2"  height="1" fill="#7c3aed" />
          <rect x="7" y={hairY - 5} width="2"  height="1" fill="#8b5cf6" />
          <rect x="8" y={hairY - 6} width="1"  height="1" fill="#a78bfa" />
          <rect x="7" y={hairY - 3} width="1"  height="1" fill="#fbbf24" />
        </>
      )
    case 'hat_helmet':
      return (
        <>
          <rect x="3" y={hairY - 1} width="10" height="6" fill="#94a3b8" />
          <rect x="3" y={hairY - 1} width="10" height="1" fill="#e2e8f0" />
          <rect x="4" y={hairY + 4} width="8"  height="1" fill="#0f172a" />
          <rect x="3" y={hairY + 5} width="2"  height="1" fill="#64748b" />
          <rect x="11" y={hairY + 5} width="2" height="1" fill="#64748b" />
        </>
      )
    default:
      return null
  }
}

export default function PixelAvatar({ level = 1, animate = true, size = 128, equipment = {} }) {
  const baseStyle = level >= 10 ? AVATAR_LEVELS.master : level >= 5 ? AVATAR_LEVELS.evolved : AVATAR_LEVELS.default
  const showLevelCrown = level >= 10 && !equipment.hat
  const hairY = showLevelCrown || equipment.hat ? 2 : 1

  const equippedOutfit = equipment.outfit ? SHOP_ITEMS.find(i => i.id === equipment.outfit) : null
  const outfitColor = equippedOutfit ? equippedOutfit.color : baseStyle.outfit

  const hasCape = equipment.accessory === 'acc_cape'

  return (
    <div
      className={`relative pixelated ${animate ? 'animate-idle' : ''}`}
      style={{ width: size, height: size }}
    >
      {/* Emoji accessories positioned around avatar */}
      {equipment.accessory === 'acc_staff' && (
        <span style={{ position: 'absolute', right: -size * 0.18, top: '28%', fontSize: size * 0.28, zIndex: 1, lineHeight: 1 }}>🪄</span>
      )}
      {equipment.accessory === 'acc_shield' && (
        <span style={{ position: 'absolute', left: -size * 0.18, top: '52%', fontSize: size * 0.24, zIndex: 1, lineHeight: 1 }}>🛡️</span>
      )}
      {equipment.accessory === 'acc_dragon' && (
        <span style={{ position: 'absolute', right: -size * 0.25, bottom: -size * 0.05, fontSize: size * 0.26, zIndex: 1, lineHeight: 1 }}>🐉</span>
      )}

      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        overflow="visible"
        style={{ imageRendering: 'pixelated', display: 'block' }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Shadow */}
        <ellipse cx="8" cy="15.5" rx="4" ry="0.5" fill="rgba(0,0,0,0.3)" />

        {/* Cape (behind body, drawn first) */}
        {hasCape && (
          <rect x="2" y="8" width="12" height="7" fill="#f472b6bb" />
        )}

        {/* Hair */}
        <rect x="4" y={hairY} width="8" height="3" fill={baseStyle.hair} />

        {/* Head / skin */}
        <rect x="4" y="4" width="8" height="5" fill={baseStyle.skin} />

        {/* Eyes */}
        <rect x="5" y="5" width="2" height="2" fill="#1e293b" />
        <rect x="9" y="5" width="2" height="2" fill="#1e293b" />
        <rect x="6" y="5" width="1" height="1" fill="white" />
        <rect x="10" y="5" width="1" height="1" fill="white" />

        {/* Smile */}
        <rect x="6"  y="8" width="4" height="1" fill="#1e293b" />
        <rect x="5"  y="7" width="1" height="1" fill="#1e293b" />
        <rect x="10" y="7" width="1" height="1" fill="#1e293b" />

        {/* Body / outfit */}
        <rect x="3" y="9" width="10" height="5" fill={outfitColor} />

        {/* Arms */}
        <rect x="1"  y="9" width="2" height="4" fill={baseStyle.skin} />
        <rect x="13" y="9" width="2" height="4" fill={baseStyle.skin} />

        {/* Legs */}
        <rect x="4" y="14" width="3" height="2" fill="#1e293b" />
        <rect x="9" y="14" width="3" height="2" fill="#1e293b" />

        {/* Level crown when no hat equipped */}
        {showLevelCrown && (
          <>
            <rect x="5"  y="1" width="6" height="1" fill="#fbbf24" />
            <rect x="5"  y="0" width="1" height="1" fill="#fbbf24" />
            <rect x="7"  y="0" width="1" height="1" fill="#fbbf24" />
            <rect x="10" y="0" width="1" height="1" fill="#fbbf24" />
          </>
        )}

        {/* Equipped hat (rendered last = on top) */}
        <HatLayer hatId={equipment.hat} hairY={hairY} />

        {/* Level glow effects */}
        {level >= 10 && <rect x="2" y="2" width="12" height="12" fill="rgba(251,191,36,0.1)" />}
        {level >= 5 && level < 10 && <rect x="3" y="3" width="10" height="10" fill="rgba(167,139,250,0.08)" />}
      </svg>
    </div>
  )
}
