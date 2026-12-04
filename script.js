const header = document.getElementById('siteHeader');
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const contactForm = document.getElementById('contactForm');
const langToggle = document.getElementById('langToggle');
const mobileLangToggle = document.getElementById('mobileLangToggle');

const translations = {
  es: {
    'nav.home': 'Inicio',
    'nav.about': 'Sobre Mí',
    'nav.ai': 'IA',
    'nav.services': 'Servicios',
    'nav.process': 'Proceso',
    'nav.projects': 'Proyectos',
    'nav.data': 'Datos',
    'nav.certificates': 'Certificados',
    'nav.contact': 'Contacto',
    'nav.contactButton': 'Contactar',
    'hero.eyebrow': 'TSU en Administración · Ingeniería Informática en curso',
    'hero.title': '<span class="hero-name-intro">Hola, soy</span><span class="hero-name">María de los Ángeles Bencomo</span>',
    'hero.lead': 'Transformo procesos complejos en soluciones digitales eficientes, uniendo la visión estratégica de los negocios con el desarrollo web y el análisis de datos.',
    'hero.primaryBtn': 'Ver Proyectos',
    'hero.secondaryBtn': 'Sobre Mí',
    'hero.availability': 'Disponible para oportunidades laborales',
    'hero.indexLabel': 'Índice rápido',
    'hero.indexAi': 'IA',
    'hero.indexData': 'Datos',
    'hero.indexCerts': 'Certificados',
    'ai.eyebrow': 'Consultora de IA',
    'ai.label': 'Inteligencia Artificial',
    'ai.title': 'Flujos potenciados con IA',
    'ai.text1': 'Actualmente estoy estudiando inteligencia artificial, automatización y herramientas de análisis con un enfoque orientado a la mejora de procesos, la toma de decisiones y la optimización del trabajo operativo.',
    'ai.text2': 'Mi interés está en combinar IA con la lógica de negocio, la limpieza de datos, la organización de información y la creación de soluciones útiles y sostenibles para personas y equipos.',
    'ai.list1': 'Prompting y automatización de tareas repetitivas.',
    'ai.list2': 'Uso de IA para análisis, clasificación y organización de datos.',
    'ai.list3': 'Exploración de workflows con IA aplicada a procesos reales.',
    'ai.focusEyebrow': 'Enfoque actual',
    'ai.focusTitle': 'IA aplicada a procesos y productividad',
    'ai.focusText': 'Estoy aprendiendo a usar la IA como aliada para ordenar información, ahorrar tiempo y apoyar decisiones con más claridad.',
    'cert.eyebrow': 'Certificaciones & Aprendizaje',
    'cert.title': 'Credenciales y formación continua',
    'cert.note': 'Aquí irán las imágenes de certificados y credenciales relevantes cuando las suba.',
    'contact.name': 'Tu nombre',
    'contact.email': 'Tu correo',
    'contact.message': 'Cuéntame sobre tu proyecto...',
    'contact.submit': 'Enviar Mensaje',
    'footer.role': 'Desarrolladora de Software · Estudiante de Ingeniería Informática',
    'contact.title': '¿Tienes un proyecto o propuesta en mente?',
    'contact.lead': 'Escríbeme y conversemos sobre cómo puedo ayudarte a construirlo — con estructura, buen código y atención al detalle.',
    'contact.available': '✨ Disponible para nuevos retos',
    'contact.copy': '📋 Copiar correo',
    'contact.copied': '✨ ¡Correo copiado al portapapeles!',
    'contact.copiedButton': '✓ ¡Copiado!',
    'about.label': 'Sobre mí',
    'about.title': 'Perfil técnico, analítico y orientado a resultados',
    'about.formTitle': 'Formación y enfoque multidisciplinario',
    'about.text': 'Soy María de los Ángeles Bencomo, egresada de TSU en Administración y estudiante de Ingeniería Informática en el ISUM. Mi formación administrativa y mi experiencia operativa me permiten abordar la programación con una visión estratégica: reducir errores, ordenar procesos y crear soluciones digitales eficientes y escalables.',
    'about.chip1': 'Ingeniería Informática (ISUM — En curso)',
    'about.chip2': 'TSU en Administración',
    'about.chip3': 'Becaria — Ciencia de Datos Oracle + Alura Latam',
    'about.chip4': 'Inglés C1 Advanced',
    'about.keyTitle': 'Gestión & Estrategia',
    'about.exp1Title': 'Reportes y control financiero',
    'about.exp1Text': 'Conciliaciones, cuentas por pagar/cobrar y organización de documentación crítica.',
    'about.exp2Title': 'Liderazgo operativo',
    'about.exp2Text': 'Supervisión de equipos, atención al cliente y cumplimiento de métricas bancarias.',
    'about.exp3Title': 'Gestión ejecutiva',
    'about.exp3Text': 'Coordinación con clientes, proveedores y productores, con manejo de archivos confidenciales.',
    'about.techTitle': 'Ingeniería & Código',
    'exp1.period': '2022 – 2024',
    'exp1.role': 'Asistente Administrativo — Freelance',
    'exp1.org': 'Gestión administrativa y financiera',
    'exp1.a': 'Elaboración de reportes financieros y conciliaciones operativas.',
    'exp1.b': 'Control de cuentas por pagar y por cobrar con seguimiento organizado.',
    'exp1.c': 'Estructuración de documentación crítica y archivos confidenciales.',
    'exp2.period': '2020 – 2022',
    'exp2.role': 'Jefe de Teleoperadores',
    'exp2.org': 'Banco Agrícola de Venezuela',
    'exp2.a': 'Liderazgo y supervisión de equipos de atención al cliente.',
    'exp2.b': 'Cumplimiento de métricas operativas bajo entornos bancarios exigentes.',
    'exp2.c': 'Coordinación de protocolos de atención y mejora continua del servicio.',
    'exp3.period': 'Experiencia reciente',
    'exp3.role': 'Asistente de Presidencia',
    'exp3.org': 'FONDAS — Fondo para el Desarrollo Agrario Socialista',
    'exp3.a': 'Gestión ejecutiva y coordinación directa con clientes, proveedores y productores.',
    'exp3.b': 'Administración rigurosa de documentos institucionales confidenciales.',
    'exp3.c': 'Optimización de procesos internos mediante organización documental y digitalización.',
    'filter.all': 'Todos (9)',
    'filter.frontend': 'Frontend & Full-Stack (3)',
    'filter.data': 'Ciencia de Datos & ETL (3)',
    'filter.systems': 'Sistemas & Bases de Datos (3)',
    'portfolio.label': 'Portafolio',
    'portfolio.title': 'Proyectos y casos de estudio',
    'portfolio.desc': 'Selecciona cualquier proyecto para ver los detalles técnicos, el enlace al repositorio y su galería de capturas.',
    'data.label': 'Data Entry especializado',
    'data.title': 'Proyectos de Data Entry y Automatización',
    'data.desc': 'Casos prácticos donde backend, Python y bases de datos se integran para limpiar, validar y automatizar información.',
    'services.label': 'Servicios & Stack',
    'services.title': 'Soluciones de software y datos de principio a fin',
    'process.label': 'Metodología',
    'process.title': 'Cómo trabajo',
    'contact.label': 'Contacto',
    'contact.glassmorphism.title': '¿Hablamos de tu proyecto?',
    'contact.glassmorphism.lead': 'Déjame tus datos y te contactaré a la brevedad.',
    'contact.glassmorphism.name': 'Nombre',
    'contact.glassmorphism.email': 'Correo electrónico',
    'contact.glassmorphism.message': 'Mensaje',
    'contact.glassmorphism.submit': 'Enviar'
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.ai': 'AI',
    'nav.services': 'Services',
    'nav.process': 'Process',
    'nav.projects': 'Projects',
    'nav.data': 'Data',
    'nav.certificates': 'Certificates',
    'nav.contact': 'Contact',
    'nav.contactButton': 'Contact',
    'hero.eyebrow': 'Associate Degree in Administration · Computer Engineering in progress',
    'hero.title': '<span class="hero-name-intro">Hi, I’m</span><span class="hero-name">María de los Ángeles Bencomo</span>',
    'hero.lead': 'I transform complex processes into efficient digital solutions, combining business strategy with web development and data analysis.',
    'hero.primaryBtn': 'See Projects',
    'hero.secondaryBtn': 'About Me',
    'hero.availability': 'Available for job opportunities',
    'hero.indexLabel': 'Quick index',
    'hero.indexAi': 'AI',
    'hero.indexData': 'Data',
    'hero.indexCerts': 'Certificates',
    'ai.eyebrow': 'AI Consultant',
    'ai.label': 'Artificial Intelligence',
    'ai.title': 'AI-powered workflows',
    'ai.text1': 'I am currently studying artificial intelligence, automation, and analysis tools with a focus on improving processes, decision-making, and operational optimization.',
    'ai.text2': 'My interest is in combining AI with business logic, data cleaning, information organization, and the creation of useful, sustainable solutions for people and teams.',
    'ai.list1': 'Prompting and automation of repetitive tasks.',
    'ai.list2': 'Use of AI for analysis, classification, and data organization.',
    'ai.list3': 'Exploration of AI workflows applied to real processes.',
    'ai.focusEyebrow': 'Current focus',
    'ai.focusTitle': 'AI applied to processes and productivity',
    'ai.focusText': 'I am learning to use AI as an ally to organize information, save time, and support better decisions with greater clarity.',
    'cert.eyebrow': 'Certifications & Learning',
    'cert.title': 'Credentials and continuous learning',
    'cert.note': 'This is where certificate and credential images will go when they are uploaded.',
    'contact.name': 'Your name',
    'contact.email': 'Your email',
    'contact.message': 'Tell me about your project...',
    'contact.submit': 'Send Message',
    'footer.role': 'Software Developer · Computer Engineering Student',
    'contact.title': 'Do you have a project or proposal in mind?',
    'contact.lead': 'Write to me and let’s talk about how I can help you build it — with structure, solid code, and attention to detail.',
    'contact.available': '✨ Available for new challenges',
    'contact.copy': '📋 Copy email',
    'contact.copied': '✨ Email copied to clipboard!',
    'contact.copiedButton': '✓ Copied!',
    'about.label': 'About me',
    'about.title': 'Technical, analytical and results-oriented profile',
    'about.formTitle': 'Multidisciplinary background',
    'about.text': 'I am María de los Ángeles Bencomo, a graduate with an Associate Degree in Administration and a Computer Engineering student at ISUM. My administrative background and operational experience help me approach programming strategically: reducing errors, organizing processes and creating efficient, scalable digital solutions.',
    'about.chip1': 'Computer Engineering (ISUM — In progress)',
    'about.chip2': 'Associate Degree in Administration',
    'about.chip3': 'Scholar — Oracle + Alura Latam Data Science',
    'about.chip4': 'English C1 Advanced',
    'about.keyTitle': 'Management & Strategy',
    'about.exp1Title': 'Financial reporting and control',
    'about.exp1Text': 'Reconciliations, accounts payable/receivable and confidential document organization.',
    'about.exp2Title': 'Operations leadership',
    'about.exp2Text': 'Team supervision, customer service and banking performance metrics.',
    'about.exp3Title': 'Executive management',
    'about.exp3Text': 'Coordination with customers, suppliers and producers, including confidential files.',
    'about.techTitle': 'Engineering & Code',
    'exp1.period': '2022 – 2024',
    'exp1.role': 'Administrative Assistant — Freelance',
    'exp1.org': 'Administrative and financial management',
    'exp1.a': 'Prepared financial reports and operational reconciliations.',
    'exp1.b': 'Controlled accounts payable and receivable with organized follow-up.',
    'exp1.c': 'Structured critical documentation and confidential files.',
    'exp2.period': '2020 – 2022',
    'exp2.role': 'Teleoperations Team Supervisor',
    'exp2.org': 'Banco Agrícola de Venezuela',
    'exp2.a': 'Led and supervised customer service teams.',
    'exp2.b': 'Ensured operational metrics in demanding banking environments.',
    'exp2.c': 'Coordinated service protocols and continuous service improvement.',
    'exp3.period': 'Recent experience',
    'exp3.role': 'Presidential Assistant',
    'exp3.org': 'FONDAS — Socialist Agrarian Development Fund',
    'exp3.a': 'Executive management and direct coordination with customers, suppliers and producers.',
    'exp3.b': 'Managed confidential institutional documents with strict attention to detail.',
    'exp3.c': 'Optimized internal processes through document organization and digitization.',
    'filter.all': 'All (9)',
    'filter.frontend': 'Frontend & Full-Stack (3)',
    'filter.data': 'Data Science & ETL (3)',
    'filter.systems': 'Systems & Databases (3)',
    'portfolio.label': 'Portfolio',
    'portfolio.title': 'Projects and case studies',
    'portfolio.desc': 'Select any project to view technical details, its repository and a gallery of screenshots.',
    'data.label': 'Specialized Data Entry',
    'data.title': 'Data Entry and Automation Projects',
    'data.desc': 'Practical cases where backend development, Python and databases work together to clean, validate and automate information.',
    'services.label': 'Services & Stack',
    'services.title': 'Software and data solutions from start to finish',
    'process.label': 'Methodology',
    'process.title': 'How I work',
    'contact.label': 'Contact',
    'contact.glassmorphism.title': 'Let’s talk about your project',
    'contact.glassmorphism.lead': 'Leave me your details and I will contact you shortly.',
    'contact.glassmorphism.name': 'Name',
    'contact.glassmorphism.email': 'Email',
    'contact.glassmorphism.message': 'Message',
    'contact.glassmorphism.submit': 'Send'
  }
};

