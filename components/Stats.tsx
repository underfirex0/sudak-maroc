'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface StatItem {
  value: number
  suffix: string
  label: string
  description: string
}

const stats: StatItem[] = [
  { value: 2008, suffix: '', label: "Fondée en", description: "Année de création" },
  { value: 15, suffix: '+', label: "Années", description: "D'expertise terrain" },
  { value: 10, suffix: '+', label: "Produits", description: "Certifiés et testés" },
  { value: 100, suffix: '%', label: "Normes", description: "Internationales" },
]

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [display, setDisplay] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true

    const duration = 1800
    const startTime = performance.now()
    const startVal = value > 100 ? value - 80 : 0

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.floor(startVal + (value - startVal) * eased))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, value])

  return (
    <span>
      {display}
      {suffix}
    </span>
  )
}

const marqueeItems = [
  "COLLES À CARRELAGE",
  "ADJUVANTS BÉTON",
  "MORTIER DE CHAPE",
  "ÉTANCHÉITÉ",
  "CONSEIL TECHNIQUE",
  "PRODUCTION LOCALE",
  "NORMES ISO",
  "QUALITÉ GARANTIE",
]

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <>
      {/* Stats Grid */}
      <section ref={ref} className="bg-dark-1 border-y border-dark-4">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-dark-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6, ease: 'easeOut' }}
                className="px-8 py-10 group"
              >
                {/* Small label above */}
                <p className="font-outfit text-[10px] text-cream-faint tracking-ultrawide uppercase mb-2">
                  {stat.label}
                </p>

                {/* Big number */}
                <div className="font-bebas text-[clamp(52px,7vw,80px)] leading-none text-cream group-hover:text-red transition-colors duration-300">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={inView} />
                </div>

                {/* Description */}
                <p className="font-outfit text-xs text-cream-muted mt-2 tracking-wide">
                  {stat.description}
                </p>

                {/* Red accent bar */}
                <div className="mt-4 h-[2px] w-0 bg-red group-hover:w-12 transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee Strip */}
      <div className="bg-red py-3 overflow-hidden">
        <div className="marquee-container">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="font-bebas text-white text-sm tracking-ultrawide mx-8">
                {item}
                <span className="mx-8 text-white/40">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
