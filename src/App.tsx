import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  FileText,
  Film,
  FlaskConical,
  LayoutGrid,
  Library,
  ListChecks,
  Menu,
  MessageSquare,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  X,
} from 'lucide-react';
import { AppTab, ExamAttemptRecord, LabId } from './data/types';
import { CORE_UAS_MODULES, CURRICULUM_MODULES } from './data/curriculum';
import { QUIZ_BANK } from './data/quizBank';
import { MATH_PREREQ_TOPICS } from './data/mathLibrary';
import { VIDEO_LESSONS, getVideoByModuleId } from './data/videoLessons';
import { ThemeMode } from './utils/theme';
import { DashboardView } from './views/DashboardView';
import { CurriculumView } from './views/CurriculumView';
import { VideoTheaterView } from './views/VideoTheaterView';
import { LabsView } from './views/LabsView';
import { ExamSimulatorView } from './views/ExamSimulatorView';
import { QuizDrillView } from './views/QuizDrillView';
import { FormulaSheetView } from './views/FormulaSheetView';
import { MathLibraryView } from './views/MathLibraryView';
import { AiTutorView } from './views/AiTutorView';

const STORAGE_KEY = 'sislin_studio_ub_2026_v1';
const THEME_STORAGE_KEY = 'sislin_studio_theme_v1';
const SIDEBAR_STORAGE_KEY = 'sislin_studio_sidebar_v1';

interface PersistedState {
  completedModules: string[];
  solvedPracticeModuleIds: string[];
  watchedVideoIds: string[];
  correctQuizIds: string[];
  examHistory: ExamAttemptRecord[];
}

function loadPersisted(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        completedModules: [],
        solvedPracticeModuleIds: [],
        watchedVideoIds: [],
        correctQuizIds: [],
        examHistory: [],
      };
    }
    const parsed = JSON.parse(raw);
    return {
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      solvedPracticeModuleIds: Array.isArray(parsed.solvedPracticeModuleIds)
        ? parsed.solvedPracticeModuleIds
        : [],
      watchedVideoIds: Array.isArray(parsed.watchedVideoIds) ? parsed.watchedVideoIds : [],
      correctQuizIds: Array.isArray(parsed.correctQuizIds) ? parsed.correctQuizIds : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    };
  } catch {
    return {
      completedModules: [],
      solvedPracticeModuleIds: [],
      watchedVideoIds: [],
      correctQuizIds: [],
      examHistory: [],
    };
  }
}

