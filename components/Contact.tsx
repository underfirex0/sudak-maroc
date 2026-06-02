'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react'

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

interface FormData {
  nom: string
  prenom: string
  telephone: string
  email: string
  sujet: string
  message: string
}

const initialForm: FormData = {
  nom: '',
  prenom: '',
  telephone: '',
  email: '',
  sujet: '',
  message: '',
}

const contactInfo = [
  {
    icon: MapPin,
    label: 'Localisation',
    value: 'Route Takad, Agadir 80000',
    sub: 'Maroc',
    href: 'https://maps.google.com/?q=Agadir+Maroc',
  },
  {
    icon: Phone,
    label: 'Téléphone',
    value: '05 28 24 52 67',
    sub: '+212 5 28 24 52 67',
    href: 'tel:+212528245267',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@sudakmaroc.com',
    sub: 'Réponse sous 24h',
    href: 'mailto:contact@sudakmaroc.com',
  },
  {
    icon: Clock,
    label: 'Horaires',
    value: 'Lun — Ven',
    sub: '09:00 – 18:00',
    href: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [status, setStatus] = useState<FormStatus>('idle')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!form.nom || !form.email || !form.message) return

    setStatus('loading')
    try {
      // Using Formspree — replace with your own endpoint
      const res = await fetch('https://formspree.io/f/contact@sudakmaroc.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: `${form.prenom} ${form.nom}`,
          email: form.email,
          telephone: form.telephone,
          sujet: form.sujet,
          message: form.message,
        }),
      })

      if (res.ok) {
        setStatus('success')
        setForm(initialForm)
      } else {
        setStatus('error')
      }
    } catch {
      // Fallback: open mailto
      const subject = encodeURIComponent(form.sujet || 'Demande de contact')
      const body = encodeURIComponent(
        `Nom: ${form.prenom} ${form.nom}\nTél: ${form.telephone}\n\n${form.message}`
      )
      window.location.href = `mailto:contact@sudakmaroc.com?subject=${subject}&body=${body}`
      setStatus('success')
    }
  }

  return (
    <section id="contact" className="py-24 md:py-36 bg-dark relative" ref={ref}>
      {/* Top red gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="font-outfit text-xs text-red tracking-mega uppercase font-medium block mb-4"
          >
            Contactez-Nous
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="font-bebas text-[clamp(38px,5.5vw,68px)] leading-[0.95] text-cream"
          >
            UNE QUESTION ?
            <br />
            <span className="text-red">PARLONS-EN</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            {/* Info Card */}
            <div className="bg-dark-2 border border-dark-4 p-8">
              <h3 className="font-bebas text-2xl text-cream mb-6 tracking-wide">
                Sudak Maroc à votre service
              </h3>

              <div className="space-y-6">
                {contactInfo.map((info, i) => {
                  const Icon = info.icon
                  const Wrapper = info.href ? 'a' : 'div'
                  return (
                    <motion.div
                      key={info.label}
                      initial={{ opacity: 0, y: 15 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                    >
                      <Wrapper
                        {...(info.href ? { href: info.href, target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="flex items-start gap-4 group cursor-pointer"
                      >
                        <div className="w-9 h-9 bg-dark-4 flex items-center justify-center flex-shrink-0 group-hover:bg-red/15 group-hover:border-red/20 border border-dark-5 transition-all duration-300">
                          <Icon size={15} className="text-red" />
                        </div>
                        <div>
                          <p className="font-outfit text-[10px] text-cream-faint tracking-widest uppercase mb-0.5">
                            {info.label}
                          </p>
                          <p className="font-outfit text-sm text-cream group-hover:text-red transition-colors duration-200">
                            {info.value}
                          </p>
                          <p className="font-outfit text-xs text-cream-faint mt-0.5">{info.sub}</p>
                        </div>
                      </Wrapper>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Services Card */}
            <div className="bg-red p-8">
              <p className="font-outfit text-xs text-white/70 tracking-ultrawide uppercase mb-3">
                Nos services
              </p>
              <ul className="space-y-2.5">
                {[
                  'Colles à carrelage',
                  'Adjuvants pour mortier et béton',
                  'Conseil technique & accompagnement',
                  'Production aux normes internationales',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 font-outfit text-sm text-white">
                    <span className="w-1 h-1 rounded-full bg-white/60 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:col-span-3 bg-dark-2 border border-dark-4 p-8 md:p-10"
          >
            <h3 className="font-bebas text-2xl text-cream mb-8 tracking-wide">
              Envoyez-nous un message
            </h3>

            <div className="space-y-5">
              {/* Name Row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-outfit text-[10px] text-cream-faint uppercase tracking-widest block mb-2">
                    Nom <span className="text-red">*</span>
                  </label>
                  <input
                    name="nom"
                    value={form.nom}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="font-outfit text-[10px] text-cream-faint uppercase tracking-widest block mb-2">
                    Prénom
                  </label>
                  <input
                    name="prenom"
                    value={form.prenom}
                    onChange={handleChange}
                    placeholder="Votre prénom"
                    className="form-input"
                  />
                </div>
              </div>

              {/* Contact Row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-outfit text-[10px] text-cream-faint uppercase tracking-widest block mb-2">
                    Téléphone
                  </label>
                  <input
                    name="telephone"
                    value={form.telephone}
                    onChange={handleChange}
                    placeholder="+212 6 XX XX XX XX"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="font-outfit text-[10px] text-cream-faint uppercase tracking-widest block mb-2">
                    Email <span className="text-red">*</span>
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="votre@email.com"
                    className="form-input"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="font-outfit text-[10px] text-cream-faint uppercase tracking-widest block mb-2">
                  Sujet / Demande
                </label>
                <select
                  name="sujet"
                  value={form.sujet}
                  onChange={handleChange}
                  className="form-input appearance-none cursor-pointer"
                  style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236A6460' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center' }}
                >
                  <option value="">Sélectionner un sujet...</option>
                  <option value="Demande de devis">Demande de devis</option>
                  <option value="Renseignement produit">Renseignement produit</option>
                  <option value="Conseil technique">Conseil technique</option>
                  <option value="Commande">Commande</option>
                  <option value="Partenariat">Partenariat / Collaboration</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="font-outfit text-[10px] text-cream-faint uppercase tracking-widest block mb-2">
                  Votre Message <span className="text-red">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Décrivez votre projet ou votre demande..."
                  rows={5}
                  className="form-input resize-none"
                />
              </div>

              {/* Submit + Status */}
              <div className="pt-2">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-3 text-sm font-outfit text-green-400 bg-green-400/10 border border-green-400/20 px-5 py-4"
                    >
                      <CheckCircle size={16} />
                      Message envoyé ! Nous vous répondrons sous 24 heures.
                    </motion.div>
                  ) : status === 'error' ? (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-3 text-sm font-outfit text-red bg-red/10 border border-red/20 px-5 py-4"
                    >
                      <AlertCircle size={16} />
                      Erreur d'envoi. Contactez-nous directement par email.
                    </motion.div>
                  ) : (
                    <motion.button
                      key="btn"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onClick={handleSubmit}
                      disabled={status === 'loading'}
                      className="w-full sm:w-auto flex items-center justify-center gap-3 bg-red hover:bg-red-dark text-white font-outfit font-medium px-10 py-4 text-sm tracking-wide transition-all duration-300 hover:shadow-[0_0_30px_rgba(200,33,40,0.35)] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          Envoyer le message
                        </>
                      )}
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
