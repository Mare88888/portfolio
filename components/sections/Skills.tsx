import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionHeader from '@/components/ui/SectionHeader'
import { Cpu, Users } from 'lucide-react'

/* ─── Skills data ────────────────────────────────────────────────────── */
const technicalSkills = [
  {
    skill: 'UI Development & Implementation',
    detail: 'Pixel-perfect interfaces with React & TailwindCSS',
  },
  {
    skill: 'Component Architecture',
    detail: 'Reusable, composable component systems',
  },
  {
    skill: 'REST API Integration',
    detail: 'Frontend-backend communication, data fetching & state',
  },
  {
    skill: 'Responsive & Mobile-First Design',
    detail: 'Cross-device layouts that work at every breakpoint',
  },
  {
    skill: 'Full-Stack Development',
    detail: 'End-to-end features with React + C#/.NET backends',
  },
  {
    skill: 'Git Workflow',
    detail: 'Branching strategies, pull requests, clean commit history',
  },
  {
    skill: 'Performance Optimization',
    detail: 'Core Web Vitals, lazy loading, bundle analysis',
  },
  {
    skill: 'SEO & Web Fundamentals',
    detail: 'Semantic HTML, metadata, accessibility, crawlability',
  },
]

const softSkills = [
  {
    skill: 'Problem-Solving',
    detail: 'Breaking complex challenges into clear, logical steps',
  },
  {
    skill: 'Attention to Detail',
    detail: 'Thoroughness in UI, code quality, and edge cases',
  },
  {
    skill: 'Continuous Learning',
    detail: 'Proactively keeping up with the evolving tech landscape',
  },
  {
    skill: 'Communication',
    detail: 'Clear and professional - in code reviews, docs, and teams',
  },
  {
    skill: 'Adaptability',
    detail: 'Comfortable with ambiguity and shifting requirements',
  },
  {
    skill: 'Self-Motivated',
    detail: 'Independently manages workload and delivers without micromanagement',
  },
]

/* ─── Skill Row ──────────────────────────────────────────────────────── */
function SkillRow({
  skill,
  detail,
  index,
  accent,
}: {
  skill: string
  detail: string
  index: number
  accent: string
}) {
  return (
    <AnimatedSection delay={index * 0.06} direction="left">
      <div className="flex items-start gap-4 py-4 border-b border-white/[0.04] group last:border-0">
        {/* Dot */}
        <div
          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-200 group-hover:scale-150"
          style={{ background: accent, opacity: 0.7 }}
          aria-hidden="true"
        />

        <div className="min-w-0">
          <p className="text-slate-200 text-sm font-medium leading-tight mb-0.5 group-hover:text-white transition-colors">
            {skill}
          </p>
          <p className="text-slate-600 text-xs leading-relaxed">{detail}</p>
        </div>
      </div>
    </AnimatedSection>
  )
}

/* ─── Skills Section ─────────────────────────────────────────────────── */
export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-24 sm:py-32 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="mb-14">
          <SectionHeader
            label="05 // Skills"
            title="Capabilities"
            subtitle="A breakdown of the technical and interpersonal skills I bring to a team."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {/* ── Technical Skills ────────────────────────────────── */}
          <AnimatedSection>
            <div className="glass-card rounded-2xl p-7 h-full">
              {/* Column header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Cpu size={16} className="text-accent" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-white font-display font-semibold">Technical</p>
                  <p className="text-slate-600 text-xs font-mono">{technicalSkills.length} skills</p>
                </div>
              </div>

              <ul aria-label="Technical skills" role="list">
                {technicalSkills.map(({ skill, detail }, i) => (
                  <li key={skill}>
                    <SkillRow
                      skill={skill}
                      detail={detail}
                      index={i}
                      accent="#22D3EE"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          {/* ── Soft Skills ─────────────────────────────────────── */}
          <AnimatedSection delay={0.1}>
            <div className="glass-card rounded-2xl p-7 h-full">
              {/* Column header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-lg bg-violet-soft/10 flex items-center justify-center">
                  <Users size={16} className="text-violet-soft" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-white font-display font-semibold">Soft Skills</p>
                  <p className="text-slate-600 text-xs font-mono">{softSkills.length} skills</p>
                </div>
              </div>

              <ul aria-label="Soft skills" role="list">
                {softSkills.map(({ skill, detail }, i) => (
                  <li key={skill}>
                    <SkillRow
                      skill={skill}
                      detail={detail}
                      index={i}
                      accent="#818CF8"
                    />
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
