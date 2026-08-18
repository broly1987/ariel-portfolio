/** Todos los textos del sitio. Agregar un idioma = agregar una clave aquí. */
export const translations = {
  es: {
    nav: { home: 'Inicio', projects: 'Proyectos', about: 'Sobre mí', contact: 'Contacto' },

    seo: {
      home: {
        title: 'Ariel Camilo Tavarez — Full-Stack Developer',
        description:
          'Desarrollador full-stack en Paramaribo, Suriname. React, Python y Node.js aplicados a productos reales: agendamiento multi-tenant, operaciones de seguridad y contabilidad de donantes.',
      },
      projects: {
        title: 'Proyectos — Ariel Camilo Tavarez',
        description:
          'Sistemas en producción y en desarrollo: AgendApp, Hardwall y DonorLedger. Capturas, decisiones técnicas y stack de cada uno.',
      },
      about: {
        title: 'Sobre mí — Ariel Camilo Tavarez',
        description:
          'De 18 años en operaciones de casino al desarrollo de producto. Cómo trabajo y con qué tecnologías.',
      },
      contact: {
        title: 'Contacto — Ariel Camilo Tavarez',
        description: 'Contame qué necesitás construir. Respondo con un plan y un estimado.',
      },
      notFound: { title: 'Página no encontrada', description: 'Esta dirección no existe.' },
    },

    common: {
      viewProjects: 'Ver proyectos',
      allProjects: 'Ver todos los proyectos',
      contactMe: 'Contactarme',
      viewCase: 'Ver el caso',
      backToProjects: 'Volver a proyectos',
      available: 'Disponible para proyectos',
      readMore: 'Leer más',
    },

    hero: {
      eyebrow: 'Paramaribo, Suriname',
      role: 'Full-Stack Developer',
      stack: 'React • Python • Node.js',
      subtitle:
        'Construyo software que entra en producción y se queda ahí: agendamiento, operaciones y contabilidad para negocios que trabajan todos los días.',
    },

    home: {
      featuredEyebrow: 'Trabajo real, clientes reales',
      featuredTitle: 'Proyectos destacados',
      featuredLead:
        'Tres sistemas construidos de punta a punta. Uno ya factura todos los días; los otros dos están en desarrollo con clientes esperando.',
      skillsEyebrow: 'Con lo que trabajo',
      skillsTitle: 'Stack',
      aboutEyebrow: 'Del piso del casino al código',
      aboutTitle: 'Dieciocho años arreglando lo que no puede fallar',
      aboutLead:
        'Vengo de operaciones de casino: máquinas, redes e infraestructura que no puede caerse un sábado por la noche. Hoy aplico esa misma exigencia al software que entrego.',
      aboutCta: 'Conocer mi historia',
      ctaTitle: '¿Tenés un proyecto en mente?',
      ctaBody:
        'Contame qué necesitás construir y te respondo con un plan, un alcance y un estimado. Sin vueltas.',
      ctaButton: 'Hablemos',
    },

    about: {
      eyebrow: 'Del piso del casino al código',
      title: 'Sobre mí',
      lead: 'Resuelvo problemas de negocio con software, de la base de datos al servidor donde termina corriendo.',
      p1: 'Llevo más de 18 años en operaciones de casinos: máquinas de slots, redes, sistemas digitales y el tipo de infraestructura que no puede caerse un sábado por la noche. Ahí aprendí a resolver problemas con gente esperando del otro lado.',
      p2: 'Hoy aplico eso al desarrollo de producto. Trabajo sobre todo con negocios de Suriname y Latinoamérica, donde el software tiene que funcionar con conexión intermitente, en varios idiomas y en varias monedas a la vez. Menos demos, más sistemas que alguien usa el lunes por la mañana.',
      p3: 'Me manejo de punta a punta: modelo de datos, backend, interfaz, despliegue y el servidor donde termina corriendo.',
      stats: {
        casino: 'años en operaciones de casino',
        production: 'sistemas en producción',
        langs: 'idiomas en los productos',
      },
      howEyebrow: 'Cómo trabajo',
      howTitle: 'Tres cosas que no negocio',
      how: [
        {
          title: 'Primero el problema, después el stack',
          body: 'Antes de escribir una línea entiendo cómo funciona el negocio hoy y qué le está costando dinero. La tecnología se elige después, en función de eso.',
        },
        {
          title: 'Entrego cosas que se usan',
          body: 'Un sistema que nadie abre el lunes no sirve. Acompaño la puesta en marcha, capacito al equipo y ajusto lo que la realidad muestra que estaba mal.',
        },
        {
          title: 'Me hago cargo del despliegue',
          body: 'Servidor, dominio, backups, monitoreo y actualizaciones. No entrego un repositorio y me voy: entrego algo que está corriendo.',
        },
      ],
      skillsEyebrow: 'Herramientas',
      skillsTitle: 'Skills y tecnologías',
      photoAlt: 'Retrato de Ariel Camilo Tavarez',
    },

    projects: {
      eyebrow: 'Trabajo real, clientes reales',
      title: 'Proyectos',
      lead: 'Cada uno nació de un negocio concreto con un problema concreto. Entrá a cualquiera para ver las capturas y las decisiones técnicas.',
      status: { production: 'En producción', development: 'En desarrollo', soon: 'Próximamente' },
      soonTitle: 'Espacio reservado',
      soonBody: 'El próximo proyecto va aquí.',
    },

    project: {
      overview: 'El proyecto',
      problem: 'El problema',
      role: 'Mi rol',
      year: 'Año',
      status: 'Estado',
      stack: 'Stack',
      highlights: 'Qué hace',
      gallery: 'Capturas',
      galleryEmpty: 'Capturas en preparación',
      galleryEmptyBody:
        'Este sistema todavía está en desarrollo con datos de clientes reales. Las capturas se publican cuando pase a producción.',
      nextProject: 'Siguiente proyecto',
      ctaTitle: '¿Necesitás algo parecido?',
      ctaBody: 'Si tu negocio tiene un problema de este tipo, escribime y lo conversamos.',
    },

    skills: { title: 'Skills y tecnologías', eyebrow: 'Con lo que trabajo' },

    contact: {
      eyebrow: 'Contacto',
      title: '¿Tenés un proyecto? Hablemos.',
      lead: 'Contame qué necesitás construir y te respondo con un plan y un estimado.',
      intro: 'Completá el formulario y se abre tu correo con el mensaje ya armado.',
      name: 'Nombre',
      namePh: 'Cómo te llamás',
      email: 'Email',
      emailPh: 'tu@email.com',
      message: 'Mensaje',
      messagePh: 'Qué querés construir',
      send: 'Enviar mensaje',
      errorRequired: 'Completá nombre, email y mensaje para enviar.',
      errorEmail: 'Revisá el email: falta el formato nombre@dominio.com.',
      sent: 'Se abrió tu cliente de correo con el mensaje listo para enviar.',
      directTitle: 'O escribime directo',
      responseTime: 'Respondo dentro de las 24 horas.',
      whatsappText: 'Hola Ariel, vi tu portafolio y quiero hablar de un proyecto.',
    },

    footer: {
      rights: 'Todos los derechos reservados.',
      built: 'Hecho con React, TypeScript y Tailwind.',
      navTitle: 'Navegación',
      contactTitle: 'Contacto',
      tagline: 'Software que entra en producción y se queda ahí.',
    },

    notFound: {
      title: 'Esta página no existe',
      body: 'El enlace que seguiste no lleva a ningún lado. Volvé al inicio o mirá los proyectos.',
      cta: 'Volver al inicio',
    },

    a11y: {
      toggleTheme: 'Cambiar tema',
      toggleLang: 'Cambiar idioma',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      prevImage: 'Imagen anterior',
      nextImage: 'Imagen siguiente',
      openImage: 'Ampliar imagen',
      closeImage: 'Cerrar imagen',
      goToImage: 'Ir a la imagen',
      gallery: 'Galería del proyecto',
    },
  },

  en: {
    nav: { home: 'Home', projects: 'Projects', about: 'About', contact: 'Contact' },

    seo: {
      home: {
        title: 'Ariel Camilo Tavarez — Full-Stack Developer',
        description:
          'Full-stack developer in Paramaribo, Suriname. React, Python and Node.js applied to real products: multi-tenant scheduling, security operations and donor accounting.',
      },
      projects: {
        title: 'Projects — Ariel Camilo Tavarez',
        description:
          'Systems in production and in development: AgendApp, Hardwall and DonorLedger. Screenshots, technical decisions and stack for each one.',
      },
      about: {
        title: 'About — Ariel Camilo Tavarez',
        description:
          'From 18 years in casino operations to product development. How I work and what I build with.',
      },
      contact: {
        title: 'Contact — Ariel Camilo Tavarez',
        description: 'Tell me what you need to build. I reply with a plan and an estimate.',
      },
      notFound: { title: 'Page not found', description: 'This address does not exist.' },
    },

    common: {
      viewProjects: 'View projects',
      allProjects: 'See all projects',
      contactMe: 'Get in touch',
      viewCase: 'View the case',
      backToProjects: 'Back to projects',
      available: 'Available for projects',
      readMore: 'Read more',
    },

    hero: {
      eyebrow: 'Paramaribo, Suriname',
      role: 'Full-Stack Developer',
      stack: 'React • Python • Node.js',
      subtitle:
        'I build software that ships and stays shipped: booking, operations and accounting for businesses that run every day.',
    },

    home: {
      featuredEyebrow: 'Real work, real clients',
      featuredTitle: 'Selected projects',
      featuredLead:
        'Three systems built end to end. One already bills every day; the other two are in development with clients waiting.',
      skillsEyebrow: 'What I work with',
      skillsTitle: 'Stack',
      aboutEyebrow: 'From the casino floor to the codebase',
      aboutTitle: 'Eighteen years fixing what cannot fail',
      aboutLead:
        'I come from casino operations: machines, networks and infrastructure that cannot go down on a Saturday night. I hold the software I ship to that same standard.',
      aboutCta: 'Read my story',
      ctaTitle: 'Got a project in mind?',
      ctaBody:
        'Tell me what you need to build and I reply with a plan, a scope and an estimate. No runaround.',
      ctaButton: 'Let’s talk',
    },

    about: {
      eyebrow: 'From the casino floor to the codebase',
      title: 'About me',
      lead: 'I solve business problems with software, from the database to the server it runs on.',
      p1: 'I spent more than 18 years in casino operations: slot machines, networks, digital systems and the kind of infrastructure that cannot go down on a Saturday night. That is where I learned to fix things with people waiting on the other side.',
      p2: 'Today I apply that to product work. I build mostly for businesses in Suriname and Latin America, where software has to survive patchy connections and handle several languages and currencies at once. Fewer demos, more systems someone uses on Monday morning.',
      p3: 'I work end to end: data model, backend, interface, deployment and the server it runs on.',
      stats: {
        casino: 'years in casino operations',
        production: 'systems in production',
        langs: 'languages across the products',
      },
      howEyebrow: 'How I work',
      howTitle: 'Three things I do not negotiate',
      how: [
        {
          title: 'The problem first, the stack second',
          body: 'Before writing a line I learn how the business runs today and what is costing it money. The technology gets picked after that, to fit.',
        },
        {
          title: 'I ship things people use',
          body: 'A system nobody opens on Monday is worthless. I stay through rollout, train the team, and fix what reality proves wrong.',
        },
        {
          title: 'Deployment is my job too',
          body: 'Server, domain, backups, monitoring and updates. I do not hand over a repository and leave: I hand over something that is running.',
        },
      ],
      skillsEyebrow: 'Tooling',
      skillsTitle: 'Skills and technologies',
      photoAlt: 'Portrait of Ariel Camilo Tavarez',
    },

    projects: {
      eyebrow: 'Real work, real clients',
      title: 'Projects',
      lead: 'Each one came out of a specific business with a specific problem. Open any of them for screenshots and technical decisions.',
      status: { production: 'In production', development: 'In development', soon: 'Coming soon' },
      soonTitle: 'Reserved slot',
      soonBody: 'The next project goes here.',
    },

    project: {
      overview: 'The project',
      problem: 'The problem',
      role: 'My role',
      year: 'Year',
      status: 'Status',
      stack: 'Stack',
      highlights: 'What it does',
      gallery: 'Screenshots',
      galleryEmpty: 'Screenshots in progress',
      galleryEmptyBody:
        'This system is still in development against real client data. Screenshots go up when it reaches production.',
      nextProject: 'Next project',
      ctaTitle: 'Need something like this?',
      ctaBody: 'If your business has a problem of this kind, write to me and we will talk it through.',
    },

    skills: { title: 'Skills and technologies', eyebrow: 'What I work with' },

    contact: {
      eyebrow: 'Contact',
      title: 'Got a project? Let’s talk.',
      lead: 'Tell me what you need to build and I will reply with a plan and an estimate.',
      intro: 'Fill in the form and your mail app opens with the message ready to send.',
      name: 'Name',
      namePh: 'Your name',
      email: 'Email',
      emailPh: 'you@email.com',
      message: 'Message',
      messagePh: 'What you want to build',
      send: 'Send message',
      errorRequired: 'Fill in name, email and message to send.',
      errorEmail: 'Check the email: it needs the name@domain.com format.',
      sent: 'Your mail app opened with the message ready to send.',
      directTitle: 'Or reach me directly',
      responseTime: 'I reply within 24 hours.',
      whatsappText: 'Hi Ariel, I saw your portfolio and I would like to discuss a project.',
    },

    footer: {
      rights: 'All rights reserved.',
      built: 'Built with React, TypeScript and Tailwind.',
      navTitle: 'Navigation',
      contactTitle: 'Contact',
      tagline: 'Software that ships and stays shipped.',
    },

    notFound: {
      title: 'This page does not exist',
      body: 'The link you followed goes nowhere. Head back home or take a look at the projects.',
      cta: 'Back to home',
    },

    a11y: {
      toggleTheme: 'Switch theme',
      toggleLang: 'Switch language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      prevImage: 'Previous image',
      nextImage: 'Next image',
      openImage: 'Enlarge image',
      closeImage: 'Close image',
      goToImage: 'Go to image',
      gallery: 'Project gallery',
    },
  },
};

export type Lang = keyof typeof translations;
export type Dict = (typeof translations)['es'];

// Garantiza en tiempo de compilación que "en" tenga las mismas claves que "es".
translations satisfies Record<Lang, Dict>;
