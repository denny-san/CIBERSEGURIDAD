export type MediaKind = 'image' | 'video';

export interface PortfolioMediaItem {
  id: string;
  src: string;
  kind: MediaKind;
  title: string;
  caption: string;
  campaignId?: string;
  poster?: string;
  aspect?: 'square' | 'portrait' | 'landscape';
}

export interface CampaignGroup {
  id: string;
  label: string;
  description: string;
}

export type PortfolioCategory =
  | 'todos'
  | 'direccion-arte'
  | 'redes'
  | 'branding'
  | 'web'
  | 'gastronomia';

export interface PortfolioBrand {
  id: string;
  name: string;
  handle: string;
  role: string;
  category: Exclude<PortfolioCategory, 'todos'>;
  categoryLabel: string;
  year: string;
  summary: string;
  deliverables: string[];
  accentHex: string;
  accentTextHex: string;
  logo: string;
  coverImage: string;
  coverObjectPosition?: string;
  layoutSpan: 'wide' | 'tall' | 'standard';
  campaigns?: CampaignGroup[];
  items: PortfolioMediaItem[];
}

export const PORTFOLIO_FILTERS: { id: PortfolioCategory; label: string }[] = [
  { id: 'todos', label: 'Todos (5)' },
  { id: 'direccion-arte', label: 'Dirección de Arte' },
  { id: 'web', label: 'Agencia & Web' },
  { id: 'branding', label: 'Branding & Música' },
  { id: 'redes', label: 'Deporte & Social' },
  { id: 'gastronomia', label: 'Gastronomía' },
];

export const AGUA_BUENA_REEL = {
  src: '/assets/aistudio/02-reel-dominicanos-de-corazon_dd3fa778.mp4',
  poster: '/assets/aistudio/01-portada_32e4c444.jpg',
  title: 'Dominicanos de corazón',
  campaign: 'Día de la Constitución · 6 de noviembre',
  brand: 'Agua Buena',
};

