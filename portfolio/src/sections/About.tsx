import { useLanguage } from '../language'
import styles from './About.module.css'
export default function About() {
  const { t } = useLanguage()
  return (
    <section
      id="about"
      className={styles.section}
      aria-labelledby="about-title"
    >
      <div>
        <p className={styles.eyebrow}>{t('À propos', 'About me')}</p>
        <h2 id="about-title" className={styles.title}>
          {t('Du génie logiciel', 'From software engineering')}
          <br />
          <span>{t('aux réseaux.', 'to networking.')}</span>
        </h2>
      </div>
      <div className={styles.text}>
        <p>
          {t(
            'Au cybercafé, je devais déterminer si une panne venait du poste ou du réseau. En administration Web, je travaillais aussi sur le code et les données. Ces deux perspectives guident ma façon de dépanner.',
            'At the internet café, I had to determine whether a problem came from a computer or the network. As a website administrator, I also worked with code and data. Both perspectives shape how I troubleshoot.',
          )}
        </p>
        <p>
          {t(
            'Aujourd’hui, au Cégep Limoilou, j’approfondis le routage et l’administration de systèmes. J’aime isoler la cause d’un problème, tester la solution et l’expliquer à la personne concernée.',
            'At Cégep Limoilou, I’m building on that experience through routing and systems administration. I enjoy isolating a problem, testing the fix and explaining it to the person affected.',
          )}
        </p>
        <p>
          {t(
            'Français et malgache avancés · Anglais intermédiaire',
            'Advanced French and Malagasy · Intermediate English',
          )}
        </p>
      </div>
    </section>
  )
}
