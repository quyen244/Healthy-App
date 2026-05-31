import {
  callOllama,
  getActionOneLiner,
  getDailyChronicle,
  generateAIQuest,
} from '../lib/ai.js'

// Mock localStorage cho Node.js
global.localStorage = {
  getItem() {
    return null
  },
  setItem() {},
}

// Dữ liệu mẫu
const data = {
  profile: {
    level: 5,
    streak: 12,
    totalXP: 850,
  },
  moodLogs: [
    {
      score: 8,
      tags: ['happy'],
    },
    {
      score: 7,
      tags: ['focused'],
    },
  ],
  breathingSessions: [
    {
      date: new Date().toISOString(),
    },
  ],
  habits: {},
}

/* ------------------------------------------------------------------
 * TEST 1: Kiểm tra kết nối Ollama trực tiếp
 * ------------------------------------------------------------------ */
try {
  console.log('\n=== TEST callOllama ===')

  const result = await callOllama('Say hello to the Hero.')

  console.log(result)
} catch (err) {
  console.error('callOllama FAILED')
  console.error(err)
}

/* ------------------------------------------------------------------
 * TEST 2: Sinh câu narrator cho một hành động
 * ------------------------------------------------------------------ */
try {
  console.log('\n=== TEST getActionOneLiner ===')

  const result = await getActionOneLiner('quest', data)

  console.log(result)
} catch (err) {
  console.error('getActionOneLiner FAILED')
  console.error(err)
}

/* ------------------------------------------------------------------
 * TEST 3: Sinh nhật ký hằng ngày (Daily Chronicle)
 * ------------------------------------------------------------------ */
try {
  console.log('\n=== TEST getDailyChronicle ===')

  const result = await getDailyChronicle(data)

  console.log(result)
} catch (err) {
  console.error('getDailyChronicle FAILED')
  console.error(err)
}

/* ------------------------------------------------------------------
 * TEST 4: Sinh AI Quest dựa trên dữ liệu người dùng
 * ------------------------------------------------------------------ */
try {
  console.log('\n=== TEST generateAIQuest ===')

  const result = await generateAIQuest(data)

  console.log(result)
} catch (err) {
  console.error('generateAIQuest FAILED')
  console.error(err)
}