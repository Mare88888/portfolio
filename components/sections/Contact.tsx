import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionHeader from '@/components/ui/SectionHeader'
import { Github, Linkedin, Mail, MapPin, Clock, MessageCircle, ArrowUpRight } from 'lucide-react'

/* ─── Contact links ──────────────────────────────────────────────────── */
const contactLinks = [
  {
    label: 'Email',
    value: 'marko.lempl4@gmail.com',
    href: 'mailto:marko.lempl4@gmail.com',
    icon: Mail,
    color: '#22D3EE',
  },
  {
    label: 'GitHub',
    value: 'github.com/Mare88888',
    href: 'https://github.com/Mare88888',
    icon: Github,
    color: '#E6EDF3',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/marko-lempl-067891ab',
    href: 'https://www.linkedin.com/in/marko-lempl-067891ab/',
    icon: Linkedin,
    color: '#0A66C2',
  },
]

/* ─── Contact Section ────────────────────────────────────────────────── */
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 sm:py-32 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="mb-14">
          <SectionHeader
            label="06 // Contact"
            title="Let's Work Together"
            subtitle="Open to remote, relocation, and on-site roles. If you think I'd be a good fit, feel free to reach out."
          />
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* ── Left: Intro + details ──────────────────────────────── */}
          <AnimatedSection direction="left" className="space-y-5">
            <div className="glass-card rounded-2xl p-8 sm:p-10">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
                <MessageCircle size={26} className="text-accent" aria-hidden="true" />
              </div>
              <h3
                id="contact-heading"
                className="font-display font-bold text-white text-2xl sm:text-3xl leading-tight mb-4"
              >
                Feel free to get in touch
              </h3>
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
                The easiest way to reach me is through email, GitHub, or LinkedIn.
                Pick whichever you prefer - I&apos;ll get back to you as soon as possible.
              </p>
            </div>

            <div className="glass-card rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-3 text-slate-400 text-sm">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <MapPin size={15} className="text-accent" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-slate-200 font-medium text-sm">Location</p>
                  <p className="text-slate-500 text-xs">Maribor area, Slovenia (CET / UTC+1)</p>
                </div>
              </div>

              <div className="h-px bg-white/[0.06]" aria-hidden="true" />

              <div className="flex items-center gap-3 text-slate-400 text-sm">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Clock size={15} className="text-accent" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-slate-200 font-medium text-sm">Response time</p>
                  <p className="text-slate-500 text-xs">Usually within 1-2 business days</p>
                </div>
              </div>
            </div>

            <div
              className="rounded-xl p-4 sm:p-5 border border-emerald-400/20"
              style={{ background: 'rgba(52,211,153,0.05)' }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"
                  aria-hidden="true"
                />
                <p className="text-emerald-400 text-sm font-medium">
                  Currently available for new opportunities
                </p>
              </div>
              <p className="mt-2 text-slate-500 text-sm leading-relaxed">
                Open to remote, relocation, and local on-site roles. Available for
                full-time and contract work.
              </p>
            </div>
          </AnimatedSection>

          {/* ── Right: Contact links ─────────────────────────────────── */}
          <AnimatedSection direction="right" delay={0.1}>
            <div className="glass-card rounded-2xl p-6 sm:p-8 lg:min-h-full flex flex-col">
              <p className="text-xs font-mono text-slate-600 tracking-widest uppercase mb-5">
                Where to reach me
              </p>

              <ul className="space-y-4 flex-1" role="list" aria-label="Contact links">
                {contactLinks.map(({ label, value, href, icon: Icon, color }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('mailto') ? undefined : '_blank'}
                      rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                      className="group flex items-center gap-4 p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-accent/25 hover:bg-accent/[0.04] transition-all duration-200"
                      aria-label={`${label}: ${value}`}
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                        style={{
                          background: `${color}14`,
                          border: `1px solid ${color}25`,
                        }}
                      >
                        <Icon size={20} style={{ color }} aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-mono text-slate-600 mb-1">{label}</p>
                        <p className="text-slate-200 text-sm sm:text-base font-medium group-hover:text-white transition-colors truncate">
                          {value}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="text-slate-600 shrink-0 transition-all duration-200 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
