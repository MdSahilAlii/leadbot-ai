import { useState, useRef, useEffect } from 'react'
import { useNotif } from '../store/NotifContext.jsx'
import { Badge } from '../components/ui/Primitives.jsx'

const CONTACTS = [
  { id: 1, name: 'Riya Kapoor',  initials: 'RK', tag: 'hot',  preview: 'Yes, I am interested in the...', time: '2m',  unread: 2, active: true },
  { id: 2, name: 'Rahul Mehta',  initials: 'RM', tag: 'warm', preview: 'Can you send me the pricing?',   time: '15m', unread: 1 },
  { id: 3, name: 'Priya Sharma', initials: 'PS', tag: 'hot',  preview: 'When is the demo scheduled?',    time: '1h',  unread: 0 },
  { id: 4, name: 'Neha Joshi',   initials: 'NJ', tag: 'warm', preview: 'I will discuss with my team',    time: '3h',  unread: 0 },
  { id: 5, name: 'Vikram Nair',  initials: 'VN', tag: 'warm', preview: "Sounds good, let's proceed",     time: '5h',  unread: 0 },
]

const INITIAL_MESSAGES = [
  { id: 1, from: 'bot',  text: "Hello Riya! 👋 I'm LeadBot, your AI assistant. I noticed you were looking at our Growth Plan. How can I help you today?", time: '10:02 AM' },
  { id: 2, from: 'user', text: 'Hi! I wanted to know more about the WhatsApp automation features.',                                                        time: '10:04 AM' },
  { id: 3, from: 'bot',  text: "Great question. Our WhatsApp automation lets you send personalised follow-ups, set up drip campaigns, and qualify leads automatically using GPT-4. You can build entire conversation flows without writing a single line of code.",    time: '10:04 AM' },
  { id: 4, from: 'user', text: "That sounds interesting. What's the pricing for multiple phone numbers?",                                                  time: '10:06 AM' },
  { id: 5, from: 'bot',  text: "On our Growth Plan (₹5,999/month), you get up to 3 WhatsApp numbers, unlimited conversations, and the full AI training panel. Want me to schedule a 15-minute demo?", time: '10:06 AM' },
  { id: 6, from: 'user', text: 'Yes, I am interested in the demo. Can we do it tomorrow?',                                                                time: '10:08 AM' },
  { id: 7, from: 'bot',  text: "Perfect. I've noted your interest and tagged you as a Hot Lead. Our team will reach out to confirm a slot. Looking forward to it, Riya. ✦", time: '10:08 AM' },
]

const AI_RESPONSES = [
  "Understood. Let me pull up the relevant information for you right away.",
  "Great question. Our AI handles that automatically — here's how it works in practice.",
  "Noted. I've updated your profile accordingly. Would you like me to schedule a follow-up?",
  "Of course. I can arrange that for you. What time works best — morning or afternoon?",
  "That's a common concern. Our platform addresses it through intelligent conversation flows that adapt in real time.",
]

