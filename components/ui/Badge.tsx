interface BadgeProps {
  children: React.ReactNode
  color?: 'cyan' | 'indigo' | 'slate' | 'green' | 'orange'
  className?: string
}

/* ─── Tech Badge ─────────────────────────────────────────────────────── */
// Small pill badge used for tech stack labels on project cards
const Badge = ({ children, color = 'cyan', className = '' }: BadgeProps) => {
  const colors = {
    cyan: 'bg-cyan-400/10 text-cyan-300 border-cyan-400/20',
    indigo: 'bg-indigo-400/10 text-indigo-300 border-indigo-400/20',
    slate: 'bg-slate-400/10 text-slate-300 border-slate-400/20',
    green: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
    orange: 'bg-orange-400/10 text-orange-300 border-orange-400/20',
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-medium border ${colors[color]} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