function loadTheme(): ThemeMode {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function loadSidebarOpen(): boolean {
  try {
    const raw = localStorage.getItem(SIDEBAR_STORAGE_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

/** Flat monochrome mark representing a damped sinusoidal step response — no gradient, no glow */
const SislinMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M3 16.5H21" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.25" strokeLinecap="round" />
    <path
      d="M3 16.5C5.2 16.5 6.4 5.5 8.8 5.5C11.2 5.5 11.6 18.5 13.8 18.5C15.8 18.5 16.4 13 18.2 13C19.5 13 20.2 15.2 21 15.2"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="8.8" cy="5.5" r="1.6" fill="var(--accent)" />
  </svg>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(CURRICULUM_MODULES[0].id);
  const [selectedVideoId, setSelectedVideoId] = useState<string>(VIDEO_LESSONS[0].id);
  const [activeLab, setActiveLab] = useState<LabId>('vehicle3d');
  const [selectedPrereqId, setSelectedPrereqId] = useState<string>(MATH_PREREQ_TOPICS[0].id);
  const [aiModuleScope, setAiModuleScope] = useState<string>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => loadSidebarOpen());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [state, setState] = useState<PersistedState>(() => loadPersisted());

  const toggleTheme = () => {
    // Disable transitions for 1 paint frame so surfaces, borders & text flip simultaneously (interfaces.dev)
    document.documentElement.classList.add('theme-switching');
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.documentElement.classList.remove('theme-switching');
      });
    });
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(sidebarOpen));
    } catch {
      // ignore
    }
    // Dispatch resize after sidebar slide transition so 3D WebGL viewports resize cleanly
    const t = window.setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 240);
    return () => window.clearTimeout(t);
  }, [sidebarOpen]);

  // Keyboard shortcut Ctrl+B to collapse/expand left sidebar smoothly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        setSidebarOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const toggleModuleComplete = (id: string) => {
    setState((prev) => {
      const exists = prev.completedModules.includes(id);
      return {
        ...prev,
        completedModules: exists
          ? prev.completedModules.filter((m) => m !== id)
          : [...prev.completedModules, id],
      };
    });
  };

  const markPracticeSolved = (moduleId: string) => {
    setState((prev) =>
      prev.solvedPracticeModuleIds.includes(moduleId)
        ? prev
        : {
            ...prev,
            solvedPracticeModuleIds: [...prev.solvedPracticeModuleIds, moduleId],
          }
    );
  };

  const toggleVideoWatched = (videoId: string) => {
    setState((prev) => {
      const exists = prev.watchedVideoIds.includes(videoId);
      return {
        ...prev,
        watchedVideoIds: exists
          ? prev.watchedVideoIds.filter((v) => v !== videoId)
          : [...prev.watchedVideoIds, videoId],
      };
    });
  };

  const markVideoWatched = (videoId: string) => {
    setState((prev) =>
      prev.watchedVideoIds.includes(videoId)
        ? prev
        : { ...prev, watchedVideoIds: [...prev.watchedVideoIds, videoId] }
    );
  };

  const markQuizCorrect = (id: string) => {
    setState((prev) =>
      prev.correctQuizIds.includes(id)
        ? prev
        : { ...prev, correctQuizIds: [...prev.correctQuizIds, id] }
    );
  };

  const resetQuizProgress = () => {
    setState((prev) => ({ ...prev, correctQuizIds: [] }));
  };

  const saveExamAttempt = (record: ExamAttemptRecord) => {
    setState((prev) => ({
      ...prev,
      examHistory: [record, ...prev.examHistory].slice(0, 20),
    }));
  };

  const openModule = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    setActiveTab('curriculum');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const openLab = (labId: LabId) => {
    setActiveLab(labId);
    setActiveTab('labs');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const openLibraryTopic = (topicId: string) => {
    setSelectedPrereqId(topicId);
    setActiveTab('library');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const openAiForModule = (moduleId: string) => {
    setAiModuleScope(moduleId);
    setActiveTab('ai');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const openVideoForModule = (moduleId: string) => {
    const matched = getVideoByModuleId(moduleId);
    if (matched) setSelectedVideoId(matched.id);
    setActiveTab('videos');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  const navItems: {
    id: AppTab;
    label: string;
    meta?: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'dashboard', label: 'Ringkasan', icon: <LayoutGrid className="w-4 h-4" strokeWidth={1.5} /> },
    { id: 'curriculum', label: 'Materi & studi kasus', meta: '10', icon: <BookOpen className="w-4 h-4" strokeWidth={1.5} /> },
    { id: 'videos', label: 'Video animasi', meta: String(VIDEO_LESSONS.length), icon: <Film className="w-4 h-4" strokeWidth={1.5} /> },
    { id: 'labs', label: 'Laboratorium 2D/3D', meta: '6', icon: <FlaskConical className="w-4 h-4" strokeWidth={1.5} /> },
    { id: 'exam', label: 'Simulasi UAS esai', meta: '60m', icon: <ClipboardCheck className="w-4 h-4" strokeWidth={1.5} /> },
    { id: 'quiz', label: 'Bank soal modul', meta: String(QUIZ_BANK.length), icon: <ListChecks className="w-4 h-4" strokeWidth={1.5} /> },
    { id: 'formulas', label: 'Ringkasan rumus', icon: <FileText className="w-4 h-4" strokeWidth={1.5} /> },
    { id: 'library', label: 'Pustaka dasar', meta: '6', icon: <Library className="w-4 h-4" strokeWidth={1.5} /> },
    { id: 'ai', label: 'Tutor AI', icon: <MessageSquare className="w-4 h-4" strokeWidth={1.5} /> },
  ];

  const activeNav = navItems.find((n) => n.id === activeTab) ?? navItems[0];
  const coreDoneCount = CORE_UAS_MODULES.filter((m) => state.completedModules.includes(m.id)).length;

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed] flex flex-col lg:flex-row">
      {/* Desktop Collapsible Slide-Out Sidebar — 256px, slides fully off-screen left when closed */}
      <aside
        aria-hidden={!sidebarOpen}
        className={`hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 border-r border-white/[0.08] bg-[#0f0f10] z-30 select-none transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none'
        }`}
      >
        {/* Brand row: 56px height matching top bar */}
        <div className="h-14 px-4 flex items-center gap-2.5 border-b border-white/[0.08]">
          <SislinMark className="w-5 h-5 text-[#ededed] shrink-0" />
          <span className="text-[16px] font-semibold tracking-[-0.015em] text-[#ededed] truncate">
            SISLIN Studio
          </span>
          <button
            onClick={() => setSidebarOpen(false)}
            title="Sembunyikan navigasi (Ctrl+B)"
            aria-label="Sembunyikan navigasi"
            className="ml-auto h-8 w-8 rounded-md flex items-center justify-center text-[#85858b] hover:text-[#ededed] hover:bg-white/[0.04] transition-colors cursor-pointer"
          >
            <PanelLeftClose className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Navigation list: comfortable 40px touch/scan rows */}
        <div className="flex-1 px-3 py-4 overflow-y-auto">
          <div className="px-2.5 mb-2 text-[13px] font-medium text-[#85858b]">
            Navigasi
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    window.scrollTo({ top: 0 });
                  }}
                  className={`relative w-full h-10 px-2.5 rounded-lg flex items-center gap-2.5 text-left cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e5a94c] ${
                    active
                      ? 'nav-active-row text-[#ededed]'
                      : 'border border-transparent text-[#a1a1a6] hover:text-[#ededed] hover:bg-white/[0.04]'
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 bottom-2 w-[2px] rounded-r bg-[#e5a94c]"
                    />
                  )}
                  <span className={`w-4 h-4 flex items-center justify-center shrink-0 ${active ? 'text-[#ededed]' : 'text-[#85858b]'}`}>
                    {item.icon}
                  </span>
                  <span className="text-[14.5px] font-normal truncate">{item.label}</span>
                  {item.meta && (
                    <span className="ml-auto font-mono text-[12px] tabular-nums text-[#85858b]">
                      {item.meta}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Secondary contextual index: Scope & Progress */}
          <div className="mt-5 pt-5 border-t border-white/[0.08]">
            <div className="px-2.5 mb-2 text-[13px] font-medium text-[#85858b]">
              Cakupan materi
            </div>
            <div className="space-y-1 px-2.5">
              {[
                { label: 'State-space & eigen', slides: '1–5', dot: 'var(--accent)', mod: 'mod-4-solving-statespace' },
                { label: 'Laplace & kestabilan', slides: '6–7', dot: 'var(--accent)', mod: 'mod-6-stability-routh' },
                { label: 'Fourier, Bode & filter', slides: '8–10', dot: 'var(--accent)', mod: 'mod-7-fourier-bode' },
                { label: 'Diskrit, FFT & Z', slides: '10–12', dot: '#71717a', mod: 'mod-10-ztransform-digital-filters' },
              ].map((row) => (
                <button
                  key={row.label}
                  onClick={() => openModule(row.mod)}
                  className="w-full h-9 flex items-center gap-2.5 text-left text-[14px] text-[#a1a1a6] hover:text-[#ededed] transition-colors duration-150 cursor-pointer"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: row.dot }}
                  />
                  <span className="truncate">{row.label}</span>
                  <span className="ml-auto font-mono text-[12px] tabular-nums text-[#85858b]">
                    {row.slides}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quiet status footer */}
        <div className="px-5 py-4 border-t border-white/[0.08] space-y-2">
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-[#85858b]">Progres inti UAS</span>
            <span className="font-mono tabular-nums text-[#ededed]">
              {coreDoneCount}/{CORE_UAS_MODULES.length}
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
            <div
              className="h-full bg-[#e5a94c] transition-[width] duration-300"
              style={{ width: `${Math.round((coreDoneCount / CORE_UAS_MODULES.length) * 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between pt-1 text-[12px] text-[#85858b]">
            <span>Tutup sidebar</span>
            <span className="flex items-center gap-1">
              <kbd className="keycap">Ctrl</kbd>
              <kbd className="keycap">B</kbd>
            </span>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 h-14 border-b border-white/[0.08] bg-[#0f0f10] px-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <SislinMark className="w-5 h-5 text-[#ededed]" />
          <span className="text-[15px] font-medium text-[#ededed]">SISLIN Studio</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="h-9 w-9 rounded-lg surface-raised flex items-center justify-center text-[#ededed] cursor-pointer"
            aria-label="Ganti tema gelap atau cerah"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Moon className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="h-9 w-9 rounded-lg surface-raised flex items-center justify-center text-[#ededed] cursor-pointer"
            aria-label="Menu navigasi"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" strokeWidth={1.5} /> : <Menu className="w-4 h-4" strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-14 z-20 bg-[#0f0f10] border-b border-white/[0.08] p-3 space-y-1">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full h-10 px-3 rounded-lg flex items-center gap-2.5 text-left cursor-pointer ${
                  active ? 'nav-active-row text-[#ededed]' : 'text-[#a1a1a6]'
                }`}
              >
                {item.icon}
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Content Shell — smoothly expands to full width when sidebar is slid closed */}
      <div
        className={`flex-1 min-w-0 flex flex-col transition-[padding-left] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          sidebarOpen ? 'lg:pl-64' : 'lg:pl-0'
        }`}
      >
        {/* Subtle 56px desktop top bar */}
        <div className="hidden lg:flex h-14 px-6 border-b border-white/[0.08] items-center justify-between bg-[#141415] sticky top-0 z-20 no-print">
          <div className="flex items-center gap-2.5 text-[15px] font-medium text-[#ededed]">
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              title={sidebarOpen ? 'Sembunyikan navigasi (Ctrl+B)' : 'Tampilkan navigasi (Ctrl+B)'}
              aria-label={sidebarOpen ? 'Sembunyikan navigasi' : 'Tampilkan navigasi'}
              className="h-8 px-2 rounded-lg flex items-center gap-1.5 text-[#a1a1a6] hover:text-[#ededed] hover:bg-white/[0.04] transition-colors cursor-pointer"
            >
              {sidebarOpen ? (
                <PanelLeftClose className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <>
                  <PanelLeftOpen className="w-4 h-4" strokeWidth={1.5} />
                  <SislinMark className="w-4 h-4 text-[#ededed] ml-0.5" />
                </>
              )}
            </button>
            <span className="h-3.5 w-px bg-white/[0.08]" />
            <span className="text-[#85858b]">{activeNav.icon}</span>
            <span>{activeNav.label}</span>
          </div>

          <div className="flex items-center gap-3 text-[13.5px] text-[#85858b]">
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Beralih ke mode cerah' : 'Beralih ke mode gelap'}
              className="btn-secondary h-9 px-3 rounded-lg text-[13.5px] flex items-center gap-1.5 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-[#e5a94c]" strokeWidth={1.5} />
                  <span>Mode cerah</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#52525b]" strokeWidth={1.5} />
                  <span>Mode gelap</span>
                </>
              )}
            </button>
            <span className="h-3.5 w-px bg-white/[0.08]" />
            <span className="font-mono text-[13px]">Sistem Linier SA 2026</span>
            <span className="h-3.5 w-px bg-white/[0.08]" />
            <span className="flex items-center gap-1.5 text-[13px]">
              <span>Layar penuh</span>
              <kbd className="keycap">F11</kbd>
            </span>
          </div>
        </div>

        <main className="flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 py-7 view-enter" key={activeTab}>
          {activeTab === 'dashboard' && (
            <DashboardView
              completedModules={state.completedModules}
              solvedPracticeModuleIds={state.solvedPracticeModuleIds}
              correctQuizIds={state.correctQuizIds}
              examHistory={state.examHistory}
              onNavigate={setActiveTab}
              onOpenModule={openModule}
              onOpenLab={openLab}
            />
          )}

          {activeTab === 'curriculum' && (
            <CurriculumView
              selectedModuleId={selectedModuleId}
              onSelectModule={setSelectedModuleId}
              completedModules={state.completedModules}
              solvedPracticeModuleIds={state.solvedPracticeModuleIds}
              onToggleComplete={toggleModuleComplete}
              onMarkPracticeSolved={markPracticeSolved}
              onOpenLab={openLab}
              onOpenLibraryTopic={openLibraryTopic}
              onOpenAiForModule={openAiForModule}
              onOpenVideoForModule={openVideoForModule}
              onOpenExam={() => {
                setActiveTab('exam');
                window.scrollTo({ top: 0 });
              }}
            />
          )}

          {activeTab === 'videos' && (
            <VideoTheaterView
              selectedVideoId={selectedVideoId}
              onSelectVideo={setSelectedVideoId}
              watchedVideoIds={state.watchedVideoIds}
              onToggleWatched={toggleVideoWatched}
              onMarkWatched={markVideoWatched}
              onOpenModule={openModule}
              onOpenLab={openLab}
              onOpenAiForModule={openAiForModule}
            />
          )}

          {activeTab === 'labs' && <LabsView activeLab={activeLab} onSelectLab={setActiveLab} />}

          {activeTab === 'exam' && (
            <ExamSimulatorView
              examHistory={state.examHistory}
              onSaveAttempt={saveExamAttempt}
              onOpenModule={openModule}
              onOpenLab={openLab}
            />
          )}

          {activeTab === 'quiz' && (
            <QuizDrillView
              correctQuizIds={state.correctQuizIds}
              onMarkQuizCorrect={markQuizCorrect}
              onResetQuizProgress={resetQuizProgress}
              onOpenModule={openModule}
            />
          )}

          {activeTab === 'formulas' && <FormulaSheetView />}

          {activeTab === 'library' && (
            <MathLibraryView
              selectedTopicId={selectedPrereqId}
              onSelectTopic={setSelectedPrereqId}
              onOpenModule={openModule}
              onOpenLab={openLab}
            />
          )}

          {activeTab === 'ai' && (
            <AiTutorView
              initialModuleScope={aiModuleScope}
              onOpenModule={openModule}
              onOpenLab={openLab}
              onOpenLibraryTopic={openLibraryTopic}
            />
          )}
        </main>
      </div>
    </div>
  );
}
