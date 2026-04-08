import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { GiltRule, Btn, Input } from '../components/ui/Primitives.jsx'

export default function AuthPage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [tab, setTab] = useState(params.get('tab') === 'signup' ? 'signup' : 'login')

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/app')
  }

  return (
    <div className="min-h-screen bg-ink-950 flex">
      {/* Left panel — abstract */}
      <div className="hidden lg:flex flex-col w-1/2 relative border-r border-white/4 overflow-hidden">
        <div className="absolute inset-0 bg-grid-fine bg-grid-fine" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 60% at 30% 50%, rgba(200,169,110,0.06) 0%, transparent 70%)' }} />

        {/* Geometric lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="#C8A96E" strokeWidth="0.5" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="#C8A96E" strokeWidth="0.3" />
          <circle cx="50%" cy="50%" r="200" fill="none" stroke="#C8A96E" strokeWidth="0.5" />
          <circle cx="50%" cy="50%" r="320" fill="none" stroke="#C8A96E" strokeWidth="0.3" />
        </svg>

        <div className="relative z-10 flex flex-col h-full p-12">
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-7 h-7 border border-gilt-400/40 rounded-[2px] flex items-center justify-center">
              <span className="font-display text-gilt-400 text-sm font-medium">L</span>
            </div>
            <span className="font-display text-base font-medium text-stone-50">
              LeadBot <span className="text-gilt-400">AI</span>
            </span>
          </div>

          {/* Center quote */}
          <div className="flex-1 flex flex-col justify-center max-w-xs">
            <p className="font-display text-4xl font-light italic text-stone-50/80 leading-tight tracking-tight mb-6">
              "The best salespeople never sleep. Now yours don't have to."
            </p>
            <div className="gilt-rule mb-4 w-16" />
            <p className="text-[10px] tracking-widest uppercase text-stone-400/30">
              Trusted by 12,000+ businesses
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 border-t border-white/4 pt-8">
            {[['94%', 'Open rate'], ['12×', 'ROI'], ['< 8m', 'Setup']].map(([v, l]) => (
              <div key={l}>
                <p className="font-display text-2xl font-light text-gilt-400">{v}</p>
                <p className="text-[9px] tracking-widest uppercase text-stone-400/30 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 relative">
        <div className="absolute inset-0 bg-grid-fine bg-grid-fine opacity-50" />
        <div className="relative z-10 w-full max-w-sm">

          {/* Tab switch */}
          <div className="flex gap-0 mb-10 border border-white/6 rounded-[2px] overflow-hidden">
            {['login', 'signup'].map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2.5 text-[10px] tracking-widest3 uppercase font-medium transition-all ${
                  tab === t
                    ? 'bg-gilt-700/20 text-gilt-400 border-r border-gilt-600/20'
                    : 'text-stone-400/30 hover:text-stone-400/60'
                }`}
              >
                {t === 'login' ? 'Sign in' : 'Create account'}
              </button>
            ))}
          </div>

          <h2 className="font-display text-3xl font-light text-stone-50 tracking-tight mb-1">
            {tab === 'login' ? 'Welcome back.' : 'Start for free.'}
          </h2>
          <p className="text-[11px] text-stone-400/35 font-light tracking-wide mb-8">
            {tab === 'login' ? 'Sign in to your workspace.' : '14-day trial. No credit card.'}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {tab === 'signup' && (
              <div>
                <label className="text-[9px] tracking-widest2 uppercase text-stone-400/35 mb-1.5 block font-medium">Full Name</label>
                <Input placeholder="Arjun Kumar" />
              </div>
            )}
            <div>
              <label className="text-[9px] tracking-widest2 uppercase text-stone-400/35 mb-1.5 block font-medium">Email</label>
              <Input type="email" placeholder="you@company.com" />
            </div>
            <div>
              <label className="text-[9px] tracking-widest2 uppercase text-stone-400/35 mb-1.5 block font-medium">Password</label>
              <Input type="password" placeholder="••••••••••••" />
            </div>

            <div className="gilt-rule mt-2" />

            <button type="submit" className="btn-gilt w-full py-3 rounded-[2px] text-[11px] tracking-widest uppercase mt-2">
              {tab === 'login' ? 'Sign in to workspace' : 'Create free account'}
            </button>
          </form>

          <p className="text-center text-[11px] text-stone-400/25 mt-6 font-light">
            {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => setTab(tab === 'login' ? 'signup' : 'login')}
              className="text-gilt-400/60 hover:text-gilt-400 transition-colors underline underline-offset-2"
            >
              {tab === 'login' ? 'Create one free' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
