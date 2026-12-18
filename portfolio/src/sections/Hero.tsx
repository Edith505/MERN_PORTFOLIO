import portrait from '../assets/eddy-portrait.webp'
import { Mail, Network, Download } from 'lucide-react'
import BrandIcon from '../components/BrandIcon'
import { profile } from '../data/profile'
import { useLanguage } from '../language'
import styles from './Hero.module.css'

const cv = Object.values(
  import.meta.glob('../assets/cv-public.pdf', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
)[0] as string | undefined

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section id="home" className={styles.hero} aria-labelledby="home-title">
      <div className={styles.content}>
        <p className={styles.eyebrow}>
          {t('Gestion de réseaux', 'Network management')} · Québec
        </p>
        <h1 id="home-title" className={styles.title}>
          {t('Bonjour, moi c’est', 'Hi, I’m')} <span>Eddy.</span>
        </h1>
        <p className={styles.positioning}>
          {t('Réseaux', 'Networks')} <span>·</span> {t('Systèmes', 'Systems')}{' '}
          <span>·</span> {t('Soutien TI', 'IT support')}
        </p>
        <p className={styles.description}>
          {t(
            'Formé en génie logiciel, j’étudie la gestion de réseaux au Cégep Limoilou. Je souhaite mettre mon expérience en dépannage et en maintenance au service d’une équipe TI au Québec.',
            'With a background in software engineering, I’m studying network management at Cégep Limoilou. I’m looking to bring my troubleshooting and maintenance experience to an IT team in Québec.',
          )}
        </p>
        <div className={styles.actions}>
          <a className={styles.primaryButton} href="#contact">
            <Mail size={18} aria-hidden />
            {t('Me contacter', 'Contact me')}
          </a>
          {cv && (
            <a
              className={styles.secondaryButton}
              download="Eddy-Manoa-CV.pdf"
              href={cv}
            >
              <Download size={18} aria-hidden />
              {t('Télécharger le CV', 'Download CV (French)')}
            </a>
          )}
          <a className={styles.secondaryButton} href={profile.links.linkedin}>
            <BrandIcon brand="linkedin" />
            LinkedIn
          </a>
          <a className={styles.secondaryButton} href={profile.links.github}>
            <BrandIcon brand="github" />
            GitHub
          </a>
        </div>
        <p className={styles.signature}>
          {t(
            'Postes ciblés : soutien N1/N2, technique réseau et administration de systèmes junior.',
            'Target roles: L1/L2 support, network technician and junior systems administration.',
          )}
        </p>
      </div>
      <div className={styles.visual}>
        <div className={styles.shape} aria-hidden />
        <div className={styles.dots} aria-hidden />
        <img
          className={styles.portrait}
          src={portrait}
          width={960}
          height={640}
          alt={t('Portrait de ', 'Portrait of ') + profile.name}
          fetchPriority="high"
        />
        <p className={styles.caption}>
          <span className={styles.captionIcon}>
            <Network size={23} aria-hidden />
          </span>
          <span>
            <span className={styles.captionLabel}>
              {t('Spécialisation', 'Specialization')}
            </span>
            {t('Gestion de réseaux', 'Network management')}
          </span>
        </p>
      </div>
    </section>
  )
}
