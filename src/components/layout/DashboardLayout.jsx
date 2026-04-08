import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useNotif } from '../../store/NotifContext.jsx'
import { GiltRule } from '../ui/Primitives.jsx'

const NAV = [
  { to: '/app/dashboard', label: 'Overview',   icon: '▦' },
  { to: '/app/chat',      label: 'Live Chat',   icon: '◱', badge: '3' },
  { to: '/app/leads',     label: 'Leads',       icon: '◈', badge: '148' },
  { to: '/app/campaigns', label: 'Campaigns',   icon: '◎' },
]
const NAV2 = [
  { to: '/app/training',  label: 'AI Training', icon: '◆' },
  { to: '/app/analytics', label: 'Analytics',   icon: '◇' },
]
const NAV3 = [
  { to: '/app/settings',  label: 'Settings',    icon: '◉' },
]

export default function DashboardLayout() {
  const { pushNotif } = useNotif()
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex h-screen bg-ink-950 overflow-hidden">
      {/* ── Sidebar ── */}
      <aside className={`
        flex flex-col flex-shrink-0 h-full border-r border-white/4 bg-ink-900
        transition-all duration-300 ease-in-out
        ${collapsed ? 'w-14' : 'w-[200px]'}
      `}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/4">
          <div className="w-7 h-7 flex-shrink-0 border border-gilt-400/40 rounded-[2px] flex items-center justify-center">
            <span className="font-display text-gilt-400 text-sm font-medium leading-none">L</span>
          </div>
          {!collapsed && (
            <div>
              <p className="font-display text-sm font-medium tracking-wide text-stone-50 leading-none">LeadBot</p>
              <p className="text-[9px] tracking-widest text-gilt-400/60 uppercase mt-0.5">AI</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 flex flex-col gap-0.5 px-2 py-4 overflow-y-auto">
          {!collapsed && <p className="text-[8px] tracking-widest3 uppercase text-stone-400/25 px-2 mb-1">Workspace</p>}
          {NAV.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
            >
              <span className="text-sm w-4 flex-shrink-0 text-center">{item.icon}</span>
              {!collapsed && <span className="text-[11px] tracking-wide flex-1">{item.label}</span>}
              {!collapsed && item.badge && (
                <span className="text-[9px] bg-gilt-700/30 text-gilt-400 border border-gilt-600/20 px-1.5 py-0.5 rounded-[2px] font-medium tracking-wide">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}

          <div className="my-3 px-2"><div className="h-px bg-white/4" /></div>
          {!collapsed && <p className="text-[8px] tracking-widest3 uppercase text-stone-400/25 px-2 mb-1">Intelligence</p>}
          {NAV2.map(item => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
              <span className="text-sm w-4 flex-shrink-0 text-center">{item.icon}</span>
              {!collapsed && <span className="text-[11px] tracking-wide">{item.label}</span>}
            </NavLink>
          ))}

          <div className="mt-auto pt-3 border-t border-white/4">
            {NAV3.map(item => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
                <span className="text-sm w-4 flex-shrink-0 text-center">{item.icon}</span>
                {!collapsed && <span className="text-[11px] tracking-wide">{item.label}</span>}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* User */}
        <div className="border-t border-white/4 p-3">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 flex-shrink-0 rounded-[2px] bg-gilt-700/30 border border-gilt-600/20 flex items-center justify-center">
              <span className="text-[10px] font-medium text-gilt-400">AK</span>
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-stone-200 truncate">Arjun Kumar</p>
                <p className="text-[9px] text-stone-400/40 tracking-wide">Growth Plan</p>
              </div>
            )}
          </div>
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(c => !c)}
          className="border-t border-white/4 py-2 flex items-center justify-center text-stone-400/30 hover:text-stone-400/60 transition-colors text-xs"
        >
          {collapsed ? '›' : '‹'}
        </button>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center justify-between px-6 py-3 border-b border-white/4 bg-ink-900/50 backdrop-blur-sm flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="text-[10px] text-stone-400/30 tracking-widest uppercase">
              {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}
            </div>
            <div className="h-3 w-px bg-white/6" />
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-DEFAULT animate-pulse-slow" />
              <span className="text-[10px] text-stone-400/40 tracking-wide">All systems operational</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => pushNotif('🔔 You have 3 unread notifications', 'info')}
              className="relative w-7 h-7 flex items-center justify-center text-stone-400/40 hover:text-stone-400/80 transition-colors"
            >
              <span className="text-sm">◬</span>
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-crimson-DEFAULT" />
            </button>
            <div className="h-3 w-px bg-white/6" />
            <button
              onClick={() => navigate('/')}
              className="text-[10px] tracking-widest uppercase text-stone-400/30 hover:text-stone-400/60 transition-colors"
            >
              Exit
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-ink-950 relative">
          <div className="absolute inset-0 bg-grid-fine bg-grid-fine opacity-100 pointer-events-none" />
          <div className="relative z-10 p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