export const PORTFOLIO_BRANDS: PortfolioBrand[] = [
  {
    id: 'agua-buena',
    name: 'Agua Buena',
    handle: '@aguabuenard',
    role: 'Dirección de Arte & Social Media',
    category: 'direccion-arte',
    categoryLabel: 'Dirección de Arte',
    year: '2025 – 2026',
    summary:
      'Sistema visual y dirección de arte para cinco campañas clave de marca: concientización social, fechas patrias, reforestación, eventos wellness y cultura interna de colaboradores, incluyendo carruseles editoriales y video reel vertical.',
    deliverables: [
      '5 campañas completas',
      '25 piezas gráficas editoriales',
      '1 reel vertical MP4',
      'Carruseles para Instagram',
    ],
    accentHex: '#0284c7',
    accentTextHex: '#ffffff',
    logo: '/assets/aistudio/08-botella_3e2bc348.jpg',
    coverImage: '/assets/aistudio/vista-general_8ae0e056.jpg',
    layoutSpan: 'wide',
    campaigns: [
      {
        id: 'todas',
        label: 'Vista general',
        description: 'Todas las campañas desarrolladas para Agua Buena.',
      },
      {
        id: 'prevencion',
        label: 'Juntos por la prevención',
        description:
          'Jornada de concientización sobre el cáncer de mama (Octubre Rosa) junto a AFP Siembra.',
      },
      {
        id: 'familia',
        label: 'Somos una familia',
        description:
          'Campaña humana destacando el esfuerzo, orgullo y cercanía de los colaboradores de Agua Buena.',
      },
      {
        id: 'wellness',
        label: 'Revital Wellness 2026',
        description:
          'Cobertura visual del evento de salud e hidratación del 8 de noviembre en Azua de Compostela.',
      },
      {
        id: 'constitucion',
        label: 'Día de la Constitución',
        description:
          'Pieza conmemorativa del 6 de noviembre y reel vertical «Dominicanos de corazón».',
      },
      {
        id: 'reforestacion',
        label: 'Sembramos vida',
        description:
          'Campaña ambiental de reforestación conectando el cuidado de los árboles con el agua.',
      },
    ],
    items: [
      {
        id: 'ab-overview',
        src: '/assets/aistudio/vista-general_8ae0e056.jpg',
        kind: 'image',
        title: 'Panorama de 5 campañas',
        caption: 'Resumen visual de la línea gráfica construida para Agua Buena.',
        campaignId: 'todas',
        aspect: 'landscape',
      },
      // Día de la Constitución
      {
        id: 'ab-const-01',
        src: '/assets/aistudio/01-portada_32e4c444.jpg',
        kind: 'image',
        title: 'Feliz Día de la Constitución',
        caption: 'Portada conmemorativa · 6 de noviembre.',
        campaignId: 'constitucion',
      },
      {
        id: 'ab-const-reel',
        src: '/assets/aistudio/02-reel-dominicanos-de-corazon_dd3fa778.mp4',
        kind: 'video',
        title: 'Reel · Dominicanos de corazón',
        caption: 'Video vertical conmemorativo editado para Instagram Reels.',
        campaignId: 'constitucion',
        poster: '/assets/aistudio/01-portada_32e4c444.jpg',
        aspect: 'portrait',
      },
      // Juntos por la prevención
      {
        id: 'ab-prev-01',
        src: '/assets/aistudio/01-portada_3b5242e7.jpg',
        kind: 'image',
        title: 'Juntos por la prevención · Portada',
        caption: 'Jornada de concientización sobre el cáncer de mama · AFP Siembra.',
        campaignId: 'prevencion',
      },
      {
        id: 'ab-prev-02',
        src: '/assets/aistudio/02-doctora-microfono_9cc15e15.jpg',
        kind: 'image',
        title: 'Charla médica · Slide 02',
        caption: 'Fotografía editorial integrada al sistema de arcos azules.',
        campaignId: 'prevencion',
      },
      {
        id: 'ab-prev-03',
        src: '/assets/aistudio/03-doctora-botella_1bbf013d.jpg',
        kind: 'image',
        title: 'Hidratación y prevención · Slide 03',
        caption: 'Presencia orgánica de producto durante la jornada.',
        campaignId: 'prevencion',
      },
      {
        id: 'ab-prev-04',
        src: '/assets/aistudio/04-charla-camiseta_f3c7d3a4.jpg',
        kind: 'image',
        title: 'Participación del equipo · Slide 04',
        caption: 'Encuadre editorial de asistentes con la campaña.',
        campaignId: 'prevencion',
      },
      {
        id: 'ab-prev-05',
        src: '/assets/aistudio/05-charla-camisa_650bce3e.jpg',
        kind: 'image',
        title: 'Educación preventiva · Slide 05',
        caption: 'Secuencia visual consistente con la identidad corporativa.',
        campaignId: 'prevencion',
      },
      {
        id: 'ab-prev-06',
        src: '/assets/aistudio/06-charla-polo_9bed21cd.jpg',
        kind: 'image',
        title: 'Testimonios en sala · Slide 06',
        caption: 'Cobertura de la sesión junto a colaboradores.',
        campaignId: 'prevencion',
      },
      {
        id: 'ab-prev-07',
        src: '/assets/aistudio/07-publico_221bfdec.jpg',
        kind: 'image',
        title: 'Comunidad presente · Slide 07',
        caption: 'Registro fotográfico del público asistente.',
        campaignId: 'prevencion',
      },
      {
        id: 'ab-prev-08',
        src: '/assets/aistudio/08-botella_3e2bc348.jpg',
        kind: 'image',
        title: 'Detalle de producto · Slide 08',
        caption: 'Enfoque limpio sobre la botella Agua Buena.',
        campaignId: 'prevencion',
      },
      {
        id: 'ab-prev-09',
        src: '/assets/aistudio/09-gracias_c93f7261.jpg',
        kind: 'image',
        title: 'Cierre de campaña · Slide 09',
        caption: 'Lámina de agradecimiento e identidad conjunta.',
        campaignId: 'prevencion',
      },
      // Somos una familia
      {
        id: 'ab-fam-01',
        src: '/assets/aistudio/01-portada_8ebfcce5.jpg',
        kind: 'image',
        title: 'Somos una familia · Portada',
        caption: 'Homenaje visual a cada colaborador de Agua Buena.',
        campaignId: 'familia',
      },
      {
        id: 'ab-fam-02',
        src: '/assets/aistudio/02-llevamos-lo-bueno_560b0239.jpg',
        kind: 'image',
        title: 'Llevamos lo bueno · Slide 02',
        caption: 'Retrato de equipo integrado al marco tipográfico.',
        campaignId: 'familia',
      },
      {
        id: 'ab-fam-03',
        src: '/assets/aistudio/03-con-esfuerzo-y-orgullo_c6eea33c.jpg',
        kind: 'image',
        title: 'Con esfuerzo y orgullo · Slide 03',
        caption: 'Narrativa de cercanía y compromiso laboral.',
        campaignId: 'familia',
      },
      {
        id: 'ab-fam-04',
        src: '/assets/aistudio/04-como-en-casa_19681ee0.jpg',
        kind: 'image',
        title: 'Como en casa · Slide 04',
        caption: 'Continuidad cromática en azul profundo y blanco.',
        campaignId: 'familia',
      },
      {
        id: 'ab-fam-05',
        src: '/assets/aistudio/05-la-calidad-en-tus-manos_193446d8.jpg',
        kind: 'image',
        title: 'La calidad en tus manos · Slide 05',
        caption: 'Operación diaria retratada con enfoque humano.',
        campaignId: 'familia',
      },
      {
        id: 'ab-fam-06',
        src: '/assets/aistudio/06-hasta-tu-puerta_02bb75de.jpg',
        kind: 'image',
        title: 'Hasta tu puerta · Cierre',
        caption: 'Lámina final del recorrido de entrega.',
        campaignId: 'familia',
      },
      // Revital Wellness 2026
      {
        id: 'ab-well-01',
        src: '/assets/aistudio/01-portada_42f225a9.jpg',
        kind: 'image',
        title: 'Revital Wellness 2026 · Portada',
        caption: 'Un día de salud, bien hidratado · Azua de Compostela.',
        campaignId: 'wellness',
      },
      {
        id: 'ab-well-02',
        src: '/assets/aistudio/02-un-dia-de-salud_f35b29a8.jpg',
        kind: 'image',
        title: 'Un día de salud · Slide 02',
        caption: 'Integración de marca en jornada de bienestar.',
        campaignId: 'wellness',
      },
      {
        id: 'ab-well-03',
        src: '/assets/aistudio/03-cuerpo-en-equilibrio_48774f15.jpg',
        kind: 'image',
        title: 'Cuerpo en equilibrio · Slide 03',
        caption: 'Estética limpia con curvas dinámicas y aire tipográfico.',
        campaignId: 'wellness',
      },
      {
        id: 'ab-well-04',
        src: '/assets/aistudio/04-hidratando-cada-momento_fcbb6438.jpg',
        kind: 'image',
        title: 'Hidratando cada momento · Slide 04',
        caption: 'Presencia lifestyle de la botella durante la actividad.',
        campaignId: 'wellness',
      },
      {
        id: 'ab-well-05',
        src: '/assets/aistudio/05-hidratarte-es-cuidarte_b3578b01.jpg',
        kind: 'image',
        title: 'Hidratarte es cuidarte · Slide 05',
        caption: 'Mensaje directo de bienestar y autocuidado.',
        campaignId: 'wellness',
      },
      {
        id: 'ab-well-06',
        src: '/assets/aistudio/06-cierre_772b5f82.jpg',
        kind: 'image',
        title: 'Gracias por ser parte · Cierre',
        caption: 'Cierre de campaña Revital Wellness 2026 · 8 de noviembre.',
        campaignId: 'wellness',
      },
      // Sembramos vida
      {
        id: 'ab-ref-01',
        src: '/assets/aistudio/01-sembramos-vida_c8b0ec65.jpg',
        kind: 'image',
        title: 'Sembramos vida · Portada',
        caption: 'Jornada de reforestación: cuidar los árboles es cuidar el agua.',
        campaignId: 'reforestacion',
      },
      {
        id: 'ab-ref-02',
        src: '/assets/aistudio/02-sembrar-es-cuidar-el-agua_6cf31e5a.jpg',
        kind: 'image',
        title: 'Sembrar es cuidar el agua',
        caption: 'Mensaje ambiental y responsabilidad social corporativa.',
        campaignId: 'reforestacion',
      },
    ],
  },
  {
    id: 'phez-music',
    name: 'Phez Music',
    handle: '@phez.music',
    role: 'Identidad Visual & Contenido de Producto',
    category: 'branding',
    categoryLabel: 'Branding & Música',
    year: '2025',
    summary:
      'Construcción visual completa para tienda de audio e instrumentos musicales: piezas de identidad con personaje 3D, campaña de embajadores/artistas y catálogo de monitores in-ear, baquetas y redoblantes listo para pauta y redes.',
    deliverables: [
      'Identidad y personaje 3D',
      'Serie de embajadores y artistas',
      'Catálogo de audio y percusión',
      '17 piezas gráficas coherentes',
    ],
    accentHex: '#1d4ed8',
    accentTextHex: '#ffffff',
    logo: '/assets/aistudio/FOTO_PERFIL_6b05c72a.png',
    coverImage: '/assets/aistudio/FOTO1_97d8dcd6.png',
    layoutSpan: 'standard',
    items: [
      {
        id: 'pm-01',
        src: '/assets/aistudio/FOTO1_97d8dcd6.png',
        kind: 'image',
        title: '¿Quiénes somos?',
        caption: 'Presentación de marca con personaje 3D en azul eléctrico.',
      },
      {
        id: 'pm-02',
        src: '/assets/aistudio/FOTO2_80cbba79.png',
        kind: 'image',
        title: '¿Conoces nuestra marca?',
        caption: 'Storytelling visual y posicionamiento de comunidad.',
      },
      {
        id: 'pm-03',
        src: '/assets/aistudio/FOTO3_5e302ac4.png',
        kind: 'image',
        title: 'Nuestros productos',
        caption: 'Introducción gráfica al catálogo de equipos musicales.',
      },
      {
        id: 'pm-04',
        src: '/assets/aistudio/FOTO4_17bfd892.png',
        kind: 'image',
        title: 'Propósito de marca',
        caption: 'Pieza conceptual «No solo vendemos música».',
      },
      {
        id: 'pm-05',
        src: '/assets/aistudio/FOTO5_71518dc6.png',
        kind: 'image',
        title: 'Keiry Arisleidy te invita',
        caption: 'Colaboración con creadora invitando a seguir la cuenta.',
      },
      {
        id: 'pm-06',
        src: '/assets/aistudio/FOTO6_b9caa6a6.png',
        kind: 'image',
        title: 'Stephany Villar · Campaña',
        caption: '«La música no se ve pero se siente».',
      },
      {
        id: 'pm-07',
        src: '/assets/aistudio/FOTO7_479a83b2.png',
        kind: 'image',
        title: 'Colección Sonido Premium',
        caption: 'Ficha editorial 2025 junto a Eliezer Bautista.',
      },
      {
        id: 'pm-08',
        src: '/assets/aistudio/FOTO8_a835a237.png',
        kind: 'image',
        title: 'Oscar Drums · #Conecta',
        caption: 'Campaña con baterista destacando energía y conexión.',
      },
      {
        id: 'pm-09',
        src: '/assets/aistudio/FOTO9_ef86b929.png',
        kind: 'image',
        title: 'Luis Sisa · Editorial',
        caption: '«Donde las palabras fallan, la música habla».',
      },
      {
        id: 'pm-10',
        src: '/assets/aistudio/FOTO10_9d5a1abb.png',
        kind: 'image',
        title: 'Bolillos Vic Firth 5A',
        caption: 'Ficha de especificaciones pensada para lectura rápida.',
      },
      {
        id: 'pm-11',
        src: '/assets/aistudio/FOTO11_d69b5286.png',
        kind: 'image',
        title: 'In-Ears KZ EDX Pro',
        caption: 'Creativo de catálogo para venta directa por WhatsApp.',
      },
      {
        id: 'pm-12',
        src: '/assets/aistudio/FOTO12_46d28a6f.png',
        kind: 'image',
        title: 'In-Ears KZ AS16 Pro',
        caption: 'Lámina comercial con identidad modular de producto.',
      },
      {
        id: 'pm-13',
        src: '/assets/aistudio/FOTO13_38f78bee.png',
        kind: 'image',
        title: 'In-Ears KZ ZSN Pro',
        caption: 'Serie uniforme para carrusel de audio profesional.',
      },
      {
        id: 'pm-14',
        src: '/assets/aistudio/FOTO14_5d1454d1.png',
        kind: 'image',
        title: 'Monitor Behringer P1',
        caption: 'Ficha de producto para músicos en vivo.',
      },
      {
        id: 'pm-15',
        src: '/assets/aistudio/FOTO15_45e8fffd.png',
        kind: 'image',
        title: 'Snare Mapex MPX 14x8',
        caption: 'Diseño de alto contraste para línea de percusión.',
      },
      {
        id: 'pm-16',
        src: '/assets/aistudio/FOTO16_f2795229.png',
        kind: 'image',
        title: 'Snare Supra Elite 8x14',
        caption: 'Lámina comercial con llamado directo a WhatsApp.',
      },
      {
        id: 'pm-17',
        src: '/assets/aistudio/FOTO17_d7beec23.png',
        kind: 'image',
        title: 'Snare S.L.P. Big Black Steel',
        caption: 'Ficha de gama alta manteniendo consistencia de serie.',
      },
    ],
  },
  {
    id: 'novaweb-studio',
    name: 'NovaWeb Studio',
    handle: 'novawebstudioagency',
    role: 'Marketing Digital & Diseño Web UX/UI',
    category: 'web',
    categoryLabel: 'Agencia & Web',
    year: '2025 – 2026',
    summary:
      'Dirección creativa, identidad de marca y campaña comercial para NovaWeb Studio: lanzamientos de sitios web responsive en escritorio, tableta y móvil para restaurantes, fitness y portafolios personales.',
    deliverables: [
      'Identidad de agencia',
      'Lanzamientos multi-dispositivo',
      '10 piezas de pauta y feed',
      'Presentaciones UX/UI responsive',
    ],
    accentHex: '#0f172a',
    accentTextHex: '#38bdf8',
    logo: '/assets/aistudio/FOTO_PERFIL_e2bde1e4.jpeg',
    coverImage: '/assets/aistudio/FOTO11_1e68e265.png',
    layoutSpan: 'standard',
    items: [
      {
        id: 'nw-01',
        src: '/assets/aistudio/FOTO11_1e68e265.png',
        kind: 'image',
        title: 'Launch · Otra Cosa Barra & Kitchen',
        caption: 'Lanzamiento responsive en laptop, tableta y móvil.',
      },
      {
        id: 'nw-02',
        src: '/assets/aistudio/FOTO1_5596b4e9.png',
        kind: 'image',
        title: 'Sobre nosotros',
        caption: 'Pieza de presentación de la agencia y propuesta de valor.',
      },
      {
        id: 'nw-03',
        src: '/assets/aistudio/FOTO2_a4d045a7.png',
        kind: 'image',
        title: 'Perfil de dirección · Denny Sánchez',
        caption: 'Diseño, visión y crecimiento digital con stack moderno.',
      },
      {
        id: 'nw-04',
        src: '/assets/aistudio/FOTO4_d94b37ac.png',
        kind: 'image',
        title: '¿Ya tienes tu Portafolio Web?',
        caption: 'Creativo enfocado en captación de clientes independientes.',
      },
      {
        id: 'nw-05',
        src: '/assets/aistudio/FOTO8_f62d2200.png',
        kind: 'image',
        title: 'Web deportiva responsiva',
        caption: 'Vista combinada de Fit Pro Trainer en escritorio y móvil.',
      },
      {
        id: 'nw-06',
        src: '/assets/aistudio/FOTO5_23424594.png',
        kind: 'image',
        title: 'Vista Tableta · Fit Pro Trainer',
        caption: 'Detalle de interfaz optimizada para pantallas medianas.',
      },
      {
        id: 'nw-07',
        src: '/assets/aistudio/FOTO7_5e7c5d4c.png',
        kind: 'image',
        title: 'Vista Escritorio · Fit Pro Trainer',
        caption: 'Jerarquía visual orientada a conversión y agendamiento.',
      },
      {
        id: 'nw-08',
        src: '/assets/aistudio/FOTO9_aa790706.png',
        kind: 'image',
        title: 'Vista Tableta · Otra Cosa',
        caption: 'Menú digital y experiencia editorial gastronómica.',
      },
      {
        id: 'nw-09',
        src: '/assets/aistudio/FOTO10_07237889.png',
        kind: 'image',
        title: 'Vista Celular · Otra Cosa',
        caption: 'Diseño móvil centrado en reservas y reseñas.',
      },
      {
        id: 'nw-10',
        src: '/assets/aistudio/FOTO_3_4a40f6e8.png',
        kind: 'image',
        title: 'Construimos tu sitio web',
        caption: 'Showcase del portafolio web de ciberseguridad.',
      },
    ],
  },
  {
    id: 'pintalabio-azul',
    name: 'La Chica del Pintalabio Azul',
    handle: '@lachicadelpintalabioazul',
    role: 'Community Manager & Gráfica Deportiva LIDOM',
    category: 'redes',
    categoryLabel: 'Deporte & Social',
    year: '2025 – 2026',
    summary:
      'Diseño de parrilla diaria para creadora de contenido deportivo enfocada en béisbol invernal dominicano (LIDOM): tablas de posiciones, lineups, carteleras de juegos, resultados y piezas de temporada.',
    deliverables: [
      'Plantillas de jornada LIDOM',
      'Tablas de posiciones y lineups',
      'Piezas de festividades',
      '7 publicaciones listas para feed',
    ],
    accentHex: '#2563eb',
    accentTextHex: '#ffffff',
    logo: '/assets/aistudio/FOTO_PERFIL_1f61a63b.png',
    coverImage: '/assets/aistudio/FOTO4_98a58ec3.png',
    coverObjectPosition: 'center top',
    layoutSpan: 'standard',
    items: [
      {
        id: 'pa-01',
        src: '/assets/aistudio/FOTO4_98a58ec3.png',
        kind: 'image',
        title: 'Lineup de Hoy · 23 de diciembre',
        caption: 'Formato ágil de alineación diaria con avatar ilustrado.',
      },
      {
        id: 'pa-02',
        src: '/assets/aistudio/FOTO3_991d4a1f.png',
        kind: 'image',
        title: 'Posiciones Round Robin LIDOM',
        caption: 'Tabla de alto contraste para lectura instantánea en móvil.',
      },
      {
        id: 'pa-03',
        src: '/assets/aistudio/FOTO7_12f92b3a.png',
        kind: 'image',
        title: 'Juegos de Hoy · 14 de enero',
        caption: 'Cartelera de horarios y estadios para historias y feed.',
      },
      {
        id: 'pa-04',
        src: '/assets/aistudio/FOTO6_469f9438.png',
        kind: 'image',
        title: 'Resultados de Hoy · 14 de enero',
        caption: 'Marcador final integrado a la identidad azul de la cuenta.',
      },
      {
        id: 'pa-05',
        src: '/assets/aistudio/FOTO5_c50e3009.png',
        kind: 'image',
        title: 'Especial de Navidad',
        caption: 'Pieza estacional manteniendo el color insignia de la marca.',
      },
      {
        id: 'pa-06',
        src: '/assets/aistudio/FOTO2_d834f3d2.png',
        kind: 'image',
        title: 'Feliz 2026',
        caption: 'Publicación conmemorativa de Año Nuevo.',
      },
      {
        id: 'pa-07',
        src: '/assets/aistudio/FOTO1_4d50906b.png',
        kind: 'image',
        title: 'Día de Reyes Magos · 6 de enero',
        caption: 'Ilustración festiva para conexión emocional con seguidores.',
      },
    ],
  },
  {
    id: 'comida-express',
    name: 'Comida Express & Plan B',
    handle: 'Gastronomía & Promociones',
    role: 'Diseño Promocional & Social Media',
    category: 'gastronomia',
    categoryLabel: 'Gastronomía',
    year: '2025',
    summary:
      'Creatividades de alto impacto visual en tonos cálidos para negocios de comida rápida y bar lounge: piezas de oferta directa orientadas a antojo, precio visible y pedidos inmediatos.',
    deliverables: [
      'Identidad retro ilustrada',
      'Piezas de oferta de alto contraste',
      '3 diseños promocionales',
    ],
    accentHex: '#ea580c',
    accentTextHex: '#ffffff',
    logo: '/assets/aistudio/FOTO_PERFIL__726cbb45.png',
    coverImage: '/assets/aistudio/FOTO1_48a4e10e.png',
    layoutSpan: 'standard',
    items: [
      {
        id: 'ce-01',
        src: '/assets/aistudio/FOTO1_48a4e10e.png',
        kind: 'image',
        title: 'Super HotDog · Plan B Bar & Lounge',
        caption: 'Oferta de RD$350 con jerarquía tipográfica de alto impacto.',
      },
      {
        id: 'ce-02',
        src: '/assets/aistudio/FOTO2_59ab480a.png',
        kind: 'image',
        title: 'Oferta Buenas Hamburguesas',
        caption: 'Composición en naranja y vinotinto enfocada en conversión.',
      },
      {
        id: 'ce-03',
        src: '/assets/aistudio/FOTO3_c884d9f4.png',
        kind: 'image',
        title: 'Sabor Exquisito · Combo con papas',
        caption: 'Grilla modular de producto lista para redes y catálogo.',
      },
    ],
  },
];

export const TOTAL_PIECES_COUNT = PORTFOLIO_BRANDS.reduce(
  (sum, brand) => sum + brand.items.length,
  0
);

export const SERVICES_LIST = [
  {
    number: '01',
    title: 'Estrategia & Community Management',
    description:
      'Planificación de calendarios editoriales, gestión de Instagram, Facebook y TikTok, tono de voz cercano y acompañamiento diario a la comunidad.',
  },
  {
    number: '02',
    title: 'Dirección de Arte & Contenido Visual',
    description:
      'Sistemas gráficos coherentes para campañas completas, carruseles editoriales, reels verticales y piezas promocionales que destacan en el feed.',
  },
  {
    number: '03',
    title: 'Publicidad en Meta & Google Ads',
    description:
      'Estructuración de campañas orientadas a alcance, mensajes y conversión con certificación oficial de Google Ads y formación en Facebook Ads.',
  },
  {
    number: '04',
    title: 'Identidad & Diseño Web Responsive',
    description:
      'Construcción de marcas reconocibles y interfaces limpias para portafolios, restaurantes y negocios locales adaptadas a celular, tableta y PC.',
  },
];
