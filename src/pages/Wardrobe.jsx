import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { SHOP_ITEMS } from '../lib/storage'
import GlassCard from '../components/GlassCard'
import PixelAvatar from '../components/PixelAvatar'

const CATEGORIES = [
  { key: 'hat',       label: 'HATS',        icon: '🎩' },
  { key: 'outfit',    label: 'OUTFITS',      icon: '👕' },
  { key: 'accessory', label: 'ACCESSORIES',  icon: '⚔️' },
]

export default function Wardrobe() {
  const navigate = useNavigate()
  const { profile, coins, ownedItems, equippedItems, buyShopItem, equipCharacterItem } = useApp()
  const [tab, setTab] = useState('shop')
  const [buyFeedback, setBuyFeedback] = useState(null)

  const equipment = {
    hat:       equippedItems.hat       || null,
    outfit:    equippedItems.outfit    || null,
    accessory: equippedItems.accessory || null,
  }

  function handleBuy(item) {
    const success = buyShopItem(item.id)
    setBuyFeedback({ id: item.id, success })
    setTimeout(() => setBuyFeedback(null), 1500)
  }

  function handleEquipToggle(item) {
    const isEquipped = equippedItems[item.type] === item.id
    equipCharacterItem(item.type, isEquipped ? null : item.id)
  }

  const ownedByCategory = (type) => SHOP_ITEMS.filter(i => i.type === type && ownedItems.includes(i.id))

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1e1b4b88, #0f172a)' }}>

      {/* Header */}
      <div className="flex-shrink-0 flex items-center gap-3 px-3 pt-3 pb-2">
        <button onClick={() => navigate('/profile')}
          className="pixel-btn bg-white/10 text-white border-white/30 px-2 py-1 text-[11px]">
          ← BACK
        </button>
        <h1 className="pixel-text text-white text-[13px] flex-1 text-center">👗 WARDROBE</h1>
        <GlassCard className="px-3 py-1 flex items-center gap-1">
          <span className="text-sm">🪙</span>
          <span className="pixel-text text-yellow-300 text-[11px]">{coins}</span>
        </GlassCard>
      </div>

      {/* Character preview */}
      <div className="flex-shrink-0 py-3 flex flex-col items-center gap-2">
        <div style={{ padding: '8px 24px' }}>
          <PixelAvatar level={profile.level} animate size={96} equipment={equipment} />
        </div>
        <div className="flex gap-2">
          {CATEGORIES.map(cat => {
            const itemId = equippedItems[cat.key]
            const item = itemId ? SHOP_ITEMS.find(i => i.id === itemId) : null
            return (
              <GlassCard key={cat.key} className="px-2 py-1.5 text-center flex flex-col items-center gap-0.5" style={{ minWidth: 64 }}>
                <span className="text-lg">{item ? item.icon : '—'}</span>
                <p className="pixel-text text-white/40 text-[8px]">{cat.label}</p>
              </GlassCard>
            )
          })}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-shrink-0 flex px-3 gap-2 mb-2">
        {[['shop', '🛍️ SHOP'], ['inventory', '🎒 OWNED']].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            className={`pixel-btn flex-1 py-2 text-[10px] ${tab === key
              ? 'text-yellow-300 border-yellow-400/60'
              : 'text-white/50 bg-white/5 border-white/20'}`}
            style={tab === key ? { background: 'rgba(251,191,36,0.15)' } : {}}>
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-3 pb-3 flex flex-col gap-4">
        {tab === 'shop' ? (
          CATEGORIES.map(cat => {
            const items = SHOP_ITEMS.filter(i => i.type === cat.key)
            return (
              <div key={cat.key}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="pixel-text text-white/60 text-[10px]">{cat.icon} {cat.label}</span>
                  <div className="flex-1 h-px bg-white/20" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {items.map(item => {
                    const owned   = ownedItems.includes(item.id)
                    const equipped = equippedItems[item.type] === item.id
                    const canAfford = coins >= item.price
                    const fb = buyFeedback?.id === item.id

                    return (
                      <GlassCard key={item.id} className="p-3 flex flex-col gap-2"
                        style={equipped
                          ? { borderColor: item.color + '90', background: item.color + '18' }
                          : undefined}>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{item.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className="pixel-text text-white text-[9px] leading-tight">{item.name}</p>
                            <p className="text-white/50 font-sans text-[11px] mt-0.5 leading-tight">{item.desc}</p>
                          </div>
                        </div>

                        {owned ? (
                          <div className="flex items-center justify-between">
                            <span className="pixel-text text-green-400 text-[9px]">✓ OWNED</span>
                            {equipped && <span className="pixel-text text-yellow-300 text-[9px]">EQUIPPED</span>}
                          </div>
                        ) : (
                          <button
                            onClick={() => handleBuy(item)}
                            disabled={!canAfford}
                            className="pixel-btn w-full py-1.5 text-[10px] text-white disabled:opacity-40"
                            style={canAfford
                              ? { background: 'rgba(120,80,10,0.5)', borderColor: 'rgba(251,191,36,0.5)' }
                              : undefined}>
                            {fb
                              ? (fb.success ? '✓ BOUGHT!' : '✗ NO COINS')
                              : `🪙 ${item.price}`}
                          </button>
                        )}
                      </GlassCard>
                    )
                  })}
                </div>
              </div>
            )
          })
        ) : (
          ownedItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center flex-1 gap-3 py-12">
              <span className="text-5xl opacity-30">🎒</span>
              <p className="pixel-text text-white/40 text-[11px] text-center leading-loose">
                No items yet!<br />Visit the shop to buy some.
              </p>
            </div>
          ) : (
            CATEGORIES.map(cat => {
              const owned = ownedByCategory(cat.key)
              if (owned.length === 0) return null
              return (
                <div key={cat.key}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="pixel-text text-white/60 text-[10px]">{cat.icon} {cat.label}</span>
                    <div className="flex-1 h-px bg-white/20" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {owned.map(item => {
                      const equipped = equippedItems[item.type] === item.id
                      return (
                        <GlassCard key={item.id} className="p-3 flex flex-col gap-2"
                          style={equipped
                            ? { borderColor: item.color + '90', background: item.color + '18' }
                            : undefined}>
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{item.icon}</span>
                            <p className="pixel-text text-white text-[9px] leading-tight">{item.name}</p>
                          </div>
                          <button
                            onClick={() => handleEquipToggle(item)}
                            className="pixel-btn w-full py-1.5 text-[10px] text-white"
                            style={equipped
                              ? { background: 'rgba(239,68,68,0.3)', borderColor: 'rgba(252,165,165,0.5)' }
                              : { background: item.color + '33', borderColor: item.color + '70' }}>
                            {equipped ? 'UNEQUIP' : 'EQUIP'}
                          </button>
                        </GlassCard>
                      )
                    })}
                  </div>
                </div>
              )
            })
          )
        )}
      </div>
    </div>
  )
}