export default function Chat() {
  const { pushNotif } = useNotif()
  const [activeContact, setActiveContact] = useState(CONTACTS[0])
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, isTyping])

  const send = () => {
    if (!input.trim()) return
    const text = input.trim()
    setInput('')
    setMessages(m => [...m, { id: Date.now(), from: 'user', text, time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }])
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      setMessages(m => [...m, {
        id: Date.now() + 1,
        from: 'bot',
        text: AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)],
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      }])
    }, 1400 + Math.random() * 800)
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="card rounded-[2px] overflow-hidden" style={{ height: 'calc(100vh - 140px)' }}>
        <div className="flex h-full">
          {/* ── Contact list ── */}
          <div className="w-[240px] flex-shrink-0 border-r border-white/4 flex flex-col">
            <div className="p-4 border-b border-white/4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] tracking-widest2 uppercase text-stone-400/40 font-medium">Conversations</p>
                <span className="text-[9px] bg-crimson-glow text-crimson-DEFAULT border border-crimson-muted/30 px-1.5 py-0.5 rounded-[2px] font-medium tracking-wide">3 new</span>
              </div>
              <input
                type="text"
                placeholder="Search..."
                className="input-field text-[11px] py-1.5"
              />
            </div>
            <div className="flex-1 overflow-y-auto">
              {CONTACTS.map(c => (
                <div
                  key={c.id}
                  onClick={() => setActiveContact(c)}
                  className={`flex items-start gap-2.5 px-4 py-3 border-b border-white/4 cursor-pointer transition-all ${activeContact.id === c.id ? 'bg-gilt-700/8 border-l-2 border-l-gilt-400/40' : 'hover:bg-white/2'}`}
                >
                  <div className={`w-8 h-8 rounded-[2px] flex items-center justify-center text-[10px] font-medium flex-shrink-0
                    ${c.tag === 'hot' ? 'bg-crimson-glow text-crimson-DEFAULT' : 'bg-amber-glow text-amber-DEFAULT'}`}>
                    {c.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] text-stone-200 truncate">{c.name}</p>
                      <p className="text-[9px] text-stone-400/20 flex-shrink-0 ml-1">{c.time}</p>
                    </div>
                    <p className="text-[10px] text-stone-400/30 font-light truncate mt-0.5">{c.preview}</p>
                  </div>
                  {c.unread > 0 && (
                    <span className="w-4 h-4 rounded-full bg-gilt-400 text-ink-950 text-[8px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {c.unread}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ── Chat main ── */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Header */}
            <div className="px-5 py-3.5 border-b border-white/4 flex items-center gap-3 bg-ink-900/40">
              <div className={`w-8 h-8 rounded-[2px] flex items-center justify-center text-[10px] font-medium flex-shrink-0 ${activeContact.tag === 'hot' ? 'bg-crimson-glow text-crimson-DEFAULT' : 'bg-amber-glow text-amber-DEFAULT'}`}>
                {activeContact.initials}
              </div>
              <div className="flex-1">
                <p className="text-[13px] text-stone-100 font-light">{activeContact.name}</p>
                <p className="text-[10px] text-emerald-DEFAULT mt-0.5">● Active on WhatsApp</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={activeContact.tag}>{activeContact.tag}</Badge>
                <button onClick={() => pushNotif(`Calling ${activeContact.name}...`, 'info')} className="w-7 h-7 flex items-center justify-center text-stone-400/30 hover:text-stone-400/60 text-xs border border-white/6 rounded-[2px] transition-colors">◷</button>
                <button onClick={() => pushNotif('Options panel opened.', 'info')} className="w-7 h-7 flex items-center justify-center text-stone-400/30 hover:text-stone-400/60 text-xs border border-white/6 rounded-[2px] transition-colors">⋯</button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
              {/* Date separator */}
              <div className="divider-label text-[9px] my-2">Today</div>

              {messages.map(m => (
                <div key={m.id} className={`flex flex-col gap-1 max-w-[70%] ${m.from === 'user' ? 'self-end items-end' : 'self-start'}`}>
                  {m.from === 'bot' && (
                    <p className="text-[9px] tracking-widest uppercase text-gilt-400/50 ml-0.5 font-medium">LeadBot AI</p>
                  )}
                  <div className={`px-4 py-2.5 text-[12px] font-light leading-relaxed ${m.from === 'bot' ? 'bubble-bot' : 'bubble-user'}`}>
                    {m.text}
                  </div>
                  <p className={`text-[9px] text-stone-400/20 ${m.from === 'user' ? 'mr-0.5' : 'ml-0.5'}`}>{m.time}</p>
                </div>
              ))}

              {isTyping && (
                <div className="self-start flex flex-col gap-1">
                  <p className="text-[9px] tracking-widest uppercase text-gilt-400/50 ml-0.5 font-medium">LeadBot AI</p>
                  <div className="bubble-bot px-4 py-3 flex gap-1.5 items-center">
                    {[0, 0.2, 0.4].map(d => (
                      <span key={d} className="w-1.5 h-1.5 rounded-full bg-stone-400/30 animate-bounce" style={{ animationDelay: `${d}s` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* AI suggestion pill */}
            <div className="px-5 pb-2">
              <div className="flex gap-2 flex-wrap">
                {["Send pricing sheet", "Schedule demo call", "Tag as hot lead"].map(s => (
                  <button key={s} onClick={() => setInput(s)} className="text-[9px] border border-gilt-600/20 text-gilt-400/50 hover:text-gilt-400/80 hover:border-gilt-600/40 px-3 py-1.5 rounded-[2px] transition-all tracking-wide">
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="px-5 pb-5 pt-2 border-t border-white/4">
              <div className="flex items-center gap-2 bg-ink-800 border border-white/6 rounded-[2px] px-4 py-1 focus-within:border-gilt-600/30 transition-colors">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && send()}
                  placeholder="Type a message, or /ai to generate..."
                  className="flex-1 bg-transparent border-none outline-none text-[12px] text-stone-200 font-light placeholder:text-stone-400/20 py-2.5"
                />
                <button onClick={() => pushNotif('Attachment picker opened.', 'info')} className="text-stone-400/20 hover:text-stone-400/50 text-xs transition-colors">◨</button>
                <button onClick={send} className="btn-gilt px-4 py-1.5 rounded-[2px] text-[10px] tracking-widest ml-2">Send</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
