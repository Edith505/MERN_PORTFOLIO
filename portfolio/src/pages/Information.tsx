import { information, type InfoKey } from '../data/information'
import { profile } from '../data/profile'
import { useLanguage } from '../language'
import styles from './Information.module.css'

export default function Information({ page }: { page: InfoKey }) {
  const { t, lang } = useLanguage()
  const content = information[page]
  const index = lang === 'fr' ? 0 : 1
  return (
    <article className={styles.article}>
      <a href="/#home">← {t('Accueil', 'Home')}</a>
      <h1>{content.title[index]}</h1>
      <time dateTime="2026-12-18">
        {t('Mise à jour le 18 décembre 2026', 'Updated December 18, 2026')}
      </time>
      <p>{content.intro[index]}</p>
      {content.sections.map(([fr, en, textFr, textEn]) => (
        <section key={en}>
          <h2>{t(fr, en)}</h2>
          <p>{t(textFr, textEn)}</p>
        </section>
      ))}
      {page === 'legal' && (
        <a href="/licenses.txt">{t('Licences des ressources', 'Third-party licences')}</a>
      )}
      <address>
        <strong>{profile.name}</strong>
        <a href={'mailto:' + profile.email}>{profile.email}</a>
      </address>
    </article>
  )
}
