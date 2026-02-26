'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number    // Stagger delay in seconds
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
}

/* ─── AnimatedSection ────────────────────────────────────────────────── */
// Wraps any section with a viewport-triggered fade + slide animation.
// Uses Framer Motion's useInView for efficient scroll detection.
const AnimatedSection = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: AnimatedSectionProps) => {
  const ref = useRef<HTMLDivElement>(null)
  // Trigger once when 10% of the element is visible
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' })

  const directionOffset = {
    up: { y: 32, x: 0 },
    down: { y: -32, x: 0 },
    left: { y: 0, x: 32 },
    right: { y: 0, x: -32 },
    none: { y: 0, x: 0 },
  }

  const initial = {
    opacity: 0,
    ...directionOffset[direction],
  }

  const animate = isInView
    ? { opacity: 1, y: 0, x: 0 }
    : initial

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98], // Custom ease: smooth deceleration
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default AnimatedSection
