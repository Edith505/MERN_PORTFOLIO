import { useScrollReveal } from '../components/useScrollReveal'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Qualifications from '../sections/Qualifications'
import Contact from '../sections/Contact'

function Home() {
  useScrollReveal()
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Qualifications />
      <Projects />
      <Contact />
    </>
  )
}

export default Home
