import { useState, useEffect } from 'react'
import { LanguageContext, preferredLanguage } from './language'
import { Route, Routes } from 'react-router'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'
import styles from './App.module.css'
import Footer from './components/Footer'

function App() {
  const [lang, setLang] = useState(preferredLanguage)
  useEffect(() => {
    document.documentElement.lang = lang + '-CA'
    try {
      localStorage.setItem('language', lang)
    } catch {
      /* Session only */
    }
  }, [lang])
  return (
    <LanguageContext.Provider
      value={{ lang, toggle: () => setLang(lang === 'fr' ? 'en' : 'fr') }}
    >
      <Navbar />

      <main id="main" className={styles.page} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </LanguageContext.Provider>
  )
}

export default App
