// ─────────────────────────────────────────────────────────────
//  Todo el contenido del sitio vive acá, en español (es) e inglés (en).
//  Editá este archivo para actualizar textos, proyectos y experiencia
//  sin tocar componentes. Todo lo que tiene { es, en } se traduce.
// ─────────────────────────────────────────────────────────────

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export type L = Record<Locale, string>;

export const profile = {
  firstName: "Marina",
  nickName: "Maru",
  lastName: "Ziembar",
  role: ["Sr Front-end Engineer", "& Creative Technologist"],
  location: { es: "Buenos Aires, Argentina", en: "Buenos Aires, Argentina" } as L,
  email: "marinaziembar@gmail.com",
  linkedin: "https://linkedin.com/in/marina-ziembar",
  // Link a tu CV (ej. Google Drive). Vacío = se oculta el botón.
  // Podés poner uno por idioma: { es: "...", en: "..." }
  cvUrl: { es: "", en: "" } as L,
};

// Roles que rotan en el hero: línea fina + línea regular (como en el CV).
// Quedan en inglés en ambos idiomas, como en tu CV.
export const heroLines: [string, string][] = [
  ["front-end", "engineer"],
  ["creative", "technologist"],
  ["team", "lead"],
];

// ── Textos de interfaz ────────────────────────────────────────

export const ui = {
  es: {
    nav: { about: "Sobre mí.", works: "Trabajos.", experience: "Experiencia.", contact: "Contacto." },
    navAria: { main: "Principal", home: "Marina Ziembar — inicio", open: "Abrir menú", close: "Cerrar menú", lang: "Idioma" },
    hero: {
      hello: "Hola! Soy",
      intro:
        "Desarrolladora front-end con formación en Diseño Gráfico y UX/UI. Transformo ideas en experiencias web pulidas e interactivas, donde el diseño y el código trabajan juntos.",
      cta: "Explorá mi trabajo",
    },
    marquee2: ["Diseño", "Código", "Tipografía", "Movimiento", "Composición", "Detalle"],
    works: {
      title: ["Trabajos", "seleccionados"],
      lead: "Como desarrolladora creativa, hago",
      for: "con",
      reset: "ver todo ×",
      empty: "Nada por acá con esa combinación todavía.",
      showAll: "Ver todo",
      carousel: "Trabajos seleccionados",
      prev: "Trabajo anterior",
      next: "Trabajo siguiente",
    },
    experience: { title: ["Experiencia", "& Recorrido"] },
    about: {
      title: ["Un poco", "sobre mí"],
      reel: ["Front-end", "UI/UX", "Diseño gráfico", "Design systems", "Motion", "Accesibilidad", "Mentoría", "& más"],
      education: "Educación",
      certifications: "Certificaciones",
      languages: "Idiomas",
    },
    contact: {
      kicker: "¿Tenés un proyecto?",
      title: "charlemos",
      write: "Escribime",
      cv: "Descargar CV",
    },
    footer: { social: "Redes", top: "Volver arriba ↑", credit: "Diseñado y desarrollado por Marina." },
    project: {
      back: "Volver a trabajos",
      label: "Proyecto",
      about: "Sobre el proyecto",
      site: "Sitio",
      visit: "Visitar el sitio",
      tech: "Tecnologías",
      type: "Tipo",
      client: "Cliente",
      date: "Fecha",
      next: "Siguiente proyecto",
      notFound: "Proyecto no encontrado",
    },
  },
  en: {
    nav: { about: "About.", works: "Works.", experience: "Experience.", contact: "Contact." },
    navAria: { main: "Main", home: "Marina Ziembar — home", open: "Open menu", close: "Close menu", lang: "Language" },
    hero: {
      hello: "Hi, I'm",
      intro:
        "Front-end developer with a background in Graphic Design and UX/UI. I turn ideas into polished, interactive web experiences where design and code work together.",
      cta: "Explore my work",
    },
    marquee2: ["Design", "Code", "Typography", "Motion", "Composition", "Detail"],
    works: {
      title: ["selected", "works"],
      lead: "As a creative developer, I build",
      for: "with",
      reset: "see all ×",
      empty: "Nothing here with that combination yet.",
      showAll: "See all",
      carousel: "Selected works",
      prev: "Previous project",
      next: "Next project",
    },
    experience: { title: ["experience", "& journey"] },
    about: {
      title: ["a bit", "about me"],
      reel: ["Front-end", "UI/UX", "Graphic design", "Design systems", "Motion", "Accessibility", "Mentoring", "& more"],
      education: "Education",
      certifications: "Certifications",
      languages: "Languages",
    },
    contact: {
      kicker: "Got a project?",
      title: "let's talk",
      write: "Email me",
      cv: "Download CV",
    },
    footer: { social: "Social", top: "Back to top ↑", credit: "Designed and built by Marina." },
    project: {
      back: "Back to works",
      label: "Project",
      about: "About the project",
      site: "Website",
      visit: "Visit the website",
      tech: "Technologies",
      type: "Type",
      client: "Client",
      date: "Date",
      next: "Next project",
      notFound: "Project not found",
    },
  },
} satisfies Record<Locale, unknown>;

