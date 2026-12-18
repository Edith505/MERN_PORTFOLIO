import { projects } from '../data/projects'
import type { Project } from '../types/project'

export function getProjects(): readonly Project[] {
  return projects.filter(project=>project.status==='Completed')
}

export function getProjectBySlug(
  slug: string,
): Project | undefined {
  return getProjects().find((project) => project.slug === slug)
}