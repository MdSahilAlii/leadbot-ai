import { useState } from 'react'
import { PageHeader, Badge, GiltRule } from '../components/ui/Primitives.jsx'
import { useNotif } from '../store/NotifContext.jsx'

const ALL_LEADS = [
  { id: 1, name: 'Priya Sharma',   initials: 'PS', phone: '+91 98765 43210', tag: 'hot',        status: 'Demo Scheduled',    source: 'WhatsApp', date: 'Today', conv: '₹2.4L' },
  { id: 2, name: 'Rahul Mehta',    initials: 'RM', phone: '+91 87654 32109', tag: 'warm',       status: 'In Conversation',   source: 'Instagram', date: 'Today', conv: '₹1.8L' },
  { id: 3, name: 'Sneha Patel',    initials: 'SP', phone: '+91 76543 21098', tag: 'interested', status: 'Converted',         source: 'Referral', date: 'Yesterday', conv: '₹5.9L' },
  { id: 4, name: 'Aditya Singh',   initials: 'AS', phone: '+91 65432 10987', tag: 'cold',       status: 'No Response',       source: 'WhatsApp', date: '3 days ago', conv: '—' },
  { id: 5, name: 'Riya Kapoor',    initials: 'RK', phone: '+91 54321 09876', tag: 'hot',        status: 'Proposal Sent',     source: 'Website', date: 'Yesterday', conv: '₹3.2L' },
  { id: 6, name: 'Vikram Nair',    initials: 'VN', phone: '+91 43210 98765', tag: 'warm',       status: 'Follow-up Pending', source: 'WhatsApp', date: '2 days ago', conv: '₹1.2L' },
  { id: 7, name: 'Neha Joshi',     initials: 'NJ', phone: '+91 32109 87654', tag: 'hot',        status: 'Negotiating',       source: 'Instagram', date: 'Today', conv: '₹4.5L' },
  { id: 8, name: 'Aryan Gupta',    initials: 'AG', phone: '+91 21098 76543', tag: 'interested', status: 'Trial Active',      source: 'Referral', date: 'This week', conv: '₹2.1L' },
  { id: 9, name: 'Meera Reddy',    initials: 'MR', phone: '+91 19876 54321', tag: 'cold',       status: 'Unqualified',       source: 'WhatsApp', date: '1 week ago', conv: '—' },
  { id: 10, name: 'Kabir Sharma',  initials: 'KS', phone: '+91 11234 56789', tag: 'warm',       status: 'Scheduled Call',    source: 'Website', date: 'Today', conv: '₹2.8L' },
]

const COLS = ['Name', 'Phone', 'Tag', 'Status', 'Source', 'Date', 'Est. Value', '']

