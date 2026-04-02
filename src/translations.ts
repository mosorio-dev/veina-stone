export type Lang = 'en' | 'es';

export const t = {
  en: {
    nav: {
      whyUs: 'Why Us',
      materials: 'Materials',
      process: 'Process',
      visualizer: 'Visualizer',
      getQuote: 'Get a Quote',
    },
    hero: {
      eyebrow: 'Premium Stone Fabrication',
      title: 'Countertops That Define',
      titleHighlight: 'Luxury Living',
      subtitle:
        'From classic marble to cutting-edge quartz — we craft and install countertops that stand the test of time.',
      btnVisualizer: 'Try the Visualizer',
      btnMaterials: 'Explore Materials',
      stats: [
        { value: '500+', label: 'Projects Completed' },
        { value: '20+', label: 'Years of Experience' },
        { value: '200+', label: 'Stone Varieties' },
        { value: '98%', label: 'Client Satisfaction' },
      ],
    },
    features: {
      label: 'Why Choose Us',
      title: 'Craftsmanship at Every Step',
      subtitle:
        'Over 20 years of experience transforming kitchens and bathrooms across the region.',
      items: [
        {
          icon: '🏆',
          title: 'Premium Materials',
          description:
            'We source only the finest natural stone and engineered surfaces from trusted quarries worldwide.',
        },
        {
          icon: '📐',
          title: 'Precision Fabrication',
          description:
            'CNC-cut to exact measurements with tolerances under 1mm — perfect fit, every time.',
        },
        {
          icon: '🔧',
          title: 'Expert Installation',
          description:
            'Our certified installers handle every detail, from edge profiling to seamless sealing.',
        },
        {
          icon: '🛡️',
          title: 'Lifetime Warranty',
          description:
            'Every project is backed by our comprehensive lifetime craftsmanship guarantee.',
        },
      ],
    },
    materials: {
      label: 'Our Collection',
      title: 'Explore Our Materials',
      subtitle: 'Each slab is hand-selected for quality, consistency, and beauty.',
      items: [
        {
          name: 'Calacatta Marble',
          description: 'Classic white marble with dramatic gold veining.',
          tag: 'Premium',
        },
        {
          name: 'Absolute Black Granite',
          description: 'Deep, uniform black finish — bold and timeless.',
          tag: 'Popular',
        },
        {
          name: 'Carrara Quartz',
          description: 'Low-maintenance alternative to natural marble.',
          tag: 'Best Seller',
        },
        {
          name: 'Soapstone',
          description: 'Silky-smooth, heat-resistant, naturally dark.',
          tag: 'Unique',
        },
      ],
    },
    visualizer: {
      label: 'Try Before You Buy',
      title: 'See It in Your Space',
      subtitle:
        'Use our interactive 3D visualizer to preview any countertop material in your actual kitchen or bathroom — before committing to a single slab.',
      btnLaunch: 'Launch the 3D Visualizer',
      btnOpen: 'Open Visualizer',
    },
    process: {
      label: 'How It Works',
      title: 'From Vision to Installation',
      subtitle: 'A streamlined, stress-free process built around your timeline.',
      steps: [
        { title: 'Consultation', desc: 'We discuss your vision, budget, and space requirements.' },
        { title: 'Material Selection', desc: 'Choose from 200+ slabs in our showroom or use our visualizer.' },
        { title: 'Measurement', desc: 'Our team visits for precise templating of your space.' },
        { title: 'Fabrication', desc: 'Your countertop is cut and finished in our local workshop.' },
        { title: 'Installation', desc: 'Expert installation, typically completed in one day.' },
      ],
    },
    testimonials: {
      label: 'Client Stories',
      title: 'What Our Clients Say',
      items: [
        {
          initials: 'SM',
          name: 'Sarah M.',
          location: 'Kitchen Remodel, Austin TX',
          quote:
            '"The Calacatta marble countertops completely transformed our kitchen. The team was professional, precise, and finished ahead of schedule."',
        },
        {
          initials: 'JR',
          name: 'James R.',
          location: 'Bathroom Renovation, Dallas TX',
          quote:
            '"Used the online visualizer to pick our stone before even visiting the showroom. Saved us so much time. The final result is stunning."',
        },
        {
          initials: 'LA',
          name: 'Linda A.',
          location: 'Full Kitchen, Houston TX',
          quote:
            '"Best investment we made in our home. Impeccable quality and the team answered every question we had throughout the process."',
        },
      ],
    },
    cta: {
      label: 'Ready to Start?',
      title: 'Get Your Free Estimate Today',
      subtitle:
        "Tell us about your project and we'll provide a detailed quote — no obligation, no pressure.",
      btnQuote: 'Request a Quote',
      btnVisualizer: 'Try Visualizer First',
    },
    modal: {
      label: '3D Visualizer',
      title: 'Try Your Countertop Live',
    },
    footer: {
      about: 'About',
      materials: 'Materials',
      process: 'Process',
      contact: 'Contact',
      copy: 'Veina Stone. All rights reserved.',
    },
    quote: {
      label: 'Free Estimate',
      title: 'Request a Quote',
      subtitle: 'Fill out the form and we\'ll get back to you within 24 hours.',
      name: 'Full Name',
      namePlaceholder: 'John Smith',
      email: 'Email Address',
      emailPlaceholder: 'john@example.com',
      phone: 'Phone Number',
      phonePlaceholder: '+1 (555) 000-0000',
      projectType: 'Project Type',
      projectTypes: ['Kitchen', 'Bathroom', 'Office', 'Other'],
      material: 'Material of Interest',
      materialPlaceholder: 'e.g. Calacatta Marble, Quartz...',
      message: 'Tell us about your project',
      messagePlaceholder: 'Square footage, timeline, special requirements...',
      submit: 'Send Request',
      sending: 'Sending...',
      successTitle: 'Request Sent!',
      successMsg: 'Thank you! We\'ll reach out within 24 hours to discuss your project.',
      close: 'Close',
      required: 'This field is required',
      invalidEmail: 'Please enter a valid email',
    },
  },

  es: {
    nav: {
      whyUs: 'Por qué nosotros',
      materials: 'Materiales',
      process: 'Proceso',
      visualizer: 'Visualizador',
      getQuote: 'Cotizar',
    },
    hero: {
      eyebrow: 'Fabricación Premium en Piedra',
      title: 'Encimeras que Definen el',
      titleHighlight: 'Lujo en tu Hogar',
      subtitle:
        'Desde mármol clásico hasta cuarzo de última generación — fabricamos e instalamos encimeras que perduran en el tiempo.',
      btnVisualizer: 'Probar el Visualizador',
      btnMaterials: 'Ver Materiales',
      stats: [
        { value: '500+', label: 'Proyectos Completados' },
        { value: '20+', label: 'Años de Experiencia' },
        { value: '200+', label: 'Variedades de Piedra' },
        { value: '98%', label: 'Clientes Satisfechos' },
      ],
    },
    features: {
      label: 'Por qué elegirnos',
      title: 'Artesanía en Cada Paso',
      subtitle:
        'Más de 20 años transformando cocinas y baños en toda la región.',
      items: [
        {
          icon: '🏆',
          title: 'Materiales Premium',
          description:
            'Solo seleccionamos piedra natural y superficies de ingeniería de las mejores canteras del mundo.',
        },
        {
          icon: '📐',
          title: 'Fabricación de Precisión',
          description:
            'Cortado por CNC con tolerancias menores a 1mm — ajuste perfecto, siempre.',
        },
        {
          icon: '🔧',
          title: 'Instalación Experta',
          description:
            'Nuestros instaladores certificados cuidan cada detalle, desde el borde hasta el sellado perfecto.',
        },
        {
          icon: '🛡️',
          title: 'Garantía de por Vida',
          description:
            'Cada proyecto está respaldado por nuestra garantía integral de artesanía de por vida.',
        },
      ],
    },
    materials: {
      label: 'Nuestra Colección',
      title: 'Explora Nuestros Materiales',
      subtitle: 'Cada losa es seleccionada a mano por calidad, consistencia y belleza.',
      items: [
        {
          name: 'Mármol Calacatta',
          description: 'Mármol blanco clásico con dramáticas vetas doradas.',
          tag: 'Premium',
        },
        {
          name: 'Granito Negro Absoluto',
          description: 'Acabado negro profundo y uniforme — audaz y atemporal.',
          tag: 'Popular',
        },
        {
          name: 'Cuarzo Carrara',
          description: 'Alternativa de bajo mantenimiento al mármol natural.',
          tag: 'Más Vendido',
        },
        {
          name: 'Piedra Jabón',
          description: 'Suave al tacto, resistente al calor, naturalmente oscura.',
          tag: 'Único',
        },
      ],
    },
    visualizer: {
      label: 'Prueba Antes de Comprar',
      title: 'Míralo en tu Espacio',
      subtitle:
        'Usa nuestro visualizador 3D interactivo para ver cualquier material de encimera en tu cocina o baño real — antes de decidirte por una sola losa.',
      btnLaunch: 'Abrir el Visualizador 3D',
      btnOpen: 'Abrir Visualizador',
    },
    process: {
      label: 'Cómo Funciona',
      title: 'De la Visión a la Instalación',
      subtitle: 'Un proceso ágil y sin estrés pensado para tu agenda.',
      steps: [
        { title: 'Consulta', desc: 'Hablamos de tu visión, presupuesto y requerimientos del espacio.' },
        { title: 'Selección de Material', desc: 'Elige entre más de 200 losas en nuestra sala de exhibición o usa el visualizador.' },
        { title: 'Medición', desc: 'Nuestro equipo visita tu espacio para tomar medidas exactas.' },
        { title: 'Fabricación', desc: 'Tu encimera se corta y termina en nuestro taller local.' },
        { title: 'Instalación', desc: 'Instalación experta, generalmente completada en un día.' },
      ],
    },
    testimonials: {
      label: 'Historias de Clientes',
      title: 'Lo que Dicen Nuestros Clientes',
      items: [
        {
          initials: 'SM',
          name: 'Sarah M.',
          location: 'Remodelación de Cocina, Austin TX',
          quote:
            '"Las encimeras de mármol Calacatta transformaron completamente nuestra cocina. El equipo fue profesional, preciso y terminó antes de lo previsto."',
        },
        {
          initials: 'JR',
          name: 'James R.',
          location: 'Renovación de Baño, Dallas TX',
          quote:
            '"Usé el visualizador en línea para elegir la piedra antes de visitar la sala de exhibición. Nos ahorró mucho tiempo. El resultado final es impresionante."',
        },
        {
          initials: 'LA',
          name: 'Linda A.',
          location: 'Cocina Completa, Houston TX',
          quote:
            '"La mejor inversión que hicimos en nuestra casa. Calidad impecable y el equipo respondió cada pregunta durante todo el proceso."',
        },
      ],
    },
    cta: {
      label: '¿Listo para Empezar?',
      title: 'Obtén tu Presupuesto Gratis Hoy',
      subtitle:
        'Cuéntanos sobre tu proyecto y te damos un presupuesto detallado — sin compromiso, sin presión.',
      btnQuote: 'Solicitar Presupuesto',
      btnVisualizer: 'Probar el Visualizador',
    },
    modal: {
      label: 'Visualizador 3D',
      title: 'Prueba tu Encimera en Vivo',
    },
    footer: {
      about: 'Nosotros',
      materials: 'Materiales',
      process: 'Proceso',
      contact: 'Contacto',
      copy: 'Veina Stone. Todos los derechos reservados.',
    },
    quote: {
      label: 'Presupuesto Gratis',
      title: 'Solicitar Presupuesto',
      subtitle: 'Completa el formulario y te contactamos en menos de 24 horas.',
      name: 'Nombre Completo',
      namePlaceholder: 'Juan Pérez',
      email: 'Correo Electrónico',
      emailPlaceholder: 'juan@ejemplo.com',
      phone: 'Teléfono',
      phonePlaceholder: '+1 (555) 000-0000',
      projectType: 'Tipo de Proyecto',
      projectTypes: ['Cocina', 'Baño', 'Oficina', 'Otro'],
      material: 'Material de Interés',
      materialPlaceholder: 'Ej. Mármol Calacatta, Cuarzo...',
      message: 'Cuéntanos sobre tu proyecto',
      messagePlaceholder: 'Metros cuadrados, tiempo estimado, requisitos especiales...',
      submit: 'Enviar Solicitud',
      sending: 'Enviando...',
      successTitle: '¡Solicitud Enviada!',
      successMsg: '¡Gracias! Nos pondremos en contacto en menos de 24 horas para hablar de tu proyecto.',
      close: 'Cerrar',
      required: 'Este campo es obligatorio',
      invalidEmail: 'Ingresa un correo válido',
    },
  },
};
