import clsx from 'clsx'

export function Badge({ children, variant = 'default', className }) {
  const variants = {
    default:    'bg-white/4 text-stone-200 border border-white/6',
    hot:        'bg-crimson-glow text-crimson-DEFAULT border border-crimson-muted/30',
    warm:       'bg-amber-glow text-amber-DEFAULT border border-amber-muted/30',
    cold:       'bg-sapphire-glow text-sapphire-DEFAULT border border-sapphire-muted/30',
    interested: 'bg-emerald-glow text-emerald-DEFAULT border border-emerald-muted/30',
    gilt:       'bg-gilt-700/20 text-gilt-300 border border-gilt-600/30',
    active:     'bg-emerald-glow text-emerald-DEFAULT border border-emerald-muted/30',
    paused:     'bg-amber-glow text-amber-DEFAULT border border-amber-muted/30',
    draft:      'bg-white/4 text-stone-300 border border-white/6',
  }
  return (
    <span className={clsx('tag', variants[variant] || variants.default, className)}>
      {children}
    </span>
  )
}

export function Btn({ children, variant = 'gilt', className, onClick, type = 'button', disabled }) {
  const base = 'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] cursor-pointer transition-all duration-200 select-none'
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(base, `btn-${variant}`, disabled && 'opacity-40 cursor-not-allowed', className)}
    >
      {children}
    </button>
  )
}

export function GiltRule({ className }) {
  return <div className={clsx('gilt-rule', className)} />
}

export function SectionLabel({ children }) {
  return (
    <p className="text-[9px] tracking-widest2 uppercase text-stone-400/50 font-medium">
      {children}
    </p>
  )
}

export function MetricCard({ label, value, delta, deltaUp, accent, sub, className }) {
  return (
    <div className={clsx('card p-5 flex flex-col gap-3 rounded-[2px] cursor-default group', className)}>
      <p className="text-[9px] tracking-widest2 uppercase text-stone-300/40 font-medium">{label}</p>
      <div className="flex items-end justify-between gap-2">
        <p className={clsx('font-display text-4xl font-light leading-none tracking-tight', accent || 'text-stone-50')}>
          {value}
        </p>
        {delta && (
          <span className={clsx('text-[11px] font-light mb-0.5', deltaUp ? 'delta-up' : 'delta-down')}>
            {deltaUp ? '↑' : '↓'} {delta}
          </span>
        )}
      </div>
      {sub && <p className="text-[11px] text-stone-400/40 font-light">{sub}</p>}
    </div>
  )
}

export function Input({ placeholder, type = 'text', value, onChange, className, autoFocus }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      autoFocus={autoFocus}
      className={clsx('input-field', className)}
    />
  )
}

export function Textarea({ placeholder, value, onChange, rows = 4, className }) {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      rows={rows}
      className={clsx('input-field resize-none', className)}
    />
  )
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between mb-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-3xl font-light tracking-tight text-stone-50">{title}</h1>
        {subtitle && <p className="text-[12px] text-stone-400/50 font-light tracking-wide">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