const projectTranslations = {
  1:{etiqueta:'Frontend & Full-Stack',estado:'In Production',titulo:'Lecuna Parking Management System',resumen:'Web platform for vehicle access, residents, visitors and payment validation.',descripcion:'Full-stack application for residential parking management. It includes authentication, vehicle-to-apartment linking, visitor logs and payment confirmation.'},
  2:{etiqueta:'Frontend & Full-Stack',estado:'Updateable',titulo:'Interactive Bento Grid Portfolio',resumen:'Responsive interface with Bento layout, project filtering and bilingual content.',descripcion:'Personal website built without external CSS frameworks, focused on clean architecture, accessibility and interactive project galleries.'},
  3:{etiqueta:'Frontend & Full-Stack',estado:'Work in Progress',titulo:'Productivity and Habits Dashboard',resumen:'Web application for tracking study routines, languages and personal metrics.',descripcion:'Interactive application with local storage and weekly progress visualization using modular components.'},
  4:{etiqueta:'Data Science & ETL',estado:'Completed',titulo:'Mass Dataset Cleaning and Normalization',resumen:'Python script to remove duplicates, fix dates and standardize CSV/Excel files.',descripcion:'Pandas tool for auditing more than 50,000 records, detecting missing values, standardizing formats and exporting analysis-ready files.'},
  5:{etiqueta:'Data Science & ETL',estado:'Completed',titulo:'PostgreSQL ETL Migration Pipeline',resumen:'Automated extraction and loading of JSON and CSV files into relational SQL tables.',descripcion:'Python data flow that validates types, checks referential integrity and performs optimized bulk inserts in PostgreSQL and MySQL.'},
  6:{etiqueta:'Data Science & ETL',estado:'Work in Progress',titulo:'Commercial Indicators Analytics Dashboard',resumen:'Sales processing and interactive executive reporting in Power BI.',descripcion:'Python-cleaned data model connected to Power BI to analyze monthly trends, margins and performance by category.'},
  7:{etiqueta:'Systems & Databases',estado:'Work in Progress',titulo:'School Management System — Liceo Sol y Sonrisas',resumen:'Administrative and academic system for enrollments, teachers, classes and grades.',descripcion:'Software engineering project focused on normalized relational modeling, administrative management forms and academic reports.'},
  8:{etiqueta:'Systems & Databases',estado:'Completed',titulo:'Inventory and Invoicing Relational Model',resumen:'SQL architecture with stored procedures, views and real-time stock control.',descripcion:'Database normalized to Third Normal Form with optimized analytical queries and inventory update triggers.'},
  9:{etiqueta:'Systems & Databases',estado:'Work in Progress',titulo:'Document Automation with n8n and AI',resumen:'Automated workflow to classify documents and store metadata in databases.',descripcion:'n8n workflow that receives forms, structures information with language models and stores records in an organized database.'}
};

