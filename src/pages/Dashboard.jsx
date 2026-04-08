import { useEffect, useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { MetricCard, PageHeader, GiltRule, Badge } from '../components/ui/Primitives.jsx'
import { useNotif } from '../store/NotifContext.jsx'

const leadData = [
  { day: 'Mon', leads: 42, conv: 8 },
  { day: 'Tue', leads: 67, conv: 14 },
  { day: 'Wed', leads: 55, conv: 11 },
  { day: 'Thu', leads: 89, conv: 19 },
  { day: 'Fri', leads: 73, conv: 15 },
  { day: 'Sat', leads: 94, conv: 22 },
  { day: 'Sun', leads: 81, conv: 17 },
]

const ACTIVITY = [
  { dot: '#2ECC94', text: 'Priya Sharma replied to follow-up campaign', time: '2m', bold: 'Priya Sharma' },
  { dot: '#C8A96E', text: 'New lead Rahul Mehta captured via WhatsApp', time: '8m', bold: 'Rahul Mehta' },
  { dot: '#7B6FE8', text: 'Campaign "Real Estate Q2" started sending', time: '15m', bold: '"Real Estate Q2"' },
  { dot: '#E84560', text: 'Aditya Singh marked as cold lead', time: '1h', bold: 'Aditya Singh' },
  { dot: '#2ECC94', text: 'Conversion: Sneha Patel signed up for demo', time: '2h', bold: 'Sneha Patel' },
  { dot: '#F0A030', text: 'AI drafted response for Vikram Nair', time: '3h', bold: 'Vikram Nair' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2.5 rounded-[2px] text-[11px]">
      <p className="text-stone-400/50 mb-1 tracking-wide">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <span className="font-medium">{p.value}</span>
        </p>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const { pushNotif } = useNotif()
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader
        title="Overview"
        subtitle={`${new Date().toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' })} — Good morning, Arjun.`}
        action={
          <button
            onClick={() => pushNotif('Report generated successfully.', 'success')}
            className="btn-ghost px-4 py-2 rounded-[2px]"
          >
            Export Report
          </button>
        }
      />

      {/* Metrics */}
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 ${mounted ? 'animate-fade-up' : 'opacity-0'}`}>
        <MetricCard label="Total Leads"       value="1,482" delta="12.4%" deltaUp  accent="text-gilt-400"          sub="vs. last month" />
        <MetricCard label="Conversions"       value="234"   delta="8.1%"  deltaUp  accent="text-emerald-DEFAULT"   sub="this month" />
        <MetricCard label="Active Campaigns"  value="7"     delta="2 new" deltaUp  accent="text-stone-50"          sub="this week" />
        <MetricCard label="Avg. Response"     value="1.2m"  delta="38%"   deltaUp  accent="text-gilt-300"          sub="faster than avg" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        {/* Area Chart */}
        <div className="card md:col-span-2 rounded-[2px] p-5">
          <div className="flex items-center justify-between mb-5">
            <p className="text-[11px] tracking-widest uppercase text-stone-400/50 font-medium">Lead Acquisition</p>
            <span className="text-[9px] tracking-widest uppercase text-stone-400/25 border border-white/4 px-2 py-1 rounded-[2px]">Last 7 days</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={leadData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#C8A96E" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#C8A96E" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="convGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#2ECC94" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#2ECC94" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'rgba(242,240,236,0.2)', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'rgba(242,240,236,0.2)', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="leads" stroke="#C8A96E" strokeWidth={1.5} fill="url(#leadGrad)" name="Leads" dot={false} />
              <Area type="monotone" dataKey="conv"  stroke="#2ECC94" strokeWidth={1}   fill="url(#convGrad)" name="Conversions" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Activity feed */}
        <div className="card rounded-[2px] p-5">
          <p className="text-[11px] tracking-widest uppercase text-stone-400/50 font-medium mb-4">Activity</p>
          <div className="flex flex-col gap-3">
            {ACTIVITY.map((a, i) => (
              <div key={i} className="flex items-start gap-2.5 group">
                <div className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: a.dot }} />
                <p className="text-[11px] text-stone-400/40 font-light leading-relaxed flex-1">
                  <span className="text-stone-300/70">{a.bold}</span>
                  {a.text.replace(a.bold, '')}
                </p>
                <span className="text-[9px] text-stone-400/20 flex-shrink-0 mt-0.5">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Lead status */}
        <div className="card rounded-[2px] p-5">
          <p className="text-[11px] tracking-widest uppercase text-stone-400/50 font-medium mb-4">Lead Status</p>
          <div className="flex flex-col gap-3">
            {[
              { l: 'Hot',        v: 38, color: '#E84560' },
              { l: 'Warm',       v: 29, color: '#F0A030' },
              { l: 'Interested', v: 22, color: '#2ECC94' },
              { l: 'Cold',       v: 11, color: '#4A90D9' },
            ].map(s => (
              <div key={s.l}>
                <div className="flex justify-between text-[10px] mb-1.5">
                  <span className="text-stone-400/40 tracking-wide">{s.l}</span>
                  <span className="text-stone-300/60 font-mono">{s.v}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill-gilt" style={{ width: `${s.v}%`, background: s.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Campaign perf */}
        <div className="card rounded-[2px] p-5">
          <p className="text-[11px] tracking-widest uppercase text-stone-400/50 font-medium mb-4">Campaigns</p>
          <div className="flex flex-col gap-2">
            {[
              { n: 'Welcome Sequence', v: '94%', c: '#2ECC94' },
              { n: 'Day 3 Follow-up',  v: '72%', c: '#C8A96E' },
              { n: 'Product Demo CTA', v: '63%', c: '#F0A030' },
              { n: 'Re-engagement',    v: '51%', c: '#4A90D9' },
            ].map(c => (
              <div key={c.n} className="flex items-center justify-between py-2 border-b border-white/4 last:border-0">
                <p className="text-[11px] text-stone-400/50 font-light">{c.n}</p>
                <p className="text-[11px] font-mono" style={{ color: c.c }}>{c.v} open</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="card rounded-[2px] p-5">
          <p className="text-[11px] tracking-widest uppercase text-stone-400/50 font-medium mb-4">Quick Actions</p>
          <div className="flex flex-col gap-2">
            {[
              { l: 'Add New Lead',     type: 'gilt' },
              { l: 'Create Campaign',  type: 'ghost' },
              { l: 'Export CSV',       type: 'ink' },
              { l: 'Open Live Chat',   type: 'ink' },
            ].map(a => (
              <button
                key={a.l}
                onClick={() => pushNotif(`${a.l} initiated.`, 'info')}
                className={`btn-${a.type} w-full py-2.5 rounded-[2px] text-[10px] tracking-widest uppercase`}
              >
                {a.l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
