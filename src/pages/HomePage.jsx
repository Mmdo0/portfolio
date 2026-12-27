import Hero from '../components/Hero'
import WhatIDo from '../components/WhatIDo'
import About from '../components/About'
import Skills from '../components/Skills'
import PortfolioDev from '../components/PortfolioDev'
import Contact from '../components/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatIDo />
      <About />
      <Skills />
      <PortfolioDev />
      <Contact sectionId="contact" />
    </>
  )
}
