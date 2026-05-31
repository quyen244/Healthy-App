import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import XPReward from './components/XPReward'
import NarratorToast from './components/NarratorToast'
import { useApp } from './context/AppContext'

import Home from './pages/Home'
import Breathe from './pages/Breathe'
import Mood from './pages/Mood'
import Quests from './pages/Quests'
import Habits from './pages/Habits'
import Profile from './pages/Profile'
import HabitForge from './pages/HabitForge'
import Wardrobe from './pages/Wardrobe'

function AppInner() {
  const { xpAnimation, clearXPAnimation } = useApp()
  return (
    <>
      {xpAnimation && <XPReward amount={xpAnimation} onDone={clearXPAnimation} />}
      <NarratorToast />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/breathe" element={<Breathe />} />
          <Route path="/mood" element={<Mood />} />
          <Route path="/quests" element={<Quests />} />
          <Route path="/habits" element={<Habits />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/habit-forge" element={<HabitForge />} />
          <Route path="/wardrobe" element={<Wardrobe />} />
        </Routes>
      </Layout>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppInner />
      </AppProvider>
    </BrowserRouter>
  )
}