const appState = {
  language: localStorage.getItem('portfolio-language') || 'es'
};

function applyLanguage() {
  const translationSet = translations[appState.language] || translations.es;
  document.documentElement.lang = appState.language;
  const nodes = document.querySelectorAll('[data-i18n]');

  nodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (translationSet[key]) {
      node.innerHTML = translationSet[key];
    }
  });

  const inputs = document.querySelectorAll('[data-i18n-placeholder]');
  inputs.forEach((input) => {
    const key = input.dataset.i18nPlaceholder;
    if (translationSet[key]) {
      input.setAttribute('placeholder', translationSet[key]);
    }
  });

  if (langToggle) {
    langToggle.textContent = appState.language === 'es' ? 'EN' : 'ES';
  }

  if (mobileLangToggle) {
    mobileLangToggle.textContent = appState.language === 'es' ? 'EN' : 'ES';
  }

  localStorage.setItem('portfolio-language', appState.language);
  if (typeof mostrarProyectos === 'function') {
    const activeFilter = document.querySelector('.btn-tab.activo')?.dataset.filtro || 'todos';
    mostrarProyectos(activeFilter);
  }
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    appState.language = appState.language === 'es' ? 'en' : 'es';
    applyLanguage();
  });
}

if (mobileLangToggle) {
  mobileLangToggle.addEventListener('click', () => {
    appState.language = appState.language === 'es' ? 'en' : 'es';
    applyLanguage();
  });
}

