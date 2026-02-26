// Each section is a Server Component (or wraps Client Components)
// The page itself remains a Server Component for optimal performance.
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Education from '@/components/sections/Education'
import TechStack from '@/components/sections/TechStack'
import Projects from '@/components/sections/Projects'
import Skills from '@/components/sections/Skills'
import Contact from '@/components/sections/Contact'

/* ─── Page ───────────────────────────────────────────────────────────── */
// Single-page portfolio. Each section has an id used for smooth scroll navigation.
export default function HomePage() {
  return (
    <>
      {/* Hero — full viewport */}
      <Hero />

      {/* Subtle divider gradient between sections */}
      <div
        className="h-px w-full max-w-5xl mx-auto opacity-30"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.4), rgba(129,140,248,0.4), transparent)',
        }}
        aria-hidden="true"
      />

      {/* Content sections */}
      <About />
      <Education />
      <TechStack />
      <Projects />
      <Skills />
      <Contact />
    </>
  )
}
