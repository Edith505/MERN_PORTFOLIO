import { useEffect } from 'react'
import NotFound from './NotFound'
import { useLanguage } from '../language'
import { useParams } from 'react-router'
import { categoryName, getProjectBySlug } from '../services/projectService'
import styles from './ProjectDetail.module.css'

function ProjectDetail() {
  const { slug } = useParams()
  const { lang, t } = useLanguage()
  const project = slug ? getProjectBySlug(slug, lang) : undefined
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [slug])
  if (!project) return <NotFound />
  const preview = project.status === 'In Preparation'
  const textSections = [
    { title: t('Architecture', 'Architecture'), content: project.architecture },
    {
      title: t('Mise en œuvre', 'Implementation'),
      content: project.implementation,
    },
    { title: t('Sécurité', 'Security'), content: project.security },
    { title: t('Tests', 'Testing'), content: project.testing },
  ]

  const listSections = [
    { title: t('Objectifs', 'Objectives'), items: project.objectives },
    { title: t('Défis', 'Challenges'), items: project.challenges },
    {
      title: t('Dépannage', 'Troubleshooting'),
      items: project.troubleshooting,
    },
    { title: t('Résultats', 'Results'), items: project.results },
    {
      title: t('Leçons apprises', 'Lessons Learned'),
      items: project.lessonsLearned,
    },
  ]

  return (
    <article className={styles.page}>
      <a href="/#projects">{t('Retour aux projets', 'Back to projects')}</a>

      <header className={styles.header}>
        <p>
          {categoryName(project.category, lang)} ·{' '}
          {preview
            ? t('En préparation', 'In preparation')
            : t('Terminé', 'Completed')}
        </p>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
        {project.image && (
          <img
            className={styles.preview}
            src={project.image.src}
            alt={project.image.alt}
            width={960}
            height={600}
          />
        )}
      </header>

      <section className={styles.section}>
        <h2>{t('Aperçu', 'Overview')}</h2>
        <p>{project.description}</p>
      </section>

      {preview ? (
        <details className={styles.disclosure}>
          <summary>{t('Technologies prévues', 'Planned technologies')}</summary>
          <ul>
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </details>
      ) : (
        <section className={styles.section}>
          <h2>Technologies</h2>
          <ul>
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </section>
      )}

      {textSections.map(({ title, content }) =>
        content ? (
          <details key={title} className={styles.disclosure}>
            <summary>{title}</summary>
            <p>{content}</p>
          </details>
        ) : null,
      )}

      {listSections.map(({ title, items }) =>
        items?.length ? (
          <details key={title} className={styles.disclosure}>
            <summary>{title}</summary>
            <ul>
              {items.map((item, index) => (
                <li key={`${title}-${index}`}>{item}</li>
              ))}
            </ul>
          </details>
        ) : null,
      )}
    </article>
  )
}

export default ProjectDetail
