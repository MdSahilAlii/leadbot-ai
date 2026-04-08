import { useState } from 'react'
import { PageHeader, GiltRule, Badge } from '../components/ui/Primitives.jsx'
import { useNotif } from '../store/NotifContext.jsx'

const DOCS = [
  { name: 'Product FAQ v2.pdf',    size: '2.4 MB', trained: '3 days ago', status: 'active',  chunks: 142 },
  { name: 'Sales SOP 2025.docx',   size: '1.1 MB', trained: '1 week ago', status: 'active',  chunks: 89  },
  { name: 'Pricing Sheet Q2.txt',  size: '48 KB',  trained: '2 weeks ago',status: 'active',  chunks: 24  },
  { name: 'Objection Handlers.pdf',size: '780 KB', trained: 'Processing…',status: 'paused',  chunks: 0   },
]

const FAQS = [
  { q: 'What is your pricing?',              a: 'We offer plans starting at ₹1,999/month with a 14-day free trial.' },
  { q: 'Do you offer a free trial?',         a: 'Yes! 14-day free trial, no credit card required.' },
  { q: 'Which WhatsApp API do you use?',     a: 'We integrate with Meta Cloud API and Twilio for WhatsApp Business.' },
  { q: 'How long does setup take?',          a: 'You can go live in under 8 minutes with our guided onboarding.' },
  { q: 'Can I train the bot on custom data?',a: 'Yes, upload PDFs, DOCX, or TXT files in the AI Training panel.' },
  { q: 'Is there a message limit?',          a: 'Growth and Enterprise plans have unlimited conversations.' },
]

