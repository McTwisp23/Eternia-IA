window.EterniaRenderer = (() => {
  "use strict";

  const dictionaries = {
    pt: {
      lang: "pt-BR", services: "Serviços", gallery: "Galeria", about: "Sobre", contact: "Contato", testimonials: "Depoimentos", faq: "Dúvidas",
      viewOptions: "Ver opções", interest: "Tenho interesse", offers: "O que oferecemos", galleryEyebrow: "Galeria", galleryTitle: "Veja de perto.",
      location: "Localização", locationTitle: "Venha nos encontrar.", openMap: "Abrir no mapa", aboutEyebrow: "Sobre nós",
      directTitle: "Atendimento direto", directText: "Converse com a equipe sem complicação.", clearTitle: "Informações claras", clearText: "Serviços, valores e próximos passos organizados.", mobileTitle: "Feito para celular", mobileText: "Navegação rápida para quem chega pelo WhatsApp ou Instagram.",
      rights: "Todos os direitos reservados.", whatsappSuffix: "pelo WhatsApp", contactEyebrow: "Contato", contactTitle: "Como podemos ajudar?", contactText: "Envie uma mensagem rápida e continue pelo WhatsApp.",
      name: "Seu nome", phoneEmail: "Telefone ou e-mail", need: "O que você precisa?", send: "Enviar mensagem", quoteEyebrow: "Orçamento", quoteTitle: "Conte sua ideia.", quoteText: "Envie informações iniciais. O orçamento final depende de avaliação do projeto.",
      style: "Estilo desejado", bodyArea: "Região do corpo", size: "Tamanho aproximado", idea: "Descreva sua ideia", sendWhatsapp: "Enviar pelo WhatsApp", analysisEyebrow: "Análise inicial", analysisTitle: "Apresente a situação da empresa.", analysisText: "O envio não cria relação profissional nem garante resultado. Evite dados sensíveis nesta etapa.",
      company: "Nome ou empresa", demand: "Tipo de demanda", summary: "Resumo objetivo da situação", requestContact: "Solicitar contato", bookingEyebrow: "Agendamento", bookingTitle: "Solicite um horário.", bookingText: "Informe seus dados e continue o atendimento pelo WhatsApp.", preferredDate: "Data ou período preferido", service: "Serviço de interesse", requestBooking: "Solicitar agendamento",
      legalLaw: "Conteúdo informativo. A contratação depende de análise, proposta e formalização. Não há promessa de resultado.", legalTattoo: "Valores e disponibilidade dependem de avaliação. Consulte orientações de preparo, higiene e cuidados posteriores.", legalClinic: "As informações desta página são gerais e não substituem avaliação profissional. Em emergências, procure o serviço adequado.",
      hello: "Olá! Conheci", moreInfo: "pelo site e gostaria de mais informações.", itemMessage: "Olá! Gostaria de saber mais sobre", leadIntro: "Olá! Vim pelo site.", photoAlt: "Foto da galeria", addPhoto: "Adicione uma foto", yourWork: "Seu trabalho aqui", realPhoto: "Foto real",
      testimonialEyebrow: "Experiências", testimonialTitle: "O que dizem sobre o atendimento.", faqEyebrow: "Perguntas frequentes", faqTitle: "Respostas rápidas antes do contato."
    },
    en: {
      lang: "en", services: "Services", gallery: "Gallery", about: "About", contact: "Contact", testimonials: "Testimonials", faq: "FAQ",
      viewOptions: "View options", interest: "I'm interested", offers: "What we offer", galleryEyebrow: "Gallery", galleryTitle: "Take a closer look.",
      location: "Location", locationTitle: "Come visit us.", openMap: "Open map", aboutEyebrow: "About us",
      directTitle: "Direct service", directText: "Talk to the team without unnecessary steps.", clearTitle: "Clear information", clearText: "Services, prices and next steps in one place.", mobileTitle: "Made for mobile", mobileText: "Fast navigation for visitors coming from WhatsApp or Instagram.",
      rights: "All rights reserved.", whatsappSuffix: "on WhatsApp", contactEyebrow: "Contact", contactTitle: "How can we help?", contactText: "Send a quick message and continue on WhatsApp.",
      name: "Your name", phoneEmail: "Phone or email", need: "What do you need?", send: "Send message", quoteEyebrow: "Quote", quoteTitle: "Tell us your idea.", quoteText: "Send initial details. The final quote depends on project review.",
      style: "Preferred style", bodyArea: "Body area", size: "Approximate size", idea: "Describe your idea", sendWhatsapp: "Send via WhatsApp", analysisEyebrow: "Initial review", analysisTitle: "Describe your company's situation.", analysisText: "Submission does not create a professional relationship or guarantee results. Avoid sensitive data at this stage.",
      company: "Name or company", demand: "Type of matter", summary: "Objective summary", requestContact: "Request contact", bookingEyebrow: "Booking", bookingTitle: "Request a time.", bookingText: "Share your details and continue through WhatsApp.", preferredDate: "Preferred date or period", service: "Service of interest", requestBooking: "Request booking",
      legalLaw: "Informational content. Engagement depends on review, proposal and formalization. No result is guaranteed.", legalTattoo: "Prices and availability depend on review. Ask about preparation, hygiene and aftercare.", legalClinic: "The information on this page is general and does not replace professional evaluation. In emergencies, seek the appropriate service.",
      hello: "Hello! I found", moreInfo: "through the website and would like more information.", itemMessage: "Hello! I would like to know more about", leadIntro: "Hello! I came through the website.", photoAlt: "Gallery photo", addPhoto: "Add a photo", yourWork: "Your work here", realPhoto: "Real photo",
      testimonialEyebrow: "Experiences", testimonialTitle: "What people say about the service.", faqEyebrow: "Frequently asked questions", faqTitle: "Quick answers before getting in touch."
    },
    es: {
      lang: "es", services: "Servicios", gallery: "Galería", about: "Nosotros", contact: "Contacto", testimonials: "Testimonios", faq: "Preguntas",
      viewOptions: "Ver opciones", interest: "Me interesa", offers: "Lo que ofrecemos", galleryEyebrow: "Galería", galleryTitle: "Mira de cerca.",
      location: "Ubicación", locationTitle: "Ven a visitarnos.", openMap: "Abrir mapa", aboutEyebrow: "Sobre nosotros",
      directTitle: "Atención directa", directText: "Habla con el equipo sin complicaciones.", clearTitle: "Información clara", clearText: "Servicios, precios y próximos pasos organizados.", mobileTitle: "Hecho para móvil", mobileText: "Navegación rápida para quien llega desde WhatsApp o Instagram.",
      rights: "Todos los derechos reservados.", whatsappSuffix: "por WhatsApp", contactEyebrow: "Contacto", contactTitle: "¿Cómo podemos ayudar?", contactText: "Envía un mensaje rápido y continúa por WhatsApp.",
      name: "Tu nombre", phoneEmail: "Teléfono o e-mail", need: "¿Qué necesitas?", send: "Enviar mensaje", quoteEyebrow: "Presupuesto", quoteTitle: "Cuéntanos tu idea.", quoteText: "Envía información inicial. El presupuesto final depende de la evaluación del proyecto.",
      style: "Estilo deseado", bodyArea: "Zona del cuerpo", size: "Tamaño aproximado", idea: "Describe tu idea", sendWhatsapp: "Enviar por WhatsApp", analysisEyebrow: "Análisis inicial", analysisTitle: "Presenta la situación de la empresa.", analysisText: "El envío no crea relación profesional ni garantiza resultados. Evita datos sensibles en esta etapa.",
      company: "Nombre o empresa", demand: "Tipo de demanda", summary: "Resumen objetivo de la situación", requestContact: "Solicitar contacto", bookingEyebrow: "Reserva", bookingTitle: "Solicita un horario.", bookingText: "Informa tus datos y continúa la atención por WhatsApp.", preferredDate: "Fecha o período preferido", service: "Servicio de interés", requestBooking: "Solicitar reserva",
      legalLaw: "Contenido informativo. La contratación depende de análisis, propuesta y formalización. No se prometen resultados.", legalTattoo: "Los precios y la disponibilidad dependen de evaluación. Consulta preparación, higiene y cuidados posteriores.", legalClinic: "La información de esta página es general y no sustituye una evaluación profesional. En emergencias, busca el servicio adecuado.",
      hello: "¡Hola! Conocí", moreInfo: "por el sitio y quisiera más información.", itemMessage: "¡Hola! Quisiera saber más sobre", leadIntro: "¡Hola! Llegué por el sitio.", photoAlt: "Foto de la galería", addPhoto: "Añade una foto", yourWork: "Tu trabajo aquí", realPhoto: "Foto real",
      testimonialEyebrow: "Experiencias", testimonialTitle: "Lo que dicen sobre la atención.", faqEyebrow: "Preguntas frecuentes", faqTitle: "Respuestas rápidas antes del contacto."
    }
  };

  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
  const digits = value => String(value || "").replace(/\D/g, "");
  const safeImage = value => /^data:image\/(?:png|jpeg|webp|svg\+xml);base64,[a-z0-9+/=]+$/i.test(String(value || "")) ? String(value) : "";
  const safeColor = (value, fallback) => /^#[0-9a-f]{6}$/i.test(String(value || "")) ? String(value) : fallback;
  const oneOf = (value, options, fallback) => options.includes(value) ? value : fallback;
  const safeUrl = value => /^https?:\/\//i.test(String(value || "")) ? String(value) : "";
  const contrastColor = hex => {
    const value = String(hex || "").replace("#", "");
    if (!/^[0-9a-f]{6}$/i.test(value)) return "#ffffff";
    const channels = [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16) / 255).map(channel => channel <= .03928 ? channel / 12.92 : Math.pow((channel + .055) / 1.055, 2.4));
    const luminance = .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
    return luminance > .48 ? "#101828" : "#ffffff";
  };

  function placeholderSvg(background, foreground, text) {
    return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="900"><rect width="100%" height="100%" fill="${background}"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Arial" font-size="42" font-weight="700" fill="${foreground}">${esc(text)}</text></svg>`)}`;
  }

  function formByType(data, copy) {
    if (!data.modules?.form) return "";
    if (data.type === "tatuador") {
      return `<section class="lead" id="contato"><div><span class="eyebrow">${copy.quoteEyebrow}</span><h2>${copy.quoteTitle}</h2><p>${copy.quoteText}</p></div><form onsubmit="sendLead(event)"><input name="nome" placeholder="${copy.name}" required><select name="estilo"><option>${copy.style}</option><option>Fine line</option><option>Blackwork</option><option>Realismo</option><option>Outro</option></select><input name="local" placeholder="${copy.bodyArea}"><input name="tamanho" placeholder="${copy.size}"><textarea name="mensagem" placeholder="${copy.idea}"></textarea><button type="submit">${copy.sendWhatsapp}</button></form></section>`;
    }
    if (data.type === "juridico") {
      return `<section class="lead" id="contato"><div><span class="eyebrow">${copy.analysisEyebrow}</span><h2>${copy.analysisTitle}</h2><p>${copy.analysisText}</p></div><form onsubmit="sendLead(event)"><input name="nome" placeholder="${copy.company}" required><input name="contato" placeholder="${copy.phoneEmail}"><select name="caso"><option>${copy.demand}</option><option>Cobrança extrajudicial</option><option>Cobrança judicial</option><option>Recuperação de crédito</option></select><textarea name="mensagem" placeholder="${copy.summary}"></textarea><button type="submit">${copy.requestContact}</button></form></section>`;
    }
    if (data.type === "clinica" || data.type === "barbearia") {
      return `<section class="lead" id="contato"><div><span class="eyebrow">${copy.bookingEyebrow}</span><h2>${copy.bookingTitle}</h2><p>${copy.bookingText}</p></div><form onsubmit="sendLead(event)"><input name="nome" placeholder="${copy.name}" required><input name="contato" placeholder="${copy.phoneEmail}"><input name="periodo" placeholder="${copy.preferredDate}"><input name="servico" placeholder="${copy.service}"><button type="submit">${copy.requestBooking}</button></form></section>`;
    }
    return `<section class="lead" id="contato"><div><span class="eyebrow">${copy.contactEyebrow}</span><h2>${copy.contactTitle}</h2><p>${copy.contactText}</p></div><form onsubmit="sendLead(event)"><input name="nome" placeholder="${copy.name}" required><input name="contato" placeholder="${copy.phoneEmail}"><textarea name="mensagem" placeholder="${copy.need}"></textarea><button type="submit">${copy.send}</button></form></section>`;
  }

  function legalNote(data, copy) {
    if (data.type === "juridico") return `<p class="legal">${copy.legalLaw}</p>`;
    if (data.type === "tatuador") return `<p class="legal">${copy.legalTattoo}</p>`;
    if (data.type === "clinica") return `<p class="legal">${copy.legalClinic}</p>`;
    return "";
  }

  function build(data = {}) {
    const copy = dictionaries[data.siteLanguage] || dictionaries.pt;
    const primary = safeColor(data.primary, "#101828");
    const accent = safeColor(data.accent, "#155eef");
    const paper = safeColor(data.paper, "#f6f8fb");
    const text = safeColor(data.text, "#101828");
    const accentText = contrastColor(accent);
    const style = oneOf(data.visualStyle, ["clean", "bold", "elegant"], "clean");
    const font = oneOf(data.fontFamily, ["inter", "manrope", "serif", "rounded"], "inter");
    const spacing = oneOf(data.sectionSpacing, ["compact", "normal", "spacious"], "normal");
    const heroAlign = oneOf(data.heroAlign, ["left", "center"], "left");
    const cardStyle = oneOf(data.cardStyle, ["bordered", "shadow", "flat"], "bordered");
    const buttonStyle = oneOf(data.buttonStyle, ["rounded", "pill", "square"], "rounded");
    const headerStyle = oneOf(data.headerStyle, ["light", "dark", "transparent"], "light");
    const radius = Math.max(0, Math.min(36, Number(data.radius) || 18));
    const phone = digits(data.whatsapp);
    const whatsappMessage = `${copy.hello} ${data.name || ""} ${copy.moreInfo}`;
    const whatsapp = `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`;
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.address || "")}`;
    const logoImage = safeImage(data.logoData);
    const heroImage = safeImage(data.heroImageData);
    const logo = logoImage ? `<img src="${logoImage}" alt="${esc(data.name)}">` : `<span class="brand-initial">${esc(String(data.name || "E").charAt(0).toUpperCase())}</span>`;
    const heroStyle = heroImage ? ` style="--hero-image:url('${heroImage}')"` : "";
    const typeLabel = data.typeLabel || data.type || "";
    const items = Array.isArray(data.items) ? data.items.slice(0, 12) : [];
    const galleryImages = Array.isArray(data.gallery) ? data.gallery.map(safeImage).filter(Boolean).slice(0, 6) : [];
    const testimonials = Array.isArray(data.testimonials) ? data.testimonials.slice(0, 6) : [];
    const faq = Array.isArray(data.faq) ? data.faq.slice(0, 8) : [];

    const itemsHTML = items.map((item, index) => {
      const itemUrl = `https://wa.me/${phone}?text=${encodeURIComponent(`${copy.itemMessage} ${item.name}.`)}`;
      return `<article class="service-card"><span class="service-index">${String(index + 1).padStart(2, "0")}</span><div class="service-copy"><span>${esc(item.category)}</span><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p></div><strong class="service-price">${esc(item.price)}</strong><a href="${itemUrl}" target="_blank" rel="noopener">${copy.interest} →</a></article>`;
    }).join("");

    const catalogSection = data.modules?.catalog ? `<section class="section" id="servicos"><div class="section-head"><span class="eyebrow">${copy.offers}</span><h2>${esc(data.catalogTitle)}</h2><p>${esc(data.catalogIntro)}</p></div><div class="services">${itemsHTML}</div></section>` : "";
    const aboutSection = data.modules?.about ? `<section class="about" id="sobre"><div class="about-grid"><div><span class="eyebrow">${copy.aboutEyebrow}</span><h2>${esc(data.aboutTitle)}</h2><p>${esc(data.aboutText)}</p></div><div class="about-points"><div class="point"><b>${copy.directTitle}</b><span>${copy.directText}</span></div><div class="point"><b>${copy.clearTitle}</b><span>${copy.clearText}</span></div><div class="point"><b>${copy.mobileTitle}</b><span>${copy.mobileText}</span></div></div></div></section>` : "";
    const gallerySection = data.modules?.gallery ? `<section class="gallery" id="galeria"><span class="eyebrow">${copy.galleryEyebrow}</span><h2>${copy.galleryTitle}</h2><div class="gallery-grid">${(galleryImages.length ? galleryImages : [0, 1, 2].map(index => placeholderSvg(primary, accent, index === 0 ? copy.yourWork : copy.realPhoto))).map((image, index) => `<img src="${image}" alt="${copy.photoAlt} ${index + 1}">`).join("")}</div></section>` : "";
    const testimonialsSection = data.modules?.testimonials && testimonials.length ? `<section class="section testimonials" id="depoimentos"><div class="section-head"><span class="eyebrow">${copy.testimonialEyebrow}</span><h2>${copy.testimonialTitle}</h2></div><div class="testimonial-grid">${testimonials.map(item => `<blockquote><p>“${esc(item.text)}”</p><footer><b>${esc(item.name)}</b><span>${esc(item.role)}</span></footer></blockquote>`).join("")}</div></section>` : "";
    const faqSection = data.modules?.faq && faq.length ? `<section class="section faq" id="faq"><div class="section-head"><span class="eyebrow">${copy.faqEyebrow}</span><h2>${copy.faqTitle}</h2></div><div class="faq-list">${faq.map(item => `<details><summary>${esc(item.question)}</summary><p>${esc(item.answer)}</p></details>`).join("")}</div></section>` : "";
    const formSection = formByType(data, copy);
    const mapSection = data.modules?.map && data.address ? `<section class="location" id="localizacao"><div><span class="eyebrow">${copy.location}</span><h2>${copy.locationTitle}</h2><p>${esc(data.address)}${data.hours && data.modules?.hours ? ` · ${esc(data.hours)}` : ""}</p></div><a class="outline-btn" href="${mapUrl}" target="_blank" rel="noopener">${copy.openMap} →</a></section>` : "";

    const sections = { catalog: catalogSection, about: aboutSection, gallery: gallerySection, testimonials: testimonialsSection, faq: faqSection, form: formSection, map: mapSection };
    const defaultOrder = ["catalog", "about", "gallery", "testimonials", "faq", "form", "map"];
    const requestedOrder = Array.isArray(data.sectionOrder) ? data.sectionOrder.filter((value, index, array) => defaultOrder.includes(value) && array.indexOf(value) === index) : [];
    const order = [...requestedOrder, ...defaultOrder.filter(value => !requestedOrder.includes(value))];
    const orderedSections = order.map(key => sections[key] || "").join("");

    const fontStack = {
      inter: 'Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif',
      manrope: 'Manrope,Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif',
      serif: 'Georgia,"Times New Roman",serif',
      rounded: '"Arial Rounded MT Bold",Nunito,Inter,Arial,sans-serif'
    }[font];
    const sectionPadding = spacing === "compact" ? "58px" : spacing === "spacious" ? "105px" : "78px";
    const buttonRadius = buttonStyle === "pill" ? "999px" : buttonStyle === "square" ? "4px" : `${Math.max(8, Math.min(radius, 18))}px`;
    const cardBorder = cardStyle === "bordered" ? "1px solid color-mix(in srgb,var(--text) 12%,transparent)" : "1px solid transparent";
    const cardShadow = cardStyle === "shadow" ? "0 20px 55px color-mix(in srgb,var(--primary) 16%,transparent)" : "none";
    const headerBackground = headerStyle === "dark" ? "var(--primary)" : headerStyle === "transparent" ? "color-mix(in srgb,var(--paper) 70%,transparent)" : "color-mix(in srgb,var(--paper) 94%,transparent)";
    const headerColor = headerStyle === "dark" ? "#fff" : "var(--text)";
    const headerButtonBackground = headerStyle === "dark" ? "var(--accent)" : "var(--primary)";
    const headerButtonColor = headerStyle === "dark" ? "var(--accent-text)" : "#fff";
    const bodyClass = `visual-${style} font-${font} spacing-${spacing} hero-${heroAlign} cards-${cardStyle} buttons-${buttonStyle} header-${headerStyle}`;

    return `<!doctype html>
<html lang="${copy.lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="${primary}"><meta name="description" content="${esc(data.description)}">
<title>${esc(data.name)} — ${esc(data.tagline)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@500;600;700;800&family=Nunito:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{--primary:${primary};--accent:${accent};--accent-text:${accentText};--paper:${paper};--text:${text};--radius:${radius}px;--button-radius:${buttonRadius};--section-y:${sectionPadding};--card-border:${cardBorder};--card-shadow:${cardShadow}}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font-family:${fontStack};color:var(--text);background:var(--paper);-webkit-font-smoothing:antialiased;overflow-x:hidden}a{text-decoration:none;color:inherit}img{max-width:100%}button,input,select,textarea{font:inherit}.nav{height:70px;padding:0 17px;display:flex;align-items:center;justify-content:space-between;background:${headerBackground};color:${headerColor};backdrop-filter:blur(16px);position:sticky;top:0;z-index:20;border-bottom:1px solid color-mix(in srgb,currentColor 10%,transparent)}.brand{display:flex;align-items:center;gap:10px;font-weight:850;letter-spacing:-.03em;min-width:0}.brand>span:last-child{max-width:150px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.brand img,.brand-initial{width:40px;height:40px;border-radius:calc(var(--radius) * .55);object-fit:contain}.brand-initial{display:grid;place-items:center;background:var(--primary);color:var(--accent)}.nav-links{display:none}.mini-btn{background:${headerButtonBackground};color:${headerButtonColor};padding:11px 14px;border-radius:var(--button-radius);font-size:12px;font-weight:800;white-space:nowrap}.hero{min-height:620px;padding:72px 18px 44px;display:flex;flex-direction:column;justify-content:flex-end;background:linear-gradient(145deg,var(--primary),color-mix(in srgb,var(--primary) 72%,#fff));color:#fff;position:relative;overflow:hidden}.hero.has-image{background-image:linear-gradient(90deg,color-mix(in srgb,var(--primary) 91%,transparent),color-mix(in srgb,var(--primary) 42%,transparent)),var(--hero-image);background-size:cover;background-position:center}.hero:not(.has-image):after{content:"";position:absolute;width:380px;height:380px;border-radius:50%;background:var(--accent);right:-170px;top:25px;opacity:.25}.hero>*{position:relative;z-index:2}.hero-center{text-align:center;align-items:center}.hero-center .hero-actions,.hero-center .meta{justify-content:center}.eyebrow{font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:11px;font-weight:850;letter-spacing:.15em;text-transform:uppercase;color:color-mix(in srgb,var(--accent) 84%,#fff)}.hero h1{font-size:clamp(44px,13vw,80px);line-height:.94;letter-spacing:-.065em;margin:15px 0 18px;max-width:900px}.visual-elegant .hero h1{letter-spacing:-.045em}.visual-bold .hero h1{text-transform:uppercase}.hero p{font-size:17px;line-height:1.55;color:#ffffffc7;max-width:680px}.hero-actions{display:grid;gap:9px;margin-top:25px}.hero-btn{min-height:52px;padding:0 18px;border-radius:var(--button-radius);background:var(--accent);color:var(--accent-text);display:flex;align-items:center;justify-content:center;font-family:Inter,sans-serif;font-weight:850}.hero-btn.alt{background:#ffffff12;color:#fff;border:1px solid #ffffff2e}.meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:23px}.meta span{font-family:Inter,sans-serif;font-size:11px;padding:8px 10px;border-radius:999px;background:#ffffff12;border:1px solid #ffffff20}.section,.gallery{padding:var(--section-y) 16px}.section-head{margin-bottom:28px}.section-head h2,.gallery h2,.location h2,.lead h2,.about h2{font-size:clamp(36px,10vw,56px);line-height:1;letter-spacing:-.055em;margin:10px 0}.section-head p,.about p,.location p,.lead p{color:color-mix(in srgb,var(--text) 62%,transparent);line-height:1.65}.services{display:grid;gap:13px}.service-card{background:color-mix(in srgb,var(--paper) 45%,#fff);border-radius:var(--radius);padding:18px;border:var(--card-border);display:grid;grid-template-columns:38px 1fr auto;gap:12px;align-items:start;box-shadow:var(--card-shadow)}.cards-flat .service-card{background:transparent;padding-left:0;padding-right:0;border-width:0 0 1px;border-radius:0}.service-index{font:850 11px Inter,sans-serif;color:color-mix(in srgb,var(--text) 45%,transparent)}.service-copy span{font:850 10px Inter,sans-serif;color:color-mix(in srgb,var(--primary) 68%,var(--accent));text-transform:uppercase;letter-spacing:.1em}.service-copy h3{font-size:17px;margin:7px 0 5px}.service-copy p{font-size:13px;color:color-mix(in srgb,var(--text) 62%,transparent);line-height:1.45;margin:0}.service-price{font-size:13px;font-weight:850;white-space:nowrap}.service-card>a{grid-column:2/4;margin-top:8px;font:850 12px Inter,sans-serif;color:color-mix(in srgb,var(--primary) 72%,var(--accent))}.about{padding:var(--section-y) 18px;background:color-mix(in srgb,var(--paper) 45%,#fff)}.about-grid{display:grid;gap:26px}.about-points{display:grid;gap:10px}.point{padding:16px;border-radius:calc(var(--radius) * .78);background:var(--paper);border:var(--card-border);box-shadow:var(--card-shadow)}.point b{display:block;font-size:14px}.point span{color:color-mix(in srgb,var(--text) 62%,transparent);font-size:12px;line-height:1.45}.gallery-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}.gallery-grid img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:calc(var(--radius) * .82);background:#ddd}.gallery-grid img:nth-child(3n){grid-column:1/3;aspect-ratio:16/10}.testimonial-grid{display:grid;gap:12px}.testimonial-grid blockquote{margin:0;padding:22px;border-radius:var(--radius);background:color-mix(in srgb,var(--paper) 45%,#fff);border:var(--card-border);box-shadow:var(--card-shadow)}.testimonial-grid blockquote p{font-size:16px;line-height:1.6;margin:0 0 20px}.testimonial-grid footer{display:grid;gap:3px}.testimonial-grid footer b{font-size:13px}.testimonial-grid footer span{font-size:11px;color:color-mix(in srgb,var(--text) 58%,transparent)}.faq-list{display:grid;gap:10px;max-width:920px}.faq details{background:color-mix(in srgb,var(--paper) 45%,#fff);border:var(--card-border);border-radius:calc(var(--radius) * .72);box-shadow:var(--card-shadow);padding:0 18px}.faq summary{cursor:pointer;list-style:none;padding:18px 0;font-weight:800}.faq summary::-webkit-details-marker{display:none}.faq summary:after{content:"+";float:right;color:var(--accent)}.faq details[open] summary:after{content:"−"}.faq details p{margin:0;padding:0 0 18px;color:color-mix(in srgb,var(--text) 62%,transparent);line-height:1.6}.lead{padding:var(--section-y) 16px;background:var(--primary);color:#fff}.lead p{color:#ffffffb8}.lead form{display:grid;gap:10px;margin-top:25px}.lead input,.lead select,.lead textarea{width:100%;min-height:51px;border:1px solid #ffffff25;border-radius:var(--button-radius);background:#ffffff10;color:#fff;padding:13px;outline:0}.lead input::placeholder,.lead textarea::placeholder{color:#ffffffa8}.lead option{color:#111}.lead textarea{min-height:98px;resize:vertical}.lead button{min-height:53px;border:0;border-radius:var(--button-radius);background:var(--accent);color:var(--accent-text);font-weight:850;cursor:pointer}.location{padding:calc(var(--section-y) - 16px) 18px;background:color-mix(in srgb,var(--paper) 45%,#fff)}.outline-btn{display:inline-flex;min-height:49px;padding:0 17px;border:1px solid color-mix(in srgb,var(--text) 22%,transparent);border-radius:var(--button-radius);align-items:center;font-family:Inter,sans-serif;font-weight:800;margin-top:12px}.footer{padding:40px 18px 105px;background:#0b1220;color:#fff}.footer-brand{font-weight:900;font-size:24px}.footer p{color:#ffffff9e;font-size:12px;line-height:1.65}.legal{font-size:11px!important;color:#ffffff7d!important;max-width:760px}.floating{position:fixed;left:12px;right:12px;bottom:12px;z-index:30;min-height:56px;border-radius:var(--button-radius);background:#20bd69;color:#fff;display:flex;align-items:center;justify-content:center;font:850 14px Inter,sans-serif;box-shadow:0 12px 35px rgba(6,26,18,.28)}
@media(min-width:760px){.nav{padding:0 5vw}.brand>span:last-child{max-width:260px}.nav-links{display:flex;gap:21px;font:700 13px Inter,sans-serif}.hero{padding:110px 7vw 82px}.hero-actions{display:flex}.hero-btn{padding:0 25px}.section,.gallery{padding:var(--section-y) 7vw}.services{grid-template-columns:1fr 1fr}.about{padding:var(--section-y) 7vw}.about-grid{grid-template-columns:1.1fr .9fr;gap:72px}.testimonial-grid{grid-template-columns:repeat(3,1fr)}.lead{padding:var(--section-y) 7vw;display:grid;grid-template-columns:1fr 1fr;gap:68px}.location{padding:calc(var(--section-y) - 16px) 7vw;display:flex;justify-content:space-between;align-items:center}.footer{padding:58px 7vw}.floating{left:auto;right:22px;width:280px}.gallery-grid{grid-template-columns:repeat(3,1fr)}.gallery-grid img:nth-child(3n){grid-column:auto;aspect-ratio:4/5}}
</style>
</head>
<body class="${bodyClass}">
<header class="nav"><a class="brand" href="#">${logo}<span>${esc(data.name)}</span></a><nav class="nav-links">${data.modules?.catalog ? `<a href="#servicos">${copy.services}</a>` : ""}${data.modules?.gallery ? `<a href="#galeria">${copy.gallery}</a>` : ""}${data.modules?.testimonials && testimonials.length ? `<a href="#depoimentos">${copy.testimonials}</a>` : ""}${data.modules?.faq && faq.length ? `<a href="#faq">${copy.faq}</a>` : ""}${data.modules?.about ? `<a href="#sobre">${copy.about}</a>` : ""}${data.modules?.form ? `<a href="#contato">${copy.contact}</a>` : `<a href="${whatsapp}" target="_blank" rel="noopener">${copy.contact}</a>`}</nav><a class="mini-btn" href="${whatsapp}" target="_blank" rel="noopener">${esc(data.cta)}</a></header>
<main>
<section class="hero${heroImage ? " has-image" : ""}${heroAlign === "center" ? " hero-center" : ""}"${heroStyle}><span class="eyebrow">${esc(typeLabel)}</span><h1>${esc(data.tagline)}</h1><p>${esc(data.description)}</p><div class="hero-actions"><a class="hero-btn" href="${whatsapp}" target="_blank" rel="noopener">${esc(data.cta)}</a>${data.modules?.catalog ? `<a class="hero-btn alt" href="#servicos">${copy.viewOptions}</a>` : ""}</div><div class="meta">${data.address ? `<span>📍 ${esc(data.address)}</span>` : ""}${data.hours && data.modules?.hours ? `<span>● ${esc(data.hours)}</span>` : ""}${data.instagram ? `<span>${esc(data.instagram)}</span>` : ""}</div></section>
${orderedSections}
</main>
<footer class="footer"><div class="footer-brand">${esc(data.name)}</div><p>${esc(data.whatsappDisplay || data.whatsapp)} · ${esc(data.instagram)} · ${esc(data.email)}</p>${legalNote(data, copy)}<p>© ${new Date().getFullYear()} ${esc(data.name)}. ${copy.rights}</p></footer>
<a class="floating" href="${whatsapp}" target="_blank" rel="noopener">${esc(data.cta)} ${copy.whatsappSuffix}</a>
<script>
function sendLead(event){event.preventDefault();const form=new FormData(event.target);const lines=[...form.entries()].filter(entry=>entry[1]).map(entry=>entry[0]+": "+entry[1]);window.open("https://wa.me/${phone}?text="+encodeURIComponent(${JSON.stringify(copy.leadIntro + "\n\n")}+lines.join("\\n")),"_blank","noopener")}
<\/script>
</body></html>`;
  }

  return { build };
})();
