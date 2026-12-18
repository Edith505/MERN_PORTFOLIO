import NotFound from './NotFound'
import { useLanguage } from '../language'
import { useParams } from 'react-router'
import { getProjectBySlug } from '../services/projectService'
import styles from './ProjectDetail.module.css'

function ProjectDetail() {
  const { slug } = useParams()
  const project = slug ? getProjectBySlug(slug) : undefined
  const { t } = useLanguage()
  if (!project) return <NotFound />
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
          {project.category} · {project.status}
        </p>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </header>

      <section className={styles.section}>
        <h2>{t('Aperçu', 'Overview')}</h2>
        <p>{project.description}</p>
      </section>

      <section className={styles.section}>
        <h2>Technologies</h2>
        <ul>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </section>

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
