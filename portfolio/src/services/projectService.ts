import { projects, previews, categoryNames } from '../data/projects'
import type { Project, ProjectCategory } from '../types/project'
import type { Language } from '../language'

export function categoryName(category: ProjectCategory, lang: Language) {
  return lang === 'fr' ? categoryNames[category] : category
}

export function getProjects(lang: Language = 'en'): readonly Project[] {
  const published = projects.filter((project) => project.status === 'Completed')
  if (published.length) return published
  return previews.map((item) => ({
    id: item.id,
    slug: item.id,
    category: item.category,
    technologies: [...item.technologies],
    title: lang === 'fr' ? item.fr.title : item.title,
    summary: lang === 'fr' ? item.fr.summary : item.summary,
    image: {
      src: item.image.src,
      alt: lang === 'fr' ? item.fr.alt : item.image.alt,
    },
    status: 'In Preparation',
    featured: false,
    description:
      lang === 'fr'
        ? 'Ce projet est en préparation. Le visuel est une illustration. Je publierai les détails techniques et les résultats une fois les essais terminés.'
        : 'This project is in preparation. The image is illustrative. I’ll share the technical details and results after testing.',
  }))
}

export function getProjectBySlug(
  slug: string,
  lang: Language = 'en',
): Project | undefined {
  return getProjects(lang).find((project) => project.slug === slug)
}
