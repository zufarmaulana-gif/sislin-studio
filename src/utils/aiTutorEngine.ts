import { CURRICULUM_MODULES } from '../data/curriculum';
import { MODULE_PEDAGOGY_CONTEXT } from '../data/moduleContext';
import { GLOBAL_VARIABLE_GLOSSARY, MATH_PREREQ_TOPICS } from '../data/mathLibrary';

export type AiProviderMode = 'ollama' | 'gemini' | 'openai-compat' | 'local-builtin';
export type AiTutorStyle = 'hypothesis' | 'sma-bridge' | 'uas-essay';

export interface AiConfig {
  provider: AiProviderMode;
  ollamaUrl: string;
  ollamaModel: string;
  geminiApiKey: string;
  geminiModel: string;
  compatBaseUrl: string;
  compatApiKey: string;
  compatModel: string;
}

export interface AiActionLink {
  label: string;
  type: 'module' | 'lab' | 'library';
  targetId: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestampIso: string;
  providerLabel?: string;
  links?: AiActionLink[];
}

export const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';

export const DEPRECATED_GEMINI_MODELS = new Set([
  'gemini-2.5-flash',
  'gemini-2.5-pro',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
  'gemini-1.5-pro',
]);

export const DEFAULT_AI_CONFIG: AiConfig = {
  provider: 'ollama',
  ollamaUrl: 'http://127.0.0.1:11434',
  ollamaModel: 'qwen2.5:3b',
  geminiApiKey: '',
  geminiModel: DEFAULT_GEMINI_MODEL,
  compatBaseUrl: 'http://localhost:1234/v1/chat/completions',
  compatApiKey: '',
  compatModel: 'local-model',
};

declare global {
  interface Window {
    sislinAI?: {
      request: (payload: {
        url: string;
        method?: string;
        headers?: Record<string, string>;
        body?: string;
      }) => Promise<{ ok: boolean; status: number; text: string }>;
      ensureOllama?: () => Promise<{ started: boolean; reachable: boolean }>;
    };
  }
}

async function performHttpRequest(
  url: string,
  method: 'GET' | 'POST',
  headers: Record<string, string> = {},
  body?: string
): Promise<{ ok: boolean; status: number; text: string }> {
  if (typeof window !== 'undefined' && window.sislinAI?.request) {
    return window.sislinAI.request({ url, method, headers, body });
  }
  const init: RequestInit = { method, headers };
  if (method !== 'GET' && body !== undefined) {
    init.body = body;
  }
  const res = await fetch(url, init);
  const text = await res.text();
  return { ok: res.ok, status: res.status, text };
}

/** Normalize \[...\] and \(...\) LaTeX delimiters from LLMs (e.g. Qwen2.5) into $$...$$ and $...$ for KaTeX */
export function normalizeLatexDelimiters(raw: string): string {
  return raw
    .replace(/\\\[([\s\S]*?)\\\]/g, (_m, inner: string) => `\n$$\n${inner.trim()}\n$$\n`)
    .replace(/\\\(([\s\S]*?)\\\)/g, (_m, inner: string) => `$${inner.trim()}$`);
}

/** Auto-detect local Ollama server and list installed models (auto-starting local Ollama in Electron if installed) */
export async function detectOllamaModels(
  baseUrl: string
): Promise<{ reachable: boolean; models: string[]; error?: string }> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const tryFetch = async () => {
    const res = await performHttpRequest(`${cleanBase}/api/tags`, 'GET');
    if (!res.ok) return { ok: false, status: res.status, models: [] as string[] };
    const data = JSON.parse(res.text);
    const models: string[] = Array.isArray(data?.models)
      ? data.models.map((m: { name?: string }) => String(m.name || '')).filter(Boolean)
      : [];
    return { ok: true, status: res.status, models };
  };

  try {
    const first = await tryFetch();
    if (first.ok) return { reachable: true, models: first.models };
  } catch {
    // will try auto-starting local Ollama below
  }

  // If running in Electron desktop and pointing to local Ollama, auto-launch silently
  if (
    typeof window !== 'undefined' &&
    window.sislinAI?.ensureOllama &&
    (cleanBase.includes('127.0.0.1:11434') || cleanBase.includes('localhost:11434'))
  ) {
    try {
      const booted = await window.sislinAI.ensureOllama();
      if (booted.reachable) {
        const second = await tryFetch();
        if (second.ok) return { reachable: true, models: second.models };
      }
    } catch {
      // fall through
    }
  }

  return { reachable: false, models: [], error: 'Ollama tidak terjangkau' };
}

