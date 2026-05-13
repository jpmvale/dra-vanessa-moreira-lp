'use client'

import { motion } from 'framer-motion'

const cards = [
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Prevenção',
    text: 'Identificar riscos antes que se tornem problemas, preservando sua saúde e qualidade de vida por mais tempo.',
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    title: 'Tratamento',
    text: 'Manejo de doenças crônicas com visão integrada, considerando todos os aspectos da saúde do paciente.',
  },
  {
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: 'Qualidade de Vida',
    text: 'Preservar autonomia, disposição e a capacidade de viver plenamente, com independência e bem-estar.',
  },
]

export default function Geriatria() {
  return (
    <section id="geriatria" className="bg-bg py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display font-light text-[0.65rem] tracking-[0.3em] uppercase text-olive">
            Especialidade
          </p>
          <div className="mt-4 w-10 h-px bg-gold mx-auto" />
          <h2 className="mt-5 font-serif text-4xl lg:text-5xl font-light text-dark">
            O que é Geriatria?
          </h2>
          <p className="mt-6 font-sans font-light text-muted leading-relaxed text-sm max-w-2xl mx-auto">
            A Geriatria é a especialidade médica dedicada ao cuidado integral da saúde do adulto maduro e do idoso. Vai muito além do tratamento de doenças — cuida da funcionalidade, da qualidade de vida, da independência e do bem-estar em todas as dimensões.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              className="bg-cream rounded-2xl p-8 hover:shadow-md transition-all duration-300 group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="text-olive mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">
                {card.icon}
              </div>
              <h3 className="font-serif text-xl text-dark font-light mb-3">{card.title}</h3>
              <p className="font-sans font-light text-muted text-sm leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
