import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import {
  loadData, saveData, checkAndUpdateStreak, getQuests,
  addCustomHabit as storageAddCustomHabit,
  removeCustomHabit as storageRemoveCustomHabit,
  buyItem as storageBuyItem,
  equipItem as storageEquipItem,
} from '../lib/storage'
import { getActionOneLiner } from '../lib/ai'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [data, setData] = useState(() => loadData())
  const [xpAnimation, setXpAnimation] = useState(null)
  const [narratorMessage, setNarratorMessage] = useState(null)
  const [narratorLoading, setNarratorLoading] = useState(false)

  useEffect(() => {
    const { isNew } = checkAndUpdateStreak()
    if (isNew) refresh()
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
    current.profile.coins = (current.profile.coins || 0) + Math.floor(amount / 5)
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

  const buyShopItem = useCallback((itemId) => {
    const success = storageBuyItem(itemId)
    if (success) refresh()
    return success
  }, [refresh])

  const equipCharacterItem = useCallback((type, itemId) => {
    storageEquipItem(type, itemId)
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
      coins: data.profile.coins || 0,
      ownedItems: data.profile.ownedItems || [],
      equippedItems: data.profile.equippedItems || {},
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
      buyShopItem,
      equipCharacterItem,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
