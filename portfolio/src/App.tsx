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
    const title =
      lang === 'fr'
        ? 'Eddy Manoa Randrianarison | Réseaux, systèmes et soutien TI'
        : 'Eddy Manoa Randrianarison | Networking, systems and IT support'
    const description =
      lang === 'fr'
        ? 'Étudiant en gestion de réseaux au Cégep Limoilou, formé en génie logiciel. Expérience en dépannage, maintenance informatique et administration Web.'
        : 'Network management student at Cégep Limoilou with a software engineering background and experience in troubleshooting, maintenance and website administration.'
    document.title = title
    document
      .querySelectorAll<HTMLMetaElement>(
        'meta[property="og:title"],meta[name="twitter:title"]',
      )
      .forEach((m) => (m.content = title))
    document
      .querySelectorAll<HTMLMetaElement>(
        'meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]',
      )
      .forEach((m) => (m.content = description))
    document
      .querySelector<HTMLMetaElement>('meta[property="og:locale"]')
      ?.setAttribute('content', lang + '_CA')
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
