import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import About from '@/components/About'
import Products from '@/components/Products'
import WhySudak from '@/components/WhySudak'
import Sectors from '@/components/Sectors'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-dark overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Products />
      <WhySudak />
      <Sectors />
      <Contact />
      <Footer />
    </main>
  )
}