export default function Leads() {
  const { pushNotif } = useNotif()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const filtered = ALL_LEADS.filter(l => {
    const matchTag    = filter === 'all' || l.tag === filter
    const matchSearch = !search || l.name.toLowerCase().includes(search.toLowerCase()) || l.phone.includes(search)
    return matchTag && matchSearch
  })

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader
        title="Leads"
        subtitle={`${ALL_LEADS.length} contacts · ${ALL_LEADS.filter(l=>l.tag==='hot').length} hot · ${ALL_LEADS.filter(l=>l.status==='Converted').length} converted this month`}
        action={
          <div className="flex gap-2">
            <button onClick={() => pushNotif('CSV exported.', 'success')} className="btn-ghost px-4 py-2 rounded-[2px]">
              Export CSV
            </button>
            <button onClick={() => pushNotif('Lead form opened.', 'info')} className="btn-gilt px-4 py-2 rounded-[2px]">
              + Add Lead
            </button>
          </div>
        }
      />

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400/25 text-[11px]">◈</span>
          <input
            type="text"
            placeholder="Search by name or phone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-8 text-[12px] py-2"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex gap-0 border border-white/6 rounded-[2px] overflow-hidden">
          {['all', 'hot', 'warm', 'cold', 'interested'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-[9px] tracking-widest uppercase font-medium transition-all border-r border-white/4 last:border-0 ${
                filter === f
                  ? 'bg-gilt-700/20 text-gilt-400'
                  : 'text-stone-400/30 hover:text-stone-400/60 hover:bg-white/2'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card rounded-[2px] overflow-hidden">
        {/* Header */}
        <div className="grid border-b border-white/4 px-4 py-3"
          style={{ gridTemplateColumns: '1.8fr 1.4fr 0.8fr 1.2fr 0.9fr 0.9fr 0.9fr 0.5fr' }}>
          {COLS.map(c => (
            <p key={c} className="text-[9px] tracking-widest2 uppercase text-stone-400/25 font-medium">{c}</p>
          ))}
        </div>

        {/* Rows */}
        {filtered.map((lead, i) => (
          <div
            key={lead.id}
            className={`grid px-4 py-3.5 border-b border-white/4 last:border-0 cursor-pointer transition-all duration-150 hover:bg-white/2 ${selected === lead.id ? 'bg-gilt-700/5' : ''}`}
            style={{ gridTemplateColumns: '1.8fr 1.4fr 0.8fr 1.2fr 0.9fr 0.9fr 0.9fr 0.5fr' }}
            onClick={() => setSelected(selected === lead.id ? null : lead.id)}
          >
            {/* Name */}
            <div className="flex items-center gap-2.5">
              <div className={`w-7 h-7 rounded-[2px] flex items-center justify-center flex-shrink-0 text-[10px] font-medium
                ${lead.tag === 'hot' ? 'bg-crimson-glow text-crimson-DEFAULT border border-crimson-muted/20' :
                  lead.tag === 'warm' ? 'bg-amber-glow text-amber-DEFAULT border border-amber-muted/20' :
                  lead.tag === 'interested' ? 'bg-emerald-glow text-emerald-DEFAULT border border-emerald-muted/20' :
                  'bg-sapphire-glow text-sapphire-DEFAULT border border-sapphire-muted/20'}`}
              >
                {lead.initials}
              </div>
              <span className="text-[12px] text-stone-200 font-light">{lead.name}</span>
            </div>

            <p className="text-[11px] text-stone-400/40 font-mono flex items-center">{lead.phone}</p>
            <div className="flex items-center"><Badge variant={lead.tag}>{lead.tag}</Badge></div>
            <p className="text-[11px] text-stone-300/50 font-light flex items-center">{lead.status}</p>
            <p className="text-[11px] text-stone-400/30 font-light flex items-center">{lead.source}</p>
            <p className="text-[11px] text-stone-400/25 font-light flex items-center">{lead.date}</p>
            <p className={`text-[11px] font-mono flex items-center ${lead.conv !== '—' ? 'text-gilt-400' : 'text-stone-400/20'}`}>{lead.conv}</p>

            {/* Actions */}
            <div className="flex items-center justify-end gap-1">
              <button onClick={e => { e.stopPropagation(); pushNotif(`Opening chat with ${lead.name}.`, 'info') }}
                className="w-6 h-6 flex items-center justify-center text-stone-400/20 hover:text-stone-400/60 transition-colors text-xs">
                ◱
              </button>
              <button onClick={e => { e.stopPropagation(); pushNotif(`Editing ${lead.name}.`, 'info') }}
                className="w-6 h-6 flex items-center justify-center text-stone-400/20 hover:text-stone-400/60 transition-colors text-xs">
                ◎
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-[12px] text-stone-400/20 tracking-widest uppercase">No leads found</p>
          </div>
        )}
      </div>

      {/* Count */}
      <p className="text-[10px] text-stone-400/20 tracking-widest uppercase mt-3">
        Showing {filtered.length} of {ALL_LEADS.length} leads
      </p>
    </div>
  )
}
