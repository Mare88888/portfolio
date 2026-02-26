import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
  href?: string
  target?: string
  rel?: string
}

/* ─── Button ─────────────────────────────────────────────────────────── */
// Reusable button component with three variants:
// - primary: filled cyan, strong CTA
// - secondary: outlined border, secondary CTA
// - ghost: transparent, subtle CTA
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', href, target, rel, children, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-sans font-medium rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg disabled:opacity-50 disabled:pointer-events-none select-none btn-shimmer'

    const variants = {
      primary:
        'bg-accent text-dark-bg hover:bg-cyan-300 active:bg-cyan-500 shadow-glow-sm hover:shadow-glow-md',
      secondary:
        'border border-white/10 text-slate-200 hover:border-accent/40 hover:text-white hover:bg-accent/5 active:bg-accent/10',
      ghost:
        'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04] active:bg-white/[0.08]',
    }

    const sizes = {
      sm: 'h-9 px-4 text-sm',
      md: 'h-11 px-6 text-[0.9375rem]',
      lg: 'h-13 px-8 text-base',
    }

    const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

    // Render as <a> when href is provided (for external/internal links)
    if (href) {
      return (
        <a
          href={href}
          target={target}
          rel={rel}
          className={classes}
          aria-label={props['aria-label']}
        >
          {children}
        </a>
      )
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
