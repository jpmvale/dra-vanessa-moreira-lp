'use client'

import { motion } from 'framer-motion'

const cards = [
  {
    num: '01',
    title: 'Tempo e Escuta',
    text: 'Consultas sem pressa, onde cada detalhe importa. Seu histórico, suas queixas e seus sonhos fazem parte do diagnóstico.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Cuidado Individualizado',
    text: 'Cada paciente é único. O plano de cuidado é construído exclusivamente para você, respeitando sua história e objetivos.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Visão Integral',
    text: 'Não tratamos apenas a doença — cuidamos da pessoa. Corpo, mente e qualidade de vida como um só.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Paciente 40+',
    text: 'Um cuidado que olha além dos diagnósticos e da idade isoladamente. Considera a história, a rotina e a individualidade de cada paciente.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
]

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="bg-cream py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display font-light text-[0.65rem] tracking-[0.3em] uppercase text-olive">
            Diferenciais
          </p>
          <div className="mt-4 w-10 h-px bg-gold" />
          <h2 className="mt-5 font-serif text-4xl lg:text-5xl font-light text-dark max-w-lg">
            Por que escolher a Dra. Vanessa?
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.num}
              className="bg-bg rounded-2xl p-8 lg:p-10 relative overflow-hidden group hover:shadow-md transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="absolute top-6 right-8 font-serif text-7xl font-bold text-cream select-none leading-none">
                {card.num}
              </span>
              <div className="text-olive mb-5">{card.icon}</div>
              <h3 className="font-serif text-xl lg:text-2xl font-light text-dark mb-3">{card.title}</h3>
              <p className="font-sans font-light text-muted text-sm leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