export type UI = (typeof ui)["es"];
// Verifica en compilación que el inglés tenga las mismas claves que el español.
export const uiByLocale: Record<Locale, UI> = ui;

// ── Sobre mí ──────────────────────────────────────────────────

export const about: Record<Locale, string[]> = {
  es: [
    "Soy Desarrolladora Front-end con formación en Diseño Gráfico y UX/UI. Me apasiona transformar ideas en experiencias web pulidas e interactivas, donde el diseño y el código trabajan en conjunto.",
    "Tengo un fuerte criterio visual, especialmente en tipografía, espaciado, composición, jerarquía visual y movimiento. Me interesa no solo cómo funciona una interfaz, sino también cómo se ve y se siente.",
    "Trabajo principalmente con React, Next.js, TypeScript y Tailwind, y cuento con experiencia liderando y mentoreando desarrolladores.",
  ],
  en: [
    "I'm a Front-end Developer with a background in Graphic Design and UX/UI. I love turning ideas into polished, interactive web experiences where design and code work hand in hand.",
    "I have a strong visual eye, especially for typography, spacing, composition, visual hierarchy and motion. I care not only about how an interface works, but also about how it looks and feels.",
    "I work mainly with React, Next.js, TypeScript and Tailwind, and I have experience leading and mentoring developers.",
  ],
};

export type SkillGroup = { title: L; items: (string | L)[] };

// Cada elemento es una columna de la grilla: uno o más grupos apilados.
export const skillColumns: SkillGroup[][] = [
  [
    {
      title: { es: "Front-end", en: "Front-end" },
      items: ["React", "Next.js", "React Native", "JavaScript (ES6+)", "TypeScript", "TanStack Query", "Redux", "TailwindCSS", "HTML5", "CSS3", "SASS", "jQuery"],
    },
    {
      title: { es: "Performance & Métricas", en: "Performance & Metrics" },
      items: ["PageSpeed Insights", "Core Web Vitals", "Google Tag Manager", { es: "SEO técnico", en: "Technical SEO" }],
    },
  ],
  [
    {
      title: { es: "Diseño", en: "Design" },
      items: ["UI/UX Design", "Responsive Web Design", "Atomic Design", "Graphic Design", "Figma", "Photoshop", "Illustrator", "Adobe XD"],
    },
  ],
  [
    {
      title: { es: "Backend & CMS", en: "Backend & CMS" },
      items: ["PHP", "Laravel", "MySQL", "WordPress", "Elementor", "WP Bakery", "Firebase", "Strapi"],
    },
  ],
  [
    {
      title: { es: "Herramientas & Metodologías", en: "Tools & Methodologies" },
      items: [
        "Claude",
        "Cursor",
        "SDD",
        "Gemini",
        "Git",
        "Git Flow",
        "Vercel",
        "Agile",
        "Scrum",
        "Jira",
        "Google Play Console",
        "Apple Developer Program",
      ],
    },
  ],
];