window.addEventListener('scroll', () => {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }
});

if (burger) {
  burger.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  burger.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      burger.click();
    }
  });
}

if (mobileMenu) {
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      if (burger) burger.setAttribute('aria-expanded', 'false');
    });
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileMenu?.classList.contains('open')) {
    mobileMenu.classList.remove('open');
    burger?.setAttribute('aria-expanded', 'false');
    burger?.focus();
  }
});

const observedSections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
if ('IntersectionObserver' in window && observedSections.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries.find((entry) => entry.isIntersecting);
    if (!visible) return;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`);
    });
  }, { rootMargin: '-35% 0px -55%', threshold: 0.01 });
  observedSections.forEach((section) => sectionObserver.observe(section));
}

document.querySelectorAll('.reveal').forEach((element) => element.classList.add('in'));

window.addEventListener('load', () => {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('in'));
  document.body.classList.add('page-ready');
});

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get('name')?.toString().trim();
    const email = data.get('email')?.toString().trim();
    const message = data.get('message')?.toString().trim();
    const subject = encodeURIComponent(`Nuevo proyecto de ${name}`);
    const body = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\n${message}`);
    const status = document.getElementById('formStatus');
    if (status) status.textContent = 'Abriendo tu aplicación de correo…';
    window.location.href = `mailto:maribenben254@gmail.com?subject=${subject}&body=${body}`;
  });
}

