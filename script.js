// 5 Star Income Tax Services - Main Script & Bilingual i18n Logic

const translations = {
  en: {
    nav: {
      home: "Home",
      services: "Specialties",
      about: "About Us",
      reviews: "Reviews",
      contact: "Contact"
    },
    topBar: {
      phone: "📞 (209) 579-9440",
      address: "📍 719 5th St #5, Modesto, CA",
      email: "✉️ 5Startaxservices209@gmail.com"
    },
    hero: {
      badge: "Family-Owned & Operated Since 1984",
      title: "Expert Tax & Income Solutions",
      subtitle: "Providing precision, maximum returns, and trusted family service for over 42 years.",
      bookBtn: "Book an Appointment",
      callBtn: "Call Now"
    },
    services: {
      heading: "Our Specialties & Services",
      subtitle: "Comprehensive financial and tax solutions tailored for individuals, families, and small business owners.",
      individualTitle: "Individual Tax Preparation",
      individualDesc: "Over 42 years of experience maximizing individual tax refunds, accurate filing, and thorough deduction tracking for individuals and families.",
      featuredBadge: "Specialized Service",
      businessTitle: "Small Business Tax & Payroll",
      businessDesc: "Tailored business tax filing, accounting support, and streamlined payroll management services designed to help small businesses thrive.",
      itinTitle: "ITIN Application & Processing",
      itinDesc: "Proudly serving our community with official ITIN (Individual Taxpayer Identification Number) application assistance, document verification, and renewals.",
      consultingTitle: "Year-Round Tax Advisory",
      consultingDesc: "Proactive financial guidance, IRS or state notice assistance, and expert tax representation whenever you need support."
    },
    about: {
      badge: "Family Owned & Operated",
      heading: "Over 42 Years of Family-Owned Excellence",
      p1: "At 5 Star Income Tax Services, we are a family-owned and operated firm with over 42 years of specialized experience in individual tax preparation. Built on trust, integrity, and personal client care, we have served generations of families in Modesto and surrounding communities.",
      p2: "We offer dedicated small business tax solutions and full-service payroll management, making sure your business stays compliant while maximizing your savings.",
      disclaimerTitle: "Independent Notice & Clarification:",
      disclaimerText: "5 Star Income Tax Services is family-owned and operated. We are <strong>not affiliated</strong> with any other tax firm in Modesto or any other city sharing a similar name.",
      feature1: "42+ Years Individual Tax Expertise",
      feature2: "Family Owned & Operated",
      feature3: "Small Business & Payroll Specialists",
      feature4: "Community ITIN Processing Services",
      imageBadge: "Featured Image Placeholder",
      imageText: "Our Office & Family Team — Modesto, CA",
      imageHint: "(Ready for upcoming image src once hosting is finalized)"
    },
    reviews: {
      heading: "Client Feedback",
      subtitle: "4.9 / 5.0 (190+ Google Reviews)",
      review1: "\"Amazing customer service and attention to detail. They have handled our family's taxes for years and make everything so easy!\"",
      author1: "- Satisfied Client",
      review2: "\"Professionalism at its best. Their small business tax and payroll guidance has been invaluable for my business.\"",
      author2: "- Local Business Owner",
      review3: "\"Extremely knowledgeable and trustworthy. They helped us with our ITIN application smoothly.\"",
      author3: "- Modesto Resident"
    },
    contact: {
      heading: "Visit Us & Contact",
      addressTitle: "Address",
      addressText: "719 5th St #5<br>Modesto, CA 95351",
      hoursTitle: "Off Tax Season Hours",
      hoursText: "(By appointment only)<br>Call office Mon-Fri: 11:00 AM – 2:00 PM to schedule an appointment",
      phoneTitle: "Phone",
      emailTitle: "Email",
      directionsBtn: "Get Directions",
      formHeading: "Send a Message",
      namePlaceholder: "Full Name",
      emailPlaceholder: "Email Address",
      messagePlaceholder: "How can we help with your tax or payroll needs?",
      submitBtn: "Send Message",
      successMsg: "Message sent successfully! We will contact you soon.",
      errorMsg: "Failed to send message. Please call us directly."
    },
    footer: {
      rights: "© 2026 5 Star Income Tax Services. All rights reserved. Family-Owned & Operated in Modesto, CA."
    }
  },
  es: {
    nav: {
      home: "Inicio",
      services: "Especialidades",
      about: "Sobre Nosotros",
      reviews: "Reseñas",
      contact: "Contacto"
    },
    topBar: {
      phone: "📞 (209) 579-9440",
      address: "📍 719 5th St #5, Modesto, CA",
      email: "✉️ 5Startaxservices209@gmail.com"
    },
    hero: {
      badge: "Negocio Familiar desde 1984",
      title: "Soluciones Expertas en Impuestos",
      subtitle: "Ofreciendo precisión, máximos reembolsos y servicio familiar de confianza por más de 42 años.",
      bookBtn: "Agendar Cita",
      callBtn: "Llamar Ahora"
    },
    services: {
      heading: "Nuestras Especialidades y Servicios",
      subtitle: "Soluciones fiscales y financieras integrales para individuos, familias y pequeños negocios.",
      individualTitle: "Preparación de Impuestos Individuales",
      individualDesc: "Más de 42 años de experiencia maximizando reembolsos individuales, declaraciones precisas y seguimiento detallado de deducciones para personas y familias.",
      featuredBadge: "Servicio Especializado",
      businessTitle: "Impuestos y Nómina para Pequeñas Empresas",
      businessDesc: "Declaraciones de impuestos para empresas a la medida, soporte contable y gestión integral de nómina para ayudar a crecer su negocio.",
      itinTitle: "Tramitación y Procesamiento de ITIN",
      itinDesc: "Orgullosamente sirviendo a nuestra comunidad con asistencia para solicitudes, verificación de documentos y renovación del Número de Identificación Personal del Contribuyente (ITIN).",
      consultingTitle: "Asesoría Fiscal Todo el Año",
      consultingDesc: "Orientación financiera proactiva, asistencia con notificaciones del IRS o del estado y representación fiscal experta todo el año."
    },
    about: {
      badge: "Empresa Familiar Operada con Orgullo",
      heading: "Más de 42 Años de Excelencia Familiar",
      p1: "En 5 Star Income Tax Services somos una empresa familiar con más de 42 años de experiencia especializada en la preparación de impuestos individuales. Fundada en la confianza, integridad y atención personalizada, hemos servido a generaciones de familias en Modesto y comunidades cercanas.",
      p2: "Ofrecemos servicios dedicados en soluciones fiscales para pequeñas empresas y administración integral de nóminas, asegurando que su negocio cumpla con las normas mientras maximiza sus ahorros.",
      disclaimerTitle: "Aviso Importante de Clarificación:",
      disclaimerText: "5 Star Income Tax Services es una empresa familiar e independiente. <strong>No estamos afiliados</strong> con ninguna otra firma de impuestos en Modesto ni en ninguna otra ciudad que comparta un nombre similar.",
      feature1: "42+ Años de Experiencia Individual",
      feature2: "De Propiedad y Operación Familiar",
      feature3: "Especialistas en Pequeñas Empresas y Nómina",
      feature4: "Procesamiento de ITIN para la Comunidad",
      imageBadge: "Espacio para Imagen Destacada",
      imageText: "Nuestra Oficina y Equipo Familiar — Modesto, CA",
      imageHint: "(Listo para la URL de la imagen cuando la utilicen)"
    },
    reviews: {
      heading: "Opiniones de Nuestros Clientes",
      subtitle: "4.9 / 5.0 (Más de 190 Reseñas en Google)",
      review1: "\"Increíble servicio al cliente y atención al detalle. ¡Han preparado los impuestos de nuestra familia durante años y lo hacen facilísimo!\"",
      author1: "- Cliente Satisfecho",
      review2: "\"Profesionalismo en su máxima expresión. Su asesoría en impuestos y nómina para mi pequeña empresa ha sido invaluable.\"",
      author2: "- Dueño de Negocio Local",
      review3: "\"Súper profesionales y de toda confianza. Nos ayudaron con la solicitud de nuestro ITIN sin ningún problema.\"",
      author3: "- Residente de Modesto"
    },
    contact: {
      heading: "Visítenos y Contáctenos",
      addressTitle: "Dirección",
      addressText: "719 5th St #5<br>Modesto, CA 95351",
      hoursTitle: "Horario Fuera de Temporada",
      hoursText: "(Solo con cita previa)<br>Llame a la oficina de Lun-Vie: 11:00 AM – 2:00 PM para agendar su cita",
      phoneTitle: "Teléfono",
      emailTitle: "Correo Electrónico",
      directionsBtn: "Obtener Indicaciones",
      formHeading: "Envíenos un Mensaje",
      namePlaceholder: "Nombre Completo",
      emailPlaceholder: "Correo Electrónico",
      messagePlaceholder: "¿Cómo podemos ayudarle con sus impuestos o nómina?",
      submitBtn: "Enviar Mensaje",
      successMsg: "¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.",
      errorMsg: "Error al enviar el mensaje. Por favor llámenos directamente."
    },
    footer: {
      rights: "© 2026 5 Star Income Tax Services. Todos los derechos reservados. Empresa Familiar en Modesto, CA."
    }
  }
};

