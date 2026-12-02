import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  EyeOff,
  RefreshCw,
  Send,
  Settings2,
  Trash2,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { LabId } from '../data/types';
import {
  AiActionLink,
  AiConfig,
  AiProviderMode,
  AiTutorStyle,
  askAiTutor,
  ChatMessage,
  DEFAULT_AI_CONFIG,
  DEFAULT_GEMINI_MODEL,
  DEPRECATED_GEMINI_MODELS,
  detectGeminiModels,
  detectOllamaModels,
} from '../utils/aiTutorEngine';
import { MathTex, RichMathText } from '../components/MathTex';
import LatticeLoader from '../components/ui/LatticeLoader';

interface AiTutorViewProps {
  initialModuleScope?: string;
  onOpenModule: (moduleId: string) => void;
  onOpenLab: (labId: LabId) => void;
  onOpenLibraryTopic: (topicId: string) => void;
}

const CONFIG_STORAGE_KEY = 'sislin_studio_ai_config_v2';
const CHAT_STORAGE_KEY = 'sislin_studio_ai_chat_v1';

const STARTER_PROMPTS = [
  'Hipotesisku: kalau redaman b diperbesar terus, suspensi mobil pasti makin nyaman. Benar tidak?',
  'Kenapa kita harus mempelajari Plot Bode kalau di Fourier sudah ada spektrum frekuensi?',
  'Bekalku baru sampai integral awal SMA. Bagaimana cara cepat memahami Transformasi Laplace?',
  'Jika massa mobil m digandakan sementara pegas k tetap, apa efeknya ke frekuensi resonansi dan Plot Bode?',
];

function loadConfig(): AiConfig {
  const isHostedWeb =
    typeof window !== 'undefined' &&
    !window.sislinAI &&
    window.location.protocol === 'https:';
  const baseDefault: AiConfig = {
    ...DEFAULT_AI_CONFIG,
    provider: isHostedWeb ? 'gemini' : DEFAULT_AI_CONFIG.provider,
  };
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return baseDefault;
    const merged: AiConfig = { ...baseDefault, ...JSON.parse(raw) };
    // Auto-migrate deprecated Gemini 2.x / 1.5 model IDs to current active default
    if (!merged.geminiModel || DEPRECATED_GEMINI_MODELS.has(merged.geminiModel)) {
      merged.geminiModel = DEFAULT_GEMINI_MODEL;
    }
    return merged;
  } catch {
    return baseDefault;
  }
}

function loadMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Render assistant/user prose containing display $$...$$ math blocks, numbered/bullet lists, headings, and inline $...$ / **...** */
const AiMessageContent: React.FC<{ content: string }> = ({ content }) => {
  const blocks = content.split(/(\$\$[\s\S]*?\$\$)/g);
  return (
    <div className="space-y-3 type-body prose-measure">
      {blocks.map((block, bIdx) => {
        if (block.startsWith('$$') && block.endsWith('$$')) {
          const tex = block.slice(2, -2).trim();
          return <MathTex key={bIdx} tex={tex} block />;
        }
        const lines = block
          .split('\n')
          .map((l) => l.trimEnd())
          .filter((l) => l.trim().length > 0);
        return lines.map((line, lIdx) => {
          const trimmed = line.trim();
          if (trimmed.startsWith('### ')) {
            return (
              <div key={`${bIdx}-${lIdx}`} className="text-[16.5px] font-semibold text-[#ededed] pt-1">
                <RichMathText text={trimmed.slice(4)} />
              </div>
            );
          }
          if (trimmed.startsWith('## ')) {
            return (
              <div key={`${bIdx}-${lIdx}`} className="text-[17.5px] font-semibold text-[#ededed] pt-1">
                <RichMathText text={trimmed.slice(3)} />
              </div>
            );
          }
          if (trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ')) {
            return (
              <div key={`${bIdx}-${lIdx}`} className="flex gap-2.5 pl-1">
                <span className="font-mono text-[#85858b] select-none">—</span>
                <span>
                  <RichMathText text={trimmed.slice(2)} />
                </span>
              </div>
            );
          }
          return (
            <p key={`${bIdx}-${lIdx}`}>
              <RichMathText text={trimmed} />
            </p>
          );
        });
      })}
    </div>
  );
};

