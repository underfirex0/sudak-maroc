'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, ArrowUp, Facebook, Instagram, Linkedin } from 'lucide-react'

const navLinks = [
  { href: '#about', label: 'À Propos' },
  { href: '#products', label: 'Produits' },
  { href: '#why-sudak', label: 'Notre Force' },
  { href: '#sectors', label: 'Secteurs' },
  { href: '#contact', label: 'Contact' },
]

const products = [
  'Colles Grises',
  'Colles Blanches',
  'SUDAK COLLE',
  'SUDAKENDUIT',
  'Mortier de Chape',
  'Étanchéité',
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-dark-1 border-t border-dark-4">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Image
              src="/logo.webp"
              alt="Sudak Maroc"
              width={140}
              height={44}
              className="h-10 w-auto object-contain mb-5"
            />
            <p className="font-outfit text-sm text-cream-muted leading-relaxed max-w-sm mb-6">
              Votre partenaire en chimie de construction depuis 2008.
              Colles à carrelage et adjuvants pour mortier et béton fabriqués
              à Agadir, conformément aux normes internationales.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-dark-5 hover:border-red/50 flex items-center justify-center text-cream-faint hover:text-red transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bebas text-lg text-cream tracking-widest mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      const el = document.querySelector(link.href)
                      if (el) el.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="font-outfit text-sm text-cream-muted hover:text-cream hover:pl-2 transition-all duration-200 flex items-center gap-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Produits */}
          <div>
            <h4 className="font-bebas text-lg text-cream tracking-widest mb-5">
              Nos Produits
            </h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product}>
                  <a
                    href="#products"
                    onClick={(e) => {
                      e.preventDefault()
                      const el = document.querySelector('#products')
                      if (el) el.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="font-outfit text-sm text-cream-muted hover:text-cream hover:pl-2 transition-all duration-200"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Bar */}
        <div className="mt-16 pt-10 border-t border-dark-4 grid md:grid-cols-3 gap-6">
          {[
            { icon: MapPin, value: 'Route Takad, Agadir 80000', sub: 'Maroc' },
            { icon: Phone, value: '05 28 24 52 67', sub: '+212 5 28 24 52 67', href: 'tel:+212528245267' },
            { icon: Mail, value: 'contact@sudakmaroc.com', sub: 'Lun–Ven · 09h – 18h', href: 'mailto:contact@sudakmaroc.com' },
          ].map((item, i) => {
            const Icon = item.icon
            const Wrapper = item.href ? 'a' : 'div'
            return (
              <Wrapper
                key={i}
                {...(item.href ? { href: item.href } : {})}
                className="flex items-center gap-3 group cursor-default"
              >
                <Icon size={15} className="text-red flex-shrink-0" />
                <div>
                  <p className="font-outfit text-sm text-cream-muted group-hover:text-cream transition-colors duration-200">
                    {item.value}
                  </p>
                  <p className="font-outfit text-xs text-cream-faint">{item.sub}</p>
                </div>
              </Wrapper>
            )
          })}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-4">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between gap-4">
          <p className="font-outfit text-xs text-cream-faint">
            © {new Date().getFullYear()} Sudak Maroc. Tous droits réservés.
          </p>

          <div className="flex items-center gap-6">
            <p className="font-outfit text-xs text-cream-faint hidden sm:block">
              Route Takad, Agadir 80000 — Maroc
            </p>
            <button
              onClick={scrollTop}
              className="w-8 h-8 border border-dark-5 hover:border-red/50 flex items-center justify-center text-cream-faint hover:text-red transition-all duration-300 group"
              aria-label="Retour en haut"
            >
              <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>

      {/* Red accent line at very bottom */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-red to-transparent" />
    </footer>
  )
}