const listaProyectos = [
  {id:1,categoria:'frontend',etiqueta:'Frontend & Full-Stack',estado:'En Producción',titulo:'Sistema Lecuna — Gestión de Estacionamiento',resumen:'Plataforma web para control de acceso vehicular, residentes, visitantes y validación de pagos.',descripcion:'Aplicación web full-stack desarrollada para administrar el estacionamiento residencial en Av. Lecuna. Incluye autenticación de usuarios, vinculación de vehículos por apartamento, bitácora de visitantes y cola de confirmación de pagos.',stack:['Python','Flask','MySQL','HTML5','CSS3'],repo:'https://github.com/tu-usuario/sistema-lecuna',fotos:['Captura 1: Panel de acceso','Captura 2: Registro de vehículos','Captura 3: Control de pagos']},
  {id:2,categoria:'frontend',etiqueta:'Frontend & Full-Stack',estado:'Actualizable',titulo:'Portafolio Interactivo Bento Grid',resumen:'Interfaz responsiva con diseño Bento Grid, filtrado dinámico de proyectos y modo bilingüe.',descripcion:'Sitio web personal diseñado desde cero sin frameworks CSS externos, enfocado en arquitectura limpia, accesibilidad, tarjetas interactivas y galería modal.',stack:['HTML5','CSS3','JavaScript Vanilla','Figma'],repo:'https://github.com/tu-usuario/Portafolio-Maria',fotos:['Captura 1: Vista principal','Captura 2: Sección proyectos']},
  {id:3,categoria:'frontend',etiqueta:'Frontend & Full-Stack',estado:'Work in Progress',titulo:'Dashboard de Productividad y Hábitos',resumen:'Aplicación web para seguimiento de rutinas de estudio, idiomas y métricas personales.',descripcion:'Interfaz interactiva en desarrollo con almacenamiento local y visualización de progreso semanal mediante componentes modulares.',stack:['React','JavaScript','CSS3'],repo:'https://github.com/tu-usuario/habit-tracker',fotos:['Captura 1: Tablero semanal','Captura 2: Estadísticas']},
  {id:4,categoria:'datos',etiqueta:'Ciencia de Datos & ETL',estado:'Completado',titulo:'Limpieza y Normalización Masiva de Datasets',resumen:'Script en Python para depurar duplicados, corregir fechas y estandarizar archivos CSV/Excel.',descripcion:'Herramienta automatizada con Pandas diseñada para auditar hojas de cálculo de más de 50,000 registros, detectar valores nulos, normalizar formatos y exportar archivos listos para análisis.',stack:['Python','Pandas','CSV / Excel','Data Cleaning'],repo:'https://github.com/tu-usuario/data-cleaning-pandas',fotos:['Captura 1: Dataset antes de limpiar','Captura 2: Reporte de auditoría en consola']},
  {id:5,categoria:'datos',etiqueta:'Ciencia de Datos & ETL',estado:'Completado',titulo:'Pipeline ETL de Migración hacia PostgreSQL',resumen:'Extracción y carga automatizada de archivos JSON y CSV hacia tablas relacionales SQL.',descripcion:'Flujo de datos en Python que valida tipos de datos, verifica integridad referencial y realiza inserciones masivas optimizadas en PostgreSQL y MySQL.',stack:['Python','SQL','PostgreSQL','ETL'],repo:'https://github.com/tu-usuario/etl-csv-to-sql',fotos:['Captura 1: Esquema de tablas','Captura 2: Ejecución del pipeline']},
  {id:6,categoria:'datos',etiqueta:'Ciencia de Datos & ETL',estado:'Work in Progress',titulo:'Tablero Analítico de Indicadores Comerciales',resumen:'Procesamiento de ventas y visualización ejecutiva interactiva en Power BI.',descripcion:'Modelo de datos limpiado con Python y conectado a Power BI para analizar tendencias mensuales, márgenes y rendimiento por categoría.',stack:['Power BI','Python','Pandas','Excel'],repo:'https://github.com/tu-usuario/dashboard-bi-ventas',fotos:['Captura 1: Vista general KPIs','Captura 2: Modelo estrella']},
  {id:7,categoria:'sistemas',etiqueta:'Sistemas & Bases de Datos',estado:'Work in Progress',titulo:'Sistema de Gestión Escolar — Liceo Sol y Sonrisas',resumen:'Sistema administrativo y académico para matrículas, docentes, secciones y control de notas.',descripcion:'Proyecto de ingeniería de software enfocado en el modelado relacional normalizado, formularios de gestión administrativa y generación de reportes académicos.',stack:['Bases de Datos','SQL','Modelado Relacional','Access'],repo:'https://github.com/tu-usuario/gestion-escolar',fotos:['Captura 1: Diagrama Entidad-Relación','Captura 2: Menú principal']},
  {id:8,categoria:'sistemas',etiqueta:'Sistemas & Bases de Datos',estado:'Completado',titulo:'Modelo Relacional de Inventario y Facturación',resumen:'Arquitectura SQL con procedimientos almacenados, vistas y control de stock en tiempo real.',descripcion:'Diseño completo de base de datos normalizada hasta Tercera Forma Normal (3FN) con consultas analíticas optimizadas y disparadores de actualización de inventario.',stack:['MySQL','SQL','Normalización 3FN'],repo:'https://github.com/tu-usuario/db-inventario-sql',fotos:['Captura 1: Modelo físico','Captura 2: Consultas y vistas']},
  {id:9,categoria:'sistemas',etiqueta:'Sistemas & Bases de Datos',estado:'Work in Progress',titulo:'Automatización Documental con n8n e IA',resumen:'Flujo automatizado para clasificar documentos y registrar metadatos en bases de datos.',descripcion:'Integración mediante nodos en n8n que recibe formularios, estructura la información con modelos de lenguaje y guarda los registros de forma ordenada.',stack:['n8n','APIs REST','JSON','SQL'],repo:'https://github.com/tu-usuario/n8n-automatizacion',fotos:['Captura 1: Flujo de nodos n8n','Captura 2: Registro resultante']}
];

