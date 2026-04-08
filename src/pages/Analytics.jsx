import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts'
import { PageHeader } from '../components/ui/Primitives.jsx'
import { useNotif } from '../store/NotifContext.jsx'

const weeklyData = [
  { day: 'Mon', leads: 42, conv: 8,  revenue: 180000 },
  { day: 'Tue', leads: 67, conv: 14, revenue: 290000 },
  { day: 'Wed', leads: 55, conv: 11, revenue: 240000 },
  { day: 'Thu', leads: 89, conv: 19, revenue: 420000 },
  { day: 'Fri', leads: 73, conv: 15, revenue: 340000 },
  { day: 'Sat', leads: 94, conv: 22, revenue: 490000 },
  { day: 'Sun', leads: 81, conv: 17, revenue: 380000 },
]

const monthlyData = [
  { month: 'Jan', leads: 320, conv: 58 },
  { month: 'Feb', leads: 410, conv: 74 },
  { month: 'Mar', leads: 380, conv: 69 },
  { month: 'Apr', leads: 520, conv: 96 },
  { month: 'May', leads: 490, conv: 88 },
  { month: 'Jun', leads: 610, conv: 112 },
  { month: 'Jul', leads: 580, conv: 105 },
]

const sourceData = [
  { name: 'WhatsApp',  value: 42, color: '#C8A96E' },
  { name: 'Instagram', value: 28, color: '#2ECC94' },
  { name: 'Website',   value: 18, color: '#4A90D9' },
  { name: 'Referral',  value: 12, color: '#F0A030' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2.5 rounded-[2px] text-[11px] border border-white/6">
      <p className="text-stone-400/50 mb-1.5 tracking-wide font-light">{label}</p>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: p.color || p.fill }} />
          <span className="text-stone-400/60 font-light">{p.name}:</span>
          <span className="font-medium" style={{ color: p.color || p.fill }}>{p.value}</span>
        </div>
      ))}
    </div>
  )
}

const FUNNEL = [
  { label: 'Leads Captured', value: 1482, pct: 100, color: '#C8A96E' },
  { label: 'Qualified',       value: 1186, pct: 80,  color: '#F0A030' },
  { label: 'Engaged',         value: 815,  pct: 55,  color: '#2ECC94' },
  { label: 'Demo Requested',  value: 445,  pct: 30,  color: '#4A90D9' },
  { label: 'Converted',       value: 234,  pct: 16,  color: '#E84560' },
]

