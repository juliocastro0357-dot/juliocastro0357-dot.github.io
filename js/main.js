document.addEventListener("DOMContentLoaded", () => {
  const WHATSAPP_NUMBER = "526860000000";
  const PUBLIC_EMAIL = "info@SoffCreative.com";
  const INTERNAL_ENDPOINT = "https://formsubmit.co/ajax/" + ["juliocastro0357", "gmail.com"].join("@");

  // 1. Activación de sección oculta de Brief
  const BRIEF_KEY = "soff-brief-2027";
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash || "";
  const hasBriefParam = params.get("brief") === BRIEF_KEY || hash.includes(`brief=${BRIEF_KEY}`);
  const seccionBrief = document.getElementById("brief-privado");

  if (seccionBrief && hasBriefParam) {
    seccionBrief.classList.remove("oculto-cliente");
    seccionBrief.removeAttribute("hidden");
  }

  // 2. Diccionario bilingüe ES / EN
  const I18N = {
    es: {
      page_title_home: "SoffCreative — Ideas que conectan.",
      page_title_privacy: "Aviso de Privacidad — SoffCreative",
      page_title_terms: "Términos y Condiciones — SoffCreative",
      nav_services: "Servicios",
      nav_projects: "Proyectos",
      nav_about: "Nosotros",
      nav_contact: "Contacto",
      nav_quote: "Cotiza tu proyecto",
      nav_home: "Inicio",
      nav_privacy: "Aviso de Privacidad",
      nav_terms: "Términos y Condiciones",
      hero_tag: "// SOLUCIONES DIGITALES",
      hero_title: "Ideas que conectan.",
      hero_desc: "Construimos sitios web a medida, identidad visual y estrategias digitales claras para que tu negocio destaque y crezca con bases sólidas.",
      hero_cta_1: "Cotiza tu proyecto",
      hero_cta_2: "Ver muestra de proyectos",
      srv_tag: "// SERVICIOS",
      srv_title: "Nuestros 8 servicios digitales",
      srv_desc: "Desplázate a la izquierda o derecha para explorar cada solución.",
      srv_01_num: "01 / WEB",
      srv_01_t: "Desarrollo web a medida",
      srv_01_d: "Sitios corporativos construidos con código puro, rápidos y responsivos desde 360 px.",
      srv_02_num: "02 / CONVERSIÓN",
      srv_02_t: "Landing pages de alta conversión",
      srv_02_d: "Páginas enfocadas en campaña, claridad de oferta y captura efectiva de prospectos.",
      srv_03_num: "03 / POSICIONAMIENTO",
      srv_03_t: "SEO técnico on-page",
      srv_03_d: "Optimización de estructura, semántica, velocidad y metadata para motores de búsqueda.",
      srv_04_num: "04 / DIAGNÓSTICO",
      srv_04_t: "Auditorías web y de rendimiento",
      srv_04_d: "Revisión técnica, UX y visibilidad para detectar frenos y priorizar mejoras reales.",
      srv_05_num: "05 / LOCAL",
      srv_05_t: "Posicionamiento local y Google Business Profile",
      srv_05_d: "Optimización de ficha y presencia local para que te encuentren en búsquedas cercanas.",
      srv_06_num: "06 / MARCA",
      srv_06_t: "Identidad digital y branding",
      srv_06_d: "Logotipos, paletas, manuales de identidad y coherencia visual en todos los soportes.",
      srv_07_num: "07 / EDITORIAL Y MEDIA",
      srv_07_t: "Diseño editorial y multimedia",
      srv_07_d: "Piezas visuales, presentaciones, portafolios y propuestas para negocios y sector creativo/musical.",
      srv_08_num: "08 / CAMPAÑAS",
      srv_08_t: "Publicidad estratégica",
      srv_08_d: "Estrategia de mensajes, piezas y canales orientados a generar conversaciones de valor.",
      prj_tag: "// PROYECTOS",
      prj_title: "Muestra de proyectos realizados",
      prj_desc: "Desplázate a los lados para explorar sitios y propuestas digitales de muestra.",
      prj_badge: "// MUESTRA WEB",
      prj_btn: "Ver muestra",
      prj_1_d: "Sitio de demostración y presencia digital para proyecto musical.",
      prj_2_d: "Portafolio profesional de diseño y desarrollo web con enfoque en rendimiento.",
      prj_3_d: "Sitio y propuesta digital para estudio creativo con estructura limpia.",
      prj_4_d: "Variante de despliegue y presentación visual para estudio creativo.",
      prj_5_d: "Presencia digital y vitrina web desarrollada a medida.",
      prj_6_d: "Plataforma de presentación y difusión para proyecto musical.",
      prj_7_d: "Sitio orientado a catálogo editorial y presencia digital musical.",
      prj_8_d: "Sitio web de estudio creativo con enfoque en identidad y diseño digital.",
      prj_9_d: "Proyecto de marca y presencia digital orientado a soluciones y estrategia.",
      prj_10_d: "Sitio y experiencia digital para entretenimiento y marca.",
      prj_11_d: "Edición de demostración web para proyecto musical.",
      prj_12_d: "Muestra de trabajos de diseño, estructura web y desarrollo.",
      prj_13_d: "Sitio web de muestra para identidad y promoción musical.",
      abt_tag: "// NOSOTROS",
      abt_title: "Un solo aliado creativo para construir y escalar",
      abt_desc: "En SoffCreative reunimos publicidad, marketing digital, diseño gráfico y desarrollo web bajo una misma identidad, trabajando de tú a tú y con claridad en cada etapa.",
      abt_p1: "<strong>01. Diagnóstico y alcance:</strong> definimos objetivos, estructura y prioridades sin rodeos.",
      abt_p2: "<strong>02. Código a medida e identidad:</strong> desarrollamos con rapidez, limpieza y coherencia visual.",
      abt_p3: "<strong>03. Propiedad total:</strong> control claro de tus activos, dominio y entregables.",
      brf_tag: "// BRIEF DE PROYECTO",
      brf_title: "Completa los detalles de tu brief",
      brf_desc: "Esta sección es privada para clientes invitados. Compártenos los lineamientos de tu proyecto para preparar tu propuesta.",
      brf_client: "Nombre o empresa",
      brf_email: "Correo de contacto",
      brf_service: "Servicio requerido",
      brf_goal: "Objetivo principal del proyecto",
      brf_goal_ph: "Ej. Generar prospectos, presentar marca, lanzamiento...",
      brf_cta: "Acción principal esperada (CTA)",
      brf_cta_ph: "Ej. Escribir por WhatsApp, enviar formulario, cotizar...",
      brf_audience: "Público objetivo y propuesta de valor",
      brf_audience_ph: "A quién va dirigido y qué los distingue",
      brf_tone: "Idioma, tono y restricciones",
      brf_tone_ph: "Ej. Español / Inglés, cercano/profesional, qué evitar...",
      brf_assets: "Estado de contenidos (logo, textos, fotos)",
      brf_assets_1: "Ya cuento con logotipo, textos y recursos",
      brf_assets_2: "Cuento con base parcial, falta redactar o diseñar",
      brf_assets_3: "Empezamos desde cero",
      brf_int: "Canales e integraciones requeridas",
      brf_int_ph: "Ej. WhatsApp, formulario, redes, mapa, analítica...",
      brf_infra: "Dominio y hosting",
      brf_infra_1: "Ya tengo dominio y hosting activos",
      brf_infra_2: "Contrataré dominio y hosting por mi cuenta",
      brf_infra_3: "Aún no lo defino / requiero orientación",
      brf_approver: "Persona responsable de aprobaciones",
      brf_approver_ph: "Nombre y rol de quien valida avances",
      brf_post: "Seguimiento tras el lanzamiento",
      brf_post_1: "Solo entrega del proyecto acordado",
      brf_post_2: "Interesa mantenimiento o soporte continuo",
      brf_post_3: "Interesa continuidad con marketing, SEO o campañas",
      brf_time: "Tiempo estimado o fecha objetivo",
      brf_time_ph: "Ej. 3 semanas, lanzamiento próximo mes...",
      brf_budget: "Presupuesto estimado (opcional)",
      brf_budget_ph: "Rango estimado para el proyecto",
      brf_refs: "Enlaces o referencias visuales (opcional)",
      brf_refs_ph: "Sitios o estilos que te gusten",
      brf_details: "Secciones, funciones clave y notas adicionales",
      brf_submit: "Enviar brief",
      cnt_tag: "// CONTACTO Y WHATSAPP",
      cnt_title: "Cotiza tu proyecto",
      cnt_desc: "Completa el formulario para enviar tu solicitud o abrir conversación directa por WhatsApp.",
      cnt_name: "Nombre completo",
      cnt_name_ph: "Tu nombre o empresa",
      cnt_email: "Correo electrónico",
      cnt_email_ph: "nombre@empresa.com",
      cnt_service: "Servicio de interés",
      cnt_msg: "Detalles del proyecto",
      cnt_msg_ph: "Cuéntanos qué necesitas, tiempos o referencias...",
      cnt_legal_note: 'Al enviar tus datos aceptas nuestro <a href="aviso-privacidad.html">Aviso de Privacidad</a> y los <a href="terminos-condiciones.html">Términos y Condiciones</a>.',
      cnt_submit: "Enviar solicitud",
      cnt_side_tag: "// ATENCIÓN DIRECTA",
      cnt_side_title: "Conversación sin intermediarios",
      cnt_side_desc: "Cuéntanos tu idea o el estado actual de tu marca y te orientamos con una propuesta clara en alcance y tiempos.",
      cnt_official_mail: "CORREO OFICIAL",
      cnt_copy_btn: "Copiar correo",
      cnt_read_privacy: "Leer Aviso de Privacidad",
      cnt_read_terms: "Leer Términos y Condiciones",
      footer_tagline: "Ideas que conectan.",
      wa_default_msg: "Hola SoffCreative, me gustaría cotizar un proyecto digital.",
      msg_sending: "Enviando información...",
      msg_sent_ok: "Información enviada correctamente. Si deseas seguimiento inmediato,",
      msg_open_wa: "abre WhatsApp aquí",
      msg_send_err: "No se pudo completar el envío directo. Puedes continuar por",
      msg_or_write: "o escribir a",
      brf_sending: "Enviando brief...",
      brf_sent_ok: "Brief enviado correctamente. Revisaremos los detalles para preparar tu propuesta.",
      brf_send_err: "No se pudo enviar automáticamente. Por favor compártenos los datos a",
      copied_prefix: "Copiado:"
    },
    en: {
      page_title_home: "SoffCreative — Ideas that connect.",
      page_title_privacy: "Privacy Notice — SoffCreative",
      page_title_terms: "Terms & Conditions — SoffCreative",
      nav_services: "Services",
      nav_projects: "Projects",
      nav_about: "About Us",
      nav_contact: "Contact",
      nav_quote: "Get a quote",
      nav_home: "Home",
      nav_privacy: "Privacy Notice",
      nav_terms: "Terms & Conditions",
      hero_tag: "// DIGITAL SOLUTIONS",
      hero_title: "Ideas that connect.",
      hero_desc: "We build custom-coded websites, visual identity, and clear digital strategies so your business stands out and grows on solid foundations.",
      hero_cta_1: "Get a quote",
      hero_cta_2: "View project samples",
      srv_tag: "// SERVICES",
      srv_title: "Our 8 digital services",
      srv_desc: "Scroll left or right to explore each solution.",
      srv_01_num: "01 / WEB",
      srv_01_t: "Custom web development",
      srv_01_d: "Corporate websites built with clean custom code, fast-loading and responsive from 360 px.",
      srv_02_num: "02 / CONVERSION",
      srv_02_t: "High-converting landing pages",
      srv_02_d: "Campaign-focused pages designed for offer clarity and effective lead capture.",
      srv_03_num: "03 / RANKING",
      srv_03_t: "Technical on-page SEO",
      srv_03_d: "Optimization of site architecture, semantics, speed, and metadata for search engines.",
      srv_04_num: "04 / AUDIT",
      srv_04_t: "Web & performance audits",
      srv_04_d: "Technical, UX, and visibility review to identify bottlenecks and prioritize real improvements.",
      srv_05_num: "05 / LOCAL",
      srv_05_t: "Local SEO & Google Business Profile",
      srv_05_d: "Profile and local presence optimization so nearby customers find you first.",
      srv_06_num: "06 / BRAND",
      srv_06_t: "Digital identity & branding",
      srv_06_d: "Logos, color systems, brand guidelines, and visual consistency across every touchpoint.",
      srv_07_num: "07 / EDITORIAL & MEDIA",
      srv_07_t: "Editorial & multimedia design",
      srv_07_d: "Visual assets, presentations, portfolios, and proposals for businesses and the creative/music industry.",
      srv_08_num: "08 / CAMPAIGNS",
      srv_08_t: "Strategic advertising",
      srv_08_d: "Messaging, creative assets, and channel strategy built to spark high-value conversations.",
      prj_tag: "// PROJECTS",
      prj_title: "Selected project samples",
      prj_desc: "Scroll sideways to explore sample websites and digital showcases.",
      prj_badge: "// WEB SAMPLE",
      prj_btn: "View sample",
      prj_1_d: "Showcase website and digital presence for a music project.",
      prj_2_d: "Professional web design and development portfolio focused on performance.",
      prj_3_d: "Website and digital concept for a creative studio with clean structure.",
      prj_4_d: "Deployment variant and visual showcase for a creative studio.",
      prj_5_d: "Custom-built digital presence and web showcase.",
      prj_6_d: "Presentation and promotion platform for a music project.",
      prj_7_d: "Website tailored for music publishing catalog and digital presence.",
      prj_8_d: "Creative studio website focused on brand identity and digital design.",
      prj_9_d: "Brand and digital presence project oriented toward business strategy.",
      prj_10_d: "Website and digital experience for entertainment and brand promotion.",
      prj_11_d: "Web demo edition for a music group.",
      prj_12_d: "Showcase of design, web architecture, and custom development work.",
      prj_13_d: "Sample website for music brand identity and promotion.",
      abt_tag: "// ABOUT US",
      abt_title: "One creative partner to build and scale",
      abt_desc: "At SoffCreative we bring advertising, digital marketing, graphic design, and web development together under one roof—working directly with you and with full clarity at every step.",
      abt_p1: "<strong>01. Diagnosis & scope:</strong> we define goals, structure, and priorities without fluff.",
      abt_p2: "<strong>02. Custom code & identity:</strong> we build for speed, clean code, and visual consistency.",
      abt_p3: "<strong>03. Full ownership:</strong> transparent control of your domain, assets, and deliverables.",
      brf_tag: "// PROJECT BRIEF",
      brf_title: "Complete your project brief",
      brf_desc: "This section is private for invited clients. Share your project requirements so we can prepare your proposal.",
      brf_client: "Name or company",
      brf_email: "Contact email",
      brf_service: "Service required",
      brf_goal: "Primary project objective",
      brf_goal_ph: "E.g., Generate leads, brand launch, corporate site...",
      brf_cta: "Primary expected action (CTA)",
      brf_cta_ph: "E.g., Message on WhatsApp, submit form, request quote...",
      brf_audience: "Target audience & value proposition",
      brf_audience_ph: "Who it is for and what sets you apart",
      brf_tone: "Language, tone & brand restrictions",
      brf_tone_ph: "E.g., English / Spanish, approachable/professional, what to avoid...",
      brf_assets: "Content status (logo, copy, photos)",
      brf_assets_1: "I already have logo, copy, and visual assets",
      brf_assets_2: "I have partial assets; copy or design is needed",
      brf_assets_3: "Starting from scratch",
      brf_int: "Required channels & integrations",
      brf_int_ph: "E.g., WhatsApp, contact form, social links, map, analytics...",
      brf_infra: "Domain & hosting",
      brf_infra_1: "I already have an active domain and hosting",
      brf_infra_2: "I will purchase domain and hosting on my own",
      brf_infra_3: "Not decided yet / need guidance",
      brf_approver: "Final decision maker / approver",
      brf_approver_ph: "Name and role of the person approving milestones",
      brf_post: "Post-launch follow-up",
      brf_post_1: "One-time delivery of agreed project only",
      brf_post_2: "Interested in ongoing maintenance or support",
      brf_post_3: "Interested in ongoing marketing, SEO, or campaigns",
      brf_time: "Estimated timeline or target date",
      brf_time_ph: "E.g., 3 weeks, launch next month...",
      brf_budget: "Estimated budget (optional)",
      brf_budget_ph: "Estimated investment range for the project",
      brf_refs: "Links or visual references (optional)",
      brf_refs_ph: "Websites or styles you like",
      brf_details: "Key sections, features & additional notes",
      brf_submit: "Submit brief",
      cnt_tag: "// CONTACT & WHATSAPP",
      cnt_title: "Request a quote",
      cnt_desc: "Fill out the form to send your inquiry or start a direct conversation on WhatsApp.",
      cnt_name: "Full name",
      cnt_name_ph: "Your name or company",
      cnt_email: "Email address",
      cnt_email_ph: "name@company.com",
      cnt_service: "Service of interest",
      cnt_msg: "Project details",
      cnt_msg_ph: "Tell us what you need, timeline, or references...",
      cnt_legal_note: 'By submitting your information you agree to our <a href="aviso-privacidad.html">Privacy Notice</a> and <a href="terminos-condiciones.html">Terms & Conditions</a>.',
      cnt_submit: "Send inquiry",
      cnt_side_tag: "// DIRECT ATTENTION",
      cnt_side_title: "Conversation without middlemen",
      cnt_side_desc: "Tell us about your idea or current brand status and we will guide you with a clear proposal in scope and timeline.",
      cnt_official_mail: "OFFICIAL EMAIL",
      cnt_copy_btn: "Copy email",
      cnt_read_privacy: "Read Privacy Notice",
      cnt_read_terms: "Read Terms & Conditions",
      footer_tagline: "Ideas that connect.",
      wa_default_msg: "Hello SoffCreative, I would like to request a quote for a digital project.",
      msg_sending: "Sending information...",
      msg_sent_ok: "Information sent successfully. For immediate follow-up,",
      msg_open_wa: "open WhatsApp here",
      msg_send_err: "Direct delivery could not be completed. You can continue via",
      msg_or_write: "or email",
      brf_sending: "Sending brief...",
      brf_sent_ok: "Brief submitted successfully. We will review the details to prepare your proposal.",
      brf_send_err: "Could not submit automatically. Please send the details to",
      copied_prefix: "Copied:"
    }
  };

  let currentLang = localStorage.getItem("soff_lang") || "es";
  if (!I18N[currentLang]) currentLang = "es";

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : "es";
    localStorage.setItem("soff_lang", currentLang);
    document.documentElement.lang = currentLang;

    const dict = I18N[currentLang];

    // Título de la página según archivo
    const pageType = document.body.getAttribute("data-page") || "home";
    if (pageType === "privacy") document.title = dict.page_title_privacy;
    else if (pageType === "terms") document.title = dict.page_title_terms;
    else document.title = dict.page_title_home;

    // Textos simples
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    // Textos con HTML interno
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    // Bloques exclusivos por idioma (páginas legales)
    document.querySelectorAll("[data-lang-block]").forEach((el) => {
      const blockLang = el.getAttribute("data-lang-block");
      if (blockLang === currentLang) {
        el.removeAttribute("hidden");
        el.style.display = "";
      } else {
        el.setAttribute("hidden", "");
        el.style.display = "none";
      }
    });

    // Estado de botones ES / EN
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const btnLang = btn.getAttribute("data-set-lang");
      btn.setAttribute("aria-pressed", btnLang === currentLang ? "true" : "false");
    });

    // Actualizar enlace directo de WhatsApp
    const btnWaDirecto = document.getElementById("btn-wa-directo");
    if (btnWaDirecto) {
      btnWaDirecto.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.wa_default_msg)}`;
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-set-lang");
      applyLanguage(selected);
    });
  });

  applyLanguage(currentLang);

  // 3. Copiar correo público info@SoffCreative.com
  const btnCopiarCorreo = document.getElementById("btn-copiar-correo");
  const estadoCorreo = document.getElementById("estado-correo");
  if (btnCopiarCorreo && estadoCorreo) {
    btnCopiarCorreo.addEventListener("click", async () => {
      const dict = I18N[currentLang];
      try {
        await navigator.clipboard.writeText(PUBLIC_EMAIL);
        estadoCorreo.textContent = `${dict.copied_prefix} ${PUBLIC_EMAIL}`;
      } catch {
        estadoCorreo.textContent = PUBLIC_EMAIL;
      }
    });
  }

  // 4. Carruseles horizontales
  document.querySelectorAll("[data-carrusel-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-carrusel-target");
      const dir = Number(btn.getAttribute("data-dir") || 1);
      const contenedor = document.getElementById(targetId);
      if (!contenedor) return;
      const paso = Math.max(300, contenedor.clientWidth * 0.75);
      contenedor.scrollBy({ left: dir * paso, behavior: "smooth" });
    });
  });

  // 5. Formulario de contacto -> envío privado en segundo plano
  const form = document.getElementById("form-contacto");
  const estado = document.getElementById("estado-contacto");

  if (form && estado) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const dict = I18N[currentLang];
      const nombre = document.getElementById("nombre").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const servicio = document.getElementById("servicio").value;
      const mensaje = document.getElementById("mensaje").value.trim();

      const textoWa = [
        currentLang === "en" ? "Hello SoffCreative, I would like to request information:" : "Hola SoffCreative, quiero solicitar información:",
        nombre ? `Nombre / Name: ${nombre}` : "",
        correo ? `Correo / Email: ${correo}` : "",
        servicio ? `Servicio / Service: ${servicio}` : "",
        mensaje ? `Detalles / Details: ${mensaje}` : "",
      ]
        .filter(Boolean)
        .join("\n");
      const urlWa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(textoWa)}`;

      estado.textContent = dict.msg_sending;

      try {
        const resp = await fetch(INTERNAL_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `Nuevo contacto SoffCreative (${currentLang.toUpperCase()}) — ${nombre || "Prospecto"}`,
            idioma: currentLang.toUpperCase(),
            nombre,
            correo,
            servicio,
            mensaje,
            _template: "table",
          }),
        });

        if (resp.ok) {
          estado.innerHTML = `${dict.msg_sent_ok} <a href="${urlWa}" target="_blank" rel="noopener noreferrer" style="color:#0164FB;text-decoration:underline;">${dict.msg_open_wa}</a>.`;
          form.reset();
        } else {
          estado.innerHTML = `${dict.msg_send_err} <a href="${urlWa}" target="_blank" rel="noopener noreferrer" style="color:#0164FB;text-decoration:underline;">WhatsApp</a> ${dict.msg_or_write} ${PUBLIC_EMAIL}.`;
        }
      } catch {
        estado.innerHTML = `${dict.msg_send_err} <a href="${urlWa}" target="_blank" rel="noopener noreferrer" style="color:#0164FB;text-decoration:underline;">WhatsApp</a> ${dict.msg_or_write} ${PUBLIC_EMAIL}.`;
      }
    });
  }

  // 6. Formulario de Brief oculto
  const formBrief = document.getElementById("form-brief");
  const estadoBrief = document.getElementById("estado-brief");

  if (formBrief && estadoBrief) {
    formBrief.addEventListener("submit", async (e) => {
      e.preventDefault();
      const dict = I18N[currentLang];
      const payload = {
        _subject: `Nuevo Brief de Cliente (${currentLang.toUpperCase()}) — ${document.getElementById("brief-cliente").value.trim() || "Proyecto"}`,
        idioma: currentLang.toUpperCase(),
        cliente: document.getElementById("brief-cliente").value.trim(),
        correo_cliente: document.getElementById("brief-correo").value.trim(),
        servicio: document.getElementById("brief-servicio").value,
        objetivo: document.getElementById("brief-objetivo").value.trim(),
        cta_conversion: document.getElementById("brief-cta").value.trim(),
        audiencia: document.getElementById("brief-audiencia").value.trim(),
        idioma_tono: document.getElementById("brief-tono").value.trim(),
        materiales: document.getElementById("brief-materiales").value,
        integraciones: document.getElementById("brief-integraciones").value.trim(),
        dominio_hosting: document.getElementById("brief-infra").value,
        aprobador: document.getElementById("brief-aprobador").value.trim(),
        post_lanzamiento: document.getElementById("brief-post").value,
        tiempos: document.getElementById("brief-tiempos").value.trim(),
        presupuesto: document.getElementById("brief-presupuesto").value.trim(),
        referencias: document.getElementById("brief-referencias").value.trim(),
        detalles: document.getElementById("brief-detalles").value.trim(),
        _template: "table",
      };

      estadoBrief.textContent = dict.brf_sending;

      try {
        const resp = await fetch(INTERNAL_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (resp.ok) {
          estadoBrief.textContent = dict.brf_sent_ok;
          formBrief.reset();
        } else {
          estadoBrief.textContent = `${dict.brf_send_err} ${PUBLIC_EMAIL}.`;
        }
      } catch {
        estadoBrief.textContent = `${dict.brf_send_err} ${PUBLIC_EMAIL}.`;
      }
    });
  }
});
