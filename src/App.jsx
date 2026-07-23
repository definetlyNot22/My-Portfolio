import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import CareerJourney from './components/CareerJourney'
import Projects from './components/Projects'
import Skills from './components/Skills'
import WhatSetsMeApart from './components/WhatSetsMeApart'
import CodingProfiles from './components/CodingProfiles'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <CareerJourney />
      <Projects />
      <Skills />
      <WhatSetsMeApart />
      <CodingProfiles />
      <Contact />
      <Footer />
    </div>
  )
}

export default App