'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Layers, Star, Package, Paintbrush, Grid3X3, ShieldCheck, ArrowRight } from 'lucide-react'

interface Product {
  icon: React.ElementType
  name: string
  tagline: string
  description: string
  specs: string[]
  badge?: string
}

const products: Product[] = [
  {
    icon: Layers,
    name: "Colles Grises",
    tagline: "Adhésif mortier haute performance",
    description:
      "Mortiers-colles ciment pour la pose de carreaux céramiques en intérieur et extérieur. Excellente adhérence et maniabilité optimale pour les professionnels.",
    specs: ["Sac 25 Kg", "Sac 20 Kg", "Int. & Ext."],
    badge: "Bestseller",
  },
  {
    icon: Star,
    name: "Colles Blanches",
    tagline: "Finition premium sans tâches",
    description:
      "1ère gamme de colle à carrelage, premier choix pour les supports subissant la vaporisation. Idéale pour grands formats et carrelages clairs.",
    specs: ["Sac 25 Kg", "Classe C1", "Blanc pur"],
    badge: "Premium",
  },
  {
    icon: Package,
    name: "SUDAK COLLE",
    tagline: "Meilleur rapport qualité/prix",
    description:
      "Solution optimale pour la pose de carreaux céramiques. Représente le meilleur équilibre entre performance et accessibilité pour les chantiers de tout type.",
    specs: ["Sac 25 Kg", "Céramique", "Polyvalent"],
  },
  {
    icon: Paintbrush,
    name: "SUDAKENDUIT",
    tagline: "Enduit de lissage extra-fin",
    description:
      "Enduit de lissage intérieur pour lisser et légaliser les supports. Prépare parfaitement les murs avant tout revêtement final. Finition irréprochable.",
    specs: ["Sac 25 Kg", "Intérieur", "Extra-fin"],
  },
  {
    icon: Grid3X3,
    name: "Mortier de Chape",
    tagline: "Chape premium pour tous sols",
    description:
      "Mortier de chape haute résistance pour tous types de sols, en neuf ou rénovation. Excellente planéité et durabilité dans le temps.",
    specs: ["Sac 25 Kg", "Tous sols", "Haute rés."],
  },
  {
    icon: ShieldCheck,
    name: "Étanchéité",
    tagline: "Protection contre l'humidité",
    description:
      "Solutions complètes contre l'humidité et les infiltrations d'eau. Protection durable pour vos ouvrages béton, sous-sols, toitures terrasses et façades.",
    specs: ["Sac 25 Kg", "Anti-humidité", "1kg × 25"],
    badge: "Nouveau",
  },
]

export default function Products() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="products" className="py-24 md:py-36 bg-dark-1 grid-pattern" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="font-outfit text-xs text-red tracking-mega uppercase font-medium block mb-3"
            >
              Nos Solutions
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="font-bebas text-[clamp(38px,6vw,72px)] leading-[0.95] text-cream"
            >
              GAMME
              <br />
              <span className="text-red">COMPLÈTE</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-outfit text-cream-muted text-sm max-w-sm leading-relaxed md:text-right"
          >
            Chaque produit est formulé pour répondre aux exigences des
            professionnels marocains du bâtiment.
          </motion.p>
        </div>

        {/* Horizontal divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{ originX: 0 }}
          className="h-px bg-gradient-to-r from-red via-dark-5 to-transparent mb-16"
        />

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: 0.1 + i * 0.1,
                duration: 0.65,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-14 text-center"
        >
          <a
            href="mailto:contact@sudakmaroc.com"
            className="inline-flex items-center gap-3 border border-dark-5 hover:border-red text-cream-muted hover:text-cream font-outfit text-sm px-8 py-3.5 transition-all duration-300 group"
          >
            Télécharger notre catalogue complet
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function ProductCard({ product }: { product: Product }) {
  const Icon = product.icon

  return (
    <div className="product-card bg-dark-2 border border-dark-4 p-7 flex flex-col gap-5 hover:bg-dark-3 hover:border-dark-5 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-400 group rounded-sm">
      {/* Top Row: Icon + Badge */}
      <div className="flex items-start justify-between">
        <div className="w-11 h-11 bg-dark-4 flex items-center justify-center group-hover:bg-red/15 transition-colors duration-300">
          <Icon size={20} className="text-cream-muted group-hover:text-red transition-colors duration-300" />
        </div>
        {product.badge && (
          <span className="font-outfit text-[10px] text-red bg-red/10 border border-red/25 px-2.5 py-1 tracking-widest uppercase">
            {product.badge}
          </span>
        )}
      </div>

      {/* Name + Tagline */}
      <div>
        <h3 className="font-bebas text-2xl text-cream tracking-wide group-hover:text-red transition-colors duration-300">
          {product.name}
        </h3>
        <p className="font-outfit text-xs text-cream-faint mt-0.5 tracking-wide">
          {product.tagline}
        </p>
      </div>

      {/* Description */}
      <p className="font-outfit text-sm text-cream-muted leading-relaxed flex-1">
        {product.description}
      </p>

      {/* Specs Pills */}
      <div className="flex flex-wrap gap-2">
        {product.specs.map((spec) => (
          <span
            key={spec}
            className="font-outfit text-[10px] text-cream-faint bg-dark-4/60 px-2.5 py-1 tracking-widest uppercase border border-dark-5/40"
          >
            {spec}
          </span>
        ))}
      </div>

      {/* CTA */}
      <button
        onClick={() => {
          const el = document.querySelector('#contact')
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }}
        className="mt-auto flex items-center gap-2 text-xs font-outfit text-cream-faint hover:text-red transition-colors duration-200 group/btn pt-3 border-t border-dark-4"
      >
        Demander un devis
        <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
      </button>
    </div>
  )
}
