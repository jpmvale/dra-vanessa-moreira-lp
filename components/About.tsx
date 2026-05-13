'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function About() {
  return (
    <section id="sobre" className="bg-cream py-24 lg:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-[55fr_45fr] gap-16 lg:gap-24 items-center">

        {/* Text */}
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.p variants={fadeUp} className="font-display font-light text-[0.65rem] tracking-[0.3em] uppercase text-olive">
            Sobre
          </motion.p>
          <motion.div variants={fadeUp} className="mt-4 w-10 h-px bg-gold" />

          <motion.h2 variants={fadeUp} className="mt-5 font-serif text-4xl lg:text-5xl font-light text-dark leading-tight">
            Uma médica que cuida{' '}
            <em className="not-italic italic text-olive">com propósito</em>
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-8 font-sans font-light text-muted leading-relaxed text-sm">
            Formada pelo Instituto Presidente Antônio Carlos, em Araguaína (TO), especialista em Clínica Médica pela Secretaria de Saúde de São Paulo e residente em Geriatria no IAMSPE — Hospital do Servidor Público Estadual de São Paulo.
          </motion.p>

          <motion.p variants={fadeUp} className="mt-4 font-sans font-light text-muted leading-relaxed text-sm">
            Meu atendimento é voltado ao paciente 40+, com tempo, escuta e propósito. Aqui, você não é um número — é uma história inteira que merece ser ouvida com atenção.
          </motion.p>

          <motion.blockquote
            variants={fadeUp}
            className="mt-8 pl-6 border-l-2 border-gold"
          >
            <p className="font-serif text-xl lg:text-2xl font-light italic text-dark leading-snug">
              &ldquo;A pessoa não é um número &mdash; é uma história inteira que merece ser ouvida.&rdquo;
            </p>
          </motion.blockquote>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-3">
            {['CRM-SP 226898', 'Paciente 40+', 'São Paulo · SP'].map((tag) => (
              <span
                key={tag}
                className="bg-bg border border-cream text-dark text-[0.6rem] font-display font-light tracking-[0.2em] uppercase px-4 py-2 rounded-full"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Photo */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Decorative offset frame */}
          <div className="absolute -top-4 -right-4 w-full h-full rounded-2xl border border-olive/20" />

          <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
            <Image
              src="/foto2.jpg"
              alt="Dra. Vanessa Moreira Lima"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
