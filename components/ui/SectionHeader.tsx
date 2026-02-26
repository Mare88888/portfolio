interface SectionHeaderProps {
  label: string       // e.g. "01 // ABOUT"
  title: string       // Main heading
  subtitle?: string   // Optional supporting text
  centered?: boolean
  className?: string
}

/* ─── SectionHeader ──────────────────────────────────────────────────── */
// Consistent header pattern used across all page sections.
// Shows a mono-spaced label above the main title for editorial rhythm.
const SectionHeader = ({
  label,
  title,
  subtitle,
  centered = false,
  className = '',
}: SectionHeaderProps) => {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {/* Mono label — e.g. "01 // ABOUT" */}
      <p className="section-label mb-3">{label}</p>

      {/* Main section title */}
      <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
        {title}
      </h2>

      {/* Optional subtitle */}
      {subtitle && (
        <p className="mt-4 text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeader
