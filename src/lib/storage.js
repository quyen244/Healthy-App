const KEY = 'zenquest_data'

const DEFAULT_STATE = {
  profile: {
    name: 'Hero',
    totalXP: 0,
    level: 1,
    streak: 0,
    lastActive: null,
    avatarStyle: 'default',
    achievements: [],
    coins: 0,
    ownedItems: [],
    equippedItems: {},
  },
  breathingSessions: [],
  moodLogs: [],
  habits: {},
  customHabits: [],
  quests: {
    daily: [],
    weekly: null,
    lastReset: null,
  },
}

export const SHOP_ITEMS = [
  { id: 'hat_flower',   name: 'Flower Crown', icon: '🌸', type: 'hat',       price: 50,  color: '#fb7185', desc: 'Blooms with positivity' },
  { id: 'hat_golden',   name: 'Golden Crown', icon: '👑', type: 'hat',       price: 100, color: '#fbbf24', desc: 'For legendary heroes' },
  { id: 'hat_wizard',   name: 'Wizard Hat',   icon: '🎩', type: 'hat',       price: 120, color: '#7c3aed', desc: 'Ancient arcane wisdom' },
  { id: 'hat_helmet',   name: 'Knight Helm',  icon: '⛑️', type: 'hat',       price: 80,  color: '#94a3b8', desc: 'Forged in battle' },
  { id: 'outfit_knight',name: 'Knight Armor', icon: '⚔️', type: 'outfit',    price: 150, color: '#64748b', desc: 'Clad in steel' },
  { id: 'outfit_wizard',name: 'Wizard Robe',  icon: '🧙', type: 'outfit',    price: 130, color: '#7c3aed', desc: 'Enchanted by the stars' },
  { id: 'outfit_forest',name: 'Forest Cloak', icon: '🌿', type: 'outfit',    price: 100, color: '#4ade80', desc: 'One with nature' },
  { id: 'outfit_sunset',name: 'Sunset Robe',  icon: '🌅', type: 'outfit',    price: 110, color: '#fb923c', desc: 'Woven from twilight' },
  { id: 'acc_staff',    name: 'Magic Staff',  icon: '🪄', type: 'accessory', price: 80,  color: '#a78bfa', desc: 'Channels arcane energy' },
  { id: 'acc_shield',   name: 'Pixel Shield', icon: '🛡️', type: 'accessory', price: 70,  color: '#60a5fa', desc: 'Ward off negativity' },
  { id: 'acc_dragon',   name: 'Pet Dragon',   icon: '🐉', type: 'accessory', price: 200, color: '#4ade80', desc: 'An ancient companion' },
  { id: 'acc_cape',     name: 'Hero Cape',    icon: '🦸', type: 'accessory', price: 90,  color: '#f472b6', desc: 'For the true hero' },
]

export function loadData() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return structuredClone(DEFAULT_STATE)
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) }
  } catch {
    return structuredClone(DEFAULT_STATE)
  }
}

export function saveData(data) {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function updateProfile(patch) {
  const data = loadData()
  data.profile = { ...data.profile, ...patch }
  saveData(data)
  return data.profile
}

export function addXP(amount) {
  const data = loadData()
  data.profile.totalXP = (data.profile.totalXP || 0) + amount
  data.profile.level = Math.floor(data.profile.totalXP / 500) + 1
  saveData(data)
  return { totalXP: data.profile.totalXP, level: data.profile.level }
}

export function logBreathingSession(technique) {
  const data = loadData()
  data.breathingSessions.push({
    date: new Date().toISOString(),
    technique,
    xpEarned: 50,
  })
  saveData(data)
}

export function logMood(score, tags, note) {
  const data = loadData()
  data.moodLogs.push({
    date: new Date().toISOString(),
    score,
    tags,
    note,
  })
  saveData(data)
}

export function getTodayHabits() {
  const data = loadData()
  const today = todayKey()
  return data.habits[today] || { water: 0, sleep: 0, exercise: 0, screenFree: 0, gratitude: 0 }
}

export function updateHabit(habit, value) {
  const data = loadData()
  const today = todayKey()
  if (!data.habits[today]) {
    data.habits[today] = { water: 0, sleep: 0, exercise: 0, screenFree: 0, gratitude: 0 }
  }
  data.habits[today][habit] = value
  saveData(data)
}

export function getHabitHistory(days = 7) {
  const data = loadData()
  const result = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    result.push({ date: key, habits: data.habits[key] || null })
  }
  return result
}

