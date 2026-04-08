import { useState } from 'react'
import { PageHeader, GiltRule } from '../components/ui/Primitives.jsx'
import { useNotif } from '../store/NotifContext.jsx'

function Toggle({ on, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`relative w-9 h-5 rounded-full flex-shrink-0 transition-all duration-200 ${on ? 'bg-gilt-400/30 border border-gilt-600/40' : 'bg-white/6 border border-white/8'}`}
    >
      <span className={`absolute top-[3px] w-3.5 h-3.5 rounded-full transition-all duration-200 ${on ? 'left-[18px] bg-gilt-400' : 'left-[3px] bg-stone-400/30'}`} />
    </button>
  )
}

function SettingRow({ label, desc, toggle, defaultOn = false }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <div className="flex items-center justify-between py-4 border-b border-white/4 last:border-0 gap-4">
      <div className="flex-1 min-w-0">
        <p className="text-[12px] text-stone-200 font-light">{label}</p>
        {desc && <p className="text-[11px] text-stone-400/30 font-light mt-0.5">{desc}</p>}
      </div>
      {toggle && <Toggle on={on} onToggle={() => setOn(v => !v)} />}
    </div>
  )
}

const SECTIONS = ['General', 'API Keys', 'WhatsApp', 'AI Config', 'Notifications', 'Team', 'Billing']

