'use client'

import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionHeader from '@/components/ui/SectionHeader'

/* ─── Tech data ──────────────────────────────────────────────────────── */
const categories = [
  {
    name: 'Frontend',
    techs: [
      { name: 'React', color: '#61DAFB', bg: 'rgba(97,218,251,0.08)', abbr: 'Re' },
      { name: 'Next.js', color: '#FFFFFF', bg: 'rgba(255,255,255,0.06)', abbr: 'N↗' },
      { name: 'HTML', color: '#E34F26', bg: 'rgba(227,79,38,0.10)', abbr: 'H5' },
      { name: 'TypeScript', color: '#3B82F6', bg: 'rgba(59,130,246,0.10)', abbr: 'TS' },
      { name: 'JavaScript', color: '#F7DF1E', bg: 'rgba(247,223,30,0.08)', abbr: 'JS' },
      { name: 'TailwindCSS', color: '#38BDF8', bg: 'rgba(56,189,248,0.08)', abbr: 'Tw' },
    ],
  },
  {
    name: 'Backend',
    techs: [
      { name: 'C#', color: '#A179DC', bg: 'rgba(161,121,220,0.10)', abbr: 'C#' },
      { name: '.NET', color: '#512BD4', bg: 'rgba(81,43,212,0.10)', abbr: '.N' },
      { name: 'Node.js', color: '#3C873A', bg: 'rgba(60,135,58,0.10)', abbr: 'Nd' },
      { name: 'Java', color: '#F89820', bg: 'rgba(248,152,32,0.10)', abbr: 'Ja' },
      { name: 'Spring Boot', color: '#6DB33F', bg: 'rgba(109,179,63,0.10)', abbr: 'Sb' },
      { name: 'Kotlin', color: '#A97BFF', bg: 'rgba(169,123,255,0.10)', abbr: 'Kt' },
      { name: 'Python', color: '#3776AB', bg: 'rgba(55,118,171,0.10)', abbr: 'Py' },
      { name: 'PostgreSQL', color: '#336791', bg: 'rgba(51,103,145,0.10)', abbr: 'Pg' },
      { name: 'MongoDB', color: '#4DB33D', bg: 'rgba(77,179,61,0.10)', abbr: 'Mg' },
      { name: 'REST APIs', color: '#10B981', bg: 'rgba(16,185,129,0.08)', abbr: 'API' },
    ],
  },
  {
    name: 'Tools & Deployment',
    techs: [
      { name: 'GitHub', color: '#E6EDF3', bg: 'rgba(230,237,243,0.06)', abbr: 'GH' },
      { name: 'Vercel', color: '#FFFFFF', bg: 'rgba(255,255,255,0.06)', abbr: '△' },
      { name: 'Docker', color: '#2496ED', bg: 'rgba(36,150,237,0.10)', abbr: 'Dk' },
    ],
  },
]

/* ─── Tech Icon Card ─────────────────────────────────────────────────── */
function TechCard({
  name,
  color,
  bg,
  abbr,
  index,
}: {
  name: string
  color: string
  bg: string
  abbr: string
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-5%' }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2 },
      }}
      className="group cursor-default"
    >
      <div
        className="relative flex flex-col items-center gap-3 p-4 rounded-xl border transition-all duration-300"
        style={{
          background: bg,
          borderColor: `${color}18`,
        }}
      >
        {/* Icon circle */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-mono font-bold transition-all duration-200 group-hover:scale-110"
          style={{
            background: `${color}15`,
            color: color,
            boxShadow: `0 0 0 1px ${color}20`,
          }}
          aria-hidden="true"
        >
          {abbr}
        </div>

        {/* Tech name */}
        <span
          className="text-xs font-medium text-slate-400 group-hover:text-slate-200 transition-colors duration-200 text-center leading-tight"
        >
          {name}
        </span>

        {/* Hover glow underline */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-0 group-hover:w-3/4 rounded-full transition-all duration-300"
          style={{ background: color, opacity: 0.4 }}
          aria-hidden="true"
        />
      </div>
    </motion.div>
  )
}

/* ─── TechStack Section ──────────────────────────────────────────────── */
export default function TechStack() {
  let globalIndex = 0

  return (
    <section
      id="tech"
      aria-labelledby="tech-heading"
      className="py-24 sm:py-32 px-4"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedSection className="mb-14">
          <SectionHeader
            label="03 // Tech Stack"
            title="Tools I Work With"
            subtitle="Technologies I reach for when building modern web applications, from UI to deployment."
          />
        </AnimatedSection>

        <div className="space-y-10">
          {categories.map(({ name, techs }) => (
            <div key={name}>
              {/* Category label */}
              <p className="text-xs font-mono text-slate-600 tracking-widest uppercase mb-4 flex items-center gap-3">
                {name}
                <span
                  className="flex-1 h-px max-w-[120px]"
                  style={{
                    background: 'linear-gradient(90deg, rgba(255,255,255,0.08), transparent)',
                  }}
                  aria-hidden="true"
                />
              </p>

              {/* Tech grid */}
              <div
                className="grid gap-3"
                style={{
                  gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
                }}
                role="list"
                aria-label={`${name} technologies`}
              >
                {techs.map((tech) => {
                  const idx = globalIndex++
                  return (
                    <div key={tech.name} role="listitem">
                      <TechCard {...tech} index={idx} />
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
