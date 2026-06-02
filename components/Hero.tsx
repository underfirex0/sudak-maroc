'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowDown, MapPin } from 'lucide-react'

const stagger = {
  container: {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.4,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] },
    },
  },
}

export default function Hero() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const handleScroll = () => {
    const el = document.querySelector('#about')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-end overflow-hidden">
      {/* Factory Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/factory.webp"
          alt="Usine Sudak Maroc, Agadir"
          fill
          priority
          className="object-cover object-center scale-105"
          style={{ filter: 'brightness(0.45) saturate(0.8)' }}
        />
        {/* Multi-layer gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/50 to-dark/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
        {/* Red vignette */}
        <div className="absolute bottom-0 left-0 w-1/2 h-1/3 bg-gradient-to-tr from-red/10 to-transparent" />
      </div>

      {/* Watermark / Background Text */}
      <div className="absolute inset-0 z-0 flex items-center justify-end pr-4 md:pr-8 overflow-hidden pointer-events-none">
        <span
          className="font-bebas text-[clamp(120px,22vw,320px)] leading-none text-white/[0.04] select-none"
          aria-hidden="true"
        >
          SUDAK
        </span>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 z-0 grid-pattern opacity-40" />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28">
        <motion.div
          variants={stagger.container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={stagger.item} className="mb-6">
            <span className="inline-flex items-center gap-2 bg-red/15 border border-red/30 text-red text-xs font-outfit font-medium px-4 py-1.5 tracking-ultrawide uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-red animate-pulse" />
              Votre Partenaire Qualité Depuis 2008
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={stagger.item}
            className="font-bebas text-[clamp(52px,9vw,110px)] leading-[0.92] text-cream mb-4"
          >
            LA CHIMIE
            <br />
            <span className="text-red">QUI BÂTIT</span>
            <br />
            LE MAROC
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={stagger.item}
            className="font-outfit text-base md:text-lg text-cream-muted max-w-lg leading-relaxed mb-8"
          >
            Colles à carrelage & adjuvants pour mortier et béton de haute performance,
            fabriqués à Agadir conformément aux normes internationales.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={stagger.item} className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                const el = document.querySelector('#products')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="bg-red hover:bg-red-dark text-white font-outfit font-medium px-7 py-3.5 text-sm tracking-wide transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,33,40,0.4)] hover:-translate-y-0.5 active:translate-y-0"
            >
              Découvrir Nos Produits
            </button>
            <button
              onClick={() => {
                const el = document.querySelector('#contact')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="border border-cream/25 hover:border-cream/60 text-cream font-outfit font-medium px-7 py-3.5 text-sm tracking-wide transition-all duration-300 hover:bg-cream/5 hover:-translate-y-0.5 active:translate-y-0"
            >
              Demander un Devis
            </button>
          </motion.div>

          {/* Location Tag */}
          <motion.div
            variants={stagger.item}
            className="flex items-center gap-2 mt-10 text-cream-faint"
          >
            <MapPin size={13} className="text-red flex-shrink-0" />
            <span className="font-outfit text-xs tracking-widest uppercase">
              Route Takad, Agadir 80000 — Maroc
            </span>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          onClick={handleScroll}
          className="absolute right-10 bottom-10 hidden md:flex flex-col items-center gap-2 text-cream-faint hover:text-cream transition-colors group"
          aria-label="Défiler vers le bas"
        >
          <span className="font-outfit text-[10px] tracking-mega uppercase rotate-90 mb-1">Défiler</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ArrowDown size={16} className="text-red group-hover:text-red-light" />
          </motion.div>
        </motion.button>
      </div>

      {/* Bottom Red Line Accent */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="h-[2px] bg-gradient-to-r from-red via-red/50 to-transparent w-2/3" />
      </div>
    </section>
  )
}