export default function AITraining() {
  const { pushNotif } = useNotif()
  const [question, setQuestion] = useState('')
  const [answer, setAnswer]     = useState('')
  const [faqs, setFaqs]         = useState(FAQS)
  const [dragging, setDragging] = useState(false)
  const [expanded, setExpanded] = useState(null)

  const addFaq = () => {
    if (!question.trim() || !answer.trim()) return
    setFaqs(f => [...f, { q: question, a: answer }])
    setQuestion('')
    setAnswer('')
    pushNotif('FAQ added to training data.', 'success')
  }

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader
        title="AI Training"
        subtitle="Teach your bot to respond like your best sales rep"
        action={
          <button onClick={() => pushNotif('Training job started — this takes ~2 minutes.', 'info')} className="btn-gilt px-4 py-2 rounded-[2px]">
            ◆ Re-train Model
          </button>
        }
      />

      {/* Training status bar */}
      <div className="card rounded-[2px] p-4 mb-6 flex items-center gap-4">
        <div className="w-2 h-2 rounded-full bg-emerald-DEFAULT animate-pulse-slow flex-shrink-0" />
        <div className="flex-1">
          <p className="text-[11px] text-stone-200 font-light">Model status: <span className="text-emerald-DEFAULT">Trained &amp; Active</span></p>
          <p className="text-[10px] text-stone-400/30 font-light mt-0.5">Last trained 3 days ago · 255 knowledge chunks · GPT-4 Turbo base</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-stone-400/25 font-light tracking-widest uppercase">Accuracy score</p>
          <p className="font-display text-2xl font-light text-gilt-400">96.2%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left column */}
        <div className="flex flex-col gap-4">
          {/* Upload zone */}
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); pushNotif('File uploaded. Processing...', 'success') }}
            onClick={() => pushNotif('File picker opened.', 'info')}
            className={`
              card rounded-[2px] border-dashed cursor-pointer transition-all duration-200
              flex flex-col items-center justify-center py-10 px-6 text-center
              ${dragging ? 'border-gilt-400/40 bg-gilt-700/5' : 'border-white/8 hover:border-gilt-600/25 hover:bg-white/1'}
            `}
          >
            <div className="text-3xl mb-3 text-stone-400/20">◨</div>
            <p className="text-[13px] font-light text-stone-200/60 mb-1">Drop training files here</p>
            <p className="text-[11px] text-stone-400/25 font-light">
              PDF, DOCX, TXT — up to 10 MB each
            </p>
            <p className="text-[10px] text-gilt-400/40 mt-3 tracking-widest uppercase">or click to browse</p>
          </div>

          {/* Uploaded docs */}
          <div className="card rounded-[2px] overflow-hidden">
            <div className="px-5 py-4 border-b border-white/4 flex items-center justify-between">
              <p className="text-[10px] tracking-widest2 uppercase text-stone-400/40 font-medium">Uploaded Documents</p>
              <span className="text-[9px] text-emerald-DEFAULT tracking-widest">● {DOCS.filter(d=>d.status==='active').length} active</span>
            </div>
            {DOCS.map((doc, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3.5 border-b border-white/4 last:border-0 hover:bg-white/2 transition-colors">
                <span className="text-stone-400/25 text-sm flex-shrink-0">◨</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] text-stone-200 font-light truncate">{doc.name}</p>
                  <p className="text-[10px] text-stone-400/25 font-light mt-0.5">
                    {doc.size} · Trained {doc.trained}
                    {doc.chunks > 0 && <span className="text-stone-400/20"> · {doc.chunks} chunks</span>}
                  </p>
                </div>
                <Badge variant={doc.status}>{doc.status}</Badge>
                <button
                  onClick={() => pushNotif(`Removing ${doc.name}...`, 'warn')}
                  className="w-6 h-6 flex items-center justify-center text-stone-400/15 hover:text-crimson-DEFAULT transition-colors text-xs"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Manual FAQ */}
          <div className="card rounded-[2px] p-5">
            <p className="text-[10px] tracking-widest2 uppercase text-stone-400/40 font-medium mb-4">Add FAQ Manually</p>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-[9px] tracking-widest2 uppercase text-stone-400/30 mb-1.5 block font-medium">Question</label>
                <input
                  type="text"
                  placeholder="e.g. What is your pricing?"
                  value={question}
                  onChange={e => setQuestion(e.target.value)}
                  className="input-field text-[12px] py-2"
                />
              </div>
              <div>
                <label className="text-[9px] tracking-widest2 uppercase text-stone-400/30 mb-1.5 block font-medium">Answer</label>
                <textarea
                  placeholder="Type the answer your bot should give..."
                  value={answer}
                  onChange={e => setAnswer(e.target.value)}
                  rows={3}
                  className="input-field text-[12px] py-2 resize-none"
                />
              </div>
              <button onClick={addFaq} className="btn-gilt w-full py-2.5 rounded-[2px]">
                Add to Training Data
              </button>
            </div>
          </div>

          {/* FAQ list */}
          <div className="card rounded-[2px] overflow-hidden">
            <div className="px-5 py-4 border-b border-white/4 flex items-center justify-between">
              <p className="text-[10px] tracking-widest2 uppercase text-stone-400/40 font-medium">Saved FAQs</p>
              <span className="text-[10px] text-stone-400/25 font-mono">{faqs.length} entries</span>
            </div>
            <div className="flex flex-col">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="border-b border-white/4 last:border-0 cursor-pointer hover:bg-white/2 transition-colors"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  <div className="flex items-center gap-3 px-5 py-3.5">
                    <span className="text-gilt-400/40 text-[10px] font-mono w-5 flex-shrink-0">{String(i+1).padStart(2,'0')}</span>
                    <p className="text-[12px] text-stone-200/70 font-light flex-1">{faq.q}</p>
                    <span className="text-stone-400/20 text-xs flex-shrink-0">{expanded === i ? '▾' : '›'}</span>
                  </div>
                  {expanded === i && (
                    <div className="px-5 pb-3.5 pl-12">
                      <p className="text-[11px] text-stone-400/40 font-light leading-relaxed border-l border-gilt-600/20 pl-3">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