// Current language state ('en' or 'es')
let currentLang = localStorage.getItem('5star_lang') || 'en';

// Helper function to resolve nested keys like "hero.title"
function getNestedTranslation(obj, path) {
    return path.split('.').reduce((prev, curr) => prev ? prev[curr] : null, obj);
}

// Function to update page content based on language
function updatePageLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('5star_lang', lang);
    document.documentElement.lang = lang;

    const langData = translations[lang];
    if (!langData) return;

    // Update text and innerHTML for elements with data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        const translatedValue = getNestedTranslation(langData, key);
        if (translatedValue !== null && translatedValue !== undefined) {
            el.innerHTML = translatedValue;
        }
    });

    // Update input placeholders with data-i18n-placeholder
    const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
    placeholderElements.forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const translatedValue = getNestedTranslation(langData, key);
        if (translatedValue) {
            el.setAttribute('placeholder', translatedValue);
        }
    });

    // Update Language Toggle Button Label
    const toggleTextEl = document.getElementById('langToggleText');
    if (toggleTextEl) {
        // Show target language name on button to toggle to
        toggleTextEl.textContent = lang === 'en' ? 'Español' : 'English';
    }
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    // Apply saved language preference
    updatePageLanguage(currentLang);

    // Language Toggle Click Event
    const langBtn = document.getElementById('langToggleBtn');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const nextLang = currentLang === 'en' ? 'es' : 'en';
            // Subtle transition feedback
            document.body.classList.add('lang-transition');
            setTimeout(() => {
                updatePageLanguage(nextLang);
                document.body.classList.remove('lang-transition');
            }, 120);
        });
    }

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = document.getElementById('submitBtn');
            const formStatus = document.getElementById('formStatus');
            const langData = translations[currentLang].contact;

            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = currentLang === 'en' ? 'Sending...' : 'Enviando...';
            if (formStatus) formStatus.innerHTML = '';

            const payload = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            try {
                const response = await fetch('https://api.5startaxservices.vip/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    if (formStatus) {
                        formStatus.className = 'form-status success';
                        formStatus.innerHTML = `✓ ${langData.successMsg}`;
                    }
                    contactForm.reset();
                } else {
                    throw new Error('Server returned error response');
                }
            } catch (err) {
                console.error('Error submitting form:', err);
                if (formStatus) {
                    formStatus.className = 'form-status error';
                    formStatus.innerHTML = `⚠️ ${langData.errorMsg}`;
                }
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        });
    }
});