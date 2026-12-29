export type CVProfileId = 'marketing' | 'cyber';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level?: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlight?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  expiry?: string;
  duration?: string;
  certificateId?: string;
  image: string;
  category: string;
  surface?: 'light' | 'dark';
}

export type AccentThemeKey = 'lime' | 'blue' | 'amber';

export interface AccentTheme {
  key: AccentThemeKey;
  label: string;
  accent: string;
  accentDark: string;
  accentSoft: string;
  inkOnAccent: string;
  bannerText: string;
}

export const ACCENT_THEMES: Record<AccentThemeKey, AccentTheme> = {
  lime: {
    key: 'lime',
    label: 'Lima (Estilo Original)',
    accent: '#b8f75a',
    accentDark: '#8ee026',
    accentSoft: '#d5fa98',
    inkOnAccent: '#18191b',
    bannerText: '#b8f75a',
  },
  blue: {
    key: 'blue',
    label: 'Azul Bluesec',
    accent: '#38bdf8',
    accentDark: '#0284c7',
    accentSoft: '#bae6fd',
    inkOnAccent: '#0f172a',
    bannerText: '#38bdf8',
  },
  amber: {
    key: 'amber',
    label: 'Ámbar Editorial',
    accent: '#facc15',
    accentDark: '#eab308',
    accentSoft: '#fef08a',
    inkOnAccent: '#18191b',
    bannerText: '#facc15',
  },
};

export interface CVData {
  firstName: string;
  lastName: string;
  roleTitle: string;
  introSummary: string;
  email: string;
  location: string;
  phone: string;
  instagram: string;
  portfolioUrl: string;
  profileText: string;
  programs: string[];
  skills: SkillItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  strengths: string[];
  languages: { name: string; level: string }[];
  projects: ProjectItem[];
  photoUrl: string;
  photoFilter: 'original' | 'bw' | 'muted';
  accentTheme: AccentThemeKey;
}

