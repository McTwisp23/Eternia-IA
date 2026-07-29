(() => {
  "use strict";

  const TEMPLATES = window.ETERNIA_TEMPLATES;
  const PALETTES = window.ETERNIA_PALETTES;
  const PROJECT_KEY = "eternia-builder-project-v1";
  const LANGUAGE_KEY = "eternia-language";

  const ui = {
    pt:{
      "actions.restart":"Recomeçar","actions.download":"Baixar site","actions.addItem":"+ Adicionar item","actions.addPhotos":"Adicionar fotos","actions.generateQr":"Gerar QR Code","actions.downloadHtml":"Baixar site pronto (.html)","actions.saveProject":"Salvar projeto (.json)","actions.importProject":"Importar projeto","actions.back":"Voltar","actions.continue":"Continuar","actions.finish":"Baixar site","actions.close":"Fechar",
      "step1.label":"Etapa 1 de 6","step1.title":"Qual é o seu negócio?","step1.text":"Escolha o modelo mais próximo. Você poderá alterar todo o conteúdo depois.",
      "step2.label":"Etapa 2 de 6","step2.title":"Identidade da marca.","step2.text":"Defina nome, mensagem, cores e imagens. A prévia muda automaticamente.",
      "step3.label":"Etapa 3 de 6","step3.title":"Contato e localização.","step3.text":"Essas informações conectam o visitante diretamente ao negócio.",
      "step4.label":"Etapa 4 de 6","step4.title":"Produtos ou serviços.","step4.text":"Cadastre opções claras para o visitante decidir rapidamente.",
      "step5.label":"Etapa 5 de 6","step5.title":"Seções e imagens.","step5.text":"Escolha o que aparece no site e adicione fotos reais do negócio.",
      "step6.label":"Etapa 6 de 6","step6.title":"Revise e gere o site.","step6.text":"O resultado será um único arquivo HTML com textos, cores e imagens configurados.",
      "fields.objectiveTitle":"Objetivo principal","fields.objective":"O que o visitante deve fazer?","fields.siteLanguage":"Idioma do site gerado","identity.main":"Informações principais","fields.companyName":"Nome da empresa","fields.tagline":"Frase principal","fields.description":"Descrição","fields.logo":"Logotipo","fields.heroImage":"Imagem principal","hints.logo":"PNG, JPG, WebP ou SVG. Prefira fundo transparente.","hints.hero":"Opcional. Será comprimida para deixar o site mais leve.","identity.colors":"Cores e estilo","fields.primaryColor":"Cor principal","fields.accentColor":"Cor de destaque","fields.visualStyle":"Estilo visual","fields.whatsapp":"WhatsApp com país e DDD","hints.whatsapp":"Exemplo brasileiro: 5545999999999.","fields.email":"E-mail","fields.address":"Endereço ou cidade","fields.hours":"Horários","fields.cta":"Texto do botão principal","catalog.texts":"Textos da seção","fields.catalogTitle":"Título","fields.catalogIntro":"Introdução","sections.title":"Seções do site","about.title":"Texto institucional","fields.aboutTitle":"Título","fields.aboutText":"Sobre a empresa","gallery.title":"Galeria","gallery.help":"Adicione até 6 fotos. Elas serão comprimidas no navegador.","checklist.title":"Checklist","domain.title":"Endereço futuro do site","fields.domain":"Link ou domínio","domain.help":"Usado apenas para gerar o QR Code.","domain.qrHint":"Salve a imagem depois que o domínio estiver publicado.","export.title":"Arquivos do projeto","export.notice":"O HTML funciona como site estático e pode ser publicado no GitHub Pages, Netlify ou Cloudflare Pages. Login, pagamentos, agenda em tempo real e banco de dados exigem backend.","preview.mobile":"Prévia mobile",
      "placeholders.companyName":"Nome do negócio","placeholders.tagline":"Uma frase curta e forte","placeholders.description":"Explique o principal benefício","placeholders.address":"Rua, número, cidade","placeholders.hours":"Seg a sáb, 9h às 19h","placeholders.cta":"Falar no WhatsApp",
      "item.item":"Item","item.name":"Nome","item.description":"Descrição","item.price":"Preço ou condição","item.category":"Categoria","item.remove":"Remover item","item.newName":"Novo item","item.newDescription":"Descrição curta.","item.newPrice":"R$ 0,00","item.newCategory":"Categoria",
      "modules.catalogTitle":"Produtos ou serviços","modules.catalogText":"Exibe os itens cadastrados.","modules.aboutTitle":"Sobre a empresa","modules.aboutText":"Apresenta história e diferenciais.","modules.galleryTitle":"Galeria","modules.galleryText":"Exibe fotos do negócio ou portfólio.","modules.formTitle":"Formulário inicial","modules.formText":"Coleta dados e abre o WhatsApp.","modules.mapTitle":"Mapa e endereço","modules.mapText":"Cria um botão para abrir o mapa.","modules.hoursTitle":"Horários","modules.hoursText":"Exibe dias e horários de atendimento.",
      "style.clean":"Clean e moderno","style.bold":"Forte e comercial","style.elegant":"Elegante e editorial",
      "objective.contacts":"Receber contatos","objective.orders":"Receber pedidos","objective.bookings":"Receber agendamentos","objective.quotes":"Receber orçamentos","objective.companies":"Captar empresas interessadas",
      "check.name":"Nome do negócio","check.nameHelp":"Defina como a marca aparecerá.","check.whatsapp":"WhatsApp","check.whatsappHelp":"Informe país, DDD e número.","check.items":"Produtos ou serviços","check.itemsHelp":"Cadastre ao menos uma opção.","check.tagline":"Frase principal","check.taglineHelp":"Use uma mensagem clara e curta.","check.location":"Localização","check.locationHelp":"Necessária quando o módulo de mapa estiver ativo.","check.images":"Imagens","check.imagesHelp":"Opcional, mas melhora a apresentação.",
      "empty.gallery":"Nenhuma foto adicionada.","toast.template":"Modelo aplicado","toast.saved":"Projeto salvo","toast.downloaded":"Site baixado","toast.invalid":"Arquivo inválido","toast.qrUrl":"Informe um link começando com http","toast.imageLimit":"Adicione no máximo 6 fotos","toast.imageSize":"Use uma imagem menor que 8 MB","toast.keepItem":"Mantenha pelo menos um item","toast.contentLanguage":"Conteúdo do modelo atualizado para o idioma escolhido","toast.storage":"O projeto ficou grande demais para salvar automaticamente. Exporte o JSON para não perder o trabalho.","confirm.reset":"Apagar o projeto atual e recomeçar?"
    },
    en:{
      "actions.restart":"Restart","actions.download":"Download site","actions.addItem":"+ Add item","actions.addPhotos":"Add photos","actions.generateQr":"Generate QR Code","actions.downloadHtml":"Download finished site (.html)","actions.saveProject":"Save project (.json)","actions.importProject":"Import project","actions.back":"Back","actions.continue":"Continue","actions.finish":"Download site","actions.close":"Close",
      "step1.label":"Step 1 of 6","step1.title":"What is your business?","step1.text":"Choose the closest template. You can edit all content afterwards.",
      "step2.label":"Step 2 of 6","step2.title":"Brand identity.","step2.text":"Set the name, message, colors and images. The preview updates automatically.",
      "step3.label":"Step 3 of 6","step3.title":"Contact and location.","step3.text":"This information connects visitors directly to the business.",
      "step4.label":"Step 4 of 6","step4.title":"Products or services.","step4.text":"Add clear options so visitors can decide quickly.",
      "step5.label":"Step 5 of 6","step5.title":"Sections and images.","step5.text":"Choose what appears on the site and add real business photos.",
      "step6.label":"Step 6 of 6","step6.title":"Review and generate the site.","step6.text":"The result is one HTML file with your configured text, colors and images.",
      "fields.objectiveTitle":"Main objective","fields.objective":"What should the visitor do?","fields.siteLanguage":"Generated site language","identity.main":"Main information","fields.companyName":"Company name","fields.tagline":"Main headline","fields.description":"Description","fields.logo":"Logo","fields.heroImage":"Main image","hints.logo":"PNG, JPG, WebP or SVG. A transparent background is recommended.","hints.hero":"Optional. It will be compressed to keep the website light.","identity.colors":"Colors and style","fields.primaryColor":"Primary color","fields.accentColor":"Accent color","fields.visualStyle":"Visual style","fields.whatsapp":"WhatsApp with country and area code","hints.whatsapp":"Brazilian example: 5545999999999.","fields.email":"Email","fields.address":"Address or city","fields.hours":"Opening hours","fields.cta":"Main button text","catalog.texts":"Section text","fields.catalogTitle":"Title","fields.catalogIntro":"Introduction","sections.title":"Website sections","about.title":"Company text","fields.aboutTitle":"Title","fields.aboutText":"About the company","gallery.title":"Gallery","gallery.help":"Add up to 6 photos. They will be compressed in the browser.","checklist.title":"Checklist","domain.title":"Future website address","fields.domain":"Link or domain","domain.help":"Only used to generate the QR Code.","domain.qrHint":"Save the image after the domain is published.","export.title":"Project files","export.notice":"The HTML works as a static website and can be published on GitHub Pages, Netlify or Cloudflare Pages. Login, payments, live booking and databases require a backend.","preview.mobile":"Mobile preview",
      "placeholders.companyName":"Business name","placeholders.tagline":"A short, strong headline","placeholders.description":"Explain the main benefit","placeholders.address":"Street, number, city","placeholders.hours":"Mon to Sat, 9 am to 7 pm","placeholders.cta":"Chat on WhatsApp",
      "item.item":"Item","item.name":"Name","item.description":"Description","item.price":"Price or condition","item.category":"Category","item.remove":"Remove item","item.newName":"New item","item.newDescription":"Short description.","item.newPrice":"R$ 0.00","item.newCategory":"Category",
      "modules.catalogTitle":"Products or services","modules.catalogText":"Shows the registered items.","modules.aboutTitle":"About the company","modules.aboutText":"Presents the story and strengths.","modules.galleryTitle":"Gallery","modules.galleryText":"Shows business or portfolio photos.","modules.formTitle":"Initial form","modules.formText":"Collects data and opens WhatsApp.","modules.mapTitle":"Map and address","modules.mapText":"Creates a button to open the map.","modules.hoursTitle":"Opening hours","modules.hoursText":"Shows service days and hours.",
      "style.clean":"Clean and modern","style.bold":"Bold and commercial","style.elegant":"Elegant and editorial",
      "objective.contacts":"Receive inquiries","objective.orders":"Receive orders","objective.bookings":"Receive bookings","objective.quotes":"Receive quote requests","objective.companies":"Attract interested companies",
      "check.name":"Business name","check.nameHelp":"Set how the brand will appear.","check.whatsapp":"WhatsApp","check.whatsappHelp":"Enter country, area code and number.","check.items":"Products or services","check.itemsHelp":"Add at least one option.","check.tagline":"Main headline","check.taglineHelp":"Use a clear and concise message.","check.location":"Location","check.locationHelp":"Required when the map section is enabled.","check.images":"Images","check.imagesHelp":"Optional, but improves the presentation.",
      "empty.gallery":"No photos added.","toast.template":"Template applied","toast.saved":"Project saved","toast.downloaded":"Website downloaded","toast.invalid":"Invalid file","toast.qrUrl":"Enter a link beginning with http","toast.imageLimit":"Add no more than 6 photos","toast.imageSize":"Use an image smaller than 8 MB","toast.keepItem":"Keep at least one item","toast.contentLanguage":"Template content updated to the selected language","toast.storage":"The project is too large for automatic saving. Export the JSON so you do not lose your work.","confirm.reset":"Delete the current project and restart?"
    },
    es:{
      "actions.restart":"Reiniciar","actions.download":"Descargar sitio","actions.addItem":"+ Añadir elemento","actions.addPhotos":"Añadir fotos","actions.generateQr":"Generar QR Code","actions.downloadHtml":"Descargar sitio listo (.html)","actions.saveProject":"Guardar proyecto (.json)","actions.importProject":"Importar proyecto","actions.back":"Volver","actions.continue":"Continuar","actions.finish":"Descargar sitio","actions.close":"Cerrar",
      "step1.label":"Paso 1 de 6","step1.title":"¿Cuál es tu negocio?","step1.text":"Elige el modelo más cercano. Podrás editar todo el contenido después.",
      "step2.label":"Paso 2 de 6","step2.title":"Identidad de marca.","step2.text":"Define nombre, mensaje, colores e imágenes. La vista previa cambia automáticamente.",
      "step3.label":"Paso 3 de 6","step3.title":"Contacto y ubicación.","step3.text":"Esta información conecta al visitante directamente con el negocio.",
      "step4.label":"Paso 4 de 6","step4.title":"Productos o servicios.","step4.text":"Registra opciones claras para que el visitante decida rápidamente.",
      "step5.label":"Paso 5 de 6","step5.title":"Secciones e imágenes.","step5.text":"Elige qué aparece en el sitio y añade fotos reales del negocio.",
      "step6.label":"Paso 6 de 6","step6.title":"Revisa y genera el sitio.","step6.text":"El resultado será un único archivo HTML con textos, colores e imágenes configurados.",
      "fields.objectiveTitle":"Objetivo principal","fields.objective":"¿Qué debe hacer el visitante?","fields.siteLanguage":"Idioma del sitio generado","identity.main":"Información principal","fields.companyName":"Nombre de la empresa","fields.tagline":"Frase principal","fields.description":"Descripción","fields.logo":"Logotipo","fields.heroImage":"Imagen principal","hints.logo":"PNG, JPG, WebP o SVG. Se recomienda fondo transparente.","hints.hero":"Opcional. Se comprimirá para mantener el sitio ligero.","identity.colors":"Colores y estilo","fields.primaryColor":"Color principal","fields.accentColor":"Color destacado","fields.visualStyle":"Estilo visual","fields.whatsapp":"WhatsApp con país y código de área","hints.whatsapp":"Ejemplo brasileño: 5545999999999.","fields.email":"E-mail","fields.address":"Dirección o ciudad","fields.hours":"Horarios","fields.cta":"Texto del botón principal","catalog.texts":"Textos de la sección","fields.catalogTitle":"Título","fields.catalogIntro":"Introducción","sections.title":"Secciones del sitio","about.title":"Texto institucional","fields.aboutTitle":"Título","fields.aboutText":"Sobre la empresa","gallery.title":"Galería","gallery.help":"Añade hasta 6 fotos. Se comprimirán en el navegador.","checklist.title":"Lista de verificación","domain.title":"Dirección futura del sitio","fields.domain":"Enlace o dominio","domain.help":"Usado solo para generar el QR Code.","domain.qrHint":"Guarda la imagen después de publicar el dominio.","export.title":"Archivos del proyecto","export.notice":"El HTML funciona como sitio estático y puede publicarse en GitHub Pages, Netlify o Cloudflare Pages. Login, pagos, agenda en tiempo real y base de datos requieren backend.","preview.mobile":"Vista previa móvil",
      "placeholders.companyName":"Nombre del negocio","placeholders.tagline":"Una frase corta y fuerte","placeholders.description":"Explica el principal beneficio","placeholders.address":"Calle, número, ciudad","placeholders.hours":"Lun a sáb, 9h a 19h","placeholders.cta":"Hablar por WhatsApp",
      "item.item":"Elemento","item.name":"Nombre","item.description":"Descripción","item.price":"Precio o condición","item.category":"Categoría","item.remove":"Eliminar elemento","item.newName":"Nuevo elemento","item.newDescription":"Descripción corta.","item.newPrice":"R$ 0,00","item.newCategory":"Categoría",
      "modules.catalogTitle":"Productos o servicios","modules.catalogText":"Muestra los elementos registrados.","modules.aboutTitle":"Sobre la empresa","modules.aboutText":"Presenta historia y diferenciales.","modules.galleryTitle":"Galería","modules.galleryText":"Muestra fotos del negocio o portafolio.","modules.formTitle":"Formulario inicial","modules.formText":"Recopila datos y abre WhatsApp.","modules.mapTitle":"Mapa y dirección","modules.mapText":"Crea un botón para abrir el mapa.","modules.hoursTitle":"Horarios","modules.hoursText":"Muestra días y horarios de atención.",
      "style.clean":"Limpio y moderno","style.bold":"Fuerte y comercial","style.elegant":"Elegante y editorial",
      "objective.contacts":"Recibir contactos","objective.orders":"Recibir pedidos","objective.bookings":"Recibir reservas","objective.quotes":"Recibir presupuestos","objective.companies":"Captar empresas interesadas",
      "check.name":"Nombre del negocio","check.nameHelp":"Define cómo aparecerá la marca.","check.whatsapp":"WhatsApp","check.whatsappHelp":"Informa país, código de área y número.","check.items":"Productos o servicios","check.itemsHelp":"Registra al menos una opción.","check.tagline":"Frase principal","check.taglineHelp":"Usa un mensaje claro y breve.","check.location":"Ubicación","check.locationHelp":"Necesaria cuando la sección de mapa está activa.","check.images":"Imágenes","check.imagesHelp":"Opcional, pero mejora la presentación.",
      "empty.gallery":"Ninguna foto añadida.","toast.template":"Modelo aplicado","toast.saved":"Proyecto guardado","toast.downloaded":"Sitio descargado","toast.invalid":"Archivo inválido","toast.qrUrl":"Informa un enlace que comience con http","toast.imageLimit":"Añade como máximo 6 fotos","toast.imageSize":"Usa una imagen menor de 8 MB","toast.keepItem":"Mantén al menos un elemento","toast.contentLanguage":"Contenido del modelo actualizado al idioma elegido","toast.storage":"El proyecto es demasiado grande para guardarse automáticamente. Exporta el JSON para no perder el trabajo.","confirm.reset":"¿Borrar el proyecto actual y reiniciar?"
    }
  };

  Object.assign(ui.pt,{
    "ai.open":"Assistente IA","ai.title":"Assistente de criação","ai.checking":"Verificando conexão...","ai.online":"IA conectada","ai.demo":"Modo demonstração local","ai.promptMinimal":"Deixe mais minimalista","ai.promptCopy":"Melhore os textos","ai.promptPremium":"Deixe mais sofisticado","ai.promptFaq":"Crie perguntas frequentes","ai.placeholder":"Ex.: deixe o site mais elegante, com fundo escuro e botões arredondados","ai.help":"Descreva alterações de design, textos, seções ou ordem.","ai.send":"Aplicar","ai.welcome":"Descreva como você quer o site. Posso alterar visual, textos, seções, produtos, depoimentos e perguntas frequentes.","ai.applied":"Alterações aplicadas","ai.error":"Não foi possível aplicar a alteração.","ai.demoNote":"A demonstração entende comandos comuns. Configure a chave no servidor para usar IA completa.",
    "design.advanced":"Personalização avançada","design.aiHint":"A IA também pode alterar estas opções.","design.font":"Fonte","design.spacing":"Espaçamento","design.heroAlign":"Alinhamento do destaque","design.cards":"Estilo dos cards","design.buttons":"Estilo dos botões","design.header":"Cabeçalho","design.radius":"Arredondamento",
    "modules.testimonialsTitle":"Depoimentos","modules.testimonialsText":"Exibe comentários editáveis de clientes.","modules.faqTitle":"Perguntas frequentes","modules.faqText":"Responde às dúvidas principais.",
    "content.testimonials":"Depoimentos","content.testimonialsHelp":"Conteúdo editável criado manualmente ou pela IA.","content.faq":"Perguntas frequentes","content.faqHelp":"Respostas rápidas para reduzir dúvidas antes do contato.","actions.addTestimonial":"Adicionar","actions.addFaq":"Adicionar","fields.person":"Nome","fields.role":"Identificação","fields.testimonial":"Comentário","fields.question":"Pergunta","fields.answer":"Resposta","empty.testimonials":"Nenhum depoimento adicionado.","empty.faq":"Nenhuma pergunta adicionada.",
    "toast.undo":"Alteração desfeita","toast.redo":"Alteração refeita","toast.nothingUndo":"Nada para desfazer","toast.nothingRedo":"Nada para refazer",
    "preview.open":"Prévia","preview.live":"Prévia ao vivo","preview.ready":"Todas as alterações aparecem aqui","preview.updated":"Prévia atualizada agora","preview.before":"Antes","preview.after":"Depois","preview.viewChanges":"Ver alterações","preview.comparingBefore":"Visualizando a versão anterior","preview.comparingAfter":"Visualizando a versão atual","toast.previewUpdated":"Prévia atualizada"
  });
  Object.assign(ui.en,{
    "ai.open":"AI Assistant","ai.title":"Creation assistant","ai.checking":"Checking connection...","ai.online":"AI connected","ai.demo":"Local demo mode","ai.promptMinimal":"Make it more minimal","ai.promptCopy":"Improve the copy","ai.promptPremium":"Make it more sophisticated","ai.promptFaq":"Create frequently asked questions","ai.placeholder":"Example: make the website more elegant, with a dark background and rounded buttons","ai.help":"Describe design, copy, section or ordering changes.","ai.send":"Apply","ai.welcome":"Describe how you want the website. I can change the visual style, copy, sections, products, testimonials and FAQs.","ai.applied":"Changes applied","ai.error":"The change could not be applied.","ai.demoNote":"The demo understands common commands. Configure the server key to use full AI.",
    "design.advanced":"Advanced customization","design.aiHint":"The AI can also change these options.","design.font":"Font","design.spacing":"Spacing","design.heroAlign":"Hero alignment","design.cards":"Card style","design.buttons":"Button style","design.header":"Header","design.radius":"Corner radius",
    "modules.testimonialsTitle":"Testimonials","modules.testimonialsText":"Shows editable customer comments.","modules.faqTitle":"Frequently asked questions","modules.faqText":"Answers the main questions.",
    "content.testimonials":"Testimonials","content.testimonialsHelp":"Editable content created manually or by AI.","content.faq":"Frequently asked questions","content.faqHelp":"Quick answers that reduce questions before contact.","actions.addTestimonial":"Add","actions.addFaq":"Add","fields.person":"Name","fields.role":"Identification","fields.testimonial":"Comment","fields.question":"Question","fields.answer":"Answer","empty.testimonials":"No testimonials added.","empty.faq":"No questions added.",
    "toast.undo":"Change undone","toast.redo":"Change redone","toast.nothingUndo":"Nothing to undo","toast.nothingRedo":"Nothing to redo",
    "preview.open":"Preview","preview.live":"Live preview","preview.ready":"Every change appears here","preview.updated":"Preview updated now","preview.before":"Before","preview.after":"After","preview.viewChanges":"View changes","preview.comparingBefore":"Viewing the previous version","preview.comparingAfter":"Viewing the current version","toast.previewUpdated":"Preview updated"
  });
  Object.assign(ui.es,{
    "ai.open":"Asistente IA","ai.title":"Asistente de creación","ai.checking":"Comprobando conexión...","ai.online":"IA conectada","ai.demo":"Modo demostración local","ai.promptMinimal":"Hazlo más minimalista","ai.promptCopy":"Mejora los textos","ai.promptPremium":"Hazlo más sofisticado","ai.promptFaq":"Crea preguntas frecuentes","ai.placeholder":"Ej.: haz el sitio más elegante, con fondo oscuro y botones redondeados","ai.help":"Describe cambios de diseño, textos, secciones u orden.","ai.send":"Aplicar","ai.welcome":"Describe cómo quieres el sitio. Puedo cambiar el visual, textos, secciones, productos, testimonios y preguntas frecuentes.","ai.applied":"Cambios aplicados","ai.error":"No fue posible aplicar el cambio.","ai.demoNote":"La demostración entiende comandos comunes. Configura la clave del servidor para usar la IA completa.",
    "design.advanced":"Personalización avanzada","design.aiHint":"La IA también puede cambiar estas opciones.","design.font":"Fuente","design.spacing":"Espaciado","design.heroAlign":"Alineación destacada","design.cards":"Estilo de tarjetas","design.buttons":"Estilo de botones","design.header":"Encabezado","design.radius":"Redondeo",
    "modules.testimonialsTitle":"Testimonios","modules.testimonialsText":"Muestra comentarios editables de clientes.","modules.faqTitle":"Preguntas frecuentes","modules.faqText":"Responde las dudas principales.",
    "content.testimonials":"Testimonios","content.testimonialsHelp":"Contenido editable creado manualmente o por IA.","content.faq":"Preguntas frecuentes","content.faqHelp":"Respuestas rápidas para reducir dudas antes del contacto.","actions.addTestimonial":"Añadir","actions.addFaq":"Añadir","fields.person":"Nombre","fields.role":"Identificación","fields.testimonial":"Comentario","fields.question":"Pregunta","fields.answer":"Respuesta","empty.testimonials":"No hay testimonios.","empty.faq":"No hay preguntas.",
    "toast.undo":"Cambio deshecho","toast.redo":"Cambio rehecho","toast.nothingUndo":"Nada que deshacer","toast.nothingRedo":"Nada que rehacer",
    "preview.open":"Vista previa","preview.live":"Vista previa en vivo","preview.ready":"Todos los cambios aparecen aquí","preview.updated":"Vista previa actualizada ahora","preview.before":"Antes","preview.after":"Después","preview.viewChanges":"Ver cambios","preview.comparingBefore":"Mostrando la versión anterior","preview.comparingAfter":"Mostrando la versión actual","toast.previewUpdated":"Vista previa actualizada"
  });

  let currentUiLanguage = localStorage.getItem(LANGUAGE_KEY) || "pt";
  if(!ui[currentUiLanguage]) currentUiLanguage = "pt";
  let step = 0;
  let saveTimer;
  let historyTimer;
  let aiConfigured = false;
  let aiBusy = false;
  let beforeAiHtml = "";
  let previewShowingBefore = false;
  let previewUpdateTimer;
  const history = [];
  let historyIndex = -1;

  const $ = id => document.getElementById(id);
  const clone = value => JSON.parse(JSON.stringify(value));
  const tr = key => ui[currentUiLanguage][key] ?? ui.pt[key] ?? key;
  const escapeHtml = value => String(value ?? "").replace(/[&<>]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[char]));
  const escapeAttr = value => escapeHtml(value).replace(/"/g,"&quot;");
  const slug = value => String(value || "site").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "site";
  const phoneDisplay = value => {const s=String(value||"").replace(/\D/g,"").replace(/^55/,"");return s.length>=10?`(${s.slice(0,2)}) ${s.slice(2,-4)}-${s.slice(-4)}`:value;};

  function templateContent(type, lang){
    const template = TEMPLATES[type] || TEMPLATES.geral;
    return clone(template.content[lang] || template.content.pt);
  }

  function makeDefaultState(){
    const content = templateContent("geral", currentUiLanguage);
    return {
      version:1,type:"geral",typeLabel:TEMPLATES.geral.label[currentUiLanguage],objective:content.objective,siteLanguage:currentUiLanguage,
      name:currentUiLanguage==="en"?"Your Company":currentUiLanguage==="es"?"Tu Empresa":"Sua Empresa",
      tagline:content.tagline,description:content.description,cta:content.cta,catalogTitle:content.catalogTitle,catalogIntro:content.catalogIntro,aboutTitle:content.aboutTitle,aboutText:content.aboutText,
      whatsapp:"5545999999999",whatsappDisplay:"(45) 99999-9999",instagram:"@suaempresa",email:"contato@suaempresa.com.br",address:"Toledo - PR",hours:"Seg a sáb, 9h às 19h",
      primary:"#101828",accent:"#155eef",paper:"#f6f8fb",text:"#101828",visualStyle:"clean",fontFamily:"inter",radius:18,sectionSpacing:"normal",heroAlign:"left",cardStyle:"bordered",buttonStyle:"rounded",headerStyle:"light",logoData:"",heroImageData:"",gallery:[],items:content.items,testimonials:[],faq:[],modules:clone(TEMPLATES.geral.modules),sectionOrder:["catalog","about","gallery","testimonials","faq","form","map"],publicUrl:""
    };
  }

  function normalizeState(raw){
    const base = makeDefaultState();
    const merged = {...base,...raw};
    merged.modules = {...base.modules,...(raw?.modules || {})};
    merged.items = Array.isArray(raw?.items) && raw.items.length ? raw.items : base.items;
    merged.gallery = Array.isArray(raw?.gallery) ? raw.gallery.slice(0,6) : [];
    merged.testimonials = Array.isArray(raw?.testimonials) ? raw.testimonials.slice(0,6) : [];
    merged.faq = Array.isArray(raw?.faq) ? raw.faq.slice(0,8) : [];
    const sections=["catalog","about","gallery","testimonials","faq","form","map"];
    const givenOrder=Array.isArray(raw?.sectionOrder)?raw.sectionOrder.filter((value,index,array)=>sections.includes(value)&&array.indexOf(value)===index):[];
    merged.sectionOrder=[...givenOrder,...sections.filter(value=>!givenOrder.includes(value))];
    merged.modules={...merged.modules,testimonials:Boolean(raw?.modules?.testimonials),faq:Boolean(raw?.modules?.faq)};
    if(!TEMPLATES[merged.type]) merged.type = "geral";
    if(!["pt","en","es"].includes(merged.siteLanguage)) merged.siteLanguage = "pt";
    if(!["inter","manrope","serif","rounded"].includes(merged.fontFamily)) merged.fontFamily="inter";
    if(!["compact","normal","spacious"].includes(merged.sectionSpacing)) merged.sectionSpacing="normal";
    if(!["left","center"].includes(merged.heroAlign)) merged.heroAlign="left";
    if(!["bordered","shadow","flat"].includes(merged.cardStyle)) merged.cardStyle="bordered";
    if(!["rounded","pill","square"].includes(merged.buttonStyle)) merged.buttonStyle="rounded";
    if(!["light","dark","transparent"].includes(merged.headerStyle)) merged.headerStyle="light";
    merged.radius=Math.max(0,Math.min(36,Number(merged.radius)||18));
    return merged;
  }

  function load(){
    try{return normalizeState(JSON.parse(localStorage.getItem(PROJECT_KEY) || "{}"));}
    catch(error){return makeDefaultState();}
  }

  let state = load();

  function snapshot(){return JSON.stringify(state);}
  function updateHistoryButtons(){if($("undoBtn")) $("undoBtn").disabled=historyIndex<=0;if($("redoBtn")) $("redoBtn").disabled=historyIndex>=history.length-1;}
  function pushHistory(force=false){
    const value=snapshot();
    if(!force && history[historyIndex]===value) return;
    history.splice(historyIndex+1);
    history.push(value);
    if(history.length>35) history.shift();
    historyIndex=history.length-1;
    updateHistoryButtons();
  }
  function scheduleHistory(){clearTimeout(historyTimer);historyTimer=setTimeout(()=>pushHistory(),650);}
  function restoreHistory(index,message){
    if(index<0||index>=history.length)return;
    historyIndex=index;state=normalizeState(JSON.parse(history[index]));beforeAiHtml="";previewShowingBefore=false;renderAll();save();updateHistoryButtons();toast(message);
  }
  function undo(){if(historyIndex<=0){toast(tr("toast.nothingUndo"));return;}restoreHistory(historyIndex-1,tr("toast.undo"));}
  function redo(){if(historyIndex>=history.length-1){toast(tr("toast.nothingRedo"));return;}restoreHistory(historyIndex+1,tr("toast.redo"));}

  function toast(message){
    const element = $("toast");
    element.textContent = message;
    element.classList.add("show");
    clearTimeout(element._timer);
    element._timer = setTimeout(()=>element.classList.remove("show"),2400);
  }

  function save(){
    try{localStorage.setItem(PROJECT_KEY,JSON.stringify(state));}
    catch(error){toast(tr("toast.storage"));}
  }

  function updateSoon(){
    previewShowingBefore=false;
    clearTimeout(saveTimer);
    saveTimer=setTimeout(()=>{save();renderPreview({highlight:true,statusKey:"preview.updated"});renderChecklist();scheduleHistory();},130);
  }

  function setState(key,value){state[key]=value;updateSoon();}

  function bind(id,key,event="input"){
    const element=$(id);
    element.value=state[key] ?? "";
    element.addEventListener(event,e=>setState(key,e.target.value));
  }

  function renderStaticTranslations(){
    document.documentElement.lang = currentUiLanguage === "pt" ? "pt-BR" : currentUiLanguage;
    document.querySelectorAll("[data-i18n]").forEach(element=>{element.textContent=tr(element.dataset.i18n);});
    document.querySelectorAll("[data-i18n-placeholder]").forEach(element=>{element.placeholder=tr(element.dataset.i18nPlaceholder);});
    document.querySelectorAll("[data-ui-lang]").forEach(button=>button.classList.toggle("active",button.dataset.uiLang===currentUiLanguage));
    renderBusiness();renderObjectiveOptions();renderStyleOptions();renderDesignOptions();renderItems();renderModules();renderGallery();renderTestimonials();renderFaq();renderChecklist();updateStepButtons();updatePreviewControls();
  }

  function renderBusiness(){
    $("businessGrid").innerHTML=Object.entries(TEMPLATES).map(([key,template])=>`<button type="button" class="business-card ${state.type===key?"active":""}" data-type="${key}"><span>${template.icon}</span><b>${escapeHtml(template.label[currentUiLanguage] || template.label.pt)}</b></button>`).join("");
    document.querySelectorAll(".business-card").forEach(button=>button.addEventListener("click",()=>applyTemplate(button.dataset.type)));
  }

  function objectiveValues(lang){
    const dictionary={
      pt:["Receber contatos","Receber pedidos","Receber agendamentos","Receber orçamentos","Captar empresas interessadas"],
      en:["Receive inquiries","Receive orders","Receive bookings","Receive quote requests","Attract interested companies"],
      es:["Recibir contactos","Recibir pedidos","Recibir reservas","Recibir presupuestos","Captar empresas interesadas"]
    };
    return dictionary[lang] || dictionary.pt;
  }

  function renderObjectiveOptions(){
    const select=$("objective");
    const values=objectiveValues(state.siteLanguage);
    if(!values.includes(state.objective)) values.unshift(state.objective);
    select.innerHTML=values.filter(Boolean).map(value=>`<option value="${escapeAttr(value)}">${escapeHtml(value)}</option>`).join("");
    select.value=state.objective;
  }

  function renderStyleOptions(){
    $("visualStyle").innerHTML=["clean","bold","elegant"].map(value=>`<option value="${value}">${tr(`style.${value}`)}</option>`).join("");
    $("visualStyle").value=state.visualStyle;
  }

  function renderDesignOptions(){
    const options={
      fontFamily:{inter:["Inter","Inter","Inter"],manrope:["Manrope","Manrope","Manrope"],serif:["Serifada","Serif","Serif"],rounded:["Arredondada","Rounded","Redondeada"]},
      sectionSpacing:{compact:["Compacto","Compact","Compacto"],normal:["Normal","Normal","Normal"],spacious:["Espaçoso","Spacious","Espacioso"]},
      heroAlign:{left:["Esquerda","Left","Izquierda"],center:["Centralizado","Centered","Centrado"]},
      cardStyle:{bordered:["Com borda","Bordered","Con borde"],shadow:["Com sombra","Shadow","Con sombra"],flat:["Plano","Flat","Plano"]},
      buttonStyle:{rounded:["Arredondado","Rounded","Redondeado"],pill:["Pílula","Pill","Píldora"],square:["Reto","Square","Recto"]},
      headerStyle:{light:["Claro","Light","Claro"],dark:["Escuro","Dark","Oscuro"],transparent:["Transparente","Transparent","Transparente"]}
    };
    const languageIndex=currentUiLanguage==="pt"?0:currentUiLanguage==="en"?1:2;
    Object.entries(options).forEach(([id,values])=>{
      const element=$(id);if(!element)return;
      element.innerHTML=Object.entries(values).map(([value,labels])=>`<option value="${value}">${labels[languageIndex]}</option>`).join("");
      element.value=state[id];
    });
    if($("radius")){ $("radius").value=state.radius;$("radiusValue").textContent=`${state.radius}px`; }
  }

  function applyTemplate(type,quiet=false){
    previewShowingBefore=false;
    const template=TEMPLATES[type] || TEMPLATES.geral;
    const content=templateContent(type,state.siteLanguage);
    state={...state,type,typeLabel:template.label[state.siteLanguage] || template.label.pt,objective:content.objective,tagline:content.tagline,description:content.description,cta:content.cta,catalogTitle:content.catalogTitle,catalogIntro:content.catalogIntro,aboutTitle:content.aboutTitle,aboutText:content.aboutText,items:content.items,modules:{...clone(template.modules),testimonials:state.modules?.testimonials||false,faq:state.modules?.faq||false}};
    fillInputs();renderBusiness();renderObjectiveOptions();renderItems();renderModules();renderPreview();renderChecklist();save();
    if(!quiet) toast(tr("toast.template"));
  }

  function renderPalettes(){
    $("paletteGrid").innerHTML=PALETTES.map((palette,index)=>`<button type="button" title="${escapeAttr(palette.name)}" class="palette ${state.primary===palette.primary&&state.accent===palette.accent?"active":""}" data-palette="${index}"><i style="background:${palette.primary}"></i><i style="background:${palette.accent}"></i><i style="background:${palette.paper}"></i></button>`).join("");
    document.querySelectorAll("[data-palette]").forEach(button=>button.addEventListener("click",()=>{
      const palette=PALETTES[Number(button.dataset.palette)];
      state.primary=palette.primary;state.accent=palette.accent;state.paper=palette.paper;state.text=palette.text;
      $("primary").value=palette.primary;$("accent").value=palette.accent;renderPalettes();updateSoon();
    }));
  }

  function renderItems(){
    $("items").innerHTML=state.items.map((item,index)=>`<article class="item-editor"><div class="item-top"><strong>${tr("item.item")} ${index+1}</strong><button class="remove-item" type="button" data-remove="${index}" aria-label="${tr("item.remove")}">×</button></div><div class="field"><label>${tr("item.name")}</label><input data-item="${index}" data-key="name" value="${escapeAttr(item.name)}"></div><div class="field"><label>${tr("item.description")}</label><textarea data-item="${index}" data-key="description">${escapeHtml(item.description)}</textarea></div><div class="grid-2"><div class="field"><label>${tr("item.price")}</label><input data-item="${index}" data-key="price" value="${escapeAttr(item.price)}"></div><div class="field"><label>${tr("item.category")}</label><input data-item="${index}" data-key="category" value="${escapeAttr(item.category)}"></div></div></article>`).join("");
    document.querySelectorAll("[data-item]").forEach(element=>element.addEventListener("input",()=>{state.items[Number(element.dataset.item)][element.dataset.key]=element.value;updateSoon();}));
    document.querySelectorAll("[data-remove]").forEach(button=>button.addEventListener("click",()=>{
      if(state.items.length<=1){toast(tr("toast.keepItem"));return;}
      state.items.splice(Number(button.dataset.remove),1);renderItems();updateSoon();
    }));
  }

  function moduleContent(){
    return {
      catalog:[tr("modules.catalogTitle"),tr("modules.catalogText")],about:[tr("modules.aboutTitle"),tr("modules.aboutText")],gallery:[tr("modules.galleryTitle"),tr("modules.galleryText")],testimonials:[tr("modules.testimonialsTitle"),tr("modules.testimonialsText")],faq:[tr("modules.faqTitle"),tr("modules.faqText")],form:[tr("modules.formTitle"),tr("modules.formText")],map:[tr("modules.mapTitle"),tr("modules.mapText")],hours:[tr("modules.hoursTitle"),tr("modules.hoursText")]
    };
  }

  function renderModules(){
    const labels=moduleContent();
    $("moduleToggles").innerHTML=Object.entries(labels).map(([key,value])=>`<div class="toggle-row"><div><b>${value[0]}</b><span>${value[1]}</span></div><button type="button" class="switch ${state.modules[key]?"on":""}" data-module="${key}" aria-label="${value[0]}"></button></div>`).join("");
    document.querySelectorAll("[data-module]").forEach(button=>button.addEventListener("click",()=>{state.modules[button.dataset.module]=!state.modules[button.dataset.module];renderModules();updateSoon();}));
  }

  function renderGallery(){
    const editor=$("galleryEditor");
    if(!state.gallery.length){editor.innerHTML=`<div class="gallery-empty">${tr("empty.gallery")}</div>`;return;}
    editor.innerHTML=state.gallery.map((image,index)=>`<div class="gallery-thumb"><img src="${image}" alt=""><button type="button" data-remove-photo="${index}" aria-label="Remover">×</button></div>`).join("");
    document.querySelectorAll("[data-remove-photo]").forEach(button=>button.addEventListener("click",()=>{state.gallery.splice(Number(button.dataset.removePhoto),1);renderGallery();updateSoon();}));
  }

  function renderTestimonials(){
    const editor=$("testimonialsEditor");if(!editor)return;
    if(!state.testimonials.length){editor.innerHTML=`<div class="gallery-empty">${tr("empty.testimonials")}</div>`;return;}
    editor.innerHTML=state.testimonials.map((item,index)=>`<article class="item-editor advanced-editor"><div class="item-top"><strong>${tr("content.testimonials")} ${index+1}</strong><button class="remove-item" type="button" data-remove-testimonial="${index}" aria-label="Remover">×</button></div><div class="grid-2"><div class="field"><label>${tr("fields.person")}</label><input data-testimonial="${index}" data-key="name" value="${escapeAttr(item.name)}"></div><div class="field"><label>${tr("fields.role")}</label><input data-testimonial="${index}" data-key="role" value="${escapeAttr(item.role)}"></div></div><div class="field"><label>${tr("fields.testimonial")}</label><textarea data-testimonial="${index}" data-key="text">${escapeHtml(item.text)}</textarea></div></article>`).join("");
    document.querySelectorAll("[data-testimonial]").forEach(element=>element.addEventListener("input",()=>{state.testimonials[Number(element.dataset.testimonial)][element.dataset.key]=element.value;updateSoon();}));
    document.querySelectorAll("[data-remove-testimonial]").forEach(button=>button.addEventListener("click",()=>{state.testimonials.splice(Number(button.dataset.removeTestimonial),1);if(!state.testimonials.length)state.modules.testimonials=false;renderTestimonials();renderModules();updateSoon();}));
  }

  function renderFaq(){
    const editor=$("faqEditor");if(!editor)return;
    if(!state.faq.length){editor.innerHTML=`<div class="gallery-empty">${tr("empty.faq")}</div>`;return;}
    editor.innerHTML=state.faq.map((item,index)=>`<article class="item-editor advanced-editor"><div class="item-top"><strong>${tr("content.faq")} ${index+1}</strong><button class="remove-item" type="button" data-remove-faq="${index}" aria-label="Remover">×</button></div><div class="field"><label>${tr("fields.question")}</label><input data-faq="${index}" data-key="question" value="${escapeAttr(item.question)}"></div><div class="field"><label>${tr("fields.answer")}</label><textarea data-faq="${index}" data-key="answer">${escapeHtml(item.answer)}</textarea></div></article>`).join("");
    document.querySelectorAll("[data-faq]").forEach(element=>element.addEventListener("input",()=>{state.faq[Number(element.dataset.faq)][element.dataset.key]=element.value;updateSoon();}));
    document.querySelectorAll("[data-remove-faq]").forEach(button=>button.addEventListener("click",()=>{state.faq.splice(Number(button.dataset.removeFaq),1);if(!state.faq.length)state.modules.faq=false;renderFaq();renderModules();updateSoon();}));
  }

  function fillInputs(){
    ["name","tagline","description","whatsapp","instagram","email","address","hours","cta","primary","accent","catalogTitle","catalogIntro","aboutTitle","aboutText","publicUrl"].forEach(id=>{if($(id)) $(id).value=state[id] ?? "";});
    $("siteLanguage").value=state.siteLanguage;$("visualStyle").value=state.visualStyle;renderDesignOptions();
    $("logoPreview").innerHTML=state.logoData?`<img src="${state.logoData}" alt="">`:`<span>Logo</span>`;
    $("heroPreview").innerHTML=state.heroImageData?`<img src="${state.heroImageData}" alt="">`:`<span>${tr("fields.heroImage")}</span>`;
  }

  function renderAll(){
    fillInputs();renderBusiness();renderObjectiveOptions();renderStyleOptions();renderDesignOptions();renderItems();renderModules();renderGallery();renderTestimonials();renderFaq();renderPreview();renderChecklist();
  }

  function buildCurrentPreviewHtml(){
    state.whatsappDisplay=phoneDisplay(state.whatsapp);
    return window.EterniaRenderer.build(state);
  }

  function updatePreviewControls(statusKey){
    const canCompare=Boolean(beforeAiHtml);
    const label=previewShowingBefore?tr("preview.after"):tr("preview.before");
    ["comparePreview","mobileComparePreview"].forEach(id=>{const button=$(id);if(button)button.disabled=!canCompare;});
    ["comparePreviewLabel","mobileComparePreviewLabel"].forEach(id=>{const element=$(id);if(element)element.textContent=label;});
    const status=statusKey?tr(statusKey):(previewShowingBefore?tr("preview.comparingBefore"):tr("preview.ready"));
    if($("previewStatus"))$("previewStatus").textContent=status;
    if($("mobilePreviewStatus"))$("mobilePreviewStatus").textContent=status;
  }

  function markPreviewUpdated(statusKey="preview.updated"){
    const stage=$("previewStage");
    if(stage){stage.classList.remove("is-updating");void stage.offsetWidth;stage.classList.add("is-updating");}
    const mobileButton=$("mobilePreview");
    if(mobileButton)mobileButton.classList.add("has-update");
    clearTimeout(previewUpdateTimer);
    previewUpdateTimer=setTimeout(()=>{if(stage)stage.classList.remove("is-updating");},900);
    updatePreviewControls(statusKey);
  }

  function renderPreview(options={}){
    const html=previewShowingBefore&&beforeAiHtml?beforeAiHtml:buildCurrentPreviewHtml();
    $("previewFrame").srcdoc=html;$("mobileFrame").srcdoc=html;
    updatePreviewControls(options.statusKey);
    if(options.highlight)markPreviewUpdated(options.statusKey||"preview.updated");
  }

  function toggleComparePreview(){
    if(!beforeAiHtml)return;
    previewShowingBefore=!previewShowingBefore;
    renderPreview({highlight:true,statusKey:previewShowingBefore?"preview.comparingBefore":"preview.comparingAfter"});
  }

  function showPreviewChanges(){
    previewShowingBefore=false;
    renderPreview({highlight:true,statusKey:"preview.updated"});
    setAiDrawer(false);
    const mobileButton=$("mobilePreview");if(mobileButton)mobileButton.classList.remove("has-update");
    if(window.innerWidth<980){$("previewModal").classList.add("open");}
    else{$("previewStage").scrollIntoView({behavior:"smooth",block:"center"});}
  }

  function renderChecklist(){
    const rows=[
      [state.name && !["Sua Empresa","Your Company","Tu Empresa"].includes(state.name),tr("check.name"),tr("check.nameHelp")],
      [String(state.whatsapp).replace(/\D/g,"").length>=10,tr("check.whatsapp"),tr("check.whatsappHelp")],
      [state.items.some(item=>item.name),tr("check.items"),tr("check.itemsHelp")],
      [String(state.tagline).trim().length>8,tr("check.tagline"),tr("check.taglineHelp")],
      [state.address || !state.modules.map,tr("check.location"),tr("check.locationHelp")],
      [state.logoData || state.heroImageData || state.gallery.length>0,tr("check.images"),tr("check.imagesHelp")]
    ];
    $("checklist").innerHTML=rows.map(row=>`<div class="check-row ${row[0]?"ok":""}"><div class="check-dot">${row[0]?"✓":"!"}</div><div><b>${row[1]}</b><span>${row[2]}</span></div></div>`).join("");
  }

  function updateStepButtons(){
    $("prevStep").style.visibility=step===0?"hidden":"visible";
    $("nextStep").textContent=step===5?tr("actions.finish"):tr("actions.continue");
  }

  function go(next){
    step=Math.max(0,Math.min(5,next));
    document.querySelectorAll(".step-panel").forEach((panel,index)=>panel.classList.toggle("active",index===step));
    document.querySelectorAll("#progress i").forEach((bar,index)=>bar.classList.toggle("active",index<=step));
    updateStepButtons();renderChecklist();$("editor").scrollTo({top:0,behavior:"smooth"});
  }

  function downloadBlob(content,type,filename){
    const blob=new Blob([content],{type});
    const url=URL.createObjectURL(blob);
    const link=document.createElement("a");link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
  }

  function exportHtml(){downloadBlob(window.EterniaRenderer.build(state),"text/html;charset=utf-8",`${slug(state.name)}.html`);toast(tr("toast.downloaded"));}
  function exportJson(){downloadBlob(JSON.stringify(state,null,2),"application/json",`${slug(state.name)}-projeto-eternia.json`);toast(tr("toast.saved"));}

  function readImage(file,{max=1500,quality=.82,allowSvg=false}={}){
    return new Promise((resolve,reject)=>{
      if(!file || file.size>8_000_000){reject(new Error("size"));return;}
      if(allowSvg && file.type==="image/svg+xml"){
        const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);return;
      }
      const reader=new FileReader();
      reader.onload=()=>{
        const image=new Image();
        image.onload=()=>{
          const scale=Math.min(1,max/Math.max(image.width,image.height));
          const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
          const context=canvas.getContext("2d");context.drawImage(image,0,0,canvas.width,canvas.height);
          resolve(canvas.toDataURL("image/jpeg",quality));
        };
        image.onerror=reject;image.src=reader.result;
      };
      reader.onerror=reject;reader.readAsDataURL(file);
    });
  }

  async function handleSingleImage(input,key,previewId,options){
    const file=input.files?.[0];if(!file)return;
    try{state[key]=await readImage(file,options);fillInputs();updateSoon();}
    catch(error){toast(tr("toast.imageSize"));}
    input.value="";
  }

  async function handleGallery(files){
    const available=6-state.gallery.length;
    if(available<=0){toast(tr("toast.imageLimit"));return;}
    const selected=[...files].slice(0,available);
    if(files.length>available) toast(tr("toast.imageLimit"));
    for(const file of selected){
      try{state.gallery.push(await readImage(file,{max:1400,quality:.8}));}
      catch(error){toast(tr("toast.imageSize"));}
    }
    renderGallery();updateSoon();
  }

  function setAiDrawer(open){
    $("aiDrawer").classList.toggle("open",open);$("aiBackdrop").classList.toggle("open",open);$("aiDrawer").setAttribute("aria-hidden",String(!open));
    if(open)setTimeout(()=>$("aiInput").focus(),220);
  }
  function addAiMessage(role,text,summary=[],showPreview=false){
    const element=document.createElement("div");element.className=`ai-message ${role}`;element.textContent=text;
    if(summary.length){const list=document.createElement("div");list.className="ai-summary";summary.forEach(item=>{const line=document.createElement("div");line.textContent=`✓ ${item}`;list.appendChild(line);});element.appendChild(list);}
    if(showPreview){const button=document.createElement("button");button.type="button";button.className="ai-view-changes";button.textContent=tr("preview.viewChanges");button.addEventListener("click",showPreviewChanges);element.appendChild(button);}
    $("aiMessages").appendChild(element);$("aiMessages").scrollTop=$("aiMessages").scrollHeight;return element;
  }
  function addAiLoading(){const element=document.createElement("div");element.className="ai-message assistant loading";element.innerHTML="<i></i><i></i><i></i>";$("aiMessages").appendChild(element);$("aiMessages").scrollTop=$("aiMessages").scrollHeight;return element;}
  function projectForAi(){
    const copy=clone(state);delete copy.logoData;delete copy.heroImageData;delete copy.gallery;
    copy.hasLogo=Boolean(state.logoData);copy.hasHeroImage=Boolean(state.heroImageData);copy.galleryCount=state.gallery.length;return copy;
  }
  function applyAiChanges(changes={}){
    const before=snapshot();
    const previousState=clone(state);previousState.whatsappDisplay=phoneDisplay(previousState.whatsapp);
    const previousHtml=window.EterniaRenderer.build(previousState);
    const simple=["name","tagline","description","cta","catalogTitle","catalogIntro","aboutTitle","aboutText","primary","accent","paper","text","visualStyle","fontFamily","radius","sectionSpacing","heroAlign","cardStyle","buttonStyle","headerStyle","objective","siteLanguage"];
    simple.forEach(key=>{if(changes[key]!==undefined&&changes[key]!==null)state[key]=changes[key];});
    if(Array.isArray(changes.items)&&changes.items.length)state.items=changes.items.slice(0,12);
    if(Array.isArray(changes.testimonials)){state.testimonials=changes.testimonials.slice(0,6);state.modules.testimonials=state.testimonials.length>0;}
    if(Array.isArray(changes.faq)){state.faq=changes.faq.slice(0,8);state.modules.faq=state.faq.length>0;}
    if(changes.modules&&typeof changes.modules==="object")state.modules={...state.modules,...changes.modules};
    if(Array.isArray(changes.sectionOrder))state.sectionOrder=normalizeState({...state,sectionOrder:changes.sectionOrder}).sectionOrder;
    state=normalizeState(state);
    if(before!==snapshot()){beforeAiHtml=previousHtml;previewShowingBefore=false;renderAll();markPreviewUpdated();save();pushHistory(true);}
    else{renderAll();save();}
  }
  const colorWords={
    preto:{primary:"#101114",paper:"#0b0d12",text:"#f8fafc"},black:{primary:"#101114",paper:"#0b0d12",text:"#f8fafc"},negro:{primary:"#101114",paper:"#0b0d12",text:"#f8fafc"},
    azul:{accent:"#155eef"},blue:{accent:"#155eef"},verde:{accent:"#17b26a"},green:{accent:"#17b26a"},rojo:{accent:"#d92d20"},vermelho:{accent:"#d92d20"},red:{accent:"#d92d20"},dourado:{accent:"#d4a72c"},gold:{accent:"#d4a72c"},morado:{accent:"#7f56d9"},roxo:{accent:"#7f56d9"},purple:{accent:"#7f56d9"}
  };
  function demoAi(message){
    const text=message.toLowerCase();const changes={};const summary=[];
    if(/minimal|minimalista|clean|limpo/.test(text)){Object.assign(changes,{visualStyle:"clean",fontFamily:"inter",radius:12,sectionSpacing:"spacious",cardStyle:"bordered",buttonStyle:"rounded"});summary.push("Visual mais limpo e espaçoso");}
    if(/sofistic|elegan|premium|luxo/.test(text)){Object.assign(changes,{visualStyle:"elegant",fontFamily:"serif",radius:10,sectionSpacing:"spacious",cardStyle:"shadow",buttonStyle:"rounded"});summary.push("Identidade mais sofisticada");}
    if(/moderno|tecnolog|tech/.test(text)){Object.assign(changes,{visualStyle:"clean",fontFamily:"manrope",radius:20,cardStyle:"shadow",buttonStyle:"pill"});summary.push("Aparência moderna e tecnológica");}
    if(/escuro|dark|oscuro/.test(text)){Object.assign(changes,{primary:"#111827",paper:"#0b1020",text:"#f8fafc",headerStyle:"dark"});summary.push("Tema escuro aplicado");}
    Object.entries(colorWords).forEach(([word,palette])=>{if(text.includes(word)){Object.assign(changes,palette);summary.push(`Cor ${word} aplicada`);}});
    if(/central|center|centrad/.test(text)){changes.heroAlign="center";summary.push("Destaque centralizado");}
    if(/p[ií]lula|pill|muito arredond/.test(text)){changes.buttonStyle="pill";changes.radius=28;summary.push("Botões e cards mais arredondados");}
    if(/quadrad|reto|square/.test(text)){changes.buttonStyle="square";changes.radius=2;summary.push("Cantos retos aplicados");}
    if(/faq|perguntas|preguntas|frequent/.test(text)){changes.faq=[
      {question:state.siteLanguage==="en"?"How does the service work?":state.siteLanguage==="es"?"¿Cómo funciona el servicio?":"Como funciona o atendimento?",answer:state.siteLanguage==="en"?"Contact us on WhatsApp and we will guide you through the next steps.":state.siteLanguage==="es"?"Habla con nosotros por WhatsApp y te orientaremos sobre los próximos pasos.":"Fale conosco pelo WhatsApp e orientaremos os próximos passos."},
      {question:state.siteLanguage==="en"?"How can I request a quote?":state.siteLanguage==="es"?"¿Cómo solicito un presupuesto?":"Como solicito um orçamento?",answer:state.siteLanguage==="en"?"Send the main details through the contact button for an initial review.":state.siteLanguage==="es"?"Envía los detalles principales por el botón de contacto para un análisis inicial.":"Envie os principais detalhes pelo botão de contato para uma análise inicial."},
      {question:state.siteLanguage==="en"?"What is the response time?":state.siteLanguage==="es"?"¿Cuál es el plazo de respuesta?":"Qual é o prazo de resposta?",answer:state.siteLanguage==="en"?"Response times vary according to demand and are confirmed during contact.":state.siteLanguage==="es"?"El plazo varía según la demanda y se confirma durante el contacto.":"O prazo varia conforme a demanda e é confirmado durante o contato."}
    ];changes.modules={faq:true};summary.push("Perguntas frequentes adicionadas");}
    if(/depoiment|testimonial|avaliaç|reseña/.test(text)){changes.testimonials=[
      {name:"Cliente 1",role:"Comentário editável",text:"Atendimento claro, rápido e muito profissional."},
      {name:"Cliente 2",role:"Comentário editável",text:"A experiência foi simples desde o primeiro contato."},
      {name:"Cliente 3",role:"Comentário editável",text:"Ótima organização e atenção aos detalhes."}
    ];changes.modules={...(changes.modules||{}),testimonials:true};summary.push("Depoimentos editáveis adicionados");}
    if(/melhor.*texto|copy|reescrev|comercial/.test(text)){changes.tagline=state.siteLanguage==="en"?"A better experience starts with the right choice.":state.siteLanguage==="es"?"Una mejor experiencia comienza con la elección correcta.":"Uma experiência melhor começa com a escolha certa.";changes.description=state.siteLanguage==="en"?"Clear information, personal service and a simple path to get in touch.":state.siteLanguage==="es"?"Información clara, atención cercana y un camino simple para contactarnos.":"Informações claras, atendimento próximo e um caminho simples para entrar em contato.";summary.push("Texto principal aprimorado");}
    if(!summary.length){changes.visualStyle="clean";summary.push("Ajuste visual básico aplicado no modo demonstração");}
    return {reply:`${tr("ai.demoNote")} ${tr("ai.applied")}.`,summary,changes};
  }
  async function requestAi(message){
    if(aiBusy)return;aiBusy=true;$("aiForm").classList.add("busy");addAiMessage("user",message);const loading=addAiLoading();
    try{
      let result;
      if(aiConfigured){const response=await fetch("/api/ai/edit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message,uiLanguage:currentUiLanguage,project:projectForAi()})});const payload=await response.json();if(!response.ok)throw new Error(payload.error||tr("ai.error"));result=payload;}
      else result=demoAi(message);
      loading.remove();applyAiChanges(result.changes||{});addAiMessage("assistant",result.reply||tr("ai.applied"),result.summary||[],true);
    }catch(error){loading.remove();addAiMessage("assistant",error.message||tr("ai.error"));}
    finally{aiBusy=false;$("aiForm").classList.remove("busy");}
  }
  async function checkAiStatus(){
    try{const response=await fetch("/api/ai/status",{cache:"no-store"});const payload=await response.json();aiConfigured=Boolean(payload.configured);}catch(error){aiConfigured=false;}
    const status=$("aiStatusText").parentElement;status.classList.toggle("online",aiConfigured);status.classList.toggle("demo",!aiConfigured);$("aiStatusText").textContent=tr(aiConfigured?"ai.online":"ai.demo");
  }

  function changeUiLanguage(language){
    if(!ui[language])return;
    currentUiLanguage=language;localStorage.setItem(LANGUAGE_KEY,language);renderStaticTranslations();fillInputs();checkAiStatus();
  }

  function init(){
    renderPalettes();renderStaticTranslations();fillInputs();renderPreview();renderChecklist();go(0);pushHistory(true);checkAiStatus();addAiMessage("assistant",tr("ai.welcome"));
    ["name","tagline","description","whatsapp","instagram","email","address","hours","cta","primary","accent","catalogTitle","catalogIntro","aboutTitle","aboutText","publicUrl"].forEach(id=>bind(id,id));
    ["fontFamily","sectionSpacing","heroAlign","cardStyle","buttonStyle","headerStyle"].forEach(id=>$(id).addEventListener("change",event=>setState(id,event.target.value)));
    $("radius").addEventListener("input",event=>{state.radius=Number(event.target.value);$("radiusValue").textContent=`${state.radius}px`;updateSoon();});
    $("objective").addEventListener("change",event=>setState("objective",event.target.value));
    $("siteLanguage").addEventListener("change",event=>{state.siteLanguage=event.target.value;applyTemplate(state.type,true);renderObjectiveOptions();toast(tr("toast.contentLanguage"));});
    $("visualStyle").addEventListener("change",event=>setState("visualStyle",event.target.value));
    $("addItem").addEventListener("click",()=>{state.items.push({name:tr("item.newName"),description:tr("item.newDescription"),price:tr("item.newPrice"),category:tr("item.newCategory")});renderItems();updateSoon();});
    $("addTestimonial").addEventListener("click",()=>{state.testimonials.push({name:currentUiLanguage==="en"?"Customer name":currentUiLanguage==="es"?"Nombre del cliente":"Nome do cliente",role:currentUiLanguage==="en"?"Editable comment":currentUiLanguage==="es"?"Comentario editable":"Comentário editável",text:""});state.modules.testimonials=true;renderTestimonials();renderModules();updateSoon();});
    $("addFaq").addEventListener("click",()=>{state.faq.push({question:"",answer:""});state.modules.faq=true;renderFaq();renderModules();updateSoon();});
    $("logoFile").addEventListener("change",event=>handleSingleImage(event.target,"logoData","logoPreview",{max:900,quality:.9,allowSvg:true}));
    $("heroFile").addEventListener("change",event=>handleSingleImage(event.target,"heroImageData","heroPreview",{max:1800,quality:.82}));
    $("galleryFiles").addEventListener("change",event=>{handleGallery(event.target.files);event.target.value="";});
    $("prevStep").addEventListener("click",()=>go(step-1));$("nextStep").addEventListener("click",()=>step===5?exportHtml():go(step+1));
    $("mobilePreview").addEventListener("click",()=>{$("mobilePreview").classList.remove("has-update");$("previewModal").classList.add("open");renderPreview();});$("closePreview").addEventListener("click",()=>$("previewModal").classList.remove("open"));
    $("refreshPreview").addEventListener("click",()=>renderPreview({highlight:true,statusKey:"preview.updated"}));
    $("comparePreview").addEventListener("click",toggleComparePreview);$("mobileComparePreview").addEventListener("click",toggleComparePreview);
    $("openPreview").addEventListener("click",()=>{const popup=window.open("about:blank","_blank");if(popup){popup.document.open();popup.document.write(previewShowingBefore&&beforeAiHtml?beforeAiHtml:buildCurrentPreviewHtml());popup.document.close();}});
    $("exportHtml").addEventListener("click",exportHtml);$("quickExport").addEventListener("click",exportHtml);$("exportJson").addEventListener("click",exportJson);
    $("importJson").addEventListener("change",event=>{const file=event.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{state=normalizeState(JSON.parse(reader.result));save();location.reload();}catch(error){toast(tr("toast.invalid"));}};reader.readAsText(file);event.target.value="";});
    $("generateQr").addEventListener("click",()=>{const url=state.publicUrl.trim();if(!/^https?:\/\//i.test(url)){toast(tr("toast.qrUrl"));return;}$("qrImage").src=`https://api.qrserver.com/v1/create-qr-code/?size=360x360&data=${encodeURIComponent(url)}`;$("qrArea").classList.add("show");});
    $("resetBtn").addEventListener("click",()=>{if(confirm(tr("confirm.reset"))){localStorage.removeItem(PROJECT_KEY);location.reload();}});
    $("undoBtn").addEventListener("click",undo);$("redoBtn").addEventListener("click",redo);
    $("aiToggle").addEventListener("click",()=>setAiDrawer(true));$("aiClose").addEventListener("click",()=>setAiDrawer(false));$("aiBackdrop").addEventListener("click",()=>setAiDrawer(false));
    $("aiForm").addEventListener("submit",event=>{event.preventDefault();const message=$("aiInput").value.trim();if(!message)return;$("aiInput").value="";requestAi(message);});
    $("aiInput").addEventListener("keydown",event=>{if(event.key==="Enter"&&!event.shiftKey){event.preventDefault();$("aiForm").requestSubmit();}});
    const quickPrompts={pt:{minimal:"Deixe o site mais minimalista e espaçoso.",copy:"Melhore os textos principais e deixe a comunicação mais comercial.",premium:"Deixe o site mais sofisticado e premium.",faq:"Crie perguntas frequentes úteis para este negócio."},en:{minimal:"Make the website more minimal and spacious.",copy:"Improve the main copy and make it more commercial.",premium:"Make the website more sophisticated and premium.",faq:"Create useful frequently asked questions for this business."},es:{minimal:"Haz el sitio más minimalista y espacioso.",copy:"Mejora los textos principales y haz la comunicación más comercial.",premium:"Haz el sitio más sofisticado y premium.",faq:"Crea preguntas frecuentes útiles para este negocio."}};
    document.querySelectorAll("[data-ai-prompt]").forEach(button=>button.addEventListener("click",()=>requestAi(quickPrompts[currentUiLanguage][button.dataset.aiPrompt])));
    document.querySelectorAll("[data-ui-lang]").forEach(button=>button.addEventListener("click",()=>changeUiLanguage(button.dataset.uiLang)));
    document.querySelectorAll("[data-preview-size]").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll("[data-preview-size]").forEach(item=>item.classList.remove("active"));button.classList.add("active");const stage=$("previewStage");stage.classList.remove("mobile","tablet","desktop");stage.classList.add(button.dataset.previewSize);}));
  }

  window.EterniaBuilder={getState:()=>clone(state),applyChanges:applyAiChanges,undo,redo};
  init();
})();
