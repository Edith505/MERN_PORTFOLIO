import { useState, useEffect } from 'react'
import { LanguageContext, preferredLanguage } from './language'
import { Route, Routes, useLocation, useMatch } from 'react-router'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'
import styles from './App.module.css'
import Footer from './components/Footer'

import Information from './pages/Information'
import { infoKeys, information } from './data/information'
import { getProjectBySlug } from './services/projectService'

function App() {
  const [lang, setLang] = useState(preferredLanguage)
  const { pathname } = useLocation()
  const slug = useMatch('/projects/:slug')?.params.slug
  useEffect(() => {
    document.documentElement.lang = lang + '-CA'
    const key = infoKeys.find(k => '/' + k === pathname.toLowerCase().replace(/\/$/, ''))
    const page = key && information[key]
    const project = slug && getProjectBySlug(slug, lang)
    const index = lang === 'fr' ? 0 : 1
    const name = page ? page.title[index] : project ? project.title : null
    const title = name ? name + ' | M Eddy' :
      lang === 'fr'
        ? 'Eddy Manoa Randrianarison | Réseaux, systèmes et soutien TI'
        : 'Eddy Manoa Randrianarison | Networking, systems and IT support'
    const description = page ? page.intro[index] : project ? project.summary :
      lang === 'fr'
        ? 'J’étudie la gestion de réseaux au Cégep Limoilou. Mon parcours comprend une formation en génie logiciel et une expérience en dépannage et en administration Web.'
        : 'I study network management at Cégep Limoilou. My background includes software engineering, computer maintenance and website administration.'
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
  }, [lang, pathname, slug])
  return (
    <LanguageContext.Provider
      value={{ lang, toggle: () => setLang(lang === 'fr' ? 'en' : 'fr') }}
    >
      <Navbar />

      <main id="main" className={styles.page} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          {infoKeys.map(key => (
            <Route key={key} path={'/' + key} element={<Information page={key} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </LanguageContext.Provider>
  )
}

export default App
