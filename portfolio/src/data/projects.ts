import type { Project, ProjectCategory } from '../types/project'
import networkingImage from '../assets/projects/networking.webp'
import azureImage from '../assets/projects/azure.webp'
import awsImage from '../assets/projects/aws.webp'
import devopsImage from '../assets/projects/devops.webp'
import developmentImage from '../assets/projects/development.webp'

export const projects: readonly Project[] = []

export const categoryNames: Record<ProjectCategory, string> = {
  Networking: 'Réseaux',
  Systems: 'Systèmes',
  Cloud: 'Infonuagique',
  DevOps: 'DevOps',
  Development: 'Développement',
}
// These are the original portfolio previews. Their IDs are also their public URLs.
export const previews = [
  {
    id: 'networking-placeholder',
    category: 'Networking',
    title: 'Cisco Enterprise Network',
    image: {
      src: networkingImage,
      alt: 'Illustrative enterprise network switches with blue Ethernet cables',
    },
    technologies: ['Cisco', 'VLAN', 'Routing', 'ACL'],
    summary:
      'Segment the network, configure routing and define access policies.',
    fr: {
      title: 'Réseau d’entreprise Cisco',
      summary:
        'Segmenter le réseau, configurer le routage et définir les règles d’accès.',
      alt: 'Commutateurs réseau et câbles Ethernet bleus',
    },
  },
  {
    id: 'azure-placeholder',
    category: 'Cloud',
    title: 'Azure Secure Network',
    image: {
      src: azureImage,
      alt: 'Illustrative blue cloud infrastructure in a modern data centre',
    },
    technologies: ['Azure', 'Virtual Network', 'NSG', 'Monitoring'],
    summary: 'Set up secure virtual networks in Microsoft Azure.',
    fr: {
      title: 'Réseau sécurisé dans Azure',
      summary:
        'Configurer des réseaux virtuels sécurisés dans Microsoft Azure.',
      alt: 'Illustration d’un centre de données et du nuage Azure',
    },
  },
  {
    id: 'devops-placeholder',
    category: 'DevOps',
    title: 'Kubernetes Infrastructure',
    image: {
      src: devopsImage,
      alt: 'Illustrative containers and orchestration infrastructure',
    },
    technologies: ['Kubernetes', 'Docker', 'CI/CD', 'Linux'],
    summary:
      'Use Kubernetes to orchestrate containers and automate deployments.',
    fr: {
      title: 'Infrastructure Kubernetes',
      summary:
        'Orchestrer les conteneurs et automatiser leur déploiement avec Kubernetes.',
      alt: 'Illustration de conteneurs et de leur orchestration',
    },
  },
  {
    id: 'aws-placeholder',
    category: 'Cloud',
    title: 'AWS Cloud Infrastructure',
    image: {
      src: awsImage,
      alt: 'Illustrative cloud infrastructure with amber-lit server racks',
    },
    technologies: ['AWS', 'VPC', 'IAM', 'CloudWatch'],
    summary:
      'Configure networking, manage identities and monitor resources in AWS.',
    fr: {
      title: 'Infrastructure infonuagique AWS',
      summary:
        'Configurer le réseau, gérer les identités et surveiller les ressources dans AWS.',
      alt: 'Illustration de baies de serveurs éclairées en orange',
    },
  },
  {
    id: 'development-placeholder',
    category: 'Development',
    title: 'Software Development',
    image: {
      src: developmentImage,
      alt: 'Illustrative software development workspace with a code editor',
    },
    technologies: ['JavaScript', 'Node.js', 'SQL', 'Git'],
    summary: 'Build web applications and APIs that are easy to maintain.',
    fr: {
      title: 'Développement logiciel',
      summary:
        'Développer des applications Web et des API faciles à maintenir.',
      alt: 'Poste de développement avec un éditeur de code',
    },
  },
] as const