export const DEFAULT_MARKETING_CV_DATA: CVData = {
  firstName: 'DENNY',
  lastName: 'SÁNCHEZ',
  roleTitle: 'MARKETING & COMMUNITY MANAGER',
  introSummary:
    'Especialista en estrategias digitales, dirección de arte y campañas en Meta y Google Ads. Combino diseño gráfico, contenido visual y análisis de métricas para construir marcas con presencia sólida.',
  email: 'dennyroomdesing@gmail.com',
  location: 'Azua de Compostela, RD',
  phone: '+1 829 978 2579',
  instagram: '@denny.sanchez_',
  portfolioUrl: 'https://port-marketing.vercel.app/#/',
  profileText:
    'Profesional del marketing digital con formación en informática. Uno diseño gráfico, contenido y datos para construir marcas reconocibles y comunidades activas: desde la línea visual de una campaña hasta su publicación, pauta y análisis de resultados.',
  programs: [
    'Canva Pro',
    'Figma',
    'Adobe Suite',
    'Meta Ads',
    'Google Ads',
    'Analytics',
  ],
  skills: [
    { id: 'sk1', name: 'Gestión de redes sociales y comunidades', level: 95 },
    { id: 'sk2', name: 'Branding, dirección de arte y estrategia', level: 92 },
    { id: 'sk3', name: 'Publicidad digital en Meta Ads y Google Ads', level: 90 },
    { id: 'sk4', name: 'Análisis de datos y reportes de métricas', level: 88 },
    { id: 'sk5', name: 'Creación de contenido visual y fotografía', level: 85 },
  ],
  education: [
    {
      id: 'ed1',
      institution: 'Universidad UTESUR, Azua',
      degree: 'Licenciatura en Sistemas',
      period: 'En curso',
    },
    {
      id: 'ed2',
      institution: 'Politécnico de Azua (IPA)',
      degree: 'Técnico en Informática',
      period: '2021 - 2024',
    },
  ],
  experience: [
    {
      id: 'ex1',
      role: 'Social Media Manager',
      company: 'Agencia / Freelance',
      period: '2021 - Presente',
      description:
        'Desarrollo de campañas digitales 360 y branding corporativo. Gestión y optimización de publicidad en Meta Ads. Creación de contenido visual y análisis de resultados.',
    },
    {
      id: 'ex2',
      role: 'Community Manager',
      company: 'Freelance / Proyectos personales',
      period: '2020 - Presente',
      description:
        'Gestión de comunidades en Instagram, Facebook y TikTok. Calendarios de contenido estratégico y piezas gráficas. Análisis de engagement y optimización continua.',
    },
    {
      id: 'ex3',
      role: 'Asistente de Marketing',
      company: 'Empresa local / Tienda comercial',
      period: '2019 - Presente',
      description:
        'Gestión diaria de redes sociales (Facebook e Instagram). Apoyo en campañas publicitarias, diseño promocional y reportes de métricas.',
    },
  ],
  strengths: [
    'Creatividad',
    'Liderazgo',
    'Comunicación efectiva',
    'Trabajo en equipo',
    'Resolución de problemas',
  ],
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Intermedio' },
  ],
  projects: [
    {
      id: 'pr1',
      title: 'Agua Buena',
      category: 'Dirección de Arte & Social Media',
      highlight: '5 campañas · 25 piezas',
      summary:
        'Dirección de arte y diseño de contenido para redes sociales en 5 campañas: Juntos por la prevención, Día de la Constitución, Sembramos vida, Revital Wellness 2026 y Somos una familia.',
    },
    {
      id: 'pr2',
      title: 'CINDEL · NOVAWEB · Comida Express',
      category: 'Gestión de Redes',
      highlight: 'Parrillas mensuales',
      summary:
        'Gestión integral de Instagram, planificación de parrillas de contenido mensuales, diseño de piezas promocionales y crecimiento de comunidad.',
    },
    {
      id: 'pr3',
      title: 'Música App',
      category: 'Identidad Visual & Branding',
      highlight: 'Sector entretenimiento',
      summary:
        'Desarrollo de identidad visual, sistema gráfico y concepto de marca para aplicación enfocada en el sector musical y de entretenimiento.',
    },
    {
      id: 'pr4',
      title: 'Sitios web',
      category: 'Diseño UX/UI',
      highlight: '3 proyectos web',
      summary:
        'Diseño de interfaces y experiencia de usuario (UX/UI) para restaurante, salón de belleza y portafolio personal responsive.',
    },
  ],
  photoUrl: '/assets/aistudio/Retrato_corporativo_con_logo_de_seguridad_2c24e6e7.png',
  photoFilter: 'original',
  accentTheme: 'lime',
};

