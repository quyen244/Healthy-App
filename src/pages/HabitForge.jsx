import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { forgeHabitChat, parseForgeConfig } from '../lib/ai'
import GlassCard from '../components/GlassCard'
import AIDots from '../components/AIDots'

const GREETING = "Hail, Brave Adventurer! The Habit Forge blazes with potential. What new discipline dost thou wish to forge into thine daily quest? Describe thy desired habit!"

function ChatBubble({ role, content, pendingHabit, onConfirm, onReject }) {
  const isAI = role === 'ai'
  const displayText = content.replace(/FORGE_CONFIG:\{[^}]+\}/g, '').trim()

  return (
    <div className={`flex flex-col gap-2 ${isAI ? 'items-start' : 'items-end'}`}>
      <div className={`max-w-[85%] ${isAI ? '' : ''}`}>
        {isAI && (
          <p className="pixel-text text-yellow-400 text-[8px] mb-1 ml-1">⚒️ FORGE MASTER</p>
        )}
        <GlassCard
          className="p-3"
          style={isAI
            ? { background: 'rgba(120, 80, 10, 0.4)', borderColor: 'rgba(251,191,36,0.3)' }
            : { background: 'rgba(109, 40, 217, 0.4)', borderColor: 'rgba(167,139,250,0.4)' }
          }
        >
          <p className="text-white/90 text-[13px] font-sans leading-relaxed">{displayText}</p>
        </GlassCard>
      </div>

      {pendingHabit && (
        <div className="w-full max-w-[85%]">
          <HabitPreview habit={pendingHabit} />
          <div className="flex gap-2 mt-2">
            <button
              onClick={onConfirm}
              className="pixel-btn flex-1 py-2 text-[11px] text-white"
              style={{ background: 'rgba(34,197,94,0.5)', borderColor: 'rgba(74,222,128,0.7)' }}
            >
              ⚒️ FORGE IT!
            </button>
            <button
              onClick={onReject}
              className="pixel-btn px-3 py-2 text-[11px] bg-white/10 text-white border-white/30"
            >
              CHANGE
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function HabitPreview({ habit }) {
  return (
    <GlassCard
      className="p-3"
      style={{ background: 'rgba(8,145,178,0.15)', borderColor: `${habit.color}66` }}
    >
      <p className="pixel-text text-cyan-300 text-[9px] mb-2">⚒️ HABIT PREVIEW</p>
      <div className="flex items-center gap-3">
        <span className="text-3xl">{habit.icon}</span>
        <div>
          <p className="pixel-text text-white text-[12px]">{habit.label?.toUpperCase()}</p>
          <p className="font-sans text-[13px] mt-0.5" style={{ color: habit.color }}>
            Goal: {habit.goal} {habit.unit} / day
          </p>
        </div>
        <div
          className="ml-auto w-4 h-8 pixelated"
          style={{ background: habit.color, boxShadow: `0 0 8px ${habit.color}88` }}
        />
      </div>
    </GlassCard>
  )
}

export default function HabitForge() {
  const navigate = useNavigate()
  const { addCustomHabit } = useApp()
  const [messages, setMessages] = useState([{ role: 'ai', content: GREETING }])
  const [ollamaHistory, setOllamaHistory] = useState([{ role: 'assistant', content: GREETING }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [pendingHabit, setPendingHabit] = useState(null)
  const [lastAIIndex, setLastAIIndex] = useState(0)
  const [forged, setForged] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  async function handleSend() {
    const text = input.trim()
    if (!text || loading) return
    setInput('')
    setPendingHabit(null)

    const newOllamaHistory = [...ollamaHistory, { role: 'user', content: text }]
    setOllamaHistory(newOllamaHistory)
    setMessages(prev => [...prev, { role: 'user', content: text }])
    setLoading(true)

    try {
      const reply = await forgeHabitChat(newOllamaHistory)
      const config = parseForgeConfig(reply)
      if (config) setPendingHabit(config)

      const updatedHistory = [...newOllamaHistory, { role: 'assistant', content: reply }]
      setOllamaHistory(updatedHistory)
      setMessages(prev => {
        const next = [...prev, { role: 'ai', content: reply }]
        setLastAIIndex(next.length - 1)
        return next
      })
    } catch {
      const errMsg = "The forge fires have dimmed! Ensure Ollama runneth on localhost:11434. Try again, brave soul."
      setMessages(prev => [...prev, { role: 'ai', content: errMsg }])
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  function handleConfirm() {
    if (!pendingHabit) return
    addCustomHabit(pendingHabit)
    setForged(true)
    setTimeout(() => navigate('/habits'), 2200)
  }

  function handleReject() {
    setPendingHabit(null)
    const refineMsg = "The Hero hesitates! Fear not — the forge is patient. What wouldst thou change about this habit?"
    setMessages(prev => [...prev, { role: 'ai', content: refineMsg }])
    setOllamaHistory(prev => [...prev, { role: 'assistant', content: refineMsg }])
  }

  if (forged) {
    return (
      <div className="relative w-full h-full flex flex-col items-center justify-center gap-4"
        style={{ background: 'linear-gradient(135deg, #78350f88, #0f172a)' }}>
        <div className="animate-quest-complete text-center px-4">
          <p className="pixel-text text-green-400 text-[18px]">HABIT FORGED!</p>
          <p className="pixel-text text-yellow-300 text-[12px] mt-3">
            {pendingHabit?.icon} {pendingHabit?.label}
          </p>
          <p className="text-white/60 font-sans text-[14px] mt-2">Added to thy habit tracker</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className="relative w-full h-full flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #78350f88, #0f172a)' }}
    >
      {/* Header */}
      <div className="flex-shrink-0 flex items-center gap-3 px-3 pt-3 pb-2">
        <button
          onClick={() => navigate('/habits')}
          className="pixel-btn bg-white/10 text-white border-white/30 px-2 py-1 text-[11px]"
        >
          ← BACK
        </button>
        <h1 className="pixel-text text-white text-[14px] flex-1 text-center">⚒️ HABIT FORGE</h1>
        <div style={{ width: 60 }} />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-2 flex flex-col gap-3">
        {messages.map((msg, i) => (
          <ChatBubble
            key={i}
            role={msg.role}
            content={msg.content}
            pendingHabit={i === lastAIIndex && pendingHabit ? pendingHabit : null}
            onConfirm={handleConfirm}
            onReject={handleReject}
          />
        ))}

        {loading && (
          <div className="flex items-start gap-2">
            <GlassCard
              className="p-3"
              style={{ background: 'rgba(120, 80, 10, 0.4)', borderColor: 'rgba(251,191,36,0.3)' }}
            >
              <AIDots color="#fbbf24" />
            </GlassCard>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 px-3 pb-3 pt-2 border-t border-white/10">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Describe thy desired habit..."
            disabled={loading}
            className="flex-1 bg-white/10 border-2 border-white/20 text-white px-3 py-2 text-[14px] font-sans outline-none focus:border-yellow-400/60 disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="pixel-btn px-3 py-2 text-[12px] text-white disabled:opacity-40"
            style={{ background: 'rgba(120,80,10,0.6)', borderColor: 'rgba(251,191,36,0.6)' }}
          >
            SEND
          </button>
        </div>
      </div>
    </div>
  )
}