export const AiTutorView: React.FC<AiTutorViewProps> = ({
  initialModuleScope = 'all',
  onOpenModule,
  onOpenLab,
  onOpenLibraryTopic,
}) => {
  const [config, setConfig] = useState<AiConfig>(() => loadConfig());
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadMessages());
  const [moduleScopeId, setModuleScopeId] = useState<string>(initialModuleScope);
  const [style, setStyle] = useState<AiTutorStyle>('hypothesis');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [configSavedNotice, setConfigSavedNotice] = useState(false);

  const [ollamaStatus, setOllamaStatus] = useState<{
    checking: boolean;
    reachable: boolean;
    models: string[];
    error?: string;
  }>({ checking: true, reachable: false, models: [] });

  const [geminiModelsState, setGeminiModelsState] = useState<{
    loading: boolean;
    models: string[];
    error?: string;
  }>({ loading: false, models: [] });

  const probeGeminiModels = useCallback(async (apiKey: string) => {
    const clean = apiKey.trim();
    if (!clean) {
      setGeminiModelsState({ loading: false, models: [] });
      return;
    }
    setGeminiModelsState((s) => ({ ...s, loading: true, error: undefined }));
    const res = await detectGeminiModels(clean);
    setGeminiModelsState({
      loading: false,
      models: res.models,
      error: res.ok ? undefined : res.error,
    });
    if (res.ok && res.models.length > 0) {
      setConfig((prev) => {
        if (res.models.includes(prev.geminiModel)) return prev;
        const preferred = res.models.includes(DEFAULT_GEMINI_MODEL)
          ? DEFAULT_GEMINI_MODEL
          : res.models[0];
        const updated = { ...prev, geminiModel: preferred };
        try {
          localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
    }
  }, []);

  const endRef = useRef<HTMLDivElement>(null);

  const saveConfig = useCallback((next: AiConfig, silent = false) => {
    setConfig(next);
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(next));
      if (!silent) {
        setConfigSavedNotice(true);
        setTimeout(() => setConfigSavedNotice(false), 1800);
      }
    } catch {
      // ignore
    }
  }, []);

  const probeOllama = useCallback(
    async (targetUrl: string) => {
      setOllamaStatus((s) => ({ ...s, checking: true }));
      const res = await detectOllamaModels(targetUrl);
      setOllamaStatus({
        checking: false,
        reachable: res.reachable,
        models: res.models,
        error: res.error,
      });
      if (res.reachable && res.models.length > 0) {
        setConfig((prev) => {
          const preferred =
            res.models.find((m) => m.startsWith('qwen2.5:3b')) ||
            res.models.find((m) => m === prev.ollamaModel) ||
            res.models[0];
          const updated: AiConfig = {
            ...prev,
            ollamaModel: preferred,
            // Auto-upgrade from emergency fallback to live local Ollama if detected
            provider: prev.provider === 'local-builtin' ? 'ollama' : prev.provider,
          };
          try {
            localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(updated));
          } catch {
            // ignore
          }
          return updated;
        });
      }
    },
    []
  );

  useEffect(() => {
    probeOllama(config.ollamaUrl);
    if (config.geminiApiKey.trim().length > 20) {
      probeGeminiModels(config.geminiApiKey);
    }
    // Run once on mount for saved endpoints
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleActionLink = (link: AiActionLink) => {
    if (link.type === 'module') onOpenModule(link.targetId);
    else if (link.type === 'lab') onOpenLab(link.targetId as LabId);
    else onOpenLibraryTopic(link.targetId);
  };

  const handleSend = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestampIso: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await askAiTutor({
        config,
        history: messages,
        userText: text,
        moduleScopeId,
        style,
      });
      const botMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: res.content,
        timestampIso: new Date().toISOString(),
        providerLabel: res.providerLabel,
        links: res.links,
      };
      setMessages([...nextHistory, botMsg]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Terjadi kendala saat memanggil model AI.');
    } finally {
      setLoading(false);
    }
  };

  const activeProviderBadge =
    config.provider === 'ollama'
      ? ollamaStatus.checking
        ? { dot: '#e5a94c', label: 'Memeriksa Ollama lokal...' }
        : ollamaStatus.reachable
          ? { dot: '#4cc38a', label: `Ollama aktif · ${config.ollamaModel}` }
          : { dot: '#e5484d', label: 'Ollama lokal belum aktif' }
      : config.provider === 'gemini'
        ? {
            dot: config.geminiApiKey.trim() ? '#4cc38a' : '#e5a94c',
            label: config.geminiApiKey.trim()
              ? `Gemini · ${config.geminiModel}`
              : 'Gemini (API key belum diisi)',
          }
        : config.provider === 'openai-compat'
          ? { dot: '#4cc38a', label: `OpenAI-Compat · ${config.compatModel}` }
          : { dot: '#85858b', label: 'Referensi cepat (tanpa LLM)' };

  return (
    <div className="space-y-5 view-enter">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <h1 className="type-display text-[#ededed]">
            Tutor AI generatif &amp; uji hipotesis
          </h1>
          <p className="type-body prose-measure text-[#a1a1a6]">
            Ajukan pertanyaan bebas atau tuliskan hipotesis pemahamanmu sendiri. Terhubung langsung dengan LLM lokal Ollama (100% offline di GPU) maupun Google Gemini API.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[13.5px] font-mono text-[#a1a1a6] px-3.5 min-h-[36px] rounded-lg bg-[#19191b] border border-white/[0.08]">
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: activeProviderBadge.dot }}
          />
          <span>{activeProviderBadge.label}</span>
        </div>
      </div>

      {/* Main 12-col Split: Chat Workbench (8) + Model Config (4) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left 8 cols: Conversation */}
        <div className="xl:col-span-8 surface-card rounded-xl flex flex-col overflow-hidden">
          {/* Context & Style Toolbar */}
          <div className="px-4 py-3 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="ai-mod-scope" className="text-[13.5px] text-[#85858b]">
                Konteks
              </label>
              <select
                id="ai-mod-scope"
                value={moduleScopeId}
                onChange={(e) => setModuleScopeId(e.target.value)}
                className="h-9 px-3 rounded-lg bg-[#111113] border border-white/[0.1] text-[14px] text-[#ededed] focus:border-[#e5a94c]/60 focus:outline-none"
              >
                <option value="all">Semua materi (Slide 1–12)</option>
                {CURRICULUM_MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    Modul {String(m.number).padStart(2, '0')} · {m.shortTitle}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex gap-1 bg-[#111113] p-1 rounded-lg border border-white/[0.08]">
                {[
                  { id: 'hypothesis', label: 'Uji hipotesis' },
                  { id: 'sma-bridge', label: 'Level SMA' },
                  { id: 'uas-essay', label: 'Format UAS' },
                ].map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setStyle(st.id as AiTutorStyle)}
                    className={`px-3 min-h-[30px] rounded text-[13.5px] font-medium cursor-pointer transition-colors ${
                      style === st.id
                        ? 'bg-[#232325] text-[#ededed]'
                        : 'text-[#85858b] hover:text-[#ededed]'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>

              {messages.length > 0 && (
                <button
                  onClick={() => {
                    setMessages([]);
                    setErrorMsg(null);
                  }}
                  title="Bersihkan percakapan"
                  className="btn-secondary min-h-[36px] px-3 rounded-lg text-[13.5px] flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4 text-[#a1a1a6]" strokeWidth={1.5} />
                  <span>Bersihkan</span>
                </button>
              )}
            </div>
          </div>

          {/* Messages Viewport */}
          <div className="p-5 min-h-[430px] max-h-[560px] overflow-y-auto bg-[#111113] space-y-4">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col justify-center space-y-5 py-6">
                <div className="space-y-2 max-w-xl">
                  <div className="type-h3 text-[#ededed]">
                    Ajukan pertanyaan bebas atau uji hipotesismu
                  </div>
                  <p className="text-[15px] text-[#85858b] leading-relaxed prose-measure">
                    Model generatif akan mengevaluasi dugaanmu, membuktikannya dengan rumus LaTeX, mengaitkannya ke Suspensi Kendaraan 3D, dan memberi pertanyaan pancingan balik.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {STARTER_PROMPTS.map((sp) => (
                    <button
                      key={sp}
                      onClick={() => handleSend(sp)}
                      className="text-left p-4 rounded-lg bg-[#19191b] border border-white/[0.08] hover:border-[#e5a94c]/45 text-[14.5px] text-[#a1a1a6] hover:text-[#ededed] leading-relaxed transition-colors cursor-pointer"
                    >
                      {sp}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-xl px-4.5 py-3.5 space-y-2.5 ${
                      m.role === 'user'
                        ? 'bg-[#232325] border border-white/[0.1] text-[#ededed]'
                        : 'bg-[#19191b] border border-white/[0.08] text-[#ededed]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 text-[12.5px] font-mono text-[#85858b]">
                      <span>{m.role === 'user' ? 'Kamu' : 'Tutor SISLIN'}</span>
                      {m.providerLabel && <span>{m.providerLabel}</span>}
                    </div>

                    <AiMessageContent content={m.content} />

                    {m.links && m.links.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2.5 border-t border-white/[0.06]">
                        {m.links.map((lk) => (
                          <button
                            key={`${lk.type}-${lk.targetId}`}
                            onClick={() => handleActionLink(lk)}
                            className="px-3 min-h-[32px] rounded-md bg-[#141415] border border-white/[0.08] hover:border-[#e5a94c]/45 text-[13px] text-[#ededed] flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <span>{lk.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#85858b]" strokeWidth={1.5} />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}

            {loading && (
              <div className="px-2 py-1 text-[#a1a1a6]">
                <LatticeLoader
                  status="working"
                  pattern="sweep"
                  grid={4}
                  shape="square"
                  cellSize={4}
                  gap={2}
                  fontSize={12}
                  color="var(--accent)"
                  showTimer={true}
                  label={
                    config.provider === 'ollama'
                      ? `Menyusun jawaban dengan ${config.ollamaModel}`
                      : 'Menyusun analisis dan verifikasi matematis'
                  }
                />
              </div>
            )}

            {errorMsg && (
              <div className="rounded-r-lg bg-[#19191b] border-l-2 border-l-[#e5484d] border-y border-r border-white/[0.06] px-3.5 py-2.5 text-xs text-[#a1a1a6]">
                <span className="text-[#ededed] font-medium">Kendala koneksi: </span>
                {errorMsg}
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input Composer */}
          <div className="p-3.5 border-t border-white/[0.08] bg-[#19191b] flex items-end gap-2.5">
            <textarea
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Tulis pertanyaan bebas atau hipotesismu di sini (Enter kirim, Shift+Enter baris baru)"
              className="flex-1 rounded-lg bg-[#111113] border border-white/[0.1] focus:border-[#e5a94c]/60 focus:outline-none px-3.5 py-2.5 text-[15px] text-[#ededed] placeholder:text-[#85858b] resize-none transition-colors"
            />
            <button
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="btn-primary min-h-[44px] px-4.5 rounded-lg text-[14.5px] font-medium flex items-center gap-2 disabled:opacity-45 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" strokeWidth={1.75} />
              <span>Kirim</span>
            </button>
          </div>
        </div>

        {/* Right 4 cols: Generative Model Provider Settings — sticky while scrolling */}
        <div className="xl:col-span-4 xl:sticky xl:top-[76px] self-start surface-card rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[16px] font-semibold text-[#ededed]">
              <Settings2 className="w-4 h-4 text-[#a1a1a6]" strokeWidth={1.5} />
              <span>Mesin model AI</span>
            </div>
            {configSavedNotice && (
              <span className="text-[12.5px] font-mono text-[#4cc38a]">Tersimpan</span>
            )}
          </div>

          {/* Provider Switcher */}
          <div className="space-y-2">
            {[
              {
                id: 'ollama',
                title: 'Ollama lokal (100% offline)',
                desc: 'Menjalankan model LLM terbuka langsung di GPU/CPU laptop tanpa API key',
              },
              {
                id: 'gemini',
                title: 'Google Gemini API',
                desc: 'Penalaran cloud terkuat dengan API key gratis dari Google AI Studio',
              },
              {
                id: 'openai-compat',
                title: 'LM Studio / OpenAI / Groq',
                desc: 'Endpoint kustom yang kompatibel dengan protokol Chat Completions',
              },
              {
                id: 'local-builtin',
                title: 'Referensi cepat (tanpa LLM)',
                desc: 'Pencocokan materi darurat jika belum ada Ollama maupun internet',
              },
            ].map((opt) => {
              const active = config.provider === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => saveConfig({ ...config, provider: opt.id as AiProviderMode })}
                  className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#232325] border-[#e5a94c]/45 text-[#ededed]'
                      : 'bg-[#141415] border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14.5px] font-medium text-[#ededed]">{opt.title}</span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        active ? 'bg-[#e5a94c]' : 'bg-[#3f3f46]'
                      }`}
                    />
                  </div>
                  <p className="text-[13.5px] text-[#85858b] mt-1 leading-snug">{opt.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Ollama Configuration */}
          {config.provider === 'ollama' && (
            <div className="space-y-3 pt-2 border-t border-white/[0.08]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-[#a1a1a6]">
                  Status:{' '}
                  <span
                    className={`font-mono ${
                      ollamaStatus.reachable ? 'text-[#4cc38a]' : 'text-[#e5484d]'
                    }`}
                  >
                    {ollamaStatus.checking
                      ? 'Mengecek...'
                      : ollamaStatus.reachable
                        ? `Terhubung (${ollamaStatus.models.length} model)`
                        : 'Tidak terdeteksi'}
                  </span>
                </span>
                <button
                  onClick={() => probeOllama(config.ollamaUrl)}
                  className="btn-secondary h-7 px-2.5 rounded-md text-[11px] flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" strokeWidth={1.5} />
                  <span>Deteksi ulang</span>
                </button>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#a1a1a6] block">Model terpasang di Ollama</label>
                {ollamaStatus.models.length > 0 ? (
                  <select
                    value={config.ollamaModel}
                    onChange={(e) => saveConfig({ ...config, ollamaModel: e.target.value })}
                    className="w-full h-9 px-2.5 rounded-lg bg-[#111113] border border-white/[0.1] text-xs font-mono text-[#ededed] focus:border-[#e5a94c]/60 focus:outline-none"
                  >
                    {ollamaStatus.models.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={config.ollamaModel}
                    onChange={(e) => saveConfig({ ...config, ollamaModel: e.target.value })}
                    className="w-full h-9 px-3 rounded-lg bg-[#111113] border border-white/[0.1] text-xs font-mono text-[#ededed] focus:border-[#e5a94c]/60 focus:outline-none"
                  />
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs text-[#a1a1a6] block">Alamat server Ollama</label>
                <input
                  type="text"
                  value={config.ollamaUrl}
                  onChange={(e) => saveConfig({ ...config, ollamaUrl: e.target.value })}
                  className="w-full h-9 px-3 rounded-lg bg-[#111113] border border-white/[0.1] text-xs font-mono text-[#ededed] focus:border-[#e5a94c]/60 focus:outline-none"
                />
              </div>

              {!ollamaStatus.checking && !ollamaStatus.reachable && (
                <div className="rounded-lg bg-[#141415] border border-white/[0.08] p-3 text-[11.5px] text-[#a1a1a6] leading-relaxed">
                  Jika Ollama belum berjalan di perangkat ini, buka aplikasi Ollama dari Start Menu atau pasang dari <span className="font-mono text-[#ededed]">ollama.com</span> lalu jalankan <span className="font-mono text-[#ededed]">ollama pull qwen2.5:3b</span>.
                </div>
              )}
            </div>
          )}

          {/* Gemini Configuration */}
          {config.provider === 'gemini' && (
            <div className="space-y-3 pt-2 border-t border-white/[0.08]">
              <div className="space-y-1">
                <label className="text-xs text-[#a1a1a6] block">Gemini API key</label>
                <div className="relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={config.geminiApiKey}
                    onChange={(e) => saveConfig({ ...config, geminiApiKey: e.target.value })}
                    placeholder="AIza..."
                    className="w-full h-9 pl-3 pr-9 rounded-lg bg-[#111113] border border-white/[0.1] text-xs font-mono text-[#ededed] focus:border-[#e5a94c]/60 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((s) => !s)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#85858b] hover:text-[#ededed] cursor-pointer"
                  >
                    {showKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs text-[#a1a1a6] block">Model Gemini</label>
                  <button
                    type="button"
                    disabled={!config.geminiApiKey.trim() || geminiModelsState.loading}
                    onClick={() => probeGeminiModels(config.geminiApiKey)}
                    className="btn-secondary h-7 px-2 rounded-md text-[11px] flex items-center gap-1 disabled:opacity-45 cursor-pointer"
                  >
                    <RefreshCw
                      className={`w-3 h-3 ${geminiModelsState.loading ? 'animate-spin' : ''}`}
                      strokeWidth={1.5}
                    />
                    <span>{geminiModelsState.loading ? 'Memuat...' : 'Muat daftar model'}</span>
                  </button>
                </div>
                <select
                  value={config.geminiModel}
                  onChange={(e) => saveConfig({ ...config, geminiModel: e.target.value })}
                  className="w-full h-9 px-2.5 rounded-lg bg-[#111113] border border-white/[0.1] text-xs font-mono text-[#ededed] focus:border-[#e5a94c]/60 focus:outline-none"
                >
                  {geminiModelsState.models.length > 0 ? (
                    geminiModelsState.models.map((m) => (
                      <option key={m} value={m}>
                        {m}
                        {m === DEFAULT_GEMINI_MODEL ? ' (rekomendasi)' : ''}
                      </option>
                    ))
                  ) : (
                    <>
                      <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (cepat &amp; hemat)</option>
                      <option value="gemini-3.6-flash">gemini-3.6-flash</option>
                    </>
                  )}
                </select>
                {geminiModelsState.models.length > 0 && (
                  <p className="text-[11px] font-mono text-[#4cc38a]">
                    {geminiModelsState.models.length} model aktif terdeteksi dari API key-mu
                  </p>
                )}
                {geminiModelsState.error && (
                  <p className="text-[11px] text-[#e5484d] leading-snug">
                    {geminiModelsState.error}
                  </p>
                )}
              </div>
              <p className="text-[11.5px] text-[#85858b] leading-relaxed">
                API key gratis bisa dibuat di aistudio.google.com dan hanya tersimpan lokal di browser ini. Setelah menempel API key, klik <span className="text-[#ededed]">Muat daftar model</span> untuk melihat seluruh model aktif.
              </p>
            </div>
          )}

          {/* OpenAI-Compatible Configuration */}
          {config.provider === 'openai-compat' && (
            <div className="space-y-3 pt-2 border-t border-white/[0.08]">
              <div className="flex flex-wrap gap-1.5">
                {[
                  {
                    label: 'LM Studio',
                    url: 'http://localhost:1234/v1/chat/completions',
                    model: 'local-model',
                  },
                  {
                    label: 'OpenAI',
                    url: 'https://api.openai.com/v1/chat/completions',
                    model: 'gpt-4o-mini',
                  },
                  {
                    label: 'Groq',
                    url: 'https://api.groq.com/openai/v1/chat/completions',
                    model: 'llama-3.3-70b-versatile',
                  },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() =>
                      saveConfig({
                        ...config,
                        compatBaseUrl: preset.url,
                        compatModel: preset.model,
                      })
                    }
                    className="px-2 h-6 rounded bg-[#141415] border border-white/[0.08] hover:border-[#e5a94c]/45 text-[11px] text-[#a1a1a6] hover:text-[#ededed] cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="space-y-1">
                <label className="text-xs text-[#a1a1a6] block">Endpoint URL</label>
                <input
                  type="text"
                  value={config.compatBaseUrl}
                  onChange={(e) => saveConfig({ ...config, compatBaseUrl: e.target.value })}
                  className="w-full h-9 px-3 rounded-lg bg-[#111113] border border-white/[0.1] text-xs font-mono text-[#ededed] focus:border-[#e5a94c]/60 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-[#a1a1a6] block">Nama model</label>
                <input
                  type="text"
                  value={config.compatModel}
                  onChange={(e) => saveConfig({ ...config, compatModel: e.target.value })}
                  className="w-full h-9 px-3 rounded-lg bg-[#111113] border border-white/[0.1] text-xs font-mono text-[#ededed] focus:border-[#e5a94c]/60 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-[#a1a1a6] block">API key (opsional untuk lokal)</label>
                <input
                  type={showKey ? 'text' : 'password'}
                  value={config.compatApiKey}
                  onChange={(e) => saveConfig({ ...config, compatApiKey: e.target.value })}
                  placeholder="Kosongkan untuk server lokal"
                  className="w-full h-9 px-3 rounded-lg bg-[#111113] border border-white/[0.1] text-xs font-mono text-[#ededed] focus:border-[#e5a94c]/60 focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
