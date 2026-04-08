import { useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { GiltRule } from '../components/ui/Primitives.jsx'

function useParallax() {
  const ref = useRef(null)
  useEffect(() => {
    let frame
    const onScroll = () => {
      frame = requestAnimationFrame(() => {
        if (!ref.current) return
        const el = ref.current
        const y = window.scrollY
        el.style.transform = `translateY(${y * 0.35}px)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame) }
  }, [])
  return ref
}

const FEATURES = [
  { n: '01', title: 'Lead Qualification', desc: 'GPT-4 scores and routes every conversation in real time. Hot leads surface instantly. Cold ones get nurtured on schedule.' },
  { n: '02', title: 'WhatsApp Automation', desc: 'Send personalised follow-ups via Meta Cloud API. Multi-step flows. Conditional logic. Human-level tone, machine-level scale.' },
  { n: '03', title: 'Mini CRM', desc: 'Every lead, note, and touchpoint in one view. Tag, filter, export. No separate tool required.' },
  { n: '04', title: 'Campaign Builder', desc: 'Design message flows with a visual editor. Schedule follow-ups. A/B test copy. Ship in minutes.' },
  { n: '05', title: 'AI Training Panel', desc: 'Upload FAQs, SOPs, and brand voice documents. The bot learns to sound exactly like your best rep.' },
  { n: '06', title: 'Real-Time Analytics', desc: 'Conversion funnels, open rates, response times. Every metric that matters on one dashboard.' },
]

const STATS = [
  { v: '2.4M+', l: 'Leads processed' },
  { v: '94%',   l: 'Avg. open rate' },
  { v: '12×',   l: 'Avg. ROI' },
  { v: '< 8m',  l: 'Setup time' },
]

const PRICING = [
  {
    name: 'Starter', price: '₹1,999', period: '/month',
    features: ['500 conversations/mo', '1 WhatsApp number', 'Basic AI qualification', '250 CRM contacts', 'Email support'],
    cta: 'Begin',
  },
  {
    name: 'Growth', price: '₹5,999', period: '/month', featured: true,
    features: ['Unlimited conversations', '3 WhatsApp numbers', 'GPT-4 + custom training', 'Unlimited CRM', 'Campaign builder', 'Analytics & CSV export', 'Priority support'],
    cta: 'Start free trial',
  },
  {
    name: 'Enterprise', price: 'Custom', period: 'Contact sales',
    features: ['White-label solution', 'Unlimited everything', 'Dedicated AI model', 'Custom integrations', 'SLA guarantee', 'Dedicated account manager'],
    cta: 'Talk to sales',
  },
]

export default function LandingPage() {
  const navigate = useNavigate()
  const parallaxRef = useParallax()
  const [activeFeature, setActiveFeature] = useState(0)

  return (
    <div className="bg-ink-950 text-stone-50 min-h-screen overflow-x-hidden">
      {/* ── Top navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 border-b border-white/4 bg-ink-950/80 backdrop-blur-lg">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border border-gilt-400/40 rounded-[2px] flex items-center justify-center">
            <span className="font-display text-gilt-400 text-xs font-medium">L</span>
          </div>
          <span className="font-display text-base font-medium tracking-wide">
            LeadBot <span className="text-gilt-400">AI</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Pricing', 'Docs', 'Blog'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/auth')} className="nav-link">Sign in</button>
          <button
            onClick={() => navigate('/auth?tab=signup')}
            className="btn-gilt px-5 py-2 rounded-[2px] text-[11px] tracking-widest uppercase"
          >
            Start free trial
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
        {/* Background geometry */}
        <div ref={parallaxRef} className="absolute inset-0 pointer-events-none will-change-transform">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%)' }} />
          <div className="absolute top-1/3 left-1/4 w-px h-64 bg-gradient-to-b from-transparent via-gilt-400/15 to-transparent" />
          <div className="absolute top-1/3 right-1/4 w-px h-64 bg-gradient-to-b from-transparent via-gilt-400/10 to-transparent" />
          {/* Floating geometric accents */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[1px] h-[200px] bg-gradient-to-b from-gilt-400/20 to-transparent" />
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-grid-fine bg-grid-fine opacity-100 pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 mb-10 px-4 py-2 border border-gilt-600/20 rounded-[2px]">
            <span className="w-1 h-1 rounded-full bg-gilt-400 animate-pulse-slow" />
            <span className="text-[9px] tracking-widest3 uppercase text-gilt-400/70 font-medium">
              WhatsApp AI · GPT-4 Powered · Meta Cloud API
            </span>
          </div>

          {/* Headline — pure editorial typography */}
          <h1 className="font-display font-light text-[clamp(52px,8vw,100px)] leading-[0.95] tracking-[-0.02em] mb-6">
            <span className="block text-stone-50">Generate &amp;</span>
            <span className="block italic text-gilt-400">Nurture Leads</span>
            <span className="block text-stone-50/60">On Autopilot.</span>
          </h1>

          <div className="gilt-rule max-w-xs mx-auto my-8" />

          <p className="text-[15px] text-stone-300/50 font-light leading-relaxed max-w-xl mx-auto mb-10 tracking-wide">
            LeadBot AI qualifies leads, sends intelligent WhatsApp follow-ups, and converts conversations into revenue — while you sleep.
          </p>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => navigate('/app')}
              className="btn-gilt px-8 py-3.5 rounded-[2px] text-[11px] tracking-widest uppercase"
            >
              Launch Dashboard
            </button>
            <button
              onClick={() => navigate('/auth')}
              className="btn-ghost px-8 py-3.5 rounded-[2px]"
            >
              Watch demo
            </button>
          </div>

          {/* Stats row */}
          <div className="mt-20 pt-10 border-t border-white/4 grid grid-cols-4 gap-8 max-w-2xl mx-auto">
            {STATS.map(s => (
              <div key={s.v} className="flex flex-col items-center gap-1">
                <p className="font-display text-3xl font-light text-gilt-400 tracking-tight">{s.v}</p>
                <p className="text-[9px] tracking-widest uppercase text-stone-400/40 font-medium">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ink-950 to-transparent pointer-events-none" />
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-28 px-6 md:px-16 border-t border-white/4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left — sticky label */}
          <div className="md:sticky md:top-28">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="gilt-rule w-8" />
              <span className="text-[9px] tracking-widest3 uppercase text-gilt-400/60">Capabilities</span>
            </div>
            <h2 className="font-display text-5xl font-light tracking-tight leading-tight text-stone-50 mb-6">
              Everything to close<br />
              <span className="italic text-gilt-400">more deals.</span>
            </h2>
            <p className="text-[13px] text-stone-300/40 font-light leading-relaxed max-w-xs">
              A complete WhatsApp intelligence system — from first contact to signed contract.
            </p>
            <button onClick={() => navigate('/app')} className="btn-ghost mt-8 px-6 py-2.5 rounded-[2px]">
              View all features
            </button>
          </div>

          {/* Right — feature list */}
          <div className="flex flex-col">
            {FEATURES.map((f, i) => (
              <div
                key={f.n}
                className={`
                  group border-b border-white/4 py-7 cursor-default transition-all duration-300
                  ${activeFeature === i ? 'opacity-100' : 'opacity-40 hover:opacity-70'}
                `}
                onMouseEnter={() => setActiveFeature(i)}
              >
                <div className="flex items-start gap-6">
                  <span className="text-[10px] tracking-widest text-gilt-400/50 font-mono mt-1 w-6 flex-shrink-0">{f.n}</span>
                  <div>
                    <p className="text-[15px] font-medium text-stone-100 tracking-wide mb-2">{f.title}</p>
                    <p className={`text-[12px] text-stone-400/50 font-light leading-relaxed transition-all duration-300 overflow-hidden ${activeFeature === i ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                      {f.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Marquee strip ── */}
      <div className="border-y border-white/4 py-4 overflow-hidden bg-ink-900/40">
        <div className="flex gap-12 animate-[slideRight_0s_linear_infinite] whitespace-nowrap"
          style={{ animation: 'scroll 20s linear infinite' }}>
          {Array(6).fill(['GPT-4 Powered', 'WhatsApp Cloud API', 'Meta Verified', 'GDPR Compliant', 'Real-time AI', 'Lead Scoring']).flat().map((t, i) => (
            <span key={i} className="text-[9px] tracking-widest3 uppercase text-stone-400/25 font-medium flex-shrink-0">
              {t} <span className="text-gilt-400/30 mx-6">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Pricing ── */}
      <section id="pricing" className="py-28 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="gilt-rule w-8" />
            <span className="text-[9px] tracking-widest3 uppercase text-gilt-400/60">Pricing</span>
            <div className="gilt-rule w-8" />
          </div>
          <h2 className="font-display text-5xl font-light tracking-tight text-stone-50">
            Simple, honest pricing.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/4 rounded-[2px] overflow-hidden">
          {PRICING.map(plan => (
            <div
              key={plan.name}
              className={`
                relative flex flex-col p-8 transition-all duration-300
                ${plan.featured
                  ? 'bg-ink-700 border-x border-gilt-600/20 hover:bg-ink-600'
                  : 'bg-ink-900 hover:bg-ink-800'}
              `}
            >
              {plan.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="text-[8px] tracking-widest3 uppercase bg-gilt-400 text-ink-950 px-3 py-1 rounded-[2px] font-medium">
                    Most popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <p className="text-[9px] tracking-widest3 uppercase text-stone-400/40 mb-4">{plan.name}</p>
                <div className="flex items-end gap-1 mb-1">
                  <p className="font-display text-5xl font-light text-stone-50 tracking-tight">{plan.price}</p>
                  {plan.price !== 'Custom' && <p className="text-[12px] text-stone-400/40 mb-2">{plan.period}</p>}
                </div>
                {plan.price === 'Custom' && <p className="text-[11px] text-stone-400/40">{plan.period}</p>}
              </div>

              <div className="gilt-rule mb-8" />

              <ul className="flex flex-col gap-3 mb-10 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-3 text-[12px] text-stone-300/60 font-light">
                    <span className="text-gilt-400/60 mt-0.5 flex-shrink-0 text-[10px]">✦</span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate('/app')}
                className={`w-full py-3 rounded-[2px] text-[11px] tracking-widest uppercase transition-all ${
                  plan.featured ? 'btn-gilt' : 'btn-ghost'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-white/4 py-28 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gilt-ray pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="font-display text-[clamp(36px,5vw,64px)] font-light leading-tight tracking-tight mb-6">
            Ready to close<br />
            <span className="italic text-gilt-400">more deals?</span>
          </div>
          <p className="text-[13px] text-stone-300/40 font-light leading-relaxed mb-10">
            Join 12,000+ businesses using LeadBot AI to automate their WhatsApp sales pipeline.
          </p>
          <button
            onClick={() => navigate('/app')}
            className="btn-gilt px-10 py-4 rounded-[2px] text-[11px] tracking-widest uppercase"
          >
            Launch Dashboard — It's Free
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/4 bg-ink-900/40">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 border border-gilt-400/40 rounded-[2px] flex items-center justify-center">
                <span className="font-display text-gilt-400 text-xs font-medium">L</span>
              </div>
              <span className="font-display text-sm font-medium text-stone-50">LeadBot <span className="text-gilt-400">AI</span></span>
            </div>
            <p className="text-[11px] text-stone-400/30 font-light leading-relaxed max-w-[180px]">
              The most refined WhatsApp lead generation platform.
            </p>
          </div>
          {[
            { h: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
            { h: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
            { h: 'Legal',   links: ['Privacy', 'Terms', 'Security', 'GDPR'] },
          ].map(col => (
            <div key={col.h}>
              <p className="text-[9px] tracking-widest3 uppercase text-stone-400/30 mb-4 font-medium">{col.h}</p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-[11px] text-stone-400/40 hover:text-stone-300/70 transition-colors font-light">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/4 max-w-7xl mx-auto px-6 md:px-16 py-5 flex justify-between items-center">
          <p className="text-[10px] text-stone-400/25 tracking-wide">© 2025 LeadBot AI. All rights reserved.</p>
          <p className="text-[10px] text-stone-400/25 tracking-wide">Made for founders &amp; sales teams.</p>
        </div>
      </footer>

      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
