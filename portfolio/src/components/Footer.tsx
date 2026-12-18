import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { useLanguage } from '../language'
import { profile } from '../data/profile'
import { information, infoKeys } from '../data/information'
import BrandIcon from './BrandIcon'
import styles from './Footer.module.css'
import nav from './Navbar.module.css'

const currentYear = new Date().getFullYear()

function Footer() {
  const { lang, t } = useLanguage()
  const links = [
    ['home', t('Accueil', 'Home')],
    ['about', t('À propos', 'About')],
    ['skills', t('Compétences', 'Skills')],
    ['experience', t('Expérience', 'Experience')],
    ['projects', t('Projets', 'Projects')],
    ['contact', 'Contact'],
  ]
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.identity}>
          <a className={nav.brand} href="/#home" aria-label="M Eddy">
            <img className={nav.monogram} src="/favicon.svg?v=m2" width="34" height="34" alt="" />
            Eddy
          </a>
          <p>{t('Étudiant en gestion de réseaux au Cégep Limoilou, à Québec.', 'Network management student at Cégep Limoilou in Québec City.')}</p>
        </div>
        <nav aria-label={t('Pied de page', 'Footer')}>
          <h2>Navigation</h2>
          <div className={styles.links}>
            {links.map(([id, label]) => <a key={id} href={'/#' + id}>{label}</a>)}
          </div>
        </nav>
        <nav aria-label={t('Informations', 'Information')}>
          <h2>{t('Informations', 'Information')}</h2>
          {infoKeys.map(key => (
            <a key={key} href={'/' + key}>{information[key].title[lang === 'fr' ? 0 : 1]}</a>
          ))}
        </nav>
        <div>
          <h2>Contact</h2>
          {(['github', 'linkedin'] as const).map(brand => (
            <a key={brand} href={profile.links[brand]}>
              <BrandIcon brand={brand} size={16} />
              {brand === 'github' ? 'GitHub' : 'LinkedIn'}
              <ArrowUpRight size={13} aria-hidden />
            </a>
          ))}
          <a href={'mailto:' + profile.email}><Mail size={16} aria-hidden />{t('Courriel', 'Email')}</a>
        </div>
        <div className={styles.bottom}>
          <small>© {currentYear} {profile.name}</small>
          <a href="#root">{t('Retour en haut', 'Back to top')} <ArrowUp size={16} aria-hidden /></a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
