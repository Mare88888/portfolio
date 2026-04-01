import { Github, Linkedin, Mail } from 'lucide-react'

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/Mare88888', // Updated with your actual GitHub
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/marko-lempl-067891ab/', // Updated with actual LinkedIn
    icon: Linkedin,
  },
  {
    label: 'Email',
    href: 'mailto:marko.lempl4@gmail.com', // Update with your actual email
    icon: Mail,
  },
]

/* ─── Footer ─────────────────────────────────────────────────────────── */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative border-t border-white/[0.06] bg-dark-surface"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Subtle top gradient line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/2 max-w-sm"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.3), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Wordmark */}
          <div className="font-display font-bold text-lg">
            <span className="text-gradient">ML</span>
            <span className="text-slate-600 ml-1 font-mono text-sm">.dev</span>
          </div>

          {/* Social links */}
          <ul className="flex items-center gap-2" role="list" aria-label="Social links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  aria-label={label}
                  className="flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-accent hover:bg-accent/10 border border-transparent hover:border-accent/20 transition-all duration-200"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          {/* Copyright */}
          <p className="text-slate-600 text-sm flex items-center gap-1.5 font-mono">
            Built with{' '}
            <span className="text-accent font-medium">Next.js</span> &amp;{' '}
            <span className="text-cyan-600 font-medium">Tailwind</span>
            <span className="mx-1 text-slate-700">·</span>
            <span>© {year} Marko Lempl</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
