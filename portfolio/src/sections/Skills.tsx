import { useState } from 'react'
import {
  Network,
  Server,
  Headphones,
  ShieldCheck,
  Cloud,
  Code2,
} from 'lucide-react'
import { skills } from '../data/resume'
import { useLanguage } from '../language'
import styles from './Skills.module.css'
const icons = [Network, Server, Headphones, ShieldCheck, Cloud, Code2]
export default function Skills() {
  const { lang, t } = useLanguage()
  const [filter, setFilter] = useState(-1)
  return (
    <section
      id="skills"
      className={styles.section}
      aria-labelledby="skills-title"
    >
      <p className={styles.eyebrow}>
        {t('Expertise technique', 'Technical skills')}
      </p>
      <h2 id="skills-title" className={styles.title}>
        {t('Mes compétences', 'My skills')}
        <span>.</span>
      </h2>
      <div
        className={styles.filters}
        role="group"
        aria-label={t('Filtrer les compétences', 'Filter skills')}
      >
        {[t('Toutes', 'All'), ...skills.map((item) => item[lang])].map(
          (label, i) => (
            <button
              type="button"
              key={i}
              aria-pressed={filter === i - 1}
              onClick={() => setFilter(i - 1)}
            >
              {label}
            </button>
          ),
        )}
      </div>
      <div className={styles.categories} aria-live="polite">
        {skills.map((item, i) => {
          const Icon = icons[i]
          return filter !== -1 && filter !== i ? null : (
            <article key={item.en} className={styles.category}>
              <span className={styles.number} aria-hidden="true">
                <Icon />
              </span>
              <h3 className={styles.categoryTitle}>{item[lang]}</h3>
              <p className={styles.description}>{item.description[lang]}</p>
              <ul className={styles.list}>
                {item.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
                {item.extra && <li>{item.extra[lang]}</li>}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
