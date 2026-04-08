import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import LandingPage from './pages/LandingPage.jsx'
import DashboardLayout from './components/layout/DashboardLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Leads from './pages/Leads.jsx'
import Chat from './pages/Chat.jsx'
import Campaigns from './pages/Campaigns.jsx'
import AITraining from './pages/AITraining.jsx'
import Analytics from './pages/Analytics.jsx'
import Settings from './pages/Settings.jsx'
import AuthPage from './pages/AuthPage.jsx'
import NotifContext from './store/NotifContext.jsx'
import NotifToast from './components/ui/NotifToast.jsx'

export default function App() {
  const [notifs, setNotifs] = useState([])

  const pushNotif = (msg, type = 'info') => {
    const id = Date.now()
    setNotifs(n => [...n, { id, msg, type }])
    setTimeout(() => setNotifs(n => n.filter(x => x.id !== id)), 4000)
  }

  return (
    <NotifContext.Provider value={{ pushNotif }}>
      {/* Film grain overlay — one fixed layer on the whole app */}
      <div className="grain pointer-events-none fixed inset-0 z-[9998]" />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="leads"     element={<Leads />} />
          <Route path="chat"      element={<Chat />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="training"  element={<AITraining />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings"  element={<Settings />} />
        </Route>
      </Routes>

      <div className="fixed top-4 right-4 z-[9997] flex flex-col gap-2 pointer-events-none">
        {notifs.map(n => <NotifToast key={n.id} notif={n} />)}
      </div>
    </NotifContext.Provider>
  )
}
