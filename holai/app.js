/* HolAi preview site. Change BRAND_NAME to rename visible product copy.
   Dictionary strings use {brand} and {year}. Also update the <title> in each HTML file. */
(function () {
  "use strict";

  var BRAND_NAME = "HolAi";
  var LANG_KEY = "holai-lang";
  var PLACEHOLDER_KEY = "REPLACE_WITH_PUBLISHABLE_KEY";

  var I18N = {
    es: {
      meta_title_suffix: "Nunca pierdas otra llamada",
      meta_description: "{brand} es una recepcionista con inteligencia artificial por teléfono y WhatsApp para contratistas de Austin y el centro de Texas. Contesta en español e inglés, agenda trabajos y da rangos de precio.",
      privacy_meta: "Borrador del aviso de privacidad de {brand}. No es una política final.",
      skip: "Saltar al contenido",
      brand_name: "{brand}",
      preview_badge: "Vista previa",
      nav_label: "Secciones",
      lang_group: "Idioma",
      nav_how: "Cómo funciona",
      nav_demo: "Demo",
      nav_pricing: "Precios",
      nav_faq: "Preguntas",
      nav_signup: "Alta",
      hero_eyebrow: "Para contratistas de Austin y el centro de Texas",
      hero_title: "Nunca pierdas otra llamada",
      hero_subtitle: "Una recepcionista con inteligencia artificial que contesta en español e inglés por teléfono y WhatsApp, agenda trabajos y da rangos de precio cuando no puedes contestar.",
      cta_primary: "Dar de alta mi negocio",
      cta_secondary: "Escuchar la demo",
      hero_card_kicker: "Cada llamada empieza así",
      hero_card_quote: "Hola, soy la asistente de inteligencia artificial de tu negocio. Esta llamada puede ser grabada.",
      hero_card_note: "Ejemplo de saludo, no es una llamada real.",
      hero_card_link: "Ver el ejemplo completo",
      how_title: "Cómo funciona en 3 pasos",
      how_lead: "Así arrancamos.",
      step1_title: "Cuéntanos de tu negocio",
      step1_body: "Servicios, zona, horario y los rangos de precio que quieres ofrecer.",
      step2_title: "Configuramos tu recepcionista bilingüe y desviamos las llamadas que no contestas",
      step2_body: "Contesta en español e inglés por teléfono y WhatsApp. Sigues usando tu mismo número; si no contestas o estás ocupado, la llamada pasa a HolAi.",
      step3_title: "Recibes el resumen de cada llamada",
      step3_body: "Nombre, dirección, problema, urgencia y horario preferido.",
      demo_title: "Escucha la demo",
      demo_lead: "Llama a este número y habla con la recepcionista de IA.",
      demo_number_label: "Número de la demo",
      demo_number: "Próximamente",
      demo_note: "Es una demo con un negocio de ejemplo y contesta una IA.",
      transcript_label: "Transcripción de ejemplo",
      demo_flag: "Ejemplo ilustrativo. No es una llamada real, ni un cliente, ni un negocio real.",
      who_assistant: "Asistente",
      who_caller: "Persona que llama",
      demo_a1: "Hola, soy la asistente de inteligencia artificial de un negocio de ejemplo. Esta llamada puede ser grabada. ¿Seguimos en español o en inglés?",
      demo_c1: "En español. Se me apagó el aire y en el sur de Austin está haciendo mucho calor.",
      demo_a2: "Lo anoto. ¿Me dice su nombre y la dirección del servicio?",
      demo_c2: "Me llamo Ana. Es una casa en el sur de Austin.",
      demo_a3: "Gracias, Ana. El sur de Austin está dentro de la zona de este ejemplo. ¿Es una emergencia ahora, lo necesita hoy, esta semana, o el horario es flexible?",
      demo_c3: "Hoy, si se puede. Por la tarde.",
      demo_a4: "Anoto que lo necesita hoy, por la tarde. No puedo prometer una hora de llegada. El rango que este contratista definió para un aire que no enfría va de 150 a 350 dólares por la visita de diagnóstico. El precio final lo confirma el técnico en la casa; no es un precio cerrado. Resumen: Ana, una casa en el sur de Austin, el aire no enfría, para hoy en la tarde. El negocio la contacta para confirmar el siguiente paso.",
      price_title: "Precios",
      price_lead: "14 días gratis. Después, 99 dólares al mes. El precio fundador es 49 dólares al mes para los primeros 10 clientes, a cambio de sus comentarios.",
      price_regular_name: "Precio regular",
      per_month: "/mes",
      price_regular_note: "Después de 14 días gratis.",
      price_founder_name: "Precio fundador",
      price_founder_note: "Para los primeros 10 clientes, a cambio de sus comentarios.",
      price_currency: "Precios en dólares de EE. UU.",
      price_preview_note: "El pago en línea todavía no está activo en esta vista previa.",
      compare_title: "Lo mismo que una recepcionista, por una fracción del precio",
      compare_item_staff: "Una recepcionista de tiempo completo: salario mediano de 38,010 dólares al año en EE. UU. (Oficina de Estadísticas Laborales, mayo de 2025), sin contar prestaciones.",
      compare_item_human: "Un servicio de contestación con recepcionistas humanas: desde 132.50 dólares al mes por 50 minutos, o desde 240 dólares al mes por 100 minutos, según precios publicados.",
      compare_item_holai: "HolAi: 99 dólares al mes, con 14 días gratis, y el precio fundador de 49 dólares al mes para los primeros 10 clientes.",
      pay_soon: "Pago disponible pronto",
      pay_ready: "Ir al pago",
      faq_title: "Preguntas frecuentes",
      q1: "¿Mis clientes saben que es inteligencia artificial?",
      a1: "Sí. Al empezar dice que es una asistente de inteligencia artificial y que la llamada puede grabarse.",
      q2: "¿Da precios finales?",
      a2: "No. Solo menciona los rangos que tú definiste. El precio final lo confirma el técnico en el sitio.",
      q3: "¿En qué idiomas contesta?",
      a3: "Español e inglés. La persona que llama puede seguir en el idioma que prefiera.",
      q4: "¿Qué pasa con las llamadas urgentes?",
      a4: "Marca la urgencia y te avisa. No promete una hora de llegada.",
      q5: "¿Necesito un número nuevo?",
      a5: "Sigues usando tu mismo número; si no contestas o estás ocupado, la llamada pasa a HolAi.",
      q6: "¿Puedo cancelar?",
      a6: "Sí. Durante la prueba puedes cancelar cuando quieras.",
      final_title: "Empieza los 14 días de prueba",
      final_body: "Cuéntanos de tu negocio en Austin o el centro de Texas. Con eso preparamos la recepcionista.",
      final_cta: "Ir al formulario",
      form_title: "Alta de contratista",
      form_lead: "Los datos quedan para configurar tu recepcionista bilingüe.",
      form_note: "Los campos con * son obligatorios.",
      label_business_name: "Nombre del negocio *",
      label_owner_name: "Nombre del dueño *",
      label_services: "Servicios *",
      services_hint: "Elige al menos uno.",
      svc_plomeria: "Plomería",
      svc_ac: "Aire acondicionado",
      svc_handyman: "Handyman",
      svc_limpieza: "Limpieza",
      svc_otro: "Otro",
      label_services_other: "Si marcaste otro, ¿cuál? *",
      label_service_area: "Zona o ciudades que atiende *",
      ph_service_area: "Austin, Round Rock, Pflugerville…",
      label_hours: "Horario *",
      ph_hours: "Lun–Vie 8am–6pm",
      label_prices: "Precios aproximados (opcional)",
      ph_prices: "Ejemplo: diagnóstico de aire, 150 a 350 dólares. El técnico confirma el precio final.",
      label_faq: "Preguntas frecuentes de sus clientes (opcional)",
      ph_faq: "Ejemplo: ¿atiende fines de semana?",
      label_language: "Idioma preferido *",
      lang_choose: "Elige un idioma",
      lang_opt_es: "Español",
      lang_opt_en: "English",
      lang_opt_both: "Español e inglés",
      label_phone: "Número para avisos *",
      ph_phone: "(###) ###-####",
      hint_phone: "Número de EE. UU. para avisos, con código de área. Al menos 10 dígitos.",
      label_email: "Correo electrónico *",
      label_consent: "Acepto recibir avisos por SMS o WhatsApp sobre mi cuenta de {brand}. Pueden aplicar tarifas de mensajes y datos. Puedo cancelar respondiendo STOP.",
      submit: "Enviar mi información",
      sending: "Enviando…",
      success_title: "¡Listo! Recibimos tu información…",
      success_body: "Vamos a revisar lo que enviaste y usaremos tu correo o tu número de avisos para coordinar la prueba.",
      not_configured: "Vista previa: el guardado no está configurado (preview: saving not configured).",
      error_summary: "Revisa los campos marcados e inténtalo de nuevo.",
      err_required: "Este campo es obligatorio.",
      err_services: "Elige al menos un servicio.",
      err_other: "Cuéntanos cuál es el otro servicio.",
      err_phone: "Ingresa un número con al menos 10 dígitos.",
      err_email: "Ingresa un correo válido.",
      err_consent: "Para enviar el formulario, acepta los avisos.",
      err_language: "Elige un idioma.",
      error_retry: "No pudimos guardar tu información. Inténtalo de nuevo en unos minutos.",
      footer_rights: "© {year} {brand}",
      footer_privacy: "Aviso de privacidad (borrador)",
      footer_preview: "Esta página es una vista previa.",
      privacy_kicker: "Borrador. Esto no es una política final ni un consejo legal.",
      privacy_title: "Aviso de privacidad (borrador)",
      privacy_intro: "{brand} es una vista previa de una recepcionista con inteligencia artificial por teléfono y WhatsApp para contratistas de Austin y el centro de Texas. Este texto dice qué pide el formulario de alta y qué pensamos hacer con esos datos. Hay que revisarlo antes de publicarlo de verdad.",
      privacy_h_collect: "Qué pide el formulario",
      privacy_collect: "Nombre del negocio, nombre del dueño, servicios, zona, horario, rangos de precio, preguntas frecuentes de tus clientes, idioma preferido, teléfono para avisos, correo y la aceptación para recibir avisos. Hay un campo oculto anti-spam que debe quedar vacío.",
      privacy_h_use: "Dónde se guardan",
      privacy_use: "Cuando el guardado está configurado, el formulario envía esos datos a la tabla contestaya_signups del proyecto de Supabase indicado en config.js. La tabla conserva ese nombre anterior. En esta vista previa, si la clave pública sigue siendo el marcador de posición, el formulario no envía nada. No pedimos números de tarjeta en este sitio.",
      privacy_h_sms: "Avisos por SMS o WhatsApp",
      privacy_sms: "Si marcas la casilla, aceptas avisos sobre tu cuenta de {brand}. Pueden aplicar tarifas de mensajes y datos de tu compañía. Puedes cancelar respondiendo STOP.",
      privacy_h_calls: "Llamadas",
      privacy_calls: "La recepcionista debe decir al inicio que es una asistente de inteligencia artificial y que la llamada puede grabarse. Las reglas para grabar llamadas cambian según el estado. Este borrador no es un consejo legal.",
      privacy_h_track: "Rastreo",
      privacy_track: "Esta página no carga analítica, anuncios ni fuentes de terceros.",
      privacy_h_contact: "Contacto",
      privacy_contact: "Este borrador todavía no tiene un correo de contacto. Se agregará antes de una versión final. Cuando exista un canal, podrás pedir que revisemos o borremos lo que enviaste.",
      privacy_back: "Volver al inicio"
    },
    en: {
      meta_title_suffix: "Never miss another call",
      meta_description: "{brand} is an AI receptionist by phone and WhatsApp for contractors in Austin and Central Texas. It answers in Spanish and English, books jobs, and gives price ranges.",
      privacy_meta: "Draft privacy note for {brand}. Not a final policy.",
      skip: "Skip to content",
      brand_name: "{brand}",
      preview_badge: "Preview",
      nav_label: "Sections",
      lang_group: "Language",
      nav_how: "How it works",
      nav_demo: "Demo",
      nav_pricing: "Pricing",
      nav_faq: "FAQ",
      nav_signup: "Sign up",
      hero_eyebrow: "For contractors in Austin and Central Texas",
      hero_title: "Never miss another call",
      hero_subtitle: "An AI receptionist that answers in Spanish and English by phone and WhatsApp, books jobs, and gives price ranges when you can't pick up.",
      cta_primary: "Sign up my business",
      cta_secondary: "Hear the demo",
      hero_card_kicker: "Every call starts like this",
      hero_card_quote: "Hi, I'm the AI assistant for your business. This call may be recorded.",
      hero_card_note: "Sample greeting, not a real call.",
      hero_card_link: "See the full example",
      how_title: "How it works in 3 steps",
      how_lead: "Here's how we start.",
      step1_title: "Tell us about your business",
      step1_body: "Your services, area, hours, and the price ranges you want to offer.",
      step2_title: "We set up your bilingual receptionist and forward missed calls",
      step2_body: "It answers in Spanish and English by phone and WhatsApp. You keep your same number; if you don't answer or you're busy, the call goes to HolAi.",
      step3_title: "Get a summary of every call",
      step3_body: "Name, address, problem, urgency, and preferred time.",
      demo_title: "Hear the demo",
      demo_lead: "Call this number and talk to the AI receptionist.",
      demo_number_label: "Demo number",
      demo_number: "Coming soon",
      demo_note: "This is a demo with a sample business, answered by an AI.",
      transcript_label: "Sample transcript",
      demo_flag: "Illustrative example. Not a real call, customer, or business.",
      who_assistant: "Assistant",
      who_caller: "Caller",
      demo_a1: "Hi, I'm the AI assistant for a sample business. This call may be recorded. Would you like to continue in English or Spanish?",
      demo_c1: "English. My AC stopped working and it's really hot here in Round Rock.",
      demo_a2: "I'll note that. What's your name and the service address?",
      demo_c2: "I'm Jordan. It's a house in Round Rock.",
      demo_a3: "Thanks, Jordan. Round Rock is inside this example's service area. Is this an emergency right now, do you need help today, this week, or is the timing flexible?",
      demo_c3: "Today, in the afternoon if you can.",
      demo_a4: "I'm marking this as needed today, afternoon window. I can't promise an arrival time. The range this contractor set for an AC that isn't cooling is $150 to $350 for the diagnostic visit. The technician confirms the final price at the house. It isn't a final quote. Recap: Jordan, a house in Round Rock, AC not cooling, today in the afternoon. The business will call to confirm the next step.",
      price_title: "Pricing",
      price_lead: "14 days free. Then $99 a month. The founder price is $49 a month for the first 10 customers, in exchange for their feedback.",
      price_regular_name: "Regular price",
      per_month: "/month",
      price_regular_note: "After 14 free days.",
      price_founder_name: "Founder price",
      price_founder_note: "For the first 10 customers, in exchange for their feedback.",
      price_currency: "Prices in US dollars.",
      price_preview_note: "Online payment is not active in this preview yet.",
      compare_title: "The same as a receptionist, for a fraction of the price",
      compare_item_staff: "A full-time receptionist: median pay of $38,010 a year in the U.S. (Bureau of Labor Statistics, May 2025), not including benefits.",
      compare_item_human: "An answering service with human receptionists: from $132.50 a month for 50 minutes, or from $240 a month for 100 minutes, based on published prices.",
      compare_item_holai: "HolAi: $99 a month, with 14 days free, and a founder price of $49 a month for the first 10 customers.",
      pay_soon: "Payment available soon",
      pay_ready: "Continue to payment",
      faq_title: "FAQ",
      q1: "Do my customers know it's AI?",
      a1: "Yes. At the start of the call it says it is an AI assistant and that the call may be recorded.",
      q2: "Does it give final prices?",
      a2: "No. It only shares ranges you set. The technician confirms the final price on site.",
      q3: "Which languages?",
      a3: "Spanish and English. The caller can continue in the language they prefer.",
      q4: "What happens with urgent calls?",
      a4: "It flags the urgency and notifies you. It does not promise an arrival time.",
      q5: "Do I need a new number?",
      a5: "You keep your same number; if you don't answer or you're busy, the call goes to HolAi.",
      q6: "Can I cancel?",
      a6: "Yes. You can cancel anytime during the trial.",
      final_title: "Start the 14-day trial",
      final_body: "Tell us about your business in Austin or Central Texas. We'll use that to set up the receptionist.",
      final_cta: "Go to the form",
      form_title: "Contractor signup",
      form_lead: "These details are how we set up your bilingual receptionist.",
      form_note: "Fields marked with * are required.",
      label_business_name: "Business name *",
      label_owner_name: "Owner's name *",
      label_services: "Services *",
      services_hint: "Choose at least one.",
      svc_plomeria: "Plumbing",
      svc_ac: "Air conditioning",
      svc_handyman: "Handyman",
      svc_limpieza: "Cleaning",
      svc_otro: "Other",
      label_services_other: "If you checked other, what is it? *",
      label_service_area: "Area or cities you serve *",
      ph_service_area: "Austin, Round Rock, Pflugerville…",
      label_hours: "Business hours *",
      ph_hours: "Mon–Fri 8am–6pm",
      label_prices: "Approximate prices (optional)",
      ph_prices: "Example: AC diagnostic, $150 to $350. The technician confirms the final price.",
      label_faq: "Questions your customers often ask (optional)",
      ph_faq: "Example: Do you work weekends?",
      label_language: "Preferred language *",
      lang_choose: "Choose a language",
      lang_opt_es: "Español",
      lang_opt_en: "English",
      lang_opt_both: "Spanish and English",
      label_phone: "Number for notices *",
      ph_phone: "(###) ###-####",
      hint_phone: "US number for notices, with area code. At least 10 digits.",
      label_email: "Email *",
      label_consent: "I agree to receive SMS or WhatsApp notices about my {brand} account. Message and data rates may apply. I can cancel by replying STOP.",
      submit: "Send my information",
      sending: "Sending…",
      success_title: "All set! We received your information…",
      success_body: "We'll review what you sent and use your email or notice number to set up the trial.",
      not_configured: "Saving is not set up for this preview (preview: saving not configured).",
      error_summary: "Check the highlighted fields and try again.",
      err_required: "This field is required.",
      err_services: "Choose at least one service.",
      err_other: "Tell us what the other service is.",
      err_phone: "Enter a number with at least 10 digits.",
      err_email: "Enter a valid email.",
      err_consent: "To submit, agree to receive notices.",
      err_language: "Choose a language.",
      error_retry: "We couldn't save your information. Please try again in a few minutes.",
      footer_rights: "© {year} {brand}",
      footer_privacy: "Privacy note (draft)",
      footer_preview: "This page is a preview.",
      privacy_kicker: "Draft. This is not a final policy or legal advice.",
      privacy_title: "Privacy note (draft)",
      privacy_intro: "{brand} is a preview of an AI receptionist by phone and WhatsApp for contractors in Austin and Central Texas. This note says what the signup form asks for and what we expect to do with it. It needs review before a real launch.",
      privacy_h_collect: "What the form asks for",
      privacy_collect: "Business name, owner name, services, area, hours, price ranges, customer questions, preferred language, a phone number for notices, email, and consent to receive notices. A hidden anti-spam field must stay empty.",
      privacy_h_use: "Where it is stored",
      privacy_use: "When saving is configured, the form sends those details to the contestaya_signups table in the Supabase project named in config.js. The table keeps that earlier name. In this preview, if the publishable key is still the placeholder, the form does not send anything. This site does not ask for card numbers.",
      privacy_h_sms: "SMS or WhatsApp notices",
      privacy_sms: "If you check the box, you agree to notices about your {brand} account. Message and data rates from your carrier may apply. You can cancel by replying STOP.",
      privacy_h_calls: "Calls",
      privacy_calls: "The receptionist is supposed to say at the start that it is an AI assistant and that the call may be recorded. Call-recording rules differ by state. This draft is not legal advice.",
      privacy_h_track: "Tracking",
      privacy_track: "This page does not load analytics, ads, or third-party fonts.",
      privacy_h_contact: "Contact",
      privacy_contact: "This draft does not list a contact email yet. One will be added before a final version. When a channel exists, you can ask us to review or delete what you sent.",
      privacy_back: "Back to home"
    }
  };

  var lang = "es";
  var fieldErrors = new Map();
  var statusKey = "";

  function fill(raw) {
    return String(raw)
      .split("{brand}")
      .join(BRAND_NAME)
      .split("{year}")
      .join(String(new Date().getFullYear()));
  }

  function t(key) {
    var table = I18N[lang] || I18N.es;
    if (!Object.prototype.hasOwnProperty.call(table, key)) {
      throw new Error("Missing i18n key: " + key);
    }
    return fill(table[key]);
  }

  function assertSameKeys() {
    var esKeys = Object.keys(I18N.es).sort();
    var enKeys = Object.keys(I18N.en).sort();
    var missingEn = esKeys.filter(function (key) {
      return !Object.prototype.hasOwnProperty.call(I18N.en, key);
    });
    var missingEs = enKeys.filter(function (key) {
      return !Object.prototype.hasOwnProperty.call(I18N.es, key);
    });
    if (missingEn.length || missingEs.length || esKeys.length !== enKeys.length) {
      throw new Error("i18n mismatch. EN missing: " + missingEn.join(", ") + ". ES missing: " + missingEs.join(", "));
    }
  }

  function assertDomKeys() {
    ["data-i18n", "data-i18n-placeholder", "data-i18n-aria"].forEach(function (attr) {
      document.querySelectorAll("[" + attr + "]").forEach(function (el) {
        var key = el.getAttribute(attr);
        if (!Object.prototype.hasOwnProperty.call(I18N.es, key)) {
          throw new Error("Missing i18n key on " + attr + ": " + key);
        }
      });
    });
  }

  function readLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "es") return saved;
    } catch (err) {
      /* private mode */
    }
    return "es";
  }

  function currentConfig() {
    return window.CONTESTAYA_CONFIG || {};
  }

  function savingConfigured(cfg) {
    var conf = cfg || currentConfig();
    var key = typeof conf.SUPABASE_ANON_KEY === "string" ? conf.SUPABASE_ANON_KEY.trim() : "";
    var url = typeof conf.SUPABASE_URL === "string" ? conf.SUPABASE_URL.trim() : "";
    if (!key || !url) return false;
    if (key === PLACEHOLDER_KEY) return false;
    return true;
  }

  function safeHttpUrl(value) {
    var raw = String(value || "").trim();
    if (!/^https?:\/\//i.test(raw)) return "";
    try {
      var url = new URL(raw);
      if (url.protocol !== "https:" && url.protocol !== "http:") return "";
      return url.href;
    } catch (err) {
      return "";
    }
  }

  function errorElementId(fieldId) {
    if (fieldId === "consent_notifications") return "error-consent";
    if (fieldId === "services-field") return "error-services";
    return "error-" + fieldId;
  }

  function paintFieldError(fieldId, key) {
    var err = document.getElementById(errorElementId(fieldId));
    var field = document.getElementById(fieldId);
    if (err) {
      err.hidden = !key;
      err.textContent = key ? t(key) : "";
    }
    if (field) field.setAttribute("aria-invalid", key ? "true" : "false");
  }

  function setFieldError(fieldId, key) {
    if (key) fieldErrors.set(fieldId, key);
    else fieldErrors.delete(fieldId);
    paintFieldError(fieldId, key);
  }

  function paintStatus() {
    var el = document.getElementById("form-status");
    if (!el) return;
    if (!statusKey) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.hidden = false;
    el.textContent = t(statusKey);
  }

  function setStatus(key, shouldFocus) {
    statusKey = key || "";
    paintStatus();
    var el = document.getElementById("form-status");
    if (key && shouldFocus && el) el.focus();
  }

  function clearErrors() {
    fieldErrors.clear();
    document.querySelectorAll(".field-error").forEach(function (el) {
      el.hidden = true;
      el.textContent = "";
    });
    document.querySelectorAll("[aria-invalid]").forEach(function (el) {
      el.setAttribute("aria-invalid", "false");
    });
    statusKey = "";
    paintStatus();
  }

  function paintSubmit() {
    var button = document.getElementById("submit-btn");
    if (!button) return;
    button.textContent = button.disabled ? t("sending") : t("submit");
  }

  function applyDemoNumber() {
    var link = document.getElementById("demo-phone");
    if (!link) return;
    var cfg = currentConfig();
    var display = String(cfg.DEMO_PHONE_DISPLAY || "").trim();
    var tel = String(cfg.DEMO_PHONE_TEL || "").trim();
    if (display && /^\+\d{7,15}$/.test(tel)) {
      link.textContent = display;
      link.setAttribute("href", "tel:" + tel);
    } else {
      link.textContent = t("demo_number");
      link.removeAttribute("href");
    }
  }

  function applyPaymentLink() {
    var link = document.getElementById("payment-link");
    if (!link) return;
    var href = safeHttpUrl(currentConfig().STRIPE_PAYMENT_LINK);
    if (href) {
      link.href = href;
      link.removeAttribute("aria-disabled");
      link.removeAttribute("tabindex");
      link.classList.remove("is-disabled");
      link.textContent = t("pay_ready");
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.setAttribute("tabindex", "-1");
      link.classList.add("is-disabled");
      link.textContent = t("pay_soon");
    }
  }

  function applyConfigWarning() {
    var warn = document.getElementById("config-warning");
    if (!warn) return;
    var show = !savingConfigured();
    warn.hidden = !show;
    if (show) warn.textContent = t("not_configured");
  }

  function applyI18n() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    var privacy = document.getElementById("privacy-title");
    document.title = BRAND_NAME + " — " + t(privacy ? "privacy_title" : "meta_title_suffix");
    var metaDesc = document.getElementById("meta-description");
    if (metaDesc) metaDesc.setAttribute("content", t(privacy ? "privacy_meta" : "meta_description"));
    var metaApp = document.getElementById("meta-app-name");
    if (metaApp) metaApp.setAttribute("content", BRAND_NAME);
    var esBtn = document.getElementById("lang-es");
    var enBtn = document.getElementById("lang-en");
    if (esBtn) esBtn.setAttribute("aria-pressed", lang === "es" ? "true" : "false");
    if (enBtn) enBtn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (err) {
      /* ignore quota or private mode */
    }
    applyDemoNumber();
    fieldErrors.forEach(function (key, fieldId) {
      paintFieldError(fieldId, key);
    });
    paintStatus();
    paintSubmit();
    applyPaymentLink();
    applyConfigWarning();
  }

  function syncOther() {
    var otro = document.querySelector('input[name="services"][value="otro"]');
    var wrap = document.getElementById("services-other-wrap");
    var input = document.getElementById("services_other");
    if (!otro || !wrap || !input) return;
    var on = otro.checked;
    wrap.hidden = !on;
    input.required = on;
    input.setAttribute("aria-required", on ? "true" : "false");
    if (!on) {
      input.value = "";
      setFieldError("services_other", "");
    }
  }

  function focusField(fieldId) {
    if (fieldId === "services-field") {
      var box = document.querySelector('input[name="services"]');
      if (box) box.focus();
      return;
    }
    var el = document.getElementById(fieldId);
    if (el && typeof el.focus === "function") el.focus();
  }

  function validate(form) {
    clearErrors();
    var firstInvalid = "";
    function fail(fieldId, key) {
      setFieldError(fieldId, key);
      if (!firstInvalid) firstInvalid = fieldId;
    }

    ["business_name", "owner_name", "service_area", "business_hours"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || !el.value.trim()) fail(id, "err_required");
    });

    var selected = [];
    form.querySelectorAll('input[name="services"]:checked').forEach(function (box) {
      selected.push(box.value);
    });
    if (!selected.length) fail("services-field", "err_services");
    if (selected.indexOf("otro") !== -1) {
      var other = document.getElementById("services_other");
      if (!other || !other.value.trim()) fail("services_other", "err_other");
    }

    var language = document.getElementById("preferred_language");
    if (!language || ["es", "en", "ambos"].indexOf(language.value) === -1) {
      fail("preferred_language", "err_language");
    }

    var phone = document.getElementById("notify_phone");
    var digits = phone ? phone.value.replace(/\D/g, "") : "";
    if (digits.length < 10) fail("notify_phone", "err_phone");

    var email = document.getElementById("email");
    var emailValue = email ? email.value.trim() : "";
    if (!emailValue) fail("email", "err_required");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) fail("email", "err_email");

    var consent = document.getElementById("consent_notifications");
    if (!consent || !consent.checked) fail("consent_notifications", "err_consent");

    if (firstInvalid) {
      setStatus("error_summary", false);
      focusField(firstInvalid);
      return false;
    }
    return true;
  }

  function payload(form) {
    var services = [];
    form.querySelectorAll('input[name="services"]:checked').forEach(function (box) {
      services.push(box.value);
    });
    var otro = services.indexOf("otro") !== -1;
    var otherInput = document.getElementById("services_other");
    return {
      business_name: document.getElementById("business_name").value.trim(),
      owner_name: document.getElementById("owner_name").value.trim(),
      services: services,
      services_other: otro && otherInput ? otherInput.value.trim() : "",
      service_area: document.getElementById("service_area").value.trim(),
      business_hours: document.getElementById("business_hours").value.trim(),
      price_ranges: document.getElementById("price_ranges").value.trim(),
      customer_faq: document.getElementById("customer_faq").value.trim(),
      preferred_language: document.getElementById("preferred_language").value,
      notify_phone: document.getElementById("notify_phone").value.trim(),
      email: document.getElementById("email").value.trim(),
      consent_notifications: true,
      source: "landing-preview",
      language_ui: lang
    };
  }

  function showSuccess() {
    var warn = document.getElementById("config-warning");
    if (warn) warn.hidden = true;
    var form = document.getElementById("signup-form");
    if (form) form.hidden = true;
    var panel = document.getElementById("signup-success");
    if (!panel) return;
    panel.hidden = false;
    panel.focus();
  }

  function bindForm() {
    var form = document.getElementById("signup-form");
    if (!form) return;

    var otro = document.querySelector('input[name="services"][value="otro"]');
    if (otro) otro.addEventListener("change", syncOther);
    syncOther();

    form.addEventListener("input", function (event) {
      var target = event.target;
      if (!target || !target.id) return;
      if (fieldErrors.has(target.id)) setFieldError(target.id, "");
      if (target.name === "services" && fieldErrors.has("services-field")) {
        if (form.querySelector('input[name="services"]:checked')) setFieldError("services-field", "");
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate(form)) return;

      var honey = document.getElementById("website");
      if (honey && honey.value.trim()) {
        showSuccess();
        return;
      }

      var conf = currentConfig();
      if (!savingConfigured(conf)) {
        applyConfigWarning();
        var warn = document.getElementById("config-warning");
        if (warn) warn.focus();
        return;
      }

      var warning = document.getElementById("config-warning");
      if (warning) warning.hidden = true;

      var button = document.getElementById("submit-btn");
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      paintSubmit();

      var table = conf.SIGNUPS_TABLE || "contestaya_signups";
      var endpoint = String(conf.SUPABASE_URL).replace(/\/$/, "") + "/rest/v1/" + encodeURIComponent(table);

      // TODO(email): Do not send email from the browser. There is no free,
      // secure path without an account the owner controls. When that account
      // exists, add a Supabase Database Webhook or Edge Function on INSERT
      // into contestaya_signups that calls a transactional email provider.
      // Until then, review new rows in the Supabase table editor. See README.
      fetch(endpoint, {
        method: "POST",
        headers: {
          apikey: conf.SUPABASE_ANON_KEY,
          Authorization: "Bearer " + conf.SUPABASE_ANON_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify(payload(form))
      })
        .then(function (res) {
          if (res.status === 201) showSuccess();
          else setStatus("error_retry", true);
        })
        .catch(function () {
          setStatus("error_retry", true);
        })
        .then(function () {
          var current = document.getElementById("signup-form");
          if (current && !current.hidden && button) {
            button.disabled = false;
            button.removeAttribute("aria-busy");
            paintSubmit();
          }
        });
    });
  }

  function init() {
    assertSameKeys();
    assertDomKeys();
    lang = readLang();
    applyI18n();
    bindForm();

    var esBtn = document.getElementById("lang-es");
    var enBtn = document.getElementById("lang-en");
    if (esBtn) {
      esBtn.addEventListener("click", function () {
        lang = "es";
        applyI18n();
      });
    }
    if (enBtn) {
      enBtn.addEventListener("click", function () {
        lang = "en";
        applyI18n();
      });
    }

    var pay = document.getElementById("payment-link");
    if (pay) {
      pay.addEventListener("click", function (event) {
        if (pay.getAttribute("aria-disabled") === "true" || !pay.getAttribute("href")) {
          event.preventDefault();
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
