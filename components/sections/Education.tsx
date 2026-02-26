import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionHeader from '@/components/ui/SectionHeader'
import { GraduationCap, MapPin, Calendar, CheckCircle2 } from 'lucide-react'

const highlights = [
  'Core CS fundamentals: algorithms, data structures, and object-oriented programming',
  'Web development — frontend architecture and modern JavaScript ecosystem',
  'Database design and SQL fundamentals',
  'Software engineering principles: design patterns, testing, and code maintainability',
  'Computer networks, operating systems, and system-level programming concepts',
  'Team-based software projects simulating real-world development workflows',
]

/* ─── Education ──────────────────────────────────────────────────────── */
export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-24 sm:py-32 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="mb-14">
          <SectionHeader
            label="02 // Education"
            title="Academic Background"
          />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          {/* Education card */}
          <div className="relative glass-card rounded-2xl overflow-hidden">
            {/* Top accent line */}
            <div
              className="h-px w-full"
              style={{
                background: 'linear-gradient(90deg, #22D3EE, #818CF8, transparent)',
              }}
              aria-hidden="true"
            />

            <div className="p-8 sm:p-10 lg:p-12">
              <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16">

                {/* ── Left: Institution info ──────────────────────── */}
                <div>
                  {/* Degree badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 mb-6">
                    <GraduationCap size={14} className="text-accent" aria-hidden="true" />
                    <span className="text-accent text-xs font-mono tracking-wide">
                      Bachelor&apos;s Degree
                    </span>
                  </div>

                  {/* Degree title */}
                  <h3
                    id="education-heading"
                    className="font-display font-bold text-white text-2xl sm:text-3xl leading-tight mb-2"
                  >
                    Computer Science &amp;{' '}
                    <span className="text-gradient">Information Technology</span>
                  </h3>

                  {/* Institution */}
                  <p className="text-slate-300 text-lg font-medium mb-6">
                    University of Maribor — Faculty of Electrical Engineering
                    and Computer Science (FERI)
                  </p>

                  {/* Meta: location + date */}
                  <div className="flex flex-wrap items-center gap-4 mb-8">
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <MapPin size={13} className="text-slate-600" aria-hidden="true" />
                      <span>Maribor, Slovenia</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-slate-700" aria-hidden="true" />
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <Calendar size={13} className="text-slate-600" aria-hidden="true" />
                      <span>Expected graduation: 2026</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div>
                    <p className="text-slate-500 text-xs font-mono tracking-widest uppercase mb-4">
                      Key Areas of Study
                    </p>
                    <ul
                      className="space-y-3"
                      aria-label="Areas of study"
                    >
                      {highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-slate-400 text-sm sm:text-[0.9375rem] leading-relaxed"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-accent/70 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* ── Right: Decorative FERI logo area ───────────── */}
                <div className="hidden lg:flex flex-col items-center justify-start pt-2">
                  <div
                    className="w-28 h-28 rounded-2xl flex items-center justify-center"
                    style={{
                      background:
                        'radial-gradient(circle at center, rgba(34,211,238,0.12), rgba(129,140,248,0.08))',
                      border: '1px solid rgba(34,211,238,0.12)',
                    }}
                    aria-hidden="true"
                  >
                    <div className="text-center">
                      <p className="font-display font-black text-3xl text-gradient leading-none">
                        UM
                      </p>
                      <p className="font-mono text-[0.6rem] text-slate-600 tracking-widest uppercase mt-1">
                        FERI
                      </p>
                    </div>
                  </div>

                  {/* Status pill */}
                  <div className="mt-4 px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/20">
                    <span className="text-emerald-400 text-xs font-mono">In Progress</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
