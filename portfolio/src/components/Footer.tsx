import { useLanguage } from '../language'
import { profile } from '../data/profile'
import styles from './Footer.module.css'

const currentYear = new Date().getFullYear()

function Footer() {
  const { t } = useLanguage()
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p>
          © {currentYear} {profile.name}
        </p>

        <a href="/#home">{t('Retour en haut', 'Back to top')} ↑</a>
      </div>
    </footer>
  )
}

export default Footer
