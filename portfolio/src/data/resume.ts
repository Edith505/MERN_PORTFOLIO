export const skills = [
  {
    fr: 'Réseaux',
    en: 'Networking',
    description: {
      fr: 'Configurer les VLAN, le routage inter-VLAN et les services IP.',
      en: 'Configure VLANs, inter-VLAN routing and IP services.',
    },
    items: [
      'Cisco IOS',
      'TCP/IP',
      'IPv4 / IPv6',
      'VLAN',
      '802.1Q',
      'OSPFv2',
      'RIPv2',
      'HSRP',
      'STP',
      'EtherChannel',
      'NAT/PAT',
      'DHCP',
      'DNS',
    ],
  },
  {
    fr: 'Systèmes',
    en: 'Systems',
    description: {
      fr: 'Administrer les comptes, les permissions et les stratégies de groupe.',
      en: 'Manage accounts, permissions and group policies.',
    },
    items: [
      'Windows Server 2025',
      'AD DS',
      'GPO',
      'Windows 10/11',
      'Ubuntu',
      'PowerShell',
      'SSH',
    ],
  },
  {
    fr: 'Soutien TI',
    en: 'IT support',
    description: {
      fr: 'Dépanner les postes et le réseau, entretenir le matériel et accompagner les utilisateurs.',
      en: 'Troubleshoot computers and networks, maintain equipment and assist users.',
    },
    items: ['Cisco Packet Tracer', 'Word', 'Excel', 'Outlook', 'PowerPoint'],
  },
  {
    fr: 'Sécurité',
    en: 'Security',
    description: {
      fr: 'Segmenter les réseaux et sécuriser les équipements Cisco.',
      en: 'Segment networks and secure Cisco devices.',
    },
    items: ['ACL', 'VPN', 'SSH'],
    extra: { fr: 'Pare-feu', en: 'Firewalls' },
  },
  {
    fr: 'Virtualisation et infonuagique',
    en: 'Virtualization & cloud',
    description: {
      fr: 'Machines virtuelles, conteneurs et services infonuagiques.',
      en: 'Virtual machines, containers and cloud services.',
    },
    items: [
      'Hyper-V',
      'Proxmox VE',
      'XenServer',
      'Azure',
      'AWS',
      'Docker',
      'Kubernetes',
    ],
  },
  {
    fr: 'Programmation',
    en: 'Programming',
    description: {
      fr: 'Développer et maintenir des applications Web reliées à des bases de données.',
      en: 'Build and maintain database-backed websites.',
    },
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'Java',
      'Python',
      'PHP',
      'Node.js',
      'Express',
      'SQL',
      'MySQL',
      'Oracle',
      'MongoDB',
      'Git',
      'GitHub',
      'VS Code',
    ],
  },
]

export const jobs = [
  {
    org: 'Société Ny Anjara service · Madagascar',
    period: '2020 – 2022',
    fr: 'Responsable de cybercafé',
    en: 'Internet café manager',
    summary: {
      fr: 'J’entretenais les ordinateurs et dépannais le réseau du cybercafé.',
      en: 'I maintained the computers and troubleshot network issues at the café.',
    },
    detail: {
      fr: 'Je supervisais aussi les stocks, la saisie de données et les services de photocopie.',
      en: 'I also oversaw inventory, data entry and copying services.',
    },
  },
  {
    org: 'Société de couture et service ménager · France',
    period: '2021 – 2022',
    fr: 'Créateur et administrateur de site Web',
    en: 'Website developer and administrator',
    summary: {
      fr: 'J’ai conçu et entretenu le site en portant une attention particulière à sa rapidité et à son accessibilité.',
      en: 'I built and maintained the website, working on page speed and accessibility.',
    },
    detail: {
      fr: 'Je mettais à jour les contenus et gérais les échanges avec les clients sur le site. J’utilisais HTML, CSS, JavaScript, PHP et MySQL.',
      en: 'I updated content and handled customer enquiries through the site using HTML, CSS, JavaScript, PHP and MySQL.',
    },
  },
  {
    org: 'Maxi Lebourgneuf · Québec',
    period: '2026 –',
    fr: 'Commis de service',
    en: 'Service clerk',
    summary: {
      fr: 'Je participe à l’entretien du magasin.',
      en: 'I help keep the store clean and organized.',
    },
    detail: {
      fr: 'Je range les paniers et je réapprovisionne les tablettes selon les besoins de l’équipe.',
      en: 'I collect shopping carts and restock shelves as needed.',
    },
  },
  {
    org: 'COOPSCO · Cégep Limoilou',
    period: '2026',
    fr: 'Commis',
    en: 'Store clerk',
    summary: {
      fr: 'J’accueillais les étudiants et les conseillais sur les produits.',
      en: 'I helped students find the products they needed.',
    },
    detail: {
      fr: 'Je traitais les transactions, étiquetais et réapprovisionnais les produits et travaillais en équipe durant les périodes de forte affluence.',
      en: 'I processed payments, labelled and restocked products and worked with colleagues during busy periods.',
    },
  },
]

export const studies = [
  {
    fr: 'DEC en Techniques de l’informatique, Gestion de réseaux',
    en: 'Diploma of College Studies in Computer Science, Network Management',
    org: 'Cégep Limoilou · Québec',
    period: '2024 –',
  },
  {
    fr: 'Licence en informatique et télécommunication, Génie logiciel',
    en: 'Licence in Computer Science and Telecommunications, Software Engineering',
    org: 'Université e-media · Madagascar',
    period: '2020 – 2022',
  },
  {
    fr: 'Baccalauréat littéraire',
    en: 'Secondary school baccalaureate, Literature',
    org: 'Lycée privé LYPARS · Madagascar',
    period: '2013',
  },
  {
    fr: 'Baccalauréat scientifique',
    en: 'Secondary school baccalaureate, Science',
    org: 'École Le Petit Nid · Madagascar',
    period: '2011',
  },
]

export const courses = [
  {
    fr: 'Introduction à l’intelligence artificielle',
    en: 'Introduction to Artificial Intelligence',
    org: 'LinkedIn Learning',
    period: '2025',
  },
  {
    fr: 'L’éthique à l’ère de l’IA générative',
    en: 'Ethics in the Age of Generative AI',
    org: 'LinkedIn Learning',
    period: '2025',
  },
  {
    fr: 'Développement Web',
    en: 'Web development',
    org: 'Ilo · Madagascar',
    period: '2020',
  },
]
export const credentials: {
  fr: string
  en: string
  org: string
  period: string
}[] = []