export const marqueeWords = [
  "React",
  "Next.js",
  "TypeScript",
  "UI/UX",
  "Tailwind",
  "Motion",
  "Figma",
  "React Native",
  "Design Systems",
  "Atomic Design",
];

// ── Trabajos ──────────────────────────────────────────────────

// Filtros de la frase "hago [tipo] con [stack]".
export const projectTypes = ["websites", "ecommerce", "apps"] as const;
export const stacks = ["react", "next", "reactNative", "typescript", "tailwind", "v0"] as const;

export type ProjectType = (typeof projectTypes)[number];
export type Stack = (typeof stacks)[number];

export const tagLabels: Record<ProjectType | Stack, L> = {
  websites: { es: "Sitios web", en: "Websites" },
  ecommerce: { es: "E-commerce", en: "E-commerce" },
  apps: { es: "Apps móviles", en: "Mobile apps" },
  react: { es: "React", en: "React" },
  next: { es: "Next.js", en: "Next.js" },
  reactNative: { es: "React Native", en: "React Native" },
  typescript: { es: "TypeScript", en: "TypeScript" },
  tailwind: { es: "Tailwind", en: "Tailwind" },
  v0: { es: "v0", en: "v0" },
};

export type Project = {
  slug: string;
  title: string;
  client?: string; // empresa dueña del proyecto (si no hay, se muestra solo la fecha)
  period: L;
  description?: L; // opcional: una línea sobre el proyecto (se ve en la card)
  details: L; // texto de la subpágina del proyecto
  types: ProjectType[];
  stack: Stack[];
  href: string;
  linkLabel: L; // texto del link (dominio o tienda)
  logo: string; // imagen en /public/projects
  seed: number; // define la composición geométrica de fondo
};