export function getMoodHistory(days = 30) {
  const data = loadData()
  return data.moodLogs.slice(-days)
}

export function checkAndUpdateStreak() {
  const data = loadData()
  const today = todayKey()
  const last = data.profile.lastActive
  if (!last) {
    data.profile.streak = 1
    data.profile.lastActive = today
    saveData(data)
    return { streak: 1, isNew: true }
  }
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayKey = yesterday.toISOString().slice(0, 10)

  if (last === today) return { streak: data.profile.streak, isNew: false }
  if (last === yesterdayKey) {
    data.profile.streak = (data.profile.streak || 0) + 1
  } else {
    data.profile.streak = 1
  }
  data.profile.lastActive = today
  saveData(data)
  return { streak: data.profile.streak, isNew: true }
}

export function getCustomHabits() {
  const data = loadData()
  return data.customHabits || []
}

export function addCustomHabit(habit) {
  const data = loadData()
  if (!data.customHabits) data.customHabits = []
  const key = `custom_${Date.now()}`
  const newHabit = { key, ...habit }
  data.customHabits.push(newHabit)
  saveData(data)
  return newHabit
}

export function removeCustomHabit(key) {
  const data = loadData()
  data.customHabits = (data.customHabits || []).filter(h => h.key !== key)
  saveData(data)
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

export function getQuests() {
  const data = loadData()
  const today = todayKey()
  if (data.quests.lastReset !== today) {
    data.quests.daily = generateDailyQuests()
    data.quests.lastReset = today
    saveData(data)
  }
  return data.quests
}

export function completeQuest(questId) {
  const data = loadData()
  const quest = data.quests.daily.find(q => q.id === questId)
  if (quest && !quest.completed) {
    quest.completed = true
    quest.completedAt = new Date().toISOString()
    data.profile.totalXP = (data.profile.totalXP || 0) + quest.xp
    data.profile.level = Math.floor(data.profile.totalXP / 500) + 1
    saveData(data)
    return quest.xp
  }
  return 0
}

function generateDailyQuests() {
  const pool = [
    { id: 'q1', title: 'Take a Breath', desc: 'Complete one breathing session', xp: 50, icon: '🌬️', type: 'breathing', completed: false },
    { id: 'q2', title: 'Check In', desc: 'Log your mood today', xp: 20, icon: '💜', type: 'mood', completed: false },
    { id: 'q3', title: 'Hydration Hero', desc: 'Drink 8 glasses of water', xp: 30, icon: '💧', type: 'water', completed: false },
    { id: 'q4', title: 'Move It', desc: 'Log 30 minutes of exercise', xp: 40, icon: '⚡', type: 'exercise', completed: false },
    { id: 'q5', title: 'Digital Detox', desc: 'Take 60 min screen-free time', xp: 35, icon: '🌿', type: 'screenFree', completed: false },
    { id: 'q6', title: 'Grateful Heart', desc: 'Log 3 things you are grateful for', xp: 25, icon: '✨', type: 'gratitude', completed: false },
    { id: 'q7', title: 'Sleep Well', desc: 'Log 8 hours of sleep', xp: 30, icon: '🌙', type: 'sleep', completed: false },
  ]
  return pool.slice(0, 3)
}

// ─── Shop & Wardrobe ──────────────────────────────────────────────────────────

export function buyItem(itemId) {
  const item = SHOP_ITEMS.find(i => i.id === itemId)
  if (!item) return false
  const data = loadData()
  if ((data.profile.coins || 0) < item.price) return false
  if ((data.profile.ownedItems || []).includes(itemId)) return false
  data.profile.coins -= item.price
  data.profile.ownedItems = [...(data.profile.ownedItems || []), itemId]
  saveData(data)
  return true
}

export function equipItem(type, itemId) {
  const data = loadData()
  if (!data.profile.equippedItems) data.profile.equippedItems = {}
  if (itemId === null) {
    delete data.profile.equippedItems[type]
  } else {
    data.profile.equippedItems[type] = itemId
  }
  saveData(data)
}
