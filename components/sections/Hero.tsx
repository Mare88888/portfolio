'use client'

import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Github, Mail } from 'lucide-react'

/* ─── Animation variants ─────────────────────────────────────────────── */
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] },
  },
}

/* ─── Hero ───────────────────────────────────────────────────────────── */
// Full-viewport hero with:
// - Animated radial gradient blobs (CSS keyframes)
// - Staggered Framer Motion text reveal
// - Gradient animated name text
// - Dual CTAs and social quick-links
// - Subtle scroll indicator
export default function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      aria-label="Hero — Marko Lempl, Junior Full-Stack Developer"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4"
    >
      {/* ── Ambient Glow Orbs ──────────────────────────────────────── */}
      {/* Large blurred orbs create depth without distracting from content */}
      <div aria-hidden="true" className="pointer-events-none select-none">
        {/* Cyan orb — top left */}
        <div
          className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full opacity-[0.12] animate-float"
          style={{
            background: 'radial-gradient(circle, #22D3EE 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Indigo orb — bottom right */}
        <div
          className="absolute -bottom-48 -right-24 w-[600px] h-[600px] rounded-full opacity-[0.10] animate-float-delayed"
          style={{
            background: 'radial-gradient(circle, #818CF8 0%, transparent 70%)',
            filter: 'blur(100px)',
          }}
        />
        {/* Small accent orb — center */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full opacity-[0.06] animate-glow-pulse"
          style={{
            background: 'radial-gradient(circle, #22D3EE 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* ── Content ────────────────────────────────────────────────── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center max-w-4xl mx-auto"
      >
        {/* Available badge */}
        <motion.div variants={item} className="flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-400 text-sm font-mono">
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"
              aria-hidden="true"
            />
            Available for opportunities
          </span>
        </motion.div>

        {/* Main heading — animated gradient */}
        <motion.h1
          variants={item}
          className="font-display font-extrabold leading-[1.05] mb-4"
        >
          <span
            className="text-gradient-animated block"
            style={{ fontSize: 'clamp(3rem, 10vw, 7rem)' }}
          >
            Marko Lempl
          </span>
        </motion.h1>

        {/* Role / subtitle */}
        <motion.p
          variants={item}
          className="font-mono text-accent/80 text-sm sm:text-base tracking-[0.2em] uppercase mb-6"
        >
          ── Junior Full-Stack Developer ──
        </motion.p>

        {/* Positioning statement */}
        <motion.p
          variants={item}
          className="text-slate-400 text-lg sm:text-xl leading-relaxed max-w-xl mx-auto mb-10"
        >
          I build modern, high-performance web applications with{' '}
          <span className="text-slate-200 font-medium">React</span> and{' '}
          <span className="text-slate-200 font-medium">Next.js</span> — focused
          on clean architecture, performance, and elegant user experiences.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <button
            onClick={() => scrollToSection('projects')}
            className="inline-flex items-center gap-2.5 h-12 px-8 text-sm font-semibold rounded-xl bg-accent text-dark-bg hover:bg-cyan-300 active:scale-[0.97] transition-all duration-200 shadow-glow-sm hover:shadow-glow-md btn-shimmer"
          >
            View Projects
            <ArrowRight size={16} aria-hidden="true" />
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center gap-2.5 h-12 px-8 text-sm font-semibold rounded-xl border border-white/10 text-slate-300 hover:border-accent/30 hover:text-white hover:bg-accent/5 active:scale-[0.97] transition-all duration-200"
          >
            Contact Me
          </button>
        </motion.div>

        {/* Quick social links */}
        <motion.div
          variants={item}
          className="flex items-center justify-center gap-3"
        >
          <a
            href="https://github.com/markolempl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex items-center justify-center w-10 h-10 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.06] border border-transparent hover:border-white/[0.08] transition-all duration-200"
          >
            <Github size={18} aria-hidden="true" />
          </a>
          <a
            href="mailto:marko.lempl@gmail.com"
            aria-label="Send email"
            className="flex items-center justify-center w-10 h-10 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.06] border border-transparent hover:border-white/[0.08] transition-all duration-200"
          >
            <Mail size={18} aria-hidden="true" />
          </a>
          {/* Location tag */}
          <span className="flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-slate-600 border border-white/[0.06] rounded-lg">
            <span aria-hidden="true">📍</span>
            Maribor, Slovenia
          </span>
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ───────────────────────────────────────── */}
      <motion.button
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 hover:text-accent transition-colors duration-200 group"
      >
        <span className="text-[0.65rem] font-mono tracking-widest uppercase">Scroll</span>
        <ArrowDown
          size={16}
          className="animate-bounce group-hover:text-accent"
          aria-hidden="true"
        />
      </motion.button>
    </section>
  )
}