export const DEFAULT_CYBER_CV_DATA: CVData = {
  firstName: 'DENNY',
  lastName: 'SÁNCHEZ',
  roleTitle: 'ANALISTA DE SEGURIDAD SOC · CIBERSEGURIDAD',
  introSummary:
    'Analista de Seguridad Informática en formación con base en redes, monitoreo SIEM y ciberseguridad defensiva. Experiencia práctica en entornos de laboratorio con Kali Linux, Nmap, Wireshark y análisis de logs.',
  email: 'dennyanalisis@gmail.com',
  location: 'Azua de Compostela, RD',
  phone: '+1 829 978 2579',
  instagram: '@denny.sanchez_',
  portfolioUrl: 'https://ciberseguridad-pi.vercel.app/',
  profileText:
    'Analista de Seguridad Informática en formación, con conocimientos en ciberseguridad, redes, hacking ético y seguridad en la nube. Experiencia en el uso de Kali Linux, Nmap, Wireshark y análisis de logs, motivado por crecer en ciberseguridad defensiva y monitoreo de amenazas.',
  programs: [
    'Kali Linux',
    'Nmap',
    'Wireshark',
    'SIEM',
    'Firewalls',
    'Windows / Linux',
  ],
  skills: [
    { id: 'csk1', name: 'SIEM, Wireshark y Nmap' },
    { id: 'csk2', name: 'Análisis de logs y monitoreo continuo' },
    { id: 'csk3', name: 'Instalación de antivirus y firewalls' },
    { id: 'csk4', name: 'Respuesta ante incidentes de seguridad' },
    { id: 'csk5', name: 'Detección de ataques web y vulnerabilidades' },
  ],
  education: [
    {
      id: 'ced1',
      institution: 'Universidad Tecnológica (UTESUR)',
      degree: 'Programación / Licenciatura en Sistemas',
      period: 'En curso',
    },
    {
      id: 'ced2',
      institution: 'Politécnico Teresa Digna Feliz Estrada',
      degree: 'Técnico en Desarrollo y Administración de Aplicaciones Informáticas',
      period: 'Formación técnica',
    },
  ],
  experience: [
    {
      id: 'cex1',
      role: 'Asistente de Soporte Técnico',
      company: 'Centro de Formación Tecnológica',
      period: '2024 - 2025',
      description:
        'Apoyo en la instalación y configuración de firewalls básicos, análisis de tráfico con Wireshark para identificar conexiones sospechosas y soporte en pruebas de laboratorio con Kali Linux en entornos controlados.',
    },
    {
      id: 'cex2',
      role: 'Auditoría de Redes Simulada',
      company: 'Proyecto Académico',
      period: '2024 - 2025',
      description:
        'Participé en auditorías simuladas utilizando Nmap para la detección de puertos y servicios abiertos, elaboré documentación de vulnerabilidades comunes, propuse medidas de mitigación y configuré entornos seguros en máquinas virtuales.',
    },
    {
      id: 'cex3',
      role: 'Practicante en Seguridad Informática',
      company: 'Voluntariado / Simulación',
      period: '2025',
      description:
        'Colaboré en la revisión de logs de sistemas Windows y Linux para detectar intentos de acceso no autorizado, instalé antivirus avanzados con sus respectivas actualizaciones y apoyé en capacitaciones internas sobre buenas prácticas.',
    },
  ],
  strengths: [
    'Pensamiento analítico',
    'Atención al detalle',
    'Resolución de incidentes',
    'Aprendizaje continuo',
    'Ética profesional',
  ],
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Intermedio' },
  ],
  projects: [
    {
      id: 'cpr1',
      title: 'SOC Analyst & Monitoreo Defensivo',
      category: 'LetsDefend Learning Path',
      highlight: 'Completado · Oct 2025',
      summary:
        'Ruta práctica completada en análisis de alertas, triage de incidentes, investigación de amenazas y monitoreo defensivo en entornos SOC simulados.',
    },
    {
      id: 'cpr2',
      title: 'Malware Analysis Skill Path',
      category: 'LetsDefend Skill Path',
      highlight: 'Completado · Oct 2025',
      summary:
        'Formación especializada en análisis de malware, identificación de indicadores de compromiso (IoC) y evaluación del comportamiento de archivos sospechosos.',
    },
    {
      id: 'cpr3',
      title: 'Auditoría de Redes y Análisis de Tráfico',
      category: 'Laboratorio Académico',
      highlight: 'Nmap · Wireshark · VMs',
      summary:
        'Escaneo controlado de puertos y servicios, captura y análisis de paquetes con Wireshark, documentación de vulnerabilidades comunes y endurecimiento de entornos virtuales.',
    },
    {
      id: 'cpr4',
      title: 'Preparación CompTIA Security+ y CySA+',
      category: 'LetsDefend Preparation Paths',
      highlight: '2024 – 2025',
      summary:
        'Rutas orientadas a arquitectura segura, control de accesos, detección de amenazas, evaluación de vulnerabilidades y respuesta ante incidentes.',
    },
  ],
  photoUrl: '/assets/aistudio/image_6bd0cd9b.png',
  photoFilter: 'original',
  accentTheme: 'blue',
};

