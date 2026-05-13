'use client'

import { motion } from 'framer-motion'

const WA_URL =
  'https://wa.me/5511937564321?text=Ol%C3%A1%20Dra.%20Vanessa!%20Gostaria%20de%20agendar%20uma%20consulta.'

export default function Localizacao() {
  return (
    <section id="localizacao" className="bg-cream py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display font-light text-[0.65rem] tracking-[0.3em] uppercase text-olive">
              Localização
            </p>
            <div className="mt-4 w-10 h-px bg-gold" />
            <h2 className="mt-5 font-serif text-4xl lg:text-5xl font-light text-dark">
              Onde nos encontrar
            </h2>

            <div className="mt-10 space-y-2">
              <p className="font-serif text-xl text-dark font-light">Unidade Paulista</p>
              <p className="font-display font-light text-[0.65rem] tracking-[0.18em] uppercase text-olive">
                Av. Paulista, 1048 · 18º andar
              </p>
              <p className="font-display font-light text-[0.6rem] tracking-[0.15em] uppercase text-muted">
                Bela Vista, São Paulo – SP
              </p>
            </div>

            <div className="mt-10 w-full h-px bg-gold/30" />

            <div className="mt-10 space-y-3">
              <p className="font-display font-light text-[0.65rem] tracking-[0.2em] uppercase text-olive/80">
                Modalidades de atendimento
              </p>
              <ul className="space-y-2">
                {['Consulta presencial', 'Telemedicina', 'Atendimento domiciliar'].map((m) => (
                  <li key={m} className="flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                    <span className="font-sans font-light text-muted text-sm">{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-3 bg-olive hover:bg-olive-light text-white font-display font-light text-[0.65rem] tracking-[0.22em] uppercase px-8 py-4 rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Agendar pelo WhatsApp
            </a>
          </motion.div>

          {/* Right — map */}
          <motion.div
            className="bg-bg rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1099033498826!2d-46.65443248440677!3d-23.564495967594475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c7dd559ae7%3A0xe317d088d45054b4!2sAv.%20Paulista%2C%201048%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001310-100!5e0!3m2!1spt-BR!2sbr!4v1622164063209!5m2!1spt-BR!2sbr"
              width="100%"
              height="480"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa Unidade Paulista"
              className="w-full"
            />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
