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
        ? 'Cette fiche décrit mon objectif. L’image illustre le sujet du projet.'
        : 'This outline describes my goal for the project. The image is for illustration only.',
  }))
}

export function getProjectBySlug(
  slug: string,
  lang: Language = 'en',
): Project | undefined {
  return getProjects(lang).find((project) => project.slug === slug)
}
