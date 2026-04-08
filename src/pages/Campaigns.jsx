import { useState } from 'react'
import { PageHeader, Badge, GiltRule } from '../components/ui/Primitives.jsx'
import { useNotif } from '../store/NotifContext.jsx'

const CAMPAIGNS = [
  { id: 1, name: 'Welcome Sequence',   desc: 'New lead onboarding flow', status: 'active',   sent: 1240, opened: 1165, clicked: 842,  conv: 94, msgs: 5, color: '#C8A96E' },
  { id: 2, name: 'Day 3 Follow-up',    desc: 'Automated re-engagement',  status: 'active',   sent: 890,  opened: 642,  clicked: 398,  conv: 72, msgs: 3, color: '#2ECC94' },
  { id: 3, name: 'Product Demo CTA',   desc: 'Push warm leads to demo',  status: 'active',   sent: 445,  opened: 281,  clicked: 178,  conv: 63, msgs: 4, color: '#F0A030' },
  { id: 4, name: 'Hot Lead Nurture',   desc: 'High-intent closing',      status: 'active',   sent: 312,  opened: 298,  clicked: 201,  conv: 96, msgs: 7, color: '#E84560' },
  { id: 5, name: 'Cold Re-engagement', desc: 'Win back silent leads',    status: 'paused',   sent: 680,  opened: 347,  clicked: 142,  conv: 51, msgs: 4, color: '#4A90D9' },
  { id: 6, name: 'Premium Upsell',     desc: 'Upgrade Starter → Growth', status: 'draft',    sent: 0,    opened: 0,    clicked: 0,    conv: 0,  msgs: 6, color: '#C8A96E' },
]

export default function Campaigns() {
  const { pushNotif } = useNotif()
  const [view, setView] = useState('grid')
  const [active, setActive] = useState(null)

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader
        title="Campaigns"
        subtitle="Design and automate your WhatsApp message flows"
        action={
          <div className="flex gap-2 items-center">
            <div className="flex gap-0 border border-white/6 rounded-[2px] overflow-hidden">
              {['grid', 'list'].map(v => (
                <button key={v} onClick={() => setView(v)}
                  className={`px-3 py-2 text-[9px] tracking-widest uppercase transition-all border-r border-white/4 last:border-0 ${view === v ? 'bg-gilt-700/20 text-gilt-400' : 'text-stone-400/30 hover:text-stone-400/50'}`}>
                  {v === 'grid' ? '▦' : '≡'}
                </button>
              ))}
            </div>
            <button onClick={() => pushNotif('Campaign builder opened.', 'info')} className="btn-gilt px-4 py-2 rounded-[2px]">
              + New Campaign
            </button>
          </div>
        }
      />

      {/* Summary metrics */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { l: 'Total Campaigns', v: CAMPAIGNS.length },
          { l: 'Active',          v: CAMPAIGNS.filter(c => c.status === 'active').length, accent: 'text-emerald-DEFAULT' },
          { l: 'Total Sent',      v: CAMPAIGNS.reduce((a, c) => a + c.sent, 0).toLocaleString() },
          { l: 'Avg. Open Rate',  v: Math.round(CAMPAIGNS.filter(c=>c.sent>0).reduce((a, c) => a + c.conv, 0) / CAMPAIGNS.filter(c=>c.sent>0).length) + '%', accent: 'text-gilt-400' },
        ].map(m => (
          <div key={m.l} className="card rounded-[2px] p-4">
            <p className="text-[9px] tracking-widest2 uppercase text-stone-400/30 font-medium mb-2">{m.l}</p>
            <p className={`font-display text-3xl font-light ${m.accent || 'text-stone-50'}`}>{m.v}</p>
          </div>
        ))}
      </div>

      {/* Campaign grid */}
      <div className={view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3' : 'flex flex-col gap-2'}>
        {CAMPAIGNS.map((c, i) => (
          <div
            key={c.id}
            onClick={() => { setActive(active === c.id ? null : c.id); pushNotif(`Opening ${c.name}.`, 'info') }}
            className={`card rounded-[2px] cursor-pointer transition-all duration-200 hover:-translate-y-0.5 ${active === c.id ? 'card-active' : ''}`}
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            {view === 'grid' ? (
              <div className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-[13px] font-medium text-stone-100">{c.name}</p>
                    </div>
                    <p className="text-[11px] text-stone-400/35 font-light">{c.desc}</p>
                  </div>
                  <Badge variant={c.status}>{c.status}</Badge>
                </div>

                {/* Accent line */}
                <div className="h-px mb-4" style={{ background: `linear-gradient(90deg, ${c.color}40, transparent)` }} />

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4 p-3 rounded-[2px] bg-ink-800/50 border border-white/4">
                  {[['Sent', c.sent.toLocaleString()], ['Opened', c.opened.toLocaleString()], ['Clicked', c.clicked.toLocaleString()]].map(([l, v]) => (
                    <div key={l}>
                      <p className="font-display text-lg font-light" style={{ color: l === 'Sent' ? 'rgba(242,240,236,0.7)' : l === 'Opened' ? c.color : '#2ECC94' }}>{v}</p>
                      <p className="text-[9px] tracking-widest uppercase text-stone-400/25 mt-0.5">{l}</p>
                    </div>
                  ))}
                </div>

                {/* Progress */}
                {c.sent > 0 && (
                  <>
                    <div className="flex justify-between text-[10px] mb-1.5">
                      <span className="text-stone-400/30 tracking-wide">Performance</span>
                      <span className="font-mono" style={{ color: c.color }}>{c.conv}%</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill-gilt" style={{ width: `${c.conv}%`, background: c.color }} />
                    </div>
                  </>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/4">
                  <span className="text-[9px] text-stone-400/25 font-light tracking-wide">{c.msgs} messages in flow</span>
                  <div className="flex gap-1.5">
                    {c.status !== 'draft' && (
                      <button onClick={e => { e.stopPropagation(); pushNotif(`${c.status === 'active' ? 'Paused' : 'Resumed'} ${c.name}.`, 'info') }}
                        className="text-[9px] border border-white/6 text-stone-400/40 hover:text-stone-400/70 px-2.5 py-1 rounded-[2px] transition-all">
                        {c.status === 'active' ? 'Pause' : 'Resume'}
                      </button>
                    )}
                    <button onClick={e => { e.stopPropagation(); pushNotif(`Editing ${c.name}.`, 'info') }}
                      className="text-[9px] border border-white/6 text-stone-400/40 hover:text-stone-400/70 px-2.5 py-1 rounded-[2px] transition-all">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="px-5 py-3.5 flex items-center gap-4">
                <div className="w-1 h-8 rounded-full flex-shrink-0" style={{ background: c.color }} />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] text-stone-200 font-light">{c.name}</p>
                  <p className="text-[10px] text-stone-400/30 font-light mt-0.5">{c.desc}</p>
                </div>
                <Badge variant={c.status}>{c.status}</Badge>
                <p className="font-mono text-[11px] text-stone-400/40 w-20 text-right">{c.sent.toLocaleString()} sent</p>
                <p className="font-mono text-[11px] w-16 text-right" style={{ color: c.color }}>{c.conv}% open</p>
                <div className="flex gap-1.5">
                  <button onClick={e => { e.stopPropagation(); pushNotif(`Editing ${c.name}.`) }} className="text-[9px] border border-white/6 text-stone-400/30 hover:text-stone-400/60 px-2.5 py-1 rounded-[2px]">Edit</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
