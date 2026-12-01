export interface Project {
  slug: string;
  name: string;
  shortName: string;
  sector: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  featureGroups: { title: string; items: string[] }[];
  technicalApproach: string;
  technologies: string[];
  result: string;
  cover: { src: string; alt: string; width: number; height: number } | null;
  screenshots: { src: string; alt: string; width: number; height: number }[];
  logos: { src: string; alt: string; width: number; height: number }[];
  previews?: { src: string; alt: string; width: number; height: number }[];
  url?: string;
}

// Agregar únicamente capturas, tecnologías y enlaces confirmados por cada proyecto.
// Las capturas se muestran sin filtros de color ni recoloraciones.
export const projects: Project[] = [
  {
    slug: 'sonrie-plus', name: 'SONRÍE+', shortName: 'SONRÍE+',
    sector: 'Salud · Odontología', category: 'Plataforma web',
    description: 'Una plataforma odontológica que conecta pacientes, profesionales y administración: desde la búsqueda y la reserva hasta el seguimiento de la atención.',
    problem: 'La atención odontológica involucra búsquedas, turnos, historias clínicas, tratamientos, mensajes y pagos. Cuando cada parte se gestiona por separado, el paciente pierde continuidad y el profesional necesita repetir tareas para organizar su agenda y dar seguimiento a la atención. También se vuelve más difícil supervisar la operación desde la administración.',
    solution: 'SONRÍE+ reúne esos recorridos en una aplicación con espacios diferenciados para pacientes, profesionales y administradores. El paciente puede encontrar odontólogos por especialidad y disponibilidad, reservar y consultar sus turnos. El profesional configura su perfil y horarios, trabaja con su agenda y registra información clínica y tratamientos. La administración gestiona usuarios, documentación, servicios y pagos desde sus propios paneles.',
    featureGroups: [
      { title: 'Para pacientes', items: ['Búsqueda de profesionales por especialidad y disponibilidad', 'Reserva, reprogramación y cancelación de turnos', 'Historial de citas, favoritos y comunicación con profesionales', 'Consulta de información clínica y pagos de atenciones o tratamientos'] },
      { title: 'Para profesionales', items: ['Perfil profesional, documentación y especialidades', 'Configuración de horarios y agenda diaria, semanal y mensual', 'Historias clínicas, odontograma, presupuestos y planes de tratamiento', 'Mensajería y seguimiento de la atención'] },
      { title: 'Para la administración', items: ['Gestión de usuarios, profesionales y servicios', 'Revisión de documentación y pagos', 'Paneles operativos y estadísticas', 'Accesos diferenciados según el rol'] },
    ],
    technicalApproach: 'Aplicación web full stack desarrollada con Java y Spring Boot. Las vistas se renderizan con Thymeleaf; Spring Security separa los accesos de pacientes, profesionales y administradores, y MySQL conserva la información operativa y clínica.',
    technologies: ['Java 21', 'Spring Boot', 'Spring Security', 'MySQL', 'Thymeleaf', 'JavaScript'],
    result: 'Una plataforma full stack que conecta el descubrimiento de profesionales con la reserva y el seguimiento odontológico. Cada rol dispone de las herramientas que necesita dentro de un mismo sistema, con agendas e información clínica y operativa vinculadas.',
    cover: null, screenshots: [{ src: '/images/projects/sonrie-plus-screen.webp', alt: 'Captura real del inicio de SONRÍE+: búsqueda de profesionales y servicios odontológicos.', width: 1440, height: 960 }],
    logos: [{ src: '/images/projects/sonrie-logo.svg', alt: 'Logo oficial de SONRÍE+', width: 950, height: 404 }],
    url: 'https://riemas.com.ar/',
  },
  {
    slug: 'electrodental-nea', name: 'ELECTRODENTAL NEA', shortName: 'ELECTRODENTAL NEA',
    sector: 'Comercio · Odontología', category: 'Ecommerce',
    description: 'Un ecommerce odontológico que conecta catálogo, compra online, pagos, envíos y administración de pedidos en una misma operación.',
    problem: 'Electrodental NEA necesitaba presentar equipamiento, insumos y repuestos en un catálogo fácil de consultar y convertir las consultas en pedidos organizados. La venta online también debía coordinar disponibilidad de stock, cobro, modalidad de entrega y seguimiento interno, sin depender de procesos aislados para cada paso.',
    solution: 'La tienda permite explorar productos por categorías, consultar fichas detalladas y completar la compra desde un carrito. El checkout reúne los datos del comprador, el pago y la entrega. Del lado del negocio, un panel protegido permite administrar productos, clientes, descuentos y pedidos; las integraciones de pago y envío conectan la compra con la preparación y el despacho.',
    featureGroups: [
      { title: 'Compra online', items: ['Catálogo con categorías, subcategorías y filtros', 'Fichas con imágenes, características, stock y productos relacionados', 'Carrito y checkout por pasos', 'Ofertas y descuentos'] },
      { title: 'Pagos y entregas', items: ['Pago online mediante Mercado Pago', 'Cotización y gestión de envíos con OCA', 'Seguimiento del estado de pago y del pedido', 'Reserva y liberación de stock según el estado de la compra'] },
      { title: 'Operación comercial', items: ['Panel para productos, categorías, clientes y pedidos', 'Preparación de pedidos y control de envíos', 'Configuración de la tienda y de las promociones', 'Sección de servicio técnico DentTech'] },
    ],
    technicalApproach: 'Aplicación de comercio electrónico con backend Java y Spring Boot, vistas Thymeleaf y persistencia en MySQL. La lógica de pedidos conecta el checkout con Mercado Pago y la gestión de envíos mediante OCA e-Pak.',
    technologies: ['Java 21', 'Spring Boot', 'Spring Security', 'MySQL', 'Thymeleaf', 'JavaScript', 'Mercado Pago', 'OCA e-Pak'],
    result: 'Un canal de venta propio que une la experiencia del comprador con la operación interna. El catálogo, el pedido, el pago, el stock y el envío forman parte del mismo flujo, mientras el equipo comercial puede gestionar la actividad desde un panel administrativo.',
    cover: null, screenshots: [{ src: '/images/projects/electrodental-nea-screen.webp', alt: 'Captura real de ELECTRODENTAL NEA: catálogo de equipamiento e insumos odontológicos.', width: 1440, height: 960 }],
    logos: [{ src: '/images/projects/electrodental-logo.webp', alt: 'Logo oficial de ELECTRODENTAL NEA', width: 500, height: 239 }],
    url: 'https://electrodentalnea.com.ar/',
  },
  {
    slug: 'gimnasios', name: 'HALCÓN GYM + CLUBFIT HOUSE', shortName: 'HALCÓN + CLUBFIT',
    sector: 'Fitness · Gimnasios', category: 'Sistema de gestión',
    description: 'Un sistema de gestión para gimnasios que centraliza socios, ingresos, cuotas, caja, gastos y estadísticas, adaptado a la identidad de cada negocio.',
    problem: 'La administración cotidiana de un gimnasio combina fichas de socios, registro de ingresos, cuotas, pases diarios, cobros y gastos. Si esa información queda dispersa, cuesta saber quién ingresó, qué cuotas están pendientes y cómo cerró la caja. El negocio también necesita distinguir formas de pago, revisar movimientos anteriores y evitar registros duplicados o mal cargados.',
    solution: 'La plataforma reúne la operación en un solo lugar y se personaliza con el logo, los colores y el estilo de cada gimnasio. Permite trabajar con socios, accesos, actividades, precios, cuotas y caja; consultar movimientos con filtros; registrar gastos; y ver estadísticas del negocio. Los usuarios acceden según su rol desde PC, tablet o celular, con funciones que pueden adaptarse a cada gimnasio.',
    featureGroups: [
      { title: 'Socios e ingresos', items: ['Alta y gestión de socios y sus datos', 'Consulta de los socios que ingresaron cada día', 'Consulta y restauración de socios eliminados', 'Gestión sin límite de alumnos'] },
      { title: 'Cuotas y cobros', items: ['Control de cuotas pagadas, pendientes, vencidas y próximas a vencer', 'Registro de pagos mensuales y pases diarios', 'Cobros en efectivo o por transferencia', 'Controles para evitar pagos duplicados o registros incorrectos'] },
      { title: 'Caja y estadísticas', items: ['Caja diaria con filtros por fecha, tipo de movimiento y forma de pago', 'Registro de ingresos y gastos, como profesores, máquinas, alquiler o servicios', 'Estadísticas claras para seguir la actividad y tomar decisiones'] },
      { title: 'Adaptación al gimnasio', items: ['Administración de actividades y precios', 'Logo, colores y estilo personalizados', 'Usuarios con permisos según su rol', 'Acceso desde PC, tablet o celular', 'Funciones a medida, soporte y mejoras continuas'] },
    ],
    technicalApproach: 'Sistema web desarrollado con Java y Spring Boot, interfaz Thymeleaf y datos en MySQL. Spring Security permite controlar el acceso de los usuarios según su rol; JavaScript complementa las pantallas de gestión.',
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'Thymeleaf', 'JavaScript'],
    result: 'Una plataforma de gestión que da visibilidad sobre la actividad diaria y el estado económico del gimnasio desde un único lugar. HALCÓN GYM y ClubFit House muestran cómo la misma base funcional puede presentarse con la identidad y los ajustes que necesita cada negocio.',
    cover: null, screenshots: [],
    logos: [
      { src: '/images/projects/halcon-logo.webp', alt: 'Logo oficial de HALCÓN GYM', width: 500, height: 500 },
      { src: '/images/projects/clubfit-logo.webp', alt: 'Logo oficial de ClubFit House', width: 500, height: 500 },
    ],
  },
  {
    slug: 'turnero-facil', name: 'TURNERO FÁCIL', shortName: 'TURNERO FÁCIL',
    sector: 'Salud · Odontología', category: 'Sistema de gestión de turnos',
    description: 'Una agenda operativa para consultorios odontológicos: turnos, disponibilidad, pacientes, profesionales y sincronización con SONRÍE+.',
    problem: 'Una agenda manual o desconectada de los demás canales dificulta conocer la disponibilidad real de cada profesional. Recepción necesita crear y modificar turnos sin superposiciones, encontrar rápido la ficha del paciente y saber si la persona confirmó o asistió. Cuando una reserva también llega desde SONRÍE+, ambos sistemas deben mantenerse alineados.',
    solution: 'Turnero Fácil ofrece una agenda privada por profesional, con horarios configurables, navegación por fechas y estados de cada turno. Incluye fichas e historial de pacientes, gestión de profesionales y especialidades, bloqueo de horarios y controles para evitar colisiones. La integración bidireccional con SONRÍE+ sincroniza reservas, bloqueos y liberaciones entre ambos canales.',
    featureGroups: [
      { title: 'Agenda y turnos', items: ['Vista diaria y navegación semanal con filtros por profesional y especialidad', 'Disponibilidad generada a partir de los horarios de atención', 'Alta, modificación, confirmación, anulación y liberación de turnos', 'Bloqueos de agenda, sobreturnos controlados y validación de superposiciones'] },
      { title: 'Pacientes y profesionales', items: ['Alta rápida, búsqueda y ficha de pacientes', 'Historial de turnos y datos de cobertura', 'Administración de profesionales, especialidades y horarios', 'Seguimiento de asistencia y estados de atención'] },
      { title: 'Operación conectada', items: ['Usuarios internos y acceso protegido', 'Notificaciones por email cuando corresponde', 'Sincronización de turnos y disponibilidad con SONRÍE+'] },
    ],
    technicalApproach: 'Aplicación Spring Boot con vistas Thymeleaf, seguridad para usuarios internos y base de datos MySQL. La lógica de agenda valida disponibilidad y colisiones; la integración con SONRÍE+ intercambia los cambios de turnos entre sistemas.',
    technologies: ['Java 21', 'Spring Boot', 'Spring Security', 'MySQL', 'Thymeleaf', 'JavaScript'],
    result: 'Un sistema de trabajo para recepción y profesionales que concentra la agenda y los datos necesarios para atender cada turno. La conexión con SONRÍE+ permite coordinar las reservas online con la disponibilidad administrada en el consultorio.',
    cover: null,
    screenshots: [
      { src: '/images/projects/turnero-facil-agenda-uno.png', alt: 'Pantalla de acceso de Turnero Fácil para UNO Odontología Integral.', width: 1900, height: 862 },
      { src: '/images/projects/turnero-facil-sonriete.png', alt: 'Pantalla de acceso de Turnero Fácil para Sonríete Odontología.', width: 1477, height: 665 },
    ],
    logos: [],
    previews: [
      { src: '/images/projects/turnero-facil-agenda-uno.png', alt: 'Vista de Turnero Fácil para UNO Odontología Integral.', width: 1900, height: 862 },
      { src: '/images/projects/turnero-facil-sonriete.png', alt: 'Vista de Turnero Fácil para Sonríete Odontología.', width: 1477, height: 665 },
    ],
  },
  {
    slug: 'escarlata-nails', name: 'ESCARLATA BEAUTY NAILS', shortName: 'ESCARLATA',
    sector: 'Belleza · Manicura', category: 'Landing page',
    description: 'Una landing de manicura que muestra servicios y trabajos reales, responde dudas frecuentes y facilita la reserva por WhatsApp.',
    problem: 'Una persona que descubre Escarlata Beauty Nails necesita ver qué servicios ofrece, reconocer su estilo en trabajos reales y encontrar una forma simple de consultar disponibilidad. Esa información debía estar reunida en una página clara, especialmente para quienes llegan desde el celular o las redes sociales.',
    solution: 'La landing presenta la identidad del estudio y sus servicios de esmaltado semipermanente, capping gel y soft gel. Una galería muestra diseños realizados, mientras las preguntas frecuentes y los datos de contacto ayudan a resolver dudas. Los botones de reserva llevan directamente a WhatsApp, con accesos al perfil de Instagram para seguir explorando trabajos.',
    featureGroups: [
      { title: 'Presentación', items: ['Servicios de manos y pies con descripciones individuales', 'Galería de trabajos reales', 'Información sobre el estudio y preguntas frecuentes'] },
      { title: 'Contacto y reservas', items: ['Botones de WhatsApp para consultar disponibilidad o reservar', 'Acceso al perfil de Instagram', 'Diseño adaptable a pantallas de celular, tablet y escritorio'] },
    ],
    technicalApproach: 'Landing estática construida con HTML, CSS y JavaScript. Su estructura reúne el contenido en una sola página y adapta la navegación, la galería y los llamados a la acción a distintos tamaños de pantalla.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    result: 'Una presencia web enfocada en mostrar el trabajo de Escarlata y facilitar el siguiente paso: consultar o reservar. La página funciona como punto de llegada para quienes buscan servicios de manicura en Resistencia y para quienes vienen desde Instagram.',
    cover: null,
    screenshots: [{ src: '/images/projects/escarlata-nails-screen.webp', alt: 'Inicio de Escarlata Beauty Nails: presentación de manicura en Resistencia y botón para reservar por WhatsApp.', width: 1440, height: 960 }],
    logos: [{ src: '/images/projects/escarlata-logo.webp', alt: 'Logo oficial de Escarlata, el mismo que usa su perfil de Instagram.', width: 150, height: 150 }],
    url: 'https://escarlatanails.netlify.app/',
  },
  {
    slug: 'sorigami', name: 'SORIGAMI', shortName: 'SORIGAMI',
    sector: 'Moda · Indumentaria de autor', category: 'Sitio de marca y catálogo digital',
    description: 'Una web de indumentaria de autor que combina la historia de Sorigami, un catálogo fotográfico y consultas personalizadas por WhatsApp.',
    problem: 'Sorigami, la marca de Soraya Romero, necesitaba trasladar su identidad artística y su trabajo de neoartesanía textil a una experiencia digital. El desafío era presentar la historia y los procesos de la marca, ordenar las fotografías de cada diseño y facilitar consultas en las que quedara claro qué prenda o propuesta personalizada interesaba.',
    solution: 'Desarrollamos un sitio con una composición editorial que conecta la historia de la marca con su colección. El catálogo permite filtrar por categoría y abrir cada diseño para recorrer sus fotografías y descripción. Desde la ficha o el catálogo se puede iniciar una consulta por WhatsApp con el nombre y el enlace de la prenda. El recorrido de personalizados permite elegir una tipología y una referencia de teñido para conversar con la marca sobre esa propuesta.',
    featureGroups: [
      { title: 'Identidad y colección', items: ['Presentación de la marca, historia de Soraya y proceso textil', 'Catálogo de ocho diseños con 28 fotografías reales', 'Filtros por categoría y fichas individuales con enlaces compartibles', 'Galerías con miniaturas, descripciones y diseños relacionados'] },
      { title: 'Consultas y personalizados', items: ['Consultas por WhatsApp con el nombre, la categoría y el enlace del diseño', 'Selección entre seis tipologías y cuatro referencias cromáticas ilustrativas', 'Resumen y enlace para recuperar la combinación elegida', 'Consulta de la combinación para acordar medidas, posibilidades y presupuesto con la marca'] },
      { title: 'Experiencia y contenido', items: ['Navegación adaptable a celular, tablet y escritorio', 'Preguntas frecuentes, contacto y enlace a Instagram', 'Foco visible, textos alternativos y efectos que respetan el movimiento reducido', 'Catálogo y contenido de marca centralizados en archivos editables'] },
    ],
    technicalApproach: 'Sitio estático construido con HTML, CSS y JavaScript nativo. Un generador en Node.js transforma los datos JSON de la marca y del catálogo en páginas individuales, metadatos y sitemap. Las imágenes WebP se sirven como recursos locales y los enlaces de WhatsApp preparan mensajes editables con el contexto de la elección. La publicación se realiza en Netlify.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'JSON', 'Netlify'],
    result: 'Un sitio desarrollado por KODERYX y publicado en Netlify, con ocho diseños y 28 fotografías organizadas. La experiencia conecta la exploración de la colección con la atención personal de Sorigami: cada consulta conserva el diseño o la combinación elegida, y las condiciones de la prenda se acuerdan con la marca.',
    cover: null,
    screenshots: [
      { src: '/images/projects/sorigami-catalogo.webp', alt: 'Catálogo real de Sorigami: diseños de indumentaria de autor, galerías y accesos para consultar precio.', width: 1425, height: 990 },
      { src: '/images/projects/sorigami-personalizado.webp', alt: 'Selector de personalizados de Sorigami: tipología de prenda y referencias ilustrativas de teñido para consultar por WhatsApp.', width: 1425, height: 990 },
    ],
    logos: [{ src: '/images/projects/sorigami-logo.png', alt: 'Logo oficial de Sorigami, con su nombre y una figura de origami.', width: 1147, height: 348 }],
    url: 'https://sorigami.netlify.app/',
  },
];
