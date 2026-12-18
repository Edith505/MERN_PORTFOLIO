import {useLayoutEffect} from 'react'
import { useScrollReveal } from '../components/useScrollReveal'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Qualifications from '../sections/Qualifications'
import Contact from '../sections/Contact'

function Home() {
  useScrollReveal()
  useLayoutEffect(() => {
    // A direct link can reach the page before React has mounted the section.
    const id = window.location.hash.slice(1)
    if (id) {
      document.getElementById(id)?.scrollIntoView({behavior:'instant'})
    }
  }, [])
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
