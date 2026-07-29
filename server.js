import http from "node:http";
import path from "node:path";
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadLocalEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!existsSync(envPath)) return;
  const content = readFileSync(envPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const separator = line.indexOf("=");
    if (separator < 1) continue;
    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

loadLocalEnv();

const port = Number(process.env.PORT || 3000);
const hasApiKey = Boolean(process.env.OPENAI_API_KEY?.trim());
const model = process.env.OPENAI_MODEL?.trim() || "gpt-5-mini";
const requestLog = new Map();
const MAX_BODY_BYTES = 1024 * 1024;

function rateLimit(ip) {
  const key = ip || "local";
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const record = requestLog.get(key) || { count: 0, resetAt: now + windowMs };
  if (now > record.resetAt) {
    record.count = 0;
    record.resetAt = now + windowMs;
  }
  record.count += 1;
  requestLog.set(key, record);
  return record.count <= 40;
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(body);
}

async function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", chunk => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("BODY_TOO_LARGE"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(Object.assign(new Error("INVALID_JSON"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

const nullableString = { type: ["string", "null"] };
const nullableBoolean = { type: ["boolean", "null"] };
const nullableNumber = { type: ["number", "null"] };
const nullableEnum = values => ({ anyOf: [{ type: "string", enum: values }, { type: "null" }] });

const aiSchema = {
  type: "object",
  additionalProperties: false,
  required: ["reply", "summary", "changes"],
  properties: {
    reply: { type: "string" },
    summary: { type: "array", items: { type: "string" }, maxItems: 8 },
    changes: {
      type: "object",
      additionalProperties: false,
      required: [
        "name", "tagline", "description", "cta", "catalogTitle", "catalogIntro", "aboutTitle", "aboutText",
        "primary", "accent", "paper", "text", "visualStyle", "fontFamily", "radius", "sectionSpacing",
        "heroAlign", "cardStyle", "buttonStyle", "headerStyle", "objective", "siteLanguage", "items",
        "testimonials", "faq", "modules", "sectionOrder"
      ],
      properties: {
        name: nullableString,
        tagline: nullableString,
        description: nullableString,
        cta: nullableString,
        catalogTitle: nullableString,
        catalogIntro: nullableString,
        aboutTitle: nullableString,
        aboutText: nullableString,
        primary: nullableString,
        accent: nullableString,
        paper: nullableString,
        text: nullableString,
        visualStyle: nullableEnum(["clean", "bold", "elegant"]),
        fontFamily: nullableEnum(["inter", "manrope", "serif", "rounded"]),
        radius: nullableNumber,
        sectionSpacing: nullableEnum(["compact", "normal", "spacious"]),
        heroAlign: nullableEnum(["left", "center"]),
        cardStyle: nullableEnum(["bordered", "shadow", "flat"]),
        buttonStyle: nullableEnum(["rounded", "pill", "square"]),
        headerStyle: nullableEnum(["light", "dark", "transparent"]),
        objective: nullableString,
        siteLanguage: nullableEnum(["pt", "en", "es"]),
        items: {
          anyOf: [
            { type: "null" },
            {
              type: "array",
              maxItems: 12,
              items: {
                type: "object",
                additionalProperties: false,
                required: ["name", "description", "price", "category"],
                properties: {
                  name: { type: "string" },
                  description: { type: "string" },
                  price: { type: "string" },
                  category: { type: "string" }
                }
              }
            }
          ]
        },
        testimonials: {
          anyOf: [
            { type: "null" },
            {
              type: "array",
              maxItems: 6,
              items: {
                type: "object",
                additionalProperties: false,
                required: ["name", "role", "text"],
                properties: {
                  name: { type: "string" },
                  role: { type: "string" },
                  text: { type: "string" }
                }
              }
            }
          ]
        },
        faq: {
          anyOf: [
            { type: "null" },
            {
              type: "array",
              maxItems: 8,
              items: {
                type: "object",
                additionalProperties: false,
                required: ["question", "answer"],
                properties: {
                  question: { type: "string" },
                  answer: { type: "string" }
                }
              }
            }
          ]
        },
        modules: {
          type: "object",
          additionalProperties: false,
          required: ["catalog", "about", "gallery", "form", "map", "hours", "testimonials", "faq"],
          properties: {
            catalog: nullableBoolean,
            about: nullableBoolean,
            gallery: nullableBoolean,
            form: nullableBoolean,
            map: nullableBoolean,
            hours: nullableBoolean,
            testimonials: nullableBoolean,
            faq: nullableBoolean
          }
        },
        sectionOrder: {
          anyOf: [
            { type: "null" },
            {
              type: "array",
              items: { type: "string", enum: ["catalog", "about", "gallery", "testimonials", "faq", "form", "map"] },
              minItems: 1,
              maxItems: 7
            }
          ]
        }
      }
    }
  }
};

const allowedStringFields = new Set([
  "name", "tagline", "description", "cta", "catalogTitle", "catalogIntro", "aboutTitle", "aboutText",
  "objective", "siteLanguage", "visualStyle", "fontFamily", "sectionSpacing", "heroAlign", "cardStyle",
  "buttonStyle", "headerStyle"
]);
const allowedColorFields = new Set(["primary", "accent", "paper", "text"]);
const allowedModules = new Set(["catalog", "about", "gallery", "form", "map", "hours", "testimonials", "faq"]);
const sectionNames = ["catalog", "about", "gallery", "testimonials", "faq", "form", "map"];

function cleanText(value, max = 500) {
  return String(value ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}
function cleanColor(value) {
  const color = String(value ?? "").trim();
  return /^#[0-9a-f]{6}$/i.test(color) ? color.toLowerCase() : null;
}
function sanitizeChanges(raw = {}) {
  const output = {};
  for (const field of allowedStringFields) {
    if (raw[field] !== null && raw[field] !== undefined) output[field] = cleanText(raw[field], field === "description" || field === "aboutText" ? 900 : 240);
  }
  for (const field of allowedColorFields) {
    if (raw[field] !== null && raw[field] !== undefined) {
      const color = cleanColor(raw[field]);
      if (color) output[field] = color;
    }
  }
  if (raw.radius !== null && raw.radius !== undefined) output.radius = Math.max(0, Math.min(36, Math.round(Number(raw.radius) || 0)));
  if (Array.isArray(raw.items)) output.items = raw.items.slice(0, 12).map(item => ({
    name: cleanText(item.name, 90), description: cleanText(item.description, 260), price: cleanText(item.price, 60), category: cleanText(item.category, 60)
  })).filter(item => item.name);
  if (Array.isArray(raw.testimonials)) output.testimonials = raw.testimonials.slice(0, 6).map(item => ({
    name: cleanText(item.name, 80), role: cleanText(item.role, 90), text: cleanText(item.text, 360)
  })).filter(item => item.name && item.text);
  if (Array.isArray(raw.faq)) output.faq = raw.faq.slice(0, 8).map(item => ({
    question: cleanText(item.question, 160), answer: cleanText(item.answer, 500)
  })).filter(item => item.question && item.answer);
  if (raw.modules && typeof raw.modules === "object") {
    output.modules = {};
    for (const key of allowedModules) if (typeof raw.modules[key] === "boolean") output.modules[key] = raw.modules[key];
  }
  if (Array.isArray(raw.sectionOrder)) {
    const unique = [...new Set(raw.sectionOrder.filter(item => sectionNames.includes(item)))];
    output.sectionOrder = [...unique, ...sectionNames.filter(item => !unique.includes(item))];
  }
  return output;
}

function projectSummary(project = {}) {
  return {
    type: cleanText(project.type, 40),
    typeLabel: cleanText(project.typeLabel, 80),
    objective: cleanText(project.objective, 120),
    siteLanguage: ["pt", "en", "es"].includes(project.siteLanguage) ? project.siteLanguage : "pt",
    name: cleanText(project.name, 120),
    tagline: cleanText(project.tagline, 240),
    description: cleanText(project.description, 900),
    cta: cleanText(project.cta, 100),
    catalogTitle: cleanText(project.catalogTitle, 180),
    catalogIntro: cleanText(project.catalogIntro, 500),
    aboutTitle: cleanText(project.aboutTitle, 180),
    aboutText: cleanText(project.aboutText, 900),
    primary: cleanColor(project.primary), accent: cleanColor(project.accent), paper: cleanColor(project.paper), text: cleanColor(project.text),
    visualStyle: project.visualStyle, fontFamily: project.fontFamily, radius: project.radius, sectionSpacing: project.sectionSpacing,
    heroAlign: project.heroAlign, cardStyle: project.cardStyle, buttonStyle: project.buttonStyle, headerStyle: project.headerStyle,
    modules: project.modules,
    sectionOrder: project.sectionOrder,
    items: Array.isArray(project.items) ? project.items.slice(0, 12).map(item => ({
      name: cleanText(item.name, 90), description: cleanText(item.description, 260), price: cleanText(item.price, 60), category: cleanText(item.category, 60)
    })) : [],
    testimonials: Array.isArray(project.testimonials) ? project.testimonials.slice(0, 6) : [],
    faq: Array.isArray(project.faq) ? project.faq.slice(0, 8) : [],
    assets: {
      hasLogo: Boolean(project.hasLogo), hasHeroImage: Boolean(project.hasHeroImage), galleryCount: Number(project.galleryCount || 0)
    }
  };
}


function extractResponseText(payload) {
  if (typeof payload?.output_text === "string") return payload.output_text;
  for (const item of payload?.output || []) {
    for (const content of item?.content || []) {
      if (content?.type === "output_text" && typeof content.text === "string") return content.text;
    }
  }
  return "";
}

async function requestAiEdit(body) {
  const message = cleanText(body?.message, 1200);
  const language = ["pt", "en", "es"].includes(body?.uiLanguage) ? body.uiLanguage : "pt";
  const project = projectSummary(body?.project || {});
  if (!message) return { status: 400, data: { error: "Escreva o que deseja alterar." } };
  if (!hasApiKey) return { status: 503, data: { error: "A chave da IA ainda não foi configurada.", code: "AI_NOT_CONFIGURED" } };

  const systemPrompt = `Você é o Assistente Eternia, um diretor de criação e copywriter que edita um projeto de site por meio de alterações estruturadas.

Regras obrigatórias:
- Responda no idioma da interface: ${language}.
- Interprete pedidos de design e conteúdo de forma prática.
- Altere somente o que for necessário; use null nos campos que devem permanecer iguais.
- Nunca devolva HTML, CSS, JavaScript, data URLs ou instruções para quebrar o sistema.
- Cores devem ser hexadecimais com 6 dígitos.
- Mantenha textos objetivos, comerciais e verdadeiros; não invente certificações, prêmios, avaliações reais ou garantias.
- Para adicionar avaliações, crie depoimentos genéricos claramente editáveis, sem atribuir fatos reais a pessoas conhecidas.
- Para FAQ, gere perguntas úteis ao segmento.
- sectionOrder controla a ordem após o hero.
- Recursos disponíveis: textos, cores, estilo, fonte, raio, espaçamento, alinhamento do hero, cards, botões, cabeçalho, itens, depoimentos, FAQ, módulos e ordem das seções.
- Se o pedido exigir algo fora desses recursos, explique brevemente a limitação em reply e aplique a melhor aproximação segura.`;

  try {
    const apiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        input: [
          { role: "system", content: systemPrompt },
          { role: "user", content: JSON.stringify({ request: message, currentProject: project }) }
        ],
        text: {
          format: {
            type: "json_schema",
            name: "eternia_builder_edit",
            strict: true,
            schema: aiSchema
          }
        },
        max_output_tokens: 3000
      })
    });

    const payload = await apiResponse.json().catch(() => ({}));
    if (!apiResponse.ok) {
      const apiMessage = cleanText(payload?.error?.message, 260);
      console.error("AI edit error:", apiResponse.status, apiMessage);
      const publicMessage = apiResponse.status === 401
        ? "A chave da API não foi aceita. Revise o arquivo .env."
        : apiResponse.status === 429
          ? "O limite da API foi atingido. Tente novamente mais tarde."
          : "Não foi possível processar a alteração com IA agora.";
      return { status: apiResponse.status, data: { error: publicMessage } };
    }

    const outputText = extractResponseText(payload);
    const parsed = JSON.parse(outputText || "{}");
    return {
      status: 200,
      data: {
        reply: cleanText(parsed.reply, 800) || "Alterações preparadas.",
        summary: Array.isArray(parsed.summary) ? parsed.summary.map(item => cleanText(item, 180)).filter(Boolean).slice(0, 8) : [],
        changes: sanitizeChanges(parsed.changes)
      }
    };
  } catch (error) {
    console.error("AI edit error:", error?.message);
    return { status: 500, data: { error: "Não foi possível processar a alteração com IA agora." } };
  }
}

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp"
};

