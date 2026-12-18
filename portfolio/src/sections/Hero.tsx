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
          {t('Bonjour, je\u00a0suis', 'Hi, I’m')} <span>Eddy.</span>
        </h1>
        <p className={styles.positioning}>
          {t('Réseaux', 'Networks')} <span>·</span> {t('Systèmes', 'Systems')}{' '}
          <span>·</span> {t('Soutien TI', 'IT support')}
        </p>
        <p className={styles.description}>
          {t(
            'J’étudie la gestion de réseaux au Cégep Limoilou. J’ai une formation en génie logiciel et de l’expérience en dépannage informatique et en administration Web.',
            'I’m studying network management at Cégep Limoilou. I studied software engineering and have worked in computer maintenance and website administration.',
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
            'Au Québec, je cherche un poste en soutien TI (N1 ou N2), en réseautique ou comme administrateur de systèmes junior.',
            'I’m looking for work in Québec as a support technician (L1 or L2), network technician or junior systems administrator.',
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
