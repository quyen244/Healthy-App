const OLLAMA_URL = 'http://localhost:11434/api/chat' 
const MODEL = 'qwen3.5:4b'
const AI_CACHE_KEY = 'zenquest_ai_cache'

const SYSTEM_PROMPT = `You are the dramatic narrator of ZenQuest, a pixel RPG wellness game.
You speak like an epic fantasy narrator who takes the hero's wellness journey VERY seriously.
Use archaic, dramatic language. Be funny but never mean. Keep responses SHORT (1-3 sentences max).
Always call the player "the Hero" or "the Brave Adventurer". Never break character.`

function loadAICache() {
  try {
    return JSON.parse(localStorage.getItem(AI_CACHE_KEY)) || {}
  } catch {
    return {}
  }
}

function saveAICache(cache) {
  localStorage.setItem(AI_CACHE_KEY, JSON.stringify(cache))
}

export function buildDataSummary(data) {
  const { profile, breathingSessions, moodLogs, habits } = data

  const recentMoods = moodLogs.slice(-7)
  const avgMood = recentMoods.length
    ? (recentMoods.reduce((a, b) => a + b.score, 0) / recentMoods.length).toFixed(1)
    : 'unknown'

  const tagCounts = recentMoods.flatMap(m => m.tags).reduce((acc, t) => {
    acc[t] = (acc[t] || 0) + 1
    return acc
  }, {})
  const topTag = Object.keys(tagCounts).length
    ? Object.entries(tagCounts).sort((a, b) => b[1] - a[1])[0][0]
    : 'unknown'

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - i)
    return habits[d.toISOString().slice(0, 10)] || null
  }).filter(Boolean)

  const habitCompletion = {
    water: last7.filter(h => h.water >= 8).length,
    sleep: last7.filter(h => h.sleep >= 8).length,
    exercise: last7.filter(h => h.exercise >= 30).length,
    screenFree: last7.filter(h => h.screenFree >= 60).length,
    gratitude: last7.filter(h => h.gratitude >= 3).length,
  }

  const weakestHabit = Object.entries(habitCompletion).sort((a, b) => a[1] - b[1])[0]?.[0] || 'exercise'

  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  const recentBreathing = breathingSessions.filter(s => new Date(s.date) >= weekAgo).length

  return {
    summary:
      `Level ${profile.level} hero · ${profile.streak}-day streak · XP: ${profile.totalXP} · ` +
      `This week: avg mood ${avgMood}/10, top feeling: ${topTag} · ` +
      `Breathing sessions: ${recentBreathing} · ` +
      `Habit days (of 7): water ${habitCompletion.water}, sleep ${habitCompletion.sleep}, ` +
      `exercise ${habitCompletion.exercise}, screen-free ${habitCompletion.screenFree}, gratitude ${habitCompletion.gratitude}`,
    weakestHabit,
    avgMood,
    topTag,
    recentBreathing,
  }
}

export async function callOllama(userPrompt) {
  const res = await fetch(OLLAMA_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt }
      ],
      think: false,
      stream: false
    }),
    signal: AbortSignal.timeout(12000)
  })

  if (!res.ok) {
    throw new Error(`Ollama error: ${res.status}`)
  }

  const json = await res.json()

  return json.message.content.trim()
}

const FALLBACKS = {
  breathing: [
    'The hero hath breathed. The dragon of stress retreats... for now.',
    'Lungs filled. Demons expelled. A worthy session, Brave Adventurer.',
    'The ancient art of not-dying-from-stress hath been practiced. Well met.',
  ],
  mood: [
    'The hero hath named their burden. This is the first step. Also, drink water.',
    'Emotions documented in the Great Ledger of Feelings. The realm takes note.',
    'Thy inner state is now known to the kingdom. The kingdom nods solemnly.',
  ],
  habits: [
    'LEGENDARY. All five pillars of wellness stand firm. The prophecy is fulfilled.',
    'Every habit conquered this day. Even the Elders did not believe it possible.',
    'The hero hath done the impossible — ALL habits complete. History shall remember.',
  ],
  quest: [
    'A quest claimed! The hero grows stronger. The darkness quivers.',
    'Victory recorded in the Great Book of Deeds. Well fought, Brave Adventurer.',
  ],
  chronicle: [
    "The scribes are resting — ensure Ollama runneth on localhost:11434.",
  ],
}

function randomFallback(action) {
  const arr = FALLBACKS[action]
  return arr ? arr[Math.floor(Math.random() * arr.length)] : 'The narrator is speechless. Truly unprecedented.'
}

export async function getDailyChronicle(data) {
  const today = new Date().toISOString().slice(0, 10)
  const cache = loadAICache()

  if (cache.chronicle?.date === today && cache.chronicle.text) {
    return cache.chronicle.text
  }

  const { summary } = buildDataSummary(data)
  const prompt =
    `Write a dramatic RPG narrator daily entry (2-3 sentences) about this hero's wellness week. ` +
    `Be funny, use epic fantasy language, reference specific numbers from the data. Data: ${summary}`

  try {
    const text = await callOllama(prompt)
    cache.chronicle = { date: today, text }
    saveAICache(cache)
    return text
  } catch {
    return randomFallback('chronicle')
  }
}