/** Query Google Gemini API for text-capable models available to the user's API key */
export async function detectGeminiModels(
  apiKey: string
): Promise<{ ok: boolean; models: string[]; error?: string }> {
  const key = apiKey.trim();
  if (!key) return { ok: false, models: [], error: 'API key kosong' };
  try {
    const res = await performHttpRequest(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`,
      'GET'
    );
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try {
        const parsed = JSON.parse(res.text);
        if (parsed?.error?.message) msg = parsed.error.message;
      } catch {
        // ignore
      }
      return { ok: false, models: [], error: msg };
    }
    const data = JSON.parse(res.text);
    const rawList: { name?: string; supportedGenerationMethods?: string[] }[] = Array.isArray(
      data?.models
    )
      ? data.models
      : [];
    const filtered = rawList
      .filter((m) => {
        const name = String(m.name || '');
        const methods = m.supportedGenerationMethods || [];
        if (!name.startsWith('models/gemini-')) return false;
        if (!methods.includes('generateContent')) return false;
        const id = name.replace(/^models\//, '');
        if (/(tts|transcribe|translate|embedding|image|audio|vision|robotics|computer-use)/i.test(id)) {
          return false;
        }
        return true;
      })
      .map((m) => String(m.name || '').replace(/^models\//, ''));

    // Prioritize gemini-3.5-flash-lite and newest flash/pro text models at top
    const unique = Array.from(new Set(filtered)).sort((a, b) => {
      if (a === DEFAULT_GEMINI_MODEL) return -1;
      if (b === DEFAULT_GEMINI_MODEL) return 1;
      return b.localeCompare(a);
    });
    return { ok: true, models: unique };
  } catch (err) {
    return {
      ok: false,
      models: [],
      error: err instanceof Error ? err.message : 'Gagal memuat daftar model Gemini',
    };
  }
}

/** Suggest relevant quick navigation links based on question & reply text */
function inferRelevantLinks(userText: string, moduleScopeId: string): AiActionLink[] {
  const q = userText.toLowerCase();
  const links: AiActionLink[] = [];
  const addUnique = (lk: AiActionLink) => {
    if (!links.some((x) => x.type === lk.type && x.targetId === lk.targetId)) {
      links.push(lk);
    }
  };

  if (/(bode|cutoff|db|desibel|frekuensi|fourier|resonansi|filter|notch|butterworth)/.test(q)) {
    addUnique({ label: 'Modul 07 · Fourier & Bode', type: 'module', targetId: 'mod-7-fourier-bode' });
    addUnique({ label: 'Uji di Suspensi 3D', type: 'lab', targetId: 'vehicle3d' });
  } else if (/(routh|stabil|pole|rhp|lhp|marjinal)/.test(q)) {
    addUnique({ label: 'Modul 06 · Kestabilan & Routh', type: 'module', targetId: 'mod-6-stability-routh' });
    addUnique({ label: 'Lab 05 · Solver Routh', type: 'lab', targetId: 'routh' });
  } else if (/(laplace|fungsi alih|h\(s\)|pecahan parsial)/.test(q)) {
    addUnique({ label: 'Modul 05 · Transformasi Laplace', type: 'module', targetId: 'mod-5-laplace-transfer' });
    addUnique({ label: 'Pustaka · Jembatan Integral SMA', type: 'library', targetId: 'prereq-integrals' });
  } else if (/(eigen|state.?space|matriks|e\^at|diagonal|redaman|pegas|massa|damper)/.test(q)) {
    addUnique({ label: 'Modul 03 · Eigenvalue', type: 'module', targetId: 'mod-3-eigenvalues' });
    addUnique({ label: 'Uji di Suspensi 3D', type: 'lab', targetId: 'vehicle3d' });
  } else if (/(linear|linier|superposisi|norma|vektor)/.test(q)) {
    addUnique({ label: 'Modul 01 · Linearitas & Norma', type: 'module', targetId: 'mod-1-linearity-norms' });
  } else if (moduleScopeId !== 'all') {
    const m = CURRICULUM_MODULES.find((x) => x.id === moduleScopeId);
    if (m) {
      addUnique({
        label: `Modul ${String(m.number).padStart(2, '0')} · ${m.shortTitle}`,
        type: 'module',
        targetId: m.id,
      });
    }
  }
  return links.slice(0, 3);
}

/** Build grounded pedagogical system prompt incorporating UB FILKOM Sistem Linier syllabus & 3D Vehicle case study */
export function buildSystemPrompt(moduleScopeId: string, style: AiTutorStyle): string {
  const mod = CURRICULUM_MODULES.find((m) => m.id === moduleScopeId);
  const ctx = mod ? MODULE_PEDAGOGY_CONTEXT[mod.id] : null;

  const styleGuide =
    style === 'hypothesis'
      ? 'Pengguna ingin MENGUJI HIPOTESIS atau bertanya bebas tentang pemahamannya. Jawab langsung pertanyaannya dengan tepat; jika berupa hipotesis, mulai dengan penilaian jujur (Tepat / Sebagian tepat / Kurang tepat), berikan bukti matematis & intuisi fisisnya, lalu tutup dengan 1 pertanyaan balik singkat.'
      : style === 'sma-bridge'
        ? 'Pengguna berbekal matematika SMA (integral awal & matriks dasar). Jawab langsung pertanyaannya mulai dari analogi sederhana atau konsep SMA, jelaskan setiap simbol baru secara gamblang tanpa melompati langkah aljabar, lalu kaitkan dengan contoh Suspensi Kendaraan 3D.'
        : 'Pengguna sedang berlatih UAS Esai 3 Nomor (60 menit, bahan awal hingga Fourier & Plot Bode). Jawab langsung dengan struktur rapi ala lembar jawaban esai: rumus dasar, langkah penurunan terurut, hasil akhir, dan 1 poin pengecekan cepat.';

  const syllabusOverview = CURRICULUM_MODULES.map(
    (m) => `Modul ${String(m.number).padStart(2, '0')} (${m.slides}): ${m.shortTitle}`
  ).join('; ');

  const focusedContext =
    mod && ctx
      ? `\nKonteks modul yang dipilih pengguna: Modul ${String(mod.number).padStart(2, '0')} (${mod.title}).\nAlasan dipelajari: ${ctx.whyLearn}\nKaitan Suspensi Mobil 3D: ${ctx.masterCaseSpotlight}\nRumus inti: ${mod.formulas.map((f) => `${f.label}: $${f.tex}$`).join(' | ')}`
      : `\nCakupan mata kuliah: ${syllabusOverview}.`;

  return `Kamu adalah Tutor AI Sistem Linier untuk mahasiswa Teknik Komputer FILKOM Universitas Brawijaya di aplikasi SISLIN Studio.
Pedoman wajib:
- Jawab SELALU dalam Bahasa Indonesia yang jelas, ramah, akurat secara matematis, dan langsung menjawab inti pertanyaan pengguna.
- Bila relevan, kaitkan ke Kasus Besar Suspensi Kendaraan 3D: $m\\ddot{y} + b\\dot{y} + ky = ku(t)$ dengan bentuk awal $m=1, k=25, b=2$, fungsi alih $H(s) = \\frac{25}{s^2+2s+25}$, $\\omega_n = 5\\text{ rad/s}$.
- Tulis seluruh persamaan matematika memakai LaTeX $...$ untuk rumus sebaris dan $$...$$ pada baris tersendiri untuk rumus blok.
- Jangan mengarang rumus salah; periksa tanda aljabar dan satuan ($\\omega = 2\\pi f$, $|H|_{\\text{dB}} = 20\\log_{10}|H|$).
- ${styleGuide}
${focusedContext}`;
}

/** Emergency fallback reference lookup when neither Ollama nor API key is configured */
function runOfflineReferenceFallback(
  userQuery: string,
  moduleScopeId: string
): { content: string; links: AiActionLink[] } {
  const q = userQuery.toLowerCase();
  const tokens = q
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  let bestMod = CURRICULUM_MODULES.find((m) => m.id === moduleScopeId) ?? CURRICULUM_MODULES[0];
  let bestScore = -1;
  for (const m of CURRICULUM_MODULES) {
    const ctx = MODULE_PEDAGOGY_CONTEXT[m.id];
    const hay = `${m.title} ${m.shortTitle} ${m.summary} ${ctx?.whyLearn || ''}`.toLowerCase();
    let sc = m.id === moduleScopeId ? 2 : 0;
    for (const tk of tokens) if (hay.includes(tk)) sc += 3;
    if (sc > bestScore) {
      bestScore = sc;
      bestMod = m;
    }
  }

  const matchedVar = GLOBAL_VARIABLE_GLOSSARY.find((v) =>
    tokens.some((tk) => v.name.toLowerCase().includes(tk) || v.symbolTex.toLowerCase().includes(tk))
  );
  const matchedPrereq = MATH_PREREQ_TOPICS.find((p) =>
    tokens.some((tk) => `${p.title} ${p.smaAnchor}`.toLowerCase().includes(tk))
  );

  const ctx = MODULE_PEDAGOGY_CONTEXT[bestMod.id];
  const links: AiActionLink[] = [
    { label: `Modul ${String(bestMod.number).padStart(2, '0')} · ${bestMod.shortTitle}`, type: 'module', targetId: bestMod.id },
    { label: 'Buka Suspensi 3D', type: 'lab', targetId: 'vehicle3d' },
  ];
  if (matchedPrereq) {
    links.push({ label: `Pustaka · ${matchedPrereq.title.split(':')[0]}`, type: 'library', targetId: matchedPrereq.id });
  }

  let content =
    `**Mode referensi darurat aktif (tanpa model LLM generatif).** Untuk jawaban generatif yang benar-benar membedah pertanyaanmu secara bebas, pilih **Ollama lokal** (atau **Google Gemini API**) di panel kanan.\n\n` +
    `Materi terdekat di silabus: **Modul ${String(bestMod.number).padStart(2, '0')} — ${bestMod.title}**.\n\n`;
  if (ctx) content += `${ctx.whyLearn}\n\n`;
  if (bestMod.formulas[0]) {
    content += `$$${bestMod.formulas[0].tex}$$\n`;
  }
  if (matchedVar) {
    content += `Variabel terkait: $${matchedVar.symbolTex}$ (${matchedVar.name}), bentuk awal \`${matchedVar.initialForm}\`.`;
  }
  return { content, links };
}

export async function askAiTutor(params: {
  config: AiConfig;
  history: ChatMessage[];
  userText: string;
  moduleScopeId: string;
  style: AiTutorStyle;
}): Promise<{ content: string; providerLabel: string; links?: AiActionLink[] }> {
  const { config, history, userText, moduleScopeId, style } = params;

  if (config.provider === 'local-builtin') {
    const local = runOfflineReferenceFallback(userText, moduleScopeId);
    return {
      content: local.content,
      providerLabel: 'Referensi cepat (tanpa LLM)',
      links: local.links,
    };
  }

  const systemPrompt = buildSystemPrompt(moduleScopeId, style);
  const recentHistory = history.slice(-8);
  const links = inferRelevantLinks(userText, moduleScopeId);

  if (config.provider === 'ollama') {
    const cleanBase = (config.ollamaUrl.trim() || 'http://127.0.0.1:11434').replace(/\/+$/, '');
    const model = config.ollamaModel.trim() || 'qwen2.5:3b';
    const messages = [
      { role: 'system', content: systemPrompt },
      ...recentHistory.map((m) => ({ role: m.role, content: m.content })),
      { role: 'user', content: userText },
    ];
    const body = JSON.stringify({
      model,
      messages,
      stream: false,
      options: {
        temperature: 0.4,
        num_ctx: 4096,
        num_predict: 900,
      },
    });

    const res = await performHttpRequest(
      `${cleanBase}/api/chat`,
      'POST',
      { 'Content-Type': 'application/json' },
      body
    );
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try {
        const parsed = JSON.parse(res.text);
        if (parsed?.error) msg = parsed.error;
      } catch {
        if (res.text) msg = res.text.slice(0, 220);
      }
      throw new Error(
        `Ollama lokal belum merespons (${msg}). Pastikan aplikasi Ollama sedang berjalan di latar belakang dan model ${model} sudah terpasang.`
      );
    }
    const data = JSON.parse(res.text);
    const rawText = String(data?.message?.content || '').trim();
    if (!rawText) {
      throw new Error('Ollama tidak mengembalikan teks jawaban.');
    }
    const tokPerSec =
      data?.eval_count && data?.eval_duration
        ? ` · ${(data.eval_count / (data.eval_duration / 1e9)).toFixed(0)} tok/s`
        : '';
    return {
      content: normalizeLatexDelimiters(rawText),
      providerLabel: `Ollama · ${model}${tokPerSec}`,
      links,
    };
  }

  if (config.provider === 'gemini') {
    const key = config.geminiApiKey.trim();
    if (!key) {
      throw new Error('API key Gemini masih kosong. Isi API key di panel kanan atau gunakan Ollama lokal.');
    }
    const model = config.geminiModel.trim() || DEFAULT_GEMINI_MODEL;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
    const contents = [
      ...recentHistory.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      })),
      { role: 'user', parts: [{ text: userText }] },
    ];
    const body = JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: { temperature: 0.45, maxOutputTokens: 2048 },
    });

    const res = await performHttpRequest(url, 'POST', { 'Content-Type': 'application/json' }, body);
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try {
        const parsed = JSON.parse(res.text);
        if (parsed?.error?.message) msg = parsed.error.message;
      } catch {
        if (res.text) msg = res.text.slice(0, 220);
      }
      throw new Error(`Gemini API gagal: ${msg}`);
    }
    const data = JSON.parse(res.text);
    const out =
      data?.candidates?.[0]?.content?.parts
        ?.map((p: { text?: string }) => p.text || '')
        .join('')
        .trim() || 'Model tidak mengembalikan teks jawaban.';
    return {
      content: normalizeLatexDelimiters(out),
      providerLabel: `Gemini · ${model}`,
      links,
    };
  }

  // OpenAI-compatible (LM Studio, OpenAI, Groq, OpenRouter)
  const url = config.compatBaseUrl.trim();
  if (!url) {
    throw new Error('Base URL endpoint belum diisi.');
  }
  const model = config.compatModel.trim() || 'local-model';
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (config.compatApiKey.trim()) {
    headers['Authorization'] = `Bearer ${config.compatApiKey.trim()}`;
  }
  const messages = [
    { role: 'system', content: systemPrompt },
    ...recentHistory.map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: userText },
  ];
  const body = JSON.stringify({ model, messages, temperature: 0.45 });
  const res = await performHttpRequest(url, 'POST', headers, body);
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const parsed = JSON.parse(res.text);
      if (parsed?.error?.message) msg = parsed.error.message;
    } catch {
      if (res.text) msg = res.text.slice(0, 220);
    }
    throw new Error(`Endpoint AI gagal: ${msg}`);
  }
  const data = JSON.parse(res.text);
  const out = data?.choices?.[0]?.message?.content?.trim() || 'Model tidak mengembalikan teks jawaban.';
  return {
    content: normalizeLatexDelimiters(out),
    providerLabel: model,
    links,
  };
}