// Proyectos tomados del PDF "Proyectos". El orden de este array es el orden del carrusel.
export const projects: Project[] = [
  {
    slug: "umarket",
    title: "Umarket",
    client: "Itti Digital",
    period: { es: "2025 — 2026", en: "2025 — 2026" },
    types: ["ecommerce"],
    stack: ["react", "next", "typescript", "tailwind"],
    href: "https://umarket.com.py/es",
    linkLabel: { es: "umarket.com.py", en: "umarket.com.py" },
    logo: "/projects/umarket.png",
    details: {
      es: "Marketplace online de Paraguay, desarrollado en itti. Participé en sentar sus bases desde cero junto al líder técnico y el manager de ingeniería, construyendo un front-end escalable con React, Next.js y TypeScript, pensado para crecer y mantener una experiencia consistente.",
      en: "An online marketplace in Paraguay, built at itti. I helped lay its foundations from scratch alongside the tech lead and the engineering manager, building a scalable front-end with React, Next.js and TypeScript, designed to grow while keeping a consistent experience.",
    },
    seed: 7,
  },
  {
    slug: "a11yze",
    title: "A11yze",
    period: { es: "Nov 2026", en: "Nov 2026" },
    types: ["websites"],
    stack: ["react", "next", "typescript", "tailwind"],
    href: "https://a11yze.vercel.app",
    linkLabel: { es: "a11yze.vercel.app", en: "a11yze.vercel.app" },
    logo: "/projects/a11yze.png",
    details: {
      es: "Herramienta que analiza la accesibilidad de cualquier sitio web a partir de su URL, siguiendo los fundamentos de la W3C WAI. Separa el análisis en mobile y desktop y está disponible en español e inglés.",
      en: "A tool that analyzes the accessibility of any website from its URL, following the W3C WAI fundamentals. It runs separate mobile and desktop reports and is available in Spanish and English.",
    },
    seed: 19,
  },
  {
    slug: "hola-soy-maru",
    title: "Hola soy Maru",
    period: { es: "Nov 2026", en: "Nov 2026" },
    types: ["websites"],
    stack: ["react", "next", "typescript"],
    href: "https://holaasoymaru.com.ar",
    linkLabel: { es: "holaasoymaru.com.ar", en: "holaasoymaru.com.ar" },
    logo: "/projects/holaasoymaru.png",
    details: {
      es: "La landing de mi emprendimiento freelance de desarrollo web. Presenta los servicios —sitio institucional, e-commerce y sitio a medida—, el proceso de trabajo y los proyectos realizados, con identidad propia: composiciones geométricas animadas, colores de acento y un tono cercano. Bilingüe, en español e inglés.",
      en: "The landing page for my freelance web development business. It presents the services —business sites, e-commerce and custom sites—, the work process and past projects, with its own identity: animated geometric compositions, accent colors and a friendly tone. Bilingual, in Spanish and English.",
    },
    seed: 17,
  },
  {
    slug: "expediente-ueno",
    title: "El caso ueno",
    period: { es: "Nov 2026", en: "Nov 2026" },
    types: ["websites"],
    stack: ["react", "next", "typescript"],
    href: "https://expediente-ueno.vercel.app",
    linkLabel: { es: "expediente-ueno.vercel.app", en: "expediente-ueno.vercel.app" },
    logo: "/projects/ueno.png",
    details: {
      es: "Una investigación periodística sobre el caso ueno bank en Paraguay, contada como un póster interactivo, con las novedades del caso hora a hora.",
      en: "A journalistic investigation into the ueno bank case in Paraguay, told as an interactive poster, with updates on the case hour by hour.",
    },
    seed: 13,
  },
  {
    slug: "kromos-laboratorio",
    title: "Kromos Laboratorio",
    period: { es: "Nov 2026", en: "Nov 2026" },
    types: ["websites"],
    stack: ["react", "next", "typescript"],
    href: "https://www.kromoslab.com.ar",
    linkLabel: { es: "kromoslab.com.ar", en: "kromoslab.com.ar" },
    logo: "/projects/kromos.png",
    details: {
      es: "Rediseño del sitio de un laboratorio de citogenética: moderno, sencillo y confiable. Conserva la identidad de marca y toda la información original, reorganizada para que sea más clara y fácil de recorrer, con un tono cercano y animaciones sutiles.",
      en: "A redesign of a cytogenetics laboratory's website: modern, simple and trustworthy. It keeps the brand identity and all the original information, reorganized to be clearer and easier to browse, with a friendly tone and subtle animations.",
    },
    seed: 23,
  },
  {
    slug: "maxima-srl",
    title: "Máxima srl",
    period: { es: "Nov 2026", en: "Nov 2026" },
    types: ["websites"],
    stack: ["react", "next", "typescript", "tailwind"],
    href: "https://maximasrl.com.ar",
    linkLabel: { es: "maximasrl.com.ar", en: "maximasrl.com.ar" },
    logo: "/projects/maxima.png",
    details: {
      es: "Sitio institucional de una empresa metalúrgica que fabrica máquinas especiales. Lo migré de WordPress a un sitio estático con Next.js: catálogo de productos y novedades que se cargan desde una base de datos MySQL, formulario de contacto con protección antispam y redirecciones de las URLs viejas para no perder posicionamiento.",
      en: "The corporate website of a metalworking company that builds custom machinery. I migrated it from WordPress to a static Next.js site: a product catalog and news section loaded from a MySQL database, a spam-protected contact form, and redirects from the old URLs to preserve search rankings.",
    },
    seed: 29,
  },
  {
    slug: "ame-pilates",
    title: "Âme Pilates Body Ballet",
    period: { es: "Jun 2026", en: "Jun 2026" },
    types: ["websites"],
    stack: ["react", "next", "typescript", "tailwind"],
    href: "https://www.amepilates.com.ar",
    linkLabel: { es: "amepilates.com.ar", en: "amepilates.com.ar" },
    logo: "/projects/ame.png",
    details: {
      es: "El sitio de un estudio de pilates y body ballet: elegante, simple y a medida. Diseño y desarrollo propios, responsive y rápido.",
      en: "The website for a pilates and body ballet studio: elegant, simple and custom-made. Designed and built from scratch, responsive and fast.",
    },
    seed: 3,
  },
  {
    slug: "relocation-by-lambo",
    title: "Relocation by Lambo",
    period: { es: "May 2026", en: "May 2026" },
    types: ["websites"],
    stack: ["react", "next", "typescript", "tailwind", "v0"],
    href: "https://www.relocationbylambo.com.ar",
    linkLabel: { es: "relocationbylambo.com.ar", en: "relocationbylambo.com.ar" },
    logo: "/projects/relocation.png",
    details: {
      es: "Sitio para un servicio de relocation: claro, confiable y fácil de navegar. Desarrollado a medida con Next.js y Tailwind, con v0 para iterar la interfaz.",
      en: "A website for a relocation service: clear, trustworthy and easy to navigate. Custom-built with Next.js and Tailwind, using v0 to iterate on the interface.",
    },
    seed: 11,
  },
  {
    slug: "replay",
    title: "Replay",
    period: { es: "2022 — 2026", en: "2022 — 2026" },
    types: ["websites"],
    stack: ["react"],
    href: "https://replay-playground.vercel.app",
    linkLabel: { es: "replay-playground.vercel.app", en: "replay-playground.vercel.app" },
    logo: "/projects/replay.png",
    details: {
      es: "Un playground para aprender HTML y CSS jugando: escribís código y ves el resultado al instante, acompañado por Aster, una mascota asterisco que reacciona a lo que hacés. Lo creé en 2022 con React y en 2026 lo rediseñé por completo, con foco en la accesibilidad: modales nativos con foco atrapado, navegación por teclado en los editores, contrastes AA y respeto por prefers-reduced-motion. Bilingüe, en español e inglés.",
      en: "A playground for learning HTML and CSS by playing: you write code and see the result instantly, alongside Aster, an asterisk mascot that reacts to what you do. I built it in 2022 with React and fully redesigned it in 2026 with a focus on accessibility: native modals with focus trapping, keyboard navigation in the editors, AA contrast and support for prefers-reduced-motion. Bilingual, in Spanish and English.",
    },
    seed: 31,
  },
  {
    slug: "precompra",
    title: "Precompra",
    client: "Creativedog",
    period: { es: "2024", en: "2024" },
    types: ["apps"],
    stack: ["reactNative"],
    href: "https://play.google.com/store/apps/details?id=com.precompra&hl=es_AR",
    linkLabel: { es: "Google Play", en: "Google Play" },
    logo: "/projects/precompra.png",
    details: {
      es: "App mobile desarrollada en Creativedog con React Native y publicada en Google Play.",
      en: "A mobile app built at Creativedog with React Native and published on Google Play.",
    },
    seed: 21,
  },
  {
    slug: "separados-con-wilas",
    title: "Separados con Wilas",
    client: "Creativedog",
    period: { es: "2023", en: "2023" },
    types: ["websites"],
    stack: ["react", "next"],
    href: "https://separadosconwilas.com",
    linkLabel: { es: "separadosconwilas.com", en: "separadosconwilas.com" },
    logo: "/projects/separados.png",
    details: {
      es: "Sitio web desarrollado en Creativedog con React y Next.js.",
      en: "A website built at Creativedog with React and Next.js.",
    },
    seed: 5,
  },
  {
    slug: "findpet",
    title: "FindPet",
    client: "Creativedog",
    period: { es: "2021 — 2022", en: "2021 — 2022" },
    types: ["apps"],
    stack: ["reactNative"],
    href: "https://play.google.com/store/apps/details?id=com.findpetapp.app&hl=es_AR",
    linkLabel: { es: "Google Play", en: "Google Play" },
    logo: "/projects/findpet.png",
    details: {
      es: "App para ayudar a encontrar mascotas perdidas, desarrollada en Creativedog con React Native y publicada en Google Play.",
      en: "An app that helps find lost pets, built at Creativedog with React Native and published on Google Play.",
    },
    seed: 17,
  },
];

