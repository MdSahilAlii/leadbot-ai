export default function NotifToast({ notif }) {
  const icons = { success: '✦', error: '◆', info: '◈', warn: '◇' }
  const colors = {
    success: 'border-emerald-DEFAULT/30 text-emerald-DEFAULT',
    error:   'border-crimson-DEFAULT/30 text-crimson-DEFAULT',
    info:    'border-gilt-400/30 text-gilt-400',
    warn:    'border-amber-DEFAULT/30 text-amber-DEFAULT',
  }
  return (
    <div className={`
      pointer-events-auto card animate-fade-up
      px-4 py-3 flex items-start gap-3 min-w-[280px] max-w-[340px]
      border ${colors[notif.type] || colors.info}
    `}>
      <span className="text-xs mt-0.5 flex-shrink-0">{icons[notif.type] || '◈'}</span>
      <p className="text-[12px] text-stone-100 font-light leading-relaxed">{notif.msg}</p>
    </div>
  )
}