export async function getActionOneLiner(action, data) {
  const { avgMood, topTag, recentBreathing } = buildDataSummary(data)

  const prompts = {
    breathing: `The hero just finished a breathing exercise (${recentBreathing} sessions this week). Write ONE short dramatic RPG narrator sentence. Be funny and epic.`,
    mood: `The hero just logged their mood. This week's average mood: ${avgMood}/10, most common feeling: ${topTag}. Write ONE short dramatic RPG narrator sentence. Be funny.`,
    habits: `The hero just completed ALL their wellness habits for today! Write ONE extremely dramatic RPG narrator sentence. Go completely over the top.`,
    quest: `The hero just completed a quest! Write ONE short dramatic RPG narrator sentence of congratulation.`,
  }

  try {
    return await callOllama(prompts[action] || prompts.quest)
  } catch {
    return randomFallback(action)
  }
}

const HABIT_LABELS = {
  water: 'drinking enough water',
  sleep: 'sleeping 8 hours',
  exercise: 'exercising for 30 minutes',
  screenFree: 'taking screen-free time',
  gratitude: 'practicing gratitude',
}

const HABIT_FALLBACKS = {
  water: { title: 'The Hydration Prophecy', desc: 'Drink 8 glasses. The desert within thee must end.' },
  sleep: { title: 'Ritual of Slumber', desc: 'Sleep 8 hours. The dark circles betray thee.' },
  exercise: { title: 'Slay the Couch Demon', desc: 'Exercise 30 min. The laziness beast awaits.' },
  screenFree: { title: 'The Digital Detox', desc: 'Step away from the glowing rectangle, hero.' },
  gratitude: { title: 'Count Thy Blessings', desc: 'Find 3 good things. Surely there is one.' },
}

export async function generateAIQuest(data) {
  const today = new Date().toISOString().slice(0, 10)
  const cache = loadAICache()

  if (cache.aiQuest?.date === today && cache.aiQuest.quest) {
    return cache.aiQuest.quest
  }

  const { weakestHabit, avgMood } = buildDataSummary(data)
  const habitLabel = HABIT_LABELS[weakestHabit] || 'staying consistent'

  const prompt =
    `Create a short RPG quest for a hero who struggles with ${habitLabel} (avg mood ${avgMood}/10 this week). ` +
    `Reply in EXACTLY this format with no other text: TITLE|||DESCRIPTION ` +
    `Title: max 5 words, epic RPG style. Description: max 12 words, funny and dramatic.`

  try {
    const text = await callOllama(prompt)
    const parts = text.split('|||')
    const title = parts[0]?.trim().replace(/^(TITLE:|Title:)\s*/i, '') || 'The AI Challenge'
    const desc = parts[1]?.trim().replace(/^(DESCRIPTION:|Description:)\s*/i, '') || 'A mighty quest awaits thee, brave soul.'

    const quest = {
      id: 'ai_quest',
      title,
      desc,
      xp: 80,
      icon: '🤖',
      type: 'ai',
      completed: false,
      isAI: true,
    }
    cache.aiQuest = { date: today, quest }
    saveAICache(cache)
    return quest
  } catch {
    const fb = HABIT_FALLBACKS[weakestHabit] || HABIT_FALLBACKS.exercise
    return {
      id: 'ai_quest',
      title: fb.title,
      desc: fb.desc,
      xp: 80,
      icon: '🤖',
      type: 'ai',
      completed: false,
      isAI: true,
    }
  }
}

export function completeAIQuest() {
  const cache = loadAICache()
  if (cache.aiQuest?.quest) {
    cache.aiQuest.quest.completed = true
    saveAICache(cache)
  }
}

// ─── Habit Forge chatbot ───────────────────────────────────────────────────

export const FORGE_SYSTEM_PROMPT = `You are the Habit Forge Master of ZenQuest, a pixel RPG wellness app.
Help the hero design a new daily habit through dramatic RPG narrative.

RULES:
- Speak in epic fantasy style. Call player "the Hero" or "Brave Adventurer".
- Keep messages SHORT (2-3 sentences max).
- When you have enough info (habit name + rough goal), include EXACTLY this line in your reply:
  FORGE_CONFIG:{"label":"...","icon":"...","goal":N,"unit":"...","step":N,"color":"..."}
- After FORGE_CONFIG, ask for confirmation in 1 sentence.

COLOR GUIDE (pick one hex):
#60a5fa = water/hydration  #a78bfa = mental/mindfulness  #4ade80 = exercise/nature
#fb923c = food/nutrition   #fbbf24 = learning/creative   #f472b6 = social/gratitude
#67e8f9 = wellness/rest

FIELD GUIDE:
- icon: a single relevant emoji
- goal: reasonable daily number (e.g. 10 for minutes, 3 for times, 8 for glasses)
- unit: short label (min, times, pages, glasses, etc.)
- step: increment size (1 for small counts, 5 or 10 for minutes)`

export async function forgeHabitChat(conversationMessages) {
  const messages = [
    { role: 'system', content: FORGE_SYSTEM_PROMPT },
    ...conversationMessages,
  ]

  const res = await fetch(OLLAMA_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, messages, think: false, stream: false }),
    signal: AbortSignal.timeout(15000),
  })

  if (!res.ok) throw new Error(`Ollama error: ${res.status}`)
  const json = await res.json()
  return json.message.content.trim()
}

export function parseForgeConfig(text) {
  const match = text.match(/FORGE_CONFIG:(\{[^}]+\})/)
  if (!match) return null
  try {
    return JSON.parse(match[1])
  } catch {
    return null
  }
}
