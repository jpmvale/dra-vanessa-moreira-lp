export default function Footer() {
  return (
    <footer className="bg-dark border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">

          {/* Brand */}
          <div>
            <p className="font-display font-light tracking-[0.2em] uppercase text-sm text-white">
              Dra. Vanessa Lima
            </p>
            <p className="mt-2 font-display font-light text-[0.6rem] tracking-[0.18em] uppercase text-muted">
              CRM-SP 226898 · Geriatria
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <p className="font-display font-light text-[0.6rem] tracking-[0.25em] uppercase text-muted/50 mb-1">
              Links
            </p>
            <a
              href="https://instagram.com/muitoalemdageriatria"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display font-light text-[0.65rem] tracking-[0.15em] uppercase text-muted hover:text-white transition-colors duration-200"
            >
              Instagram · @muitoalemdageriatria
            </a>
            <a
              href="mailto:dravanessalimageriatria@gmail.com"
              className="font-display font-light text-[0.65rem] tracking-[0.15em] uppercase text-muted hover:text-white transition-colors duration-200"
            >
              dravanessalimageriatria@gmail.com
            </a>
            <a
              href="tel:+5511937564321"
              className="font-display font-light text-[0.65rem] tracking-[0.15em] uppercase text-muted hover:text-white transition-colors duration-200"
            >
              (11) 93756-4321
            </a>
          </div>

          {/* Legal */}
          <div>
            <p className="font-sans font-light text-[0.65rem] text-muted/50 leading-relaxed">
              Este site tem caráter exclusivamente informativo e educativo, em conformidade com a Resolução CFM nº 2.336/2023. Não substitui a consulta médica presencial.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="font-display font-light text-[0.6rem] tracking-[0.15em] uppercase text-muted/30">
            © 2026 Dra. Vanessa Moreira Lima · Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  )
}
