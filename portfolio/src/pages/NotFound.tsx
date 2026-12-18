import { useLanguage } from '../language'
import styles from './ProjectDetail.module.css'

function NotFound() {
  const { t } = useLanguage()
  return (
    <section className={styles.page}>
      <h1>{t('Page introuvable', 'Page not found')}</h1>
      <p>{t('Cette page est indisponible.', 'This page is unavailable.')}</p>
      <a href="/">{t('Retour à l’accueil', 'Back to home')}</a>
    </section>
  )
}

export default NotFound