export default function Settings() {
  const { pushNotif } = useNotif()
  const [activeSection, setActiveSection] = useState('API Keys')
  const [showKey, setShowKey] = useState(false)

  return (
    <div className="max-w-6xl mx-auto">
      <PageHeader title="Settings" subtitle="Configure your LeadBot AI workspace" />

      <div className="grid grid-cols-[180px_1fr] gap-4">
        {/* Settings nav */}
        <div className="flex flex-col gap-0.5">
          {SECTIONS.map(s => (
            <button
              key={s}
              onClick={() => setActiveSection(s)}
              className={`text-left px-3 py-2.5 rounded-[2px] text-[11px] tracking-wide transition-all ${
                activeSection === s
                  ? 'bg-gilt-700/15 text-gilt-400 border border-gilt-600/15'
                  : 'text-stone-400/35 hover:text-stone-400/65 hover:bg-white/2'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Settings content */}
        <div className="flex flex-col gap-3">
          {/* API Keys section */}
          {activeSection === 'API Keys' && (
            <>
              <div className="card rounded-[2px] overflow-hidden">
                <div className="px-5 py-4 border-b border-white/4">
                  <p className="text-[10px] tracking-widest2 uppercase text-stone-400/40 font-medium">API Configuration</p>
                </div>
                <div className="px-5 py-2">
                  {[
                    { label: 'OpenAI API Key',             val: 'sk-proj-••••••••••••••••••••',          mono: true },
                    { label: 'WhatsApp Access Token (Meta)',val: 'EAABs••••••••••••••••••••••••',         mono: true },
                    { label: 'Phone Number ID',             val: '103291234567890',                       mono: true },
                    { label: 'Webhook Verify Token',        val: 'leadbot_webhook_2025',                  mono: true },
                  ].map(field => (
                    <div key={field.label} className="py-4 border-b border-white/4 last:border-0">
                      <label className="text-[9px] tracking-widest2 uppercase text-stone-400/30 mb-2 block font-medium">{field.label}</label>
                      <div className="flex gap-2">
                        <input
                          type={showKey ? 'text' : 'password'}
                          defaultValue={field.val}
                          className="input-field text-[12px] flex-1 font-mono py-2"
                        />
                        <button onClick={() => pushNotif(`${field.label} updated.`, 'success')} className="btn-ghost px-3 py-2 rounded-[2px] text-[9px]">
                          Update
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="accent-amber-400" checked={showKey} onChange={e => setShowKey(e.target.checked)} />
                  <span className="text-[11px] text-stone-400/30 font-light">Reveal API keys</span>
                </label>
                <button onClick={() => pushNotif('Webhook URL copied to clipboard.', 'info')} className="btn-ghost px-4 py-2 rounded-[2px]">
                  Copy Webhook URL
                </button>
              </div>
            </>
          )}

          {/* General section */}
          {activeSection === 'General' && (
            <div className="card rounded-[2px] overflow-hidden">
              <div className="px-5 py-4 border-b border-white/4">
                <p className="text-[10px] tracking-widest2 uppercase text-stone-400/40 font-medium">Workspace Preferences</p>
              </div>
              <div className="px-5">
                <SettingRow label="AI Auto-Reply"     desc="Let AI respond automatically to new incoming messages" toggle defaultOn />
                <SettingRow label="Lead Scoring"      desc="Auto-score leads based on conversation quality and intent" toggle defaultOn />
                <SettingRow label="Smart Routing"     desc="Route hot leads to human agents immediately" toggle defaultOn />
                <SettingRow label="Read Receipts"     desc="Show message read status in conversations" toggle defaultOn />
                <SettingRow label="After-hours Mode"  desc="Enable after-hours auto-responder" toggle />
                <SettingRow label="Duplicate Detection" desc="Flag leads with same phone number" toggle defaultOn />
              </div>
              <div className="px-5 py-4 border-t border-white/4 flex gap-3">
                <button onClick={() => pushNotif('Settings saved.', 'success')} className="btn-gilt px-5 py-2 rounded-[2px]">Save Changes</button>
                <button onClick={() => pushNotif('Reset to defaults.', 'warn')} className="btn-ghost px-5 py-2 rounded-[2px]">Reset</button>
              </div>
            </div>
          )}

          {/* Notifications section */}
          {activeSection === 'Notifications' && (
            <div className="card rounded-[2px] overflow-hidden">
              <div className="px-5 py-4 border-b border-white/4">
                <p className="text-[10px] tracking-widest2 uppercase text-stone-400/40 font-medium">Notification Preferences</p>
              </div>
              <div className="px-5">
                <SettingRow label="New hot leads"          desc="Get notified when a lead is tagged as hot" toggle defaultOn />
                <SettingRow label="Conversion events"      desc="Notify when a lead converts to a customer" toggle defaultOn />
                <SettingRow label="Campaign completions"   desc="Alert when a campaign finishes sending" toggle />
                <SettingRow label="Daily digest email"     desc="Morning summary of yesterday's performance" toggle defaultOn />
                <SettingRow label="Response time alerts"   desc="Alert if avg. response time exceeds threshold" toggle />
                <SettingRow label="WhatsApp number issues" desc="Alert for API errors or rate limits" toggle defaultOn />
              </div>
              <div className="px-5 py-4 border-t border-white/4">
                <button onClick={() => pushNotif('Notification settings saved.', 'success')} className="btn-gilt px-5 py-2 rounded-[2px]">Save</button>
              </div>
            </div>
          )}

          {/* WhatsApp section */}
          {activeSection === 'WhatsApp' && (
            <div className="card rounded-[2px] overflow-hidden">
              <div className="px-5 py-4 border-b border-white/4">
                <p className="text-[10px] tracking-widest2 uppercase text-stone-400/40 font-medium">Connected Numbers</p>
              </div>
              <div className="px-5 py-3">
                {[
                  { num: '+91 98765 00001', name: 'Primary Sales', status: 'active',  msgs: '1,240' },
                  { num: '+91 98765 00002', name: 'Support Line',  status: 'active',  msgs: '892' },
                  { num: '+91 98765 00003', name: 'Follow-up Bot', status: 'paused',  msgs: '0' },
                ].map(n => (
                  <div key={n.num} className="flex items-center gap-4 py-4 border-b border-white/4 last:border-0">
                    <div className="w-8 h-8 rounded-[2px] border border-white/6 flex items-center justify-center text-sm text-stone-400/30 flex-shrink-0">◱</div>
                    <div className="flex-1">
                      <p className="text-[12px] text-stone-200 font-light">{n.name}</p>
                      <p className="text-[10px] text-stone-400/30 font-mono mt-0.5">{n.num}</p>
                    </div>
                    <p className="text-[10px] text-stone-400/25 font-light">{n.msgs} msgs today</p>
                    <span className={`tag ${n.status === 'active' ? 'bg-emerald-glow text-emerald-DEFAULT border border-emerald-muted/30' : 'bg-amber-glow text-amber-DEFAULT border border-amber-muted/30'}`}>
                      {n.status}
                    </span>
                    <button onClick={() => pushNotif(`Managing ${n.name}...`, 'info')} className="text-[9px] border border-white/6 text-stone-400/30 hover:text-stone-400/60 px-2.5 py-1 rounded-[2px] transition-all">
                      Manage
                    </button>
                  </div>
                ))}
              </div>
              <div className="px-5 py-4 border-t border-white/4">
                <button onClick={() => pushNotif('Add number wizard opened.', 'info')} className="btn-ghost px-4 py-2 rounded-[2px]">
                  + Connect Number
                </button>
              </div>
            </div>
          )}

          {/* Billing section */}
          {activeSection === 'Billing' && (
            <div className="flex flex-col gap-3">
              <div className="card rounded-[2px] p-5">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-[9px] tracking-widest2 uppercase text-stone-400/30 font-medium mb-1">Current Plan</p>
                    <p className="font-display text-2xl font-light text-gilt-400">Growth</p>
                  </div>
                  <button onClick={() => pushNotif('Upgrade flow opened.', 'info')} className="btn-gilt px-4 py-2 rounded-[2px]">
                    Upgrade
                  </button>
                </div>
                <div className="gilt-rule mb-5" />
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { l: 'Monthly Price',    v: '₹5,999' },
                    { l: 'Renewal Date',     v: 'Aug 15, 2025' },
                    { l: 'Conversations',    v: 'Unlimited' },
                    { l: 'WhatsApp Numbers', v: '3 / 3 used' },
                    { l: 'Team Members',     v: '4 / 10 seats' },
                    { l: 'Storage',          v: '2.4 GB / 10 GB' },
                  ].map(r => (
                    <div key={r.l} className="flex items-center justify-between py-2 border-b border-white/4">
                      <span className="text-[11px] text-stone-400/30 font-light">{r.l}</span>
                      <span className="text-[11px] text-stone-200 font-light">{r.v}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card rounded-[2px] p-5">
                <p className="text-[10px] tracking-widest2 uppercase text-stone-400/40 font-medium mb-4">Payment Method</p>
                <div className="flex items-center gap-4 p-4 rounded-[2px] bg-ink-800/50 border border-white/4">
                  <span className="text-2xl text-stone-400/30">▣</span>
                  <div>
                    <p className="text-[12px] text-stone-200 font-light">•••• •••• •••• 4242</p>
                    <p className="text-[10px] text-stone-400/25 font-light mt-0.5">Visa · Expires 09/27</p>
                  </div>
                  <button onClick={() => pushNotif('Card management opened.', 'info')} className="btn-ghost px-3 py-1.5 rounded-[2px] ml-auto text-[9px]">
                    Update
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Fallback for other sections */}
          {!['General', 'API Keys', 'WhatsApp', 'Notifications', 'Billing'].includes(activeSection) && (
            <div className="card rounded-[2px] p-8 text-center">
              <p className="text-[11px] text-stone-400/25 tracking-widest uppercase">{activeSection} settings</p>
              <p className="text-[12px] text-stone-400/15 font-light mt-2">Coming soon</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
