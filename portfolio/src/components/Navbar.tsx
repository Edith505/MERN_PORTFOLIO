import { useLanguage } from '../language'
import { getProjects } from '../services/projectService'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { Mail, Menu, X } from 'lucide-react'
import styles from './Navbar.module.css'

const sections = [
  'home',
  'about',
  'skills',
  'experience',
  'education',
  'certifications',
  ...(getProjects().length ? ['projects'] : []),
]
function Navbar() {
  const { lang, t, toggle } = useLanguage()
  const labels =
    lang === 'fr'
      ? [
          'Accueil',
          'À propos',
          'Compétences',
          'Expérience',
          'Formation',
          'Cours',
          'Projets',
        ]
      : [
          'Home',
          'About',
          'Skills',
          'Experience',
          'Education',
          'Courses',
          'Projects',
        ]
  const navigationLinks = sections.map((id, i) => ({ id, label: labels[i] }))
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const menuButton = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname !== '/') return
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        }
      },
      { rootMargin: '-15% 0px -65% 0px' },
    )
    for (const id of [...sections, 'contact']) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [pathname])

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <header
      className={styles.header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          closeMenu()
          menuButton.current?.focus()
        }
      }}
    >
      <a className={styles.skipLink} href="#main">
        {t('Aller au contenu', 'Skip to content')}
      </a>
      <nav
        className={styles.navigation}
        aria-label={t('Navigation principale', 'Main navigation')}
      >
        <a
          className={styles.brand}
          href="/#home"
          aria-label={t('M Eddy, accueil', 'M Eddy, home')}
          onClick={closeMenu}
        >
          <svg
            className={styles.monogram}
            viewBox="0 0 32 36"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M0 33 4 3h7l5.5 14L25 3h7l-4 30h-7l2.2-16-8 12-5.7-12L7 33Z"
              fill="currentColor"
            />
          </svg>
          <span>Eddy</span>
        </a>
        <button
          ref={menuButton}
          type="button"
          className={styles.menuButton}
          aria-expanded={isOpen}
          aria-controls="navigation-panel"
          onClick={() => setIsOpen((previous) => !previous)}
        >
          {isOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
          {isOpen ? t('Fermer', 'Close menu') : 'Menu'}
        </button>
        <div
          id="navigation-panel"
          className={`${styles.panel} ${isOpen ? styles.open : ''}`}
        >
          <ul className={styles.links}>
            {navigationLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`/#${link.id}`}
                  aria-current={
                    pathname === '/' && activeSection === link.id
                      ? 'location'
                      : undefined
                  }
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            <a className={styles.talk} href="/#contact" onClick={closeMenu}>
              <Mail size={18} aria-hidden="true" /> {t('Contact', 'Let’s Talk')}
            </a>
            <button
              className={styles.language}
              type="button"
              onClick={toggle}
              aria-label={t('Switch to English', 'Passer au français')}
              lang={lang === 'fr' ? 'en' : 'fr'}
            >
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