const gridProyectos = document.getElementById('grid-proyectos');
const botonesTab = document.querySelectorAll('.btn-tab');
const modal = document.getElementById('modal-proyecto');

function mostrarProyectos(filtro = 'todos') {
  if (!gridProyectos) return;
  gridProyectos.innerHTML = '';
  const filtrados = filtro === 'todos' ? listaProyectos : listaProyectos.filter((proyecto) => proyecto.categoria === filtro);

  filtrados.forEach((proyecto) => {
    const translated = appState.language === 'en' ? projectTranslations[proyecto.id] : null;
    const etiqueta = translated?.etiqueta || proyecto.etiqueta;
    const estado = translated?.estado || proyecto.estado;
    const titulo = translated?.titulo || proyecto.titulo;
    const resumen = translated?.resumen || proyecto.resumen;
    const card = document.createElement('article');
    card.className = 'card-proyecto';
    card.innerHTML = `<div><div class="card-proyecto-top"><span class="badge-rosa">${etiqueta}</span><span class="estado-wip">${estado}</span></div><h3>${titulo}</h3><p>${resumen}</p></div><div><div class="chips-lista">${proyecto.stack.map((tech) => `<span class="chip-tech">${tech}</span>`).join('')}</div><span class="ver-detalle-link">${appState.language === 'en' ? 'View details, repository and photos →' : 'Ver detalles, repo y fotos →'}</span></div>`;
    card.addEventListener('click', () => abrirModalProyecto(proyecto));
    gridProyectos.appendChild(card);
  });
}

