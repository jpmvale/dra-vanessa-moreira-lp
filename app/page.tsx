import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Geriatria from '@/components/Geriatria'
import Diferenciais from '@/components/Diferenciais'
import ComoFunciona from '@/components/ComoFunciona'
import Localizacao from '@/components/Localizacao'
import FAQ from '@/components/FAQ'
import CTAFinal from '@/components/CTAFinal'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Geriatria />
        <Diferenciais />
        <ComoFunciona />
        <Localizacao />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