// ── Experiencia ───────────────────────────────────────────────

export type Job = {
  company: string;
  role: L;
  period: L;
  bullets: Record<Locale, string[]>;
  link?: { href: string; label: string };
};

export const experience: Job[] = [
  {
    company: "itti",
    role: { es: "Sr Front-end Engineer", en: "Sr Front-end Engineer" },
    period: { es: "Jul 2025 — Dic 2026", en: "Jul 2025 — Dec 2026" },
    bullets: {
      es: [
        "Desarrollo de soluciones front-end para una plataforma de e-commerce white-label con React, Next.js, TypeScript y Tailwind CSS.",
        "Componentes de UI reutilizables y escalables, enfocados en la consistencia entre múltiples experiencias de e-commerce.",
        "Transformé requerimientos de diseño en interfaces responsivas, pulidas y funcionales.",
        "Colaboré en patrones y soluciones front-end reutilizables para un entorno multimarca.",
      ],
      en: [
        "Built front-end solutions for a white-label e-commerce platform with React, Next.js, TypeScript and Tailwind CSS.",
        "Reusable, scalable UI components focused on consistency across multiple e-commerce experiences.",
        "Turned design requirements into responsive, polished and functional interfaces.",
        "Contributed to reusable front-end patterns and solutions for a multi-brand environment.",
      ],
    },
  },
  {
    company: "Cliengo",
    role: { es: "Ssr Front-end Developer", en: "Ssr Front-end Developer" },
    period: { es: "Ago 2024 — Jul 2025", en: "Aug 2024 — Jul 2025" },
    bullets: {
      es: [
        "Front-end de un dashboard de gestión de conversaciones potenciado por IA, que centraliza múltiples canales de redes sociales.",
        "Funcionalidades enfocadas en usabilidad, diseño responsivo y presentación clara de la información.",
        "Producto que integra inteligencia artificial y flujos de comunicación con clientes.",
      ],
      en: [
        "Front-end for an AI-powered conversation management dashboard that centralizes multiple social media channels.",
        "Features focused on usability, responsive design and clear presentation of information.",
        "A product that combines artificial intelligence with customer communication flows.",
      ],
    },
  },
  {
    company: "Creativedog",
    role: { es: "Front-end Coach", en: "Front-end Coach" },
    period: { es: "Jun 2024 — Ago 2024", en: "Jun 2024 — Aug 2024" },
    bullets: {
      es: [
        "Soporte técnico y mentoría al equipo en desarrollo front-end y buenas prácticas.",
        "Capacitaciones internas sobre técnicas de estilizado y calidad de UI.",
        "Investigación de nuevas tecnologías para modernizar el stack de la empresa.",
      ],
      en: [
        "Technical support and mentoring for the team on front-end development and best practices.",
        "Internal training sessions on styling techniques and UI quality.",
        "Researched new technologies to modernize the company's stack.",
      ],
    },
  },
  {
    company: "Creativedog",
    role: { es: "Team Lead — Equipo de Desarrollo de Apps", en: "Team Lead — App Development Team" },
    period: { es: "Feb 2023 — Jun 2024", en: "Feb 2023 — Jun 2024" },
    bullets: {
      es: [
        "Lideré un equipo de 5 personas: cronogramas, evaluaciones de desempeño y sprints con Scrum.",
        "Coordiné la comunicación con los clientes durante todo el desarrollo.",
        "Participé en entrevistas y evaluación de candidatos.",
      ],
      en: [
        "Led a team of 5: schedules, performance reviews and Scrum sprints.",
        "Coordinated client communication throughout development.",
        "Took part in interviews and candidate evaluation.",
      ],
    },
  },
  {
    company: "Creativedog",
    role: { es: "Front-end Developer", en: "Front-end Developer" },
    period: { es: "Jul 2020 — Feb 2023", en: "Jul 2020 — Feb 2023" },
    bullets: {
      es: [
        "Sitios web, aplicaciones web y móviles con React, Next.js y React Native.",
        "Establecí lineamientos de front-end y estructuras de componentes reutilizables.",
        "Proyectos con WordPress utilizando PHP, Laravel y Symfony.",
      ],
      en: [
        "Websites, web apps and mobile apps with React, Next.js and React Native.",
        "Set front-end guidelines and reusable component structures.",
        "WordPress projects using PHP, Laravel and Symfony.",
      ],
    },
  },
  {
    company: "Coderhouse",
    role: { es: "Profesora de Desarrollo Web", en: "Web Development Teacher" },
    period: { es: "Jul 2022 — Ene 2025", en: "Jul 2022 — Jan 2025" },
    bullets: {
      es: [
        "Curso de 2 meses sobre HTML, CSS y SASS, guiando a los estudiantes hasta un proyecto final.",
        "Acompañamiento en la aplicación de conceptos de front-end y buenas prácticas de estilizado.",
      ],
      en: [
        "2-month course on HTML, CSS and SASS, guiding students through to a final project.",
        "Helped students apply front-end concepts and styling best practices.",
      ],
    },
  },
  {
    company: "Holaa! Soy Maru",
    role: { es: "Freelancer", en: "Freelancer" },
    link: { href: "https://holaasoymaru.com.ar", label: "holaasoymaru.com.ar" },
    period: { es: "Ene 2020 — Actualidad", en: "Jan 2020 — Present" },
    bullets: {
      es: [
        "Diseño y desarrollo de sitios web a medida para emprendimientos, profesionales y pymes: sitios institucionales, e-commerce y landing pages.",
        "Acompañamiento de punta a punta: relevamiento inicial, avances con feedback frecuente, publicación y mantenimiento.",
        "Sitios rápidos, 100% responsive y optimizados para SEO con React, Next.js y TypeScript, como Âme Pilates y Relocation by Lambo.",
      ],
      en: [
        "Custom website design and development for small businesses, professionals and entrepreneurs: business sites, e-commerce and landing pages.",
        "End-to-end support: discovery call, frequent progress updates and feedback, launch and ongoing maintenance.",
        "Fast, fully responsive, SEO-optimized sites built with React, Next.js and TypeScript, such as Âme Pilates and Relocation by Lambo.",
      ],
    },
  },
];

