import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServicesGrid from './components/ServicesGrid'
import ProductShowcase from './components/ProductShowcase'
import Experts from './components/Experts'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  const [searchQuery, setSearchQuery] = useState('')

  // Configure GSAP ScrollTrigger defaults if needed
  useEffect(() => {
    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger)
    }
  }, [])

  return (
    <>
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Hero />
      <ServicesGrid />
      <ProductShowcase searchQuery={searchQuery} />
      <Experts />
      <Testimonials />
      <Footer />
    </>
  )
}

export default App
