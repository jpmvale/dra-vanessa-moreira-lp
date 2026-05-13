import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dra. Vanessa Moreira Lima | Geriatra em São Paulo',
  description:
    'Dra. Vanessa Moreira Lima — Médica Geriatra em São Paulo. Atendimento humanizado e individualizado para pacientes 40+. Consultórios na Av. Paulista e Rua Cincinato Braga, Bela Vista. CRM-SP 226898.',
  keywords:
    'geriatria, geriatra, são paulo, paciente 40, terceira idade, médico particular, av paulista, bela vista, vanessa lima, geriatria sp',
  authors: [{ name: 'Dra. Vanessa Moreira Lima' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: 'Dra. Vanessa Moreira Lima | Geriatra em São Paulo',
    description:
      'Atendimento humanizado e individualizado para pacientes 40+. Muito além da geriatria.',
    siteName: 'Dra. Vanessa Moreira Lima',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Physician',
              name: 'Dra. Vanessa Moreira Lima',
              description: 'Médica Geriatra em São Paulo',
              medicalSpecialty: 'Geriatrics',
              telephone: '+5511937564321',
              email: 'dravanessalimageriatria@gmail.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Av. Paulista, 1048, 18º andar',
                addressLocality: 'São Paulo',
                addressRegion: 'SP',
                addressCountry: 'BR',
              },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