export const MARKETING_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-google-ads',
    title: 'Certificación en aplicaciones de Google Ads',
    issuer: 'Google',
    date: '19 ago 2025',
    expiry: '19 ago 2026',
    certificateId: '158581432',
    image: '/assets/aistudio/GOGLE_ADS_f509fa12.png',
    category: 'Ads',
    surface: 'light',
  },
  {
    id: 'cert-meta-google',
    title: 'Curso de Facebook Ads y Google Ads',
    issuer: 'Claseflix',
    date: '19 ago 2025',
    duration: '2h 30min',
    image: '/assets/aistudio/FACEBOOK_META_aa31676d.png',
    category: 'Ads',
    surface: 'dark',
  },
  {
    id: 'cert-community',
    title: 'Community Manager',
    issuer: 'Claseflix',
    date: '19 ago 2025',
    duration: '0h 50min',
    image: '/assets/aistudio/COMUNITY_MANAGER_b7d4e302.png',
    category: 'Social Media',
    surface: 'dark',
  },
  {
    id: 'cert-photo',
    title: 'Curso de Fotografía',
    issuer: 'Claseflix',
    date: '19 ago 2025',
    duration: '2h 10min',
    image: '/assets/aistudio/FOTOGRAF_A__b9d41e40.png',
    category: 'Fotografía',
    surface: 'dark',
  },
  {
    id: 'cert-canva',
    title: 'Diseño Gráfico con Canva',
    issuer: 'Claseflix',
    date: '06 ago 2024',
    duration: '3h',
    image: '/assets/aistudio/GRAFICO_CANVA__f70fda1f.png',
    category: 'Diseño',
    surface: 'dark',
  },
  {
    id: 'cert-marketing',
    title: 'Curso de Marketing',
    issuer: 'Claseflix',
    date: '05 ago 2024',
    duration: '1h 37min',
    image: '/assets/aistudio/MARKETING__2c3198f2.png',
    category: 'Marketing',
    surface: 'dark',
  },
];

export const CYBER_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cyber-cisco-intro',
    title: 'Introducción a la Ciberseguridad',
    issuer: 'Cisco Networking Academy',
    date: '28 jul 2025',
    image: '/assets/cyber-certs/cisco_intro_ciberseguridad.png',
    category: 'Cisco',
    surface: 'light',
  },
  {
    id: 'cyber-cisco-redes',
    title: 'Conceptos básicos de redes',
    issuer: 'Cisco Networking Academy',
    date: '16 ago 2025',
    image: '/assets/cyber-certs/cisco_conceptos_redes.png',
    category: 'Redes',
    surface: 'light',
  },
  {
    id: 'cyber-ld-soc',
    title: 'SOC Analyst Learning Path',
    issuer: 'LetsDefend',
    date: '03 oct 2025',
    image: '/assets/cyber-certs/letsdefend_soc_analyst.png',
    category: 'SOC',
    surface: 'dark',
  },
  {
    id: 'cyber-ld-malware',
    title: 'Malware Analysis Skill Path',
    issuer: 'LetsDefend',
    date: '06 oct 2025',
    image: '/assets/cyber-certs/letsdefend_malware_analysis.png',
    category: 'Malware',
    surface: 'dark',
  },
  {
    id: 'cyber-ld-secplus',
    title: 'CompTIA Security+ Preparation Path',
    issuer: 'LetsDefend',
    date: '07 oct 2025',
    image: '/assets/cyber-certs/letsdefend_security_plus.png',
    category: 'CompTIA',
    surface: 'dark',
  },
  {
    id: 'cyber-ld-cysa',
    title: 'CompTIA CySA+ Preparation',
    issuer: 'LetsDefend',
    date: '11 nov 2024',
    image: '/assets/cyber-certs/letsdefend_cysa_plus.png',
    category: 'CompTIA',
    surface: 'dark',
  },
];

export const DEFAULT_CV_BY_PROFILE: Record<CVProfileId, CVData> = {
  marketing: DEFAULT_MARKETING_CV_DATA,
  cyber: DEFAULT_CYBER_CV_DATA,
};

export const CERTIFICATES_BY_PROFILE: Record<CVProfileId, CertificateItem[]> = {
  marketing: MARKETING_CERTIFICATES,
  cyber: CYBER_CERTIFICATES,
};

export function normalizePortfolioHref(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '#';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function formatPortfolioLabel(url: string): string {
  return url
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/#\/?$/, '')
    .replace(/\/+$/, '');
}
