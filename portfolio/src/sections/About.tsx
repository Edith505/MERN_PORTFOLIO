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
            'Au cybercafé, je m’occupais des ordinateurs et du réseau. Pour le dépannage, je commence par une question simple : le problème touche-t-il un seul poste ou plusieurs utilisateurs ?',
            'At the internet café, I looked after both the computers and the network. When troubleshooting, I start with a simple question: is the issue affecting one computer or several users?',
          )}
        </p>
        <p>
          {t(
            'Au cégep, j’approfondis le routage et l’administration de Windows Server. Ma formation en programmation m’aide à comprendre comment les applications utilisent les services du réseau.',
            'My current coursework covers routing and Windows Server administration. My programming background helps me understand how applications use network services.',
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
