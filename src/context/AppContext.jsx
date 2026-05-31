import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { loadData, saveData, checkAndUpdateStreak, getQuests, addCustomHabit as storageAddCustomHabit, removeCustomHabit as storageRemoveCustomHabit } from '../lib/storage'
import { getActionOneLiner } from '../lib/ai'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [data, setData] = useState(() => loadData())
  const [xpAnimation, setXpAnimation] = useState(null)
  const [narratorMessage, setNarratorMessage] = useState(null)
  const [narratorLoading, setNarratorLoading] = useState(false)

  useEffect(() => {
    const { streak, isNew } = checkAndUpdateStreak()
    if (isNew) {
      refresh()
    }
    getQuests()
    refresh()
  }, [])

  const refresh = useCallback(() => {
    setData(loadData())
  }, [])

  const awardXP = useCallback((amount) => {
    const current = loadData()
    current.profile.totalXP = (current.profile.totalXP || 0) + amount
    current.profile.level = Math.floor(current.profile.totalXP / 500) + 1
    saveData(current)
    setXpAnimation(amount)
    refresh()
  }, [refresh])

  const clearXPAnimation = useCallback(() => setXpAnimation(null), [])

  const triggerNarrator = useCallback(async (action) => {
    setNarratorLoading(true)
    setNarratorMessage(null)
    try {
      const currentData = loadData()
      const text = await getActionOneLiner(action, currentData)
      setNarratorMessage(text)
    } catch {
      setNarratorMessage(null)
    } finally {
      setNarratorLoading(false)
    }
  }, [])

  const clearNarrator = useCallback(() => {
    setNarratorMessage(null)
    setNarratorLoading(false)
  }, [])

  const addCustomHabit = useCallback((habit) => {
    storageAddCustomHabit(habit)
    refresh()
  }, [refresh])

  const removeCustomHabit = useCallback((key) => {
    storageRemoveCustomHabit(key)
    refresh()
  }, [refresh])

  return (
    <AppContext.Provider value={{
      profile: data.profile,
      breathingSessions: data.breathingSessions,
      moodLogs: data.moodLogs,
      habits: data.habits,
      customHabits: data.customHabits || [],
      quests: data.quests,
      refresh,
      awardXP,
      xpAnimation,
      clearXPAnimation,
      narratorMessage,
      narratorLoading,
      triggerNarrator,
      clearNarrator,
      addCustomHabit,
      removeCustomHabit,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
