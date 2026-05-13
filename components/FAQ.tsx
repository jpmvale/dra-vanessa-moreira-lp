'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    q: 'A partir de que idade devo consultar um geriatra?',
    a: 'A Geriatria atende pacientes a partir dos 40 anos. Quanto mais cedo você iniciar o acompanhamento, maior a capacidade de prevenção e qualidade de vida a longo prazo.',
  },
  {
    q: 'O atendimento é particular?',
    a: 'Sim. O atendimento é exclusivamente particular, o que garante o tempo e a dedicação que cada paciente merece.',
  },
  {
    q: 'Como funciona a política de retorno?',
    a: 'O retorno é gratuito e definido caso a caso pela Dra. Vanessa, de acordo com a necessidade clínica de cada paciente.',
  },
  {
    q: 'Posso levar um familiar na consulta?',
    a: 'Com certeza! A presença de um familiar pode enriquecer muito a consulta, especialmente quando há questões que envolvem o contexto familiar do paciente.',
  },
  {
    q: 'A Dra. Vanessa faz atendimento domiciliar?',
    a: 'Sim! A consulta domiciliar permite uma avaliação mais ampla, humana e individualizada, respeitando o conforto, a rotina e as necessidades de cada pessoa. Além da avaliação clínica, o atendimento no ambiente familiar possibilita compreender aspectos fundamentais da funcionalidade, autonomia, cognição e dinâmica do cuidado, especialmente em pacientes com limitações de mobilidade, fragilidade ou doenças neurodegenerativas.',
  },
]

function FAQItem({ q, a, open, onClick }: { q: string; a: string; open: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-cream">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span className="font-display font-light text-xs tracking-[0.12em] text-dark pr-8 group-hover:text-olive transition-colors duration-200">
          {q}
        </span>
        <motion.span
          className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-olive"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 font-sans font-light text-muted text-sm leading-relaxed pr-12">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <section id="faq" className="bg-bg py-24 lg:py-36">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display font-light text-[0.65rem] tracking-[0.3em] uppercase text-olive">
            Dúvidas
          </p>
          <div className="mt-4 w-10 h-px bg-gold" />
          <h2 className="mt-5 font-serif text-4xl lg:text-5xl font-light text-dark">
            Perguntas frequentes
          </h2>
        </motion.div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              open={openIdx === i}
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
