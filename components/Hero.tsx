'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const WA_URL =
  'https://wa.me/5511937564321?text=Ol%C3%A1%20Dra.%20Vanessa!%20Gostaria%20de%20agendar%20uma%20consulta.'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-bg flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 grid lg:grid-cols-[55fr_45fr] min-h-screen">

        {/* Left column */}
        <motion.div
          className="flex flex-col justify-center py-32 lg:py-0 pr-8 lg:pr-16 z-10"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={item}
            className="font-display font-light text-[0.65rem] tracking-[0.3em] uppercase text-olive"
          >
            Geriatria · São Paulo
          </motion.p>

          <motion.div variants={item} className="mt-4 w-10 h-px bg-gold" />

          <motion.h1 variants={item} className="mt-5 font-serif leading-[1.05]">
            <span className="block text-6xl sm:text-7xl lg:text-8xl font-light italic text-dark">
              Muito além
            </span>
            <span className="block text-6xl sm:text-7xl lg:text-8xl font-semibold text-dark">
              da geriatria.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 font-sans font-light text-muted text-base leading-relaxed max-w-md"
          >
            Atendimento humanizado e individualizado para pacientes 40+, com tempo, escuta e propósito.
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 font-display font-light text-[0.65rem] tracking-[0.2em] uppercase text-olive/80"
          >
            Consultas presenciais · Telemedicina · Atendimento domiciliar
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-olive hover:bg-olive-light text-white font-display font-light text-[0.65rem] tracking-[0.22em] uppercase px-8 py-4 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Agendar pelo WhatsApp
            </a>
            <a
              href="#sobre"
              className="border border-olive text-olive hover:bg-olive hover:text-white font-display font-light text-[0.65rem] tracking-[0.22em] uppercase px-8 py-4 rounded-full transition-all duration-300"
            >
              Conhecer mais
            </a>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-14 font-display font-light text-[0.6rem] tracking-[0.25em] uppercase text-muted/60"
          >
            CRM-SP 226898
          </motion.p>
        </motion.div>

        {/* Right column — photo */}
        <motion.div
          className="relative hidden lg:block"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          {/* Gradient blending to the left */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent z-10" />

          {/* Thin vertical gold accent */}
          <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gold/30 z-20" />

          <div className="relative h-full w-full">
            <Image
              src="/foto1.jpg"
              alt="Dra. Vanessa Moreira Lima"
              fill
              priority
              className="object-cover object-center"
              sizes="45vw"
            />
          </div>

          {/* Subtle vignette at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg/40 to-transparent" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <span className="font-display font-light text-[0.55rem] tracking-[0.3em] uppercase text-muted/50">
          Rolar
        </span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-muted/30 to-transparent"
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}