function abrirModalProyecto(proyecto) {
  if (!modal) return;
  const translated = appState.language === 'en' ? projectTranslations[proyecto.id] : null;
  document.getElementById('modal-categoria').textContent = `${translated?.etiqueta || proyecto.etiqueta} • ${translated?.estado || proyecto.estado}`;
  document.getElementById('modal-titulo').textContent = translated?.titulo || proyecto.titulo;
  document.getElementById('modal-descripcion').textContent = translated?.descripcion || proyecto.descripcion;
  document.getElementById('modal-repo').textContent = appState.language === 'en' ? 'View Repository on GitHub ↗' : 'Ver Repositorio en GitHub ↗';
  document.getElementById('modal-repo').href = proyecto.repo;
  document.getElementById('modal-stack').innerHTML = proyecto.stack.map((tech) => `<span class="chip-tech">${tech}</span>`).join('');
  document.getElementById('modal-galeria').innerHTML = proyecto.fotos.map((textoFoto) => `<div class="foto-placeholder"><span>🖼️</span><strong>Insertar imagen</strong><span>${textoFoto}</span></div>`).join('');
  modal.classList.add('abierto');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('cerrar-modal')?.focus();
}

function cerrarModalProyecto() {
  if (!modal) return;
  modal.classList.remove('abierto');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('cerrar-modal')?.addEventListener('click', cerrarModalProyecto);
modal?.addEventListener('click', (event) => { if (event.target === modal) cerrarModalProyecto(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && modal?.classList.contains('abierto')) cerrarModalProyecto(); });

botonesTab.forEach((boton) => {
  boton.addEventListener('click', () => {
    botonesTab.forEach((item) => item.classList.remove('activo'));
    boton.classList.add('activo');
    mostrarProyectos(boton.dataset.filtro);
  });
});
mostrarProyectos('todos');

const trackDiplomas = document.getElementById('diplomas-track');
const btnPrevDiploma = document.getElementById('diploma-prev');
const btnNextDiploma = document.getElementById('diploma-next');
let posicionDiploma = 0;

function moverCarruselDiplomas(direccion) {
  if (!trackDiplomas) return;
  const tarjetas = trackDiplomas.querySelectorAll('.diploma-card');
  if (!tarjetas.length) return;
  const anchoTarjeta = tarjetas[0].offsetWidth + 20;
  const visibles = Math.max(1, Math.floor(trackDiplomas.parentElement.offsetWidth / anchoTarjeta));
  const maxIndice = Math.max(0, tarjetas.length - visibles);
  posicionDiploma += direccion;
  if (posicionDiploma < 0) posicionDiploma = maxIndice;
  if (posicionDiploma > maxIndice) posicionDiploma = 0;
  trackDiplomas.style.transform = `translateX(-${posicionDiploma * anchoTarjeta}px)`;
}

btnNextDiploma?.addEventListener('click', () => moverCarruselDiplomas(1));
btnPrevDiploma?.addEventListener('click', () => moverCarruselDiplomas(-1));

document.querySelectorAll('.skill-pill').forEach((pill, i) => {
  const tx = (i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 4);
  const ty = (i % 3 === 0 ? -1 : 1) * (7 + (i % 3) * 4);
  const rot = (i % 2 === 0 ? 1 : -1) * (1 + (i % 3) * 0.6);
  const dur = (4.8 + (i % 5) * 0.7).toFixed(1) + 's';
  const delay = ((i % 6) * -0.65).toFixed(2) + 's';

  pill.style.setProperty('--tx', `${tx}px`);
  pill.style.setProperty('--ty', `${ty}px`);
  pill.style.setProperty('--rot', `${rot}deg`);
  pill.style.setProperty('--dur', dur);
  pill.style.setProperty('--delay', delay);
});

const contactCard = document.getElementById('contactCard');
if (contactCard) {
  contactCard.addEventListener('mousemove', (event) => {
    const rect = contactCard.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    contactCard.style.background = `radial-gradient(circle 280px at ${x}px ${y}px, rgba(255, 240, 244, 0.95), rgba(255, 255, 255, 0.78))`;
  });

  contactCard.addEventListener('mouseleave', () => {
    contactCard.style.background = 'rgba(255, 255, 255, 0.78)';
  });
}

const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyFeedback = document.getElementById('copyFeedback');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = 'maribenben254@gmail.com';
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const temporaryInput = document.createElement('textarea');
        temporaryInput.value = email;
        temporaryInput.style.position = 'fixed';
        temporaryInput.style.opacity = '0';
        document.body.appendChild(temporaryInput);
        temporaryInput.select();
        document.execCommand('copy');
        temporaryInput.remove();
      }

      const translationSet = translations[appState.language] || translations.es;
      if (copyFeedback) copyFeedback.textContent = translationSet['contact.copied'];
      copyEmailBtn.innerHTML = `<span>${translationSet['contact.copiedButton']}</span>`;
      setTimeout(() => {
        if (copyFeedback) copyFeedback.textContent = '';
        copyEmailBtn.innerHTML = `<span>${translationSet['contact.copy']}</span>`;
      }, 3000);
    } catch (_error) {
      if (copyFeedback) {
        copyFeedback.textContent = appState.language === 'en'
          ? 'Copy failed — please select the email address.'
          : 'No se pudo copiar — selecciona el correo manualmente.';
      }
    }
  });
}

applyLanguage();