export default function Analytics() {
  const { pushNotif } = useNotif()

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader
        title="Analytics"
        subtitle="Deep insights into your lead generation performance"
        action={
          <div className="flex gap-2">
            <div className="flex gap-0 border border-white/6 rounded-[2px] overflow-hidden">
              {['7D', '30D', '90D', 'All'].map(r => (
                <button key={r} onClick={() => pushNotif(`Range: ${r}`, 'info')}
                  className={`px-3 py-1.5 text-[9px] tracking-widest uppercase border-r border-white/4 last:border-0 transition-all ${r === '7D' ? 'bg-gilt-700/20 text-gilt-400' : 'text-stone-400/30 hover:text-stone-400/60'}`}>
                  {r}
                </button>
              ))}
            </div>
            <button onClick={() => pushNotif('Report exported.', 'success')} className="btn-ghost px-4 py-2 rounded-[2px]">
              Export
            </button>
          </div>
        }
      />

      {/* Top KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { l: 'Open Rate',        v: '94%',   accent: 'text-emerald-DEFAULT', delta: '+2.1%', up: true },
          { l: 'Reply Rate',       v: '68%',   accent: 'text-gilt-400',        delta: '+4.8%', up: true },
          { l: 'Avg Response',     v: '1.2m',  accent: 'text-stone-50',        delta: '-38%',  up: true },
          { l: 'Conversion Rate',  v: '15.8%', accent: 'text-gilt-300',        delta: '+1.2%', up: true },
        ].map(m => (
          <div key={m.l} className="card rounded-[2px] p-4">
            <p className="text-[9px] tracking-widest2 uppercase text-stone-400/30 font-medium mb-2">{m.l}</p>
            <p className={`font-display text-3xl font-light ${m.accent}`}>{m.v}</p>
            <p className="text-[10px] text-emerald-DEFAULT mt-1">↑ {m.delta} vs last week</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        {/* Area chart */}
        <div className="card rounded-[2px] p-5 md:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <p className="text-[11px] tracking-widest uppercase text-stone-400/50 font-medium">Weekly Lead Volume</p>
            <div className="flex gap-4 text-[10px] text-stone-400/30">
              <span className="flex items-center gap-1.5"><span className="w-3 h-px bg-gilt-400 inline-block" /> Leads</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-px bg-emerald-DEFAULT inline-block" /> Conversions</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={weeklyData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#C8A96E" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#C8A96E" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#2ECC94" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2ECC94" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: 'rgba(242,240,236,0.2)', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'rgba(242,240,236,0.2)', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="leads" stroke="#C8A96E" strokeWidth={1.5} fill="url(#g1)" name="Leads" dot={false} />
              <Area type="monotone" dataKey="conv"  stroke="#2ECC94" strokeWidth={1}   fill="url(#g2)" name="Conversions" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Source breakdown */}
        <div className="card rounded-[2px] p-5">
          <p className="text-[11px] tracking-widest uppercase text-stone-400/50 font-medium mb-5">Lead Sources</p>
          <div className="flex flex-col gap-3">
            {sourceData.map(s => (
              <div key={s.name}>
                <div className="flex justify-between text-[10px] mb-1.5">
                  <span className="text-stone-400/40 tracking-wide">{s.name}</span>
                  <span className="font-mono" style={{ color: s.color }}>{s.value}%</span>
                </div>
                <div className="progress-track">
                  <div className="h-full rounded-[1px] transition-all duration-1000" style={{ width: `${s.value}%`, background: s.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-white/4">
            <p className="text-[9px] tracking-widest uppercase text-stone-400/25 font-medium mb-3">Best performing</p>
            <p className="text-[13px] text-gilt-400 font-light">WhatsApp Organic</p>
            <p className="text-[10px] text-stone-400/25 font-light mt-1">42% of all leads · 2.3× avg. industry</p>
          </div>
        </div>
      </div>

      {/* Funnel + Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Conversion funnel */}
        <div className="card rounded-[2px] p-5">
          <p className="text-[11px] tracking-widest uppercase text-stone-400/50 font-medium mb-5">Conversion Funnel</p>
          <div className="flex flex-col gap-2.5">
            {FUNNEL.map((stage, i) => (
              <div key={stage.label}>
                <div className="flex items-center justify-between text-[10px] mb-1.5">
                  <span className="text-stone-400/40 tracking-wide">{stage.label}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-stone-400/30">{stage.value.toLocaleString()}</span>
                    <span className="font-mono w-10 text-right" style={{ color: stage.color }}>{stage.pct}%</span>
                  </div>
                </div>
                <div className="progress-track">
                  <div className="h-full rounded-[1px] transition-all duration-1000"
                    style={{ width: `${stage.pct}%`, background: stage.color, opacity: 1 - i * 0.1 }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/4 flex justify-between items-center">
            <span className="text-[10px] text-stone-400/25 font-light">Overall conversion</span>
            <span className="font-display text-xl text-gilt-400 font-light">15.8%</span>
          </div>
        </div>

        {/* Monthly bar chart */}
        <div className="card rounded-[2px] p-5">
          <p className="text-[11px] tracking-widest uppercase text-stone-400/50 font-medium mb-5">Monthly Trend</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthlyData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }} barGap={4}>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'rgba(242,240,236,0.2)', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: 'rgba(242,240,236,0.2)', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="leads" fill="rgba(200,169,110,0.25)" radius={[2,2,0,0]} name="Leads" maxBarSize={20} />
              <Bar dataKey="conv"  fill="#2ECC94" fillOpacity={0.7} radius={[2,2,0,0]} name="Conversions" maxBarSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