// ── Educación, certificaciones, idiomas ───────────────────────

export const education: { title: L; place: L; period: string }[] = [
  {
    title: { es: "Tecnicatura Superior en Programación", en: "Associate Degree in Programming" },
    place: { es: "Teclab Instituto Técnico Superior", en: "Teclab Instituto Técnico Superior" },
    period: "2020 — 2022",
  },
  {
    title: { es: "Diseño Gráfico", en: "Graphic Design" },
    place: { es: "Universidad de Buenos Aires", en: "University of Buenos Aires" },
    period: "2017 — 2021",
  },
];

export const certifications: { title: L; place: string; year: string }[] = [
  { title: { es: "Diseño de Experiencias Didácticas Gamificadas", en: "Gamified Experience Design" }, place: "Universidad Siglo XXI", year: "2026" },
  { title: { es: "Software Quality Testing", en: "Software Quality Testing" }, place: "Digital House", year: "2025" },
  { title: { es: "Digital Product Management", en: "Digital Product Management" }, place: "Digital House", year: "2024" },
  { title: { es: "Liderazgo Estratégico", en: "Strategic Leadership" }, place: "UTN", year: "2023" },
  { title: { es: "Front-end Avanzado con ReactJs", en: "Advanced Front-end with ReactJS" }, place: "Acámica", year: "2020" },
  { title: { es: "Diseño UX/UI", en: "UX/UI Design" }, place: "Coderhouse", year: "2020" },
  { title: { es: "Desarrollo Web Full-Stack", en: "Full-Stack Web Development" }, place: "Digital House", year: "2019" },
];

export const languages: { name: L; level: L; score: number }[] = [
  { name: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" }, score: 5 },
  { name: { es: "Inglés", en: "English" }, level: { es: "C1", en: "C1" }, score: 4 },
  { name: { es: "Alemán", en: "German" }, level: { es: "B1", en: "B1" }, score: 3 },
  { name: { es: "Lengua de Señas Argentina", en: "Argentine Sign Language" }, level: { es: "B1", en: "B1" }, score: 3 },
];
