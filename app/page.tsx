import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import Modes from '@/components/modes'
import Features from '@/components/features'
import Comparison from '@/components/comparison'
import Testimonials from '@/components/testimonials'
import Pricing from '@/components/pricing'
import FAQ from '@/components/faq'
import Footer from '@/components/footer'

export const metadata = {
  title: 'VersaShirt - The Only Shirt You\'ll Ever Need',
  description:
    'One versatile shirt for every occasion. Office, party, gym, festival, casual, sports. Premium fabric with sweat-resistant technology. Limited time 20% off!',
  keywords:
    'versatile shirt, mens fashion, premium clothing, all-occasion shirt',
  openGraph: {
    title: 'VersaShirt - The Only Shirt You\'ll Ever Need',
    description:
      'One versatile shirt for every occasion. Premium fabric with advanced sweat-resistant technology.',
    type: 'website',
  },
}

export default function Home() {
  return (
    <main className="bg-[#0a0e27] text-[#f5f7fa] overflow-hidden">
      <Navbar />
      <Hero />
      <Modes />
      <Features />
      <Comparison />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  )
}