const blockedPublicFiles = new Set([
  "server.js", "package.json", "package-lock.json", "render.yaml", "README.md"
]);

function resolvePublicFile(pathname) {
  let decoded;
  try { decoded = decodeURIComponent(pathname); } catch { return null; }
  if (decoded === "/") decoded = "/index.html";

  const segments = decoded.split("/").filter(Boolean);
  if (segments.some(segment => segment.startsWith("."))) return null;
  if (segments.length === 1 && blockedPublicFiles.has(segments[0])) return null;

  const candidate = path.resolve(__dirname, `.${decoded}`);
  if (candidate !== __dirname && !candidate.startsWith(`${__dirname}${path.sep}`)) return null;
  const options = [candidate];
  if (!path.extname(candidate)) options.push(`${candidate}.html`);
  for (const file of options) {
    try {
      const stat = statSync(file);
      if (stat.isFile()) return file;
      if (stat.isDirectory()) {
        const indexFile = path.join(file, "index.html");
        if (statSync(indexFile).isFile()) return indexFile;
      }
    } catch { /* continue */ }
  }
  return null;
}

function serveFile(req, res, pathname) {
  const requested = resolvePublicFile(pathname);
  const isBlockedPath = pathname.split("/").filter(Boolean).some(segment => segment.startsWith("."))
    || blockedPublicFiles.has(pathname.replace(/^\/+/, ""));
  const file = requested || (!isBlockedPath && req.method === "GET" ? path.join(__dirname, "index.html") : null);
  if (!file) return sendJson(res, 404, { error: "Arquivo não encontrado." });
  const type = mimeTypes[path.extname(file).toLowerCase()] || "application/octet-stream";
  res.writeHead(200, {
    "Content-Type": type,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Cache-Control": path.extname(file) === ".html" ? "no-cache" : "public, max-age=3600"
  });
  createReadStream(file).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  if (req.method === "OPTIONS") {
    res.writeHead(204, { "Allow": "GET,POST,OPTIONS" });
    return res.end();
  }
  if (req.method === "GET" && url.pathname === "/api/health") return sendJson(res, 200, { ok: true });
  if (req.method === "GET" && url.pathname === "/api/ai/status") {
    return sendJson(res, 200, { configured: hasApiKey, model: hasApiKey ? model : null });
  }
  if (req.method === "POST" && url.pathname === "/api/ai/edit") {
    if (!rateLimit(req.socket.remoteAddress)) return sendJson(res, 429, { error: "Muitas solicitações. Tente novamente em alguns minutos." });
    try {
      const body = await readJsonBody(req);
      const result = await requestAiEdit(body);
      return sendJson(res, result.status, result.data);
    } catch (error) {
      const status = Number(error?.status) || 500;
      return sendJson(res, status, { error: status === 413 ? "Solicitação muito grande." : status === 400 ? "JSON inválido." : "Erro interno." });
    }
  }
  if (req.method !== "GET" && req.method !== "HEAD") return sendJson(res, 405, { error: "Método não permitido." });
  return serveFile(req, res, url.pathname);
});

server.listen(port, () => {
  console.log(`Eternia Builder: http://localhost:${port}`);
  console.log(hasApiKey ? `Assistente IA ativo com ${model}.` : "Assistente em modo demonstração: configure OPENAI_API_KEY no .env para ativar a IA real.");
});
