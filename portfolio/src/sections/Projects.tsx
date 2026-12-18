import { useLanguage } from '../language'
import { Link } from 'react-router'
import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getProjects, categoryName } from '../services/projectService'
import styles from './Projects.module.css'

function Projects() {
  const { lang, t } = useLanguage()
  const projects = getProjects(lang)
  const track = useRef<HTMLDivElement>(null)
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const source = projects
  const categories: ('All' | (typeof projects)[number]['category'])[] = [
    'All',
    ...new Set(source.map((item) => item.category)),
  ]
  const matches = (item: {
    category: string
    title: string
    summary: string
    technologies: string[]
  }) =>
    (category === 'All' || item.category === category) &&
    [item.title, item.summary, ...item.technologies]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  const resultCount = source.filter(matches).length

  function resetPosition() {
    track.current?.scrollTo({ left: 0, behavior: 'instant' })
  }

  function clearFilters() {
    setCategory('All')
    setQuery('')
    resetPosition()
  }

  function scrollProjects(direction: number) {
    const list = track.current
    if (!list) return
    list.scrollBy({
      left: direction * list.clientWidth,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    })
  }

  if (!projects.length) return null
  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="projects-title"
    >
      <h2 className={styles.title} id="projects-title">
        {t('Projets', 'Projects')}
      </h2>
      {projects.some((p) => p.status === 'In Preparation') && (
        <p className={styles.introduction}>
          {t(
            'Chaque fiche présente le sujet du projet et les technologies que je compte utiliser.',
            'Each project outline describes what I plan to work on and which tools I’ll use.',
          )}
        </p>
      )}
      <div className={styles.toolbar}>
        <div
          className={styles.filters}
          role="group"
          aria-label={t('Filtrer par catégorie', 'Filter projects by category')}
        >
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => {
                setCategory(item)
                resetPosition()
              }}
            >
              {item === 'All' ? t('Tous', 'All') : categoryName(item, lang)}
            </button>
          ))}
        </div>
        <label className={styles.search}>
          <span>{t('Rechercher', 'Search projects')}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              resetPosition()
            }}
          />
        </label>
      </div>
      <p
        className={styles.help}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {t('Résultats', 'Results')} · {resultCount}
      </p>
      {(query || category !== 'All') && (
        <button type="button" className={styles.clear} onClick={clearFilters}>
          {t('Effacer', 'Clear filters')}
        </button>
      )}
      {resultCount === 0 && (
        <p className={styles.empty}>{t('Aucun résultat', 'No results')}</p>
      )}

      <div className={styles.controls} hidden={resultCount === 0}>
        <button
          type="button"
          aria-label={t('Projets précédents', 'Previous projects')}
          aria-controls="project-list"
          onClick={() => scrollProjects(-1)}
        >
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={t('Projets suivants', 'Next projects')}
          aria-controls="project-list"
          onClick={() => scrollProjects(1)}
        >
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>

      <div
        ref={track}
        id="project-list"
        className={styles.track}
        role="region"
        aria-label={t('Liste des projets', 'Project list')}

        tabIndex={0}
      >
        {projects.filter(matches).map((project) => (
          <article key={project.id} className={styles.card}>
            <div className={styles.visual}>
              {project.image ? (
                <img
                  src={project.image.src}
                  alt={project.image.alt}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span className={styles.visualLabel}>
                  {categoryName(project.category, lang)}
                </span>
              )}
              <span className={styles.badge} data-category={project.category}>
                {categoryName(project.category, lang)}
              </span>
            </div>

            <div className={styles.body}>
              <p className={styles.category}>
                {project.status === 'In Preparation'
                  ? t('En préparation', 'In preparation')
                  : categoryName(project.category, lang)}
              </p>

              <h3>{project.title}</h3>

              <p className={styles.summary}>{project.summary}</p>

              <ul className={styles.technologies}>
                {project.technologies.slice(0, 4).map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>

              <Link
                className={styles.projectLink}
                to={`/projects/${encodeURIComponent(project.slug)}`}
                aria-label={`${t('Voir le projet', 'View project')} · ${project.title}`}
              >
                {t('Voir le projet', 'View project')}{' '}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
export default Projects
