import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Film,
  HelpCircle,
  Library,
  MessageSquare,
  PenLine,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { MODULE_PEDAGOGY_CONTEXT } from '../data/moduleContext';
import { MODULE_PRACTICE_PROBLEMS } from '../data/modulePractice';
import { MATH_PREREQ_TOPICS } from '../data/mathLibrary';
import { LabId, ModulePracticeProblem, WorkedCaseStudy } from '../data/types';
import { MathTex, RichMathText } from '../components/MathTex';

interface CurriculumViewProps {
  selectedModuleId: string;
  onSelectModule: (id: string) => void;
  completedModules: string[];
  solvedPracticeModuleIds: string[];
  onToggleComplete: (id: string) => void;
  onMarkPracticeSolved: (moduleId: string) => void;
  onOpenLab: (labId: LabId) => void;
  onOpenLibraryTopic: (topicId: string) => void;
  onOpenAiForModule: (moduleId: string) => void;
  onOpenVideoForModule?: (moduleId: string) => void;
  onOpenExam: () => void;
}

const CaseStudyBlock: React.FC<{ cs: WorkedCaseStudy }> = ({ cs }) => {
  const [revealedCount, setRevealedCount] = useState<number>(1);
  const allRevealed = revealedCount >= cs.steps.length;

  return (
    <div className="surface-card rounded-xl p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[13px] font-mono text-[#85858b]">
            <span className="text-[#e5a94c]">{cs.difficulty}</span>
            <span>·</span>
            <span>{cs.source}</span>
          </div>
          <h3 className="type-h3 text-[#ededed]">{cs.title}</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!allRevealed && (
            <button
              onClick={() => setRevealedCount((c) => Math.min(cs.steps.length, c + 1))}
              className="btn-primary min-h-[38px] px-3.5 rounded-lg text-[14px] font-medium cursor-pointer"
            >
              Langkah berikut ({revealedCount}/{cs.steps.length})
            </button>
          )}
          <button
            onClick={() => setRevealedCount(allRevealed ? 1 : cs.steps.length)}
            className="btn-secondary min-h-[38px] px-3.5 rounded-lg text-[14px] cursor-pointer"
          >
            {allRevealed ? 'Ringkas' : 'Tampilkan semua'}
          </button>
        </div>
      </div>

      {/* Problem statement */}
      <div className="rounded-lg bg-[#141415] border border-white/[0.08] p-4.5 type-body text-[#ededed]">
        <span className="font-mono text-[13px] text-[#85858b] block mb-1.5">Contoh soal</span>
        <div className="prose-measure">
          <RichMathText text={cs.problem} />
        </div>
        {cs.problemTex && <MathTex tex={cs.problemTex} block />}
      </div>

      {/* Scaffolded derivation steps */}
      <div className="space-y-3.5">
        {cs.steps.slice(0, revealedCount).map((step, idx) => (
          <div key={idx} className="rounded-lg bg-[#141415]/70 border border-white/[0.06] p-4.5 space-y-2.5">
            <div className="flex items-center gap-2.5 text-[15.5px] font-semibold text-[#ededed]">
              <span className="font-mono text-[13px] text-[#e5a94c] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{step.title}</span>
            </div>
            <p className="type-body prose-measure text-[#a1a1a6]">
              <RichMathText text={step.explanation} />
            </p>
            {step.tex && <MathTex tex={step.tex} block />}
          </div>
        ))}
      </div>

      {allRevealed && (
        <div className="space-y-3 pt-1">
          <div className="rounded-lg border-l-2 border-[#4cc38a] bg-[#141415] border-y border-r border-white/[0.06] p-4.5">
            <div className="text-[13px] font-mono text-[#4cc38a] mb-1.5">Hasil akhir terverifikasi</div>
            <MathTex tex={cs.finalAnswerTex} block className="my-0!" />
          </div>
          <div className="rounded-lg border-l-2 border-[#e5a94c] bg-[#141415] border-y border-r border-white/[0.06] px-4.5 py-3.5 type-body text-[#a1a1a6]">
            <div className="prose-measure">
              <span className="text-[#ededed] font-semibold">Catatan penting: </span>
              <RichMathText text={cs.keyTakeaway} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface ModulePracticeBlockProps {
  practice: ModulePracticeProblem;
  previouslySolved: boolean;
  onSolved: () => void;
}

const ModulePracticeBlock: React.FC<ModulePracticeBlockProps> = ({
  practice,
  previouslySolved,
  onSolved,
}) => {
  const [selectedKey, setSelectedKey] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [scratchpad, setScratchpad] = useState<string>('');

  // Reset local interactive state cleanly whenever the user switches to a different module
  useEffect(() => {
    setSelectedKey(null);
    setSubmitted(false);
    setShowHint(false);
    setScratchpad('');
  }, [practice.id]);

  const isCorrect = submitted && selectedKey === practice.correctKey;

  const handleSubmit = () => {
    if (!selectedKey) return;
    setSubmitted(true);
    if (selectedKey === practice.correctKey) {
      onSolved();
    }
  };

  const handleReset = () => {
    setSelectedKey(null);
    setSubmitted(false);
    setShowHint(false);
  };

  return (
    <section
      aria-labelledby={`practice-heading-${practice.id}`}
      className="surface-card rounded-xl p-6 space-y-5 border-t-2 border-t-[#e5a94c]"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-[13px] font-mono text-[#85858b]">
            <span className="text-[#e5a94c] font-medium">Soal latihan sungguhan · Uji mandiri</span>
            <span>·</span>
            <span>{practice.contextTag}</span>
            <span>·</span>
            <span className="tabular-nums">±{practice.estimatedMinutes} menit</span>
          </div>
          <h2 id={`practice-heading-${practice.id}`} className="type-h2 text-[#ededed]">
            {practice.title}
          </h2>
        </div>

        {previouslySolved && (
          <span className="px-3 py-1.5 rounded-lg bg-[#4cc38a]/12 border border-[#4cc38a]/35 text-[13.5px] font-medium text-[#4cc38a] inline-flex items-center gap-1.5 shrink-0">
            <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />
            Sudah dituntaskan
          </span>
        )}
      </div>

      {/* Problem statement */}
      <div className="rounded-lg bg-[#141415] border border-white/[0.08] p-5 space-y-3">
        <div className="type-body prose-measure text-[#ededed]">
          <RichMathText text={practice.problem} />
        </div>
        {practice.problemTex && <MathTex tex={practice.problemTex} block />}
      </div>

      {/* Optional Hint & Scratchpad — zero friction, user stays in control */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor={`scratch-${practice.id}`}
            className="text-[14px] text-[#a1a1a6] inline-flex items-center gap-1.5"
          >
            <PenLine className="w-4 h-4 text-[#85858b]" strokeWidth={1.5} />
            <span>Catatan langkahmu (opsional — atau kerjakan di kertas buram)</span>
          </label>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="text-[14px] text-[#a1a1a6] hover:text-[#e5a94c] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <HelpCircle className="w-4 h-4" strokeWidth={1.5} />
            <span>{showHint ? 'Sembunyikan petunjuk' : 'Butuh petunjuk awal?'}</span>
          </button>
        </div>

        {showHint && (
          <div className="rounded-r-lg bg-[#141415] border-l-2 border-l-[#e5a94c] border-y border-r border-white/[0.06] px-4 py-3 text-[15px] text-[#a1a1a6] leading-relaxed prose-measure">
            <span className="text-[#ededed] font-semibold">Petunjuk strategi: </span>
            <RichMathText text={practice.hint} />
          </div>
        )}

        <textarea
          id={`scratch-${practice.id}`}
          rows={2}
          value={scratchpad}
          onChange={(e) => setScratchpad(e.target.value)}
          placeholder="Tulis persamaan kunci, determinan, atau hasil sementara di sini jika perlu..."
          className="w-full rounded-lg bg-[#111113] border border-white/[0.08] focus:border-[#e5a94c]/60 focus:outline-none px-4 py-3 text-[14.5px] font-mono text-[#ededed] placeholder:text-[#85858b] transition-colors"
        />
      </div>

      {/* 4 Answer Choices */}
      <div className="space-y-2.5">
        <div className="text-[14.5px] font-medium text-[#ededed]">
          Pilih hasil akhir jawabanmu untuk membuka pembahasan lengkap:
        </div>
        <div className="grid grid-cols-1 gap-2.5">
          {practice.options.map((opt) => {
            const isPicked = selectedKey === opt.key;
            const isRight = opt.key === practice.correctKey;
            let rowStyle =
              'bg-[#141415] border-white/[0.08] text-[#ededed] hover:border-white/[0.2] hover:bg-[#1e1e21]';

            if (!submitted && isPicked) {
              rowStyle = 'bg-[#e5a94c]/[0.1] border-[#e5a94c]/60 text-[#ededed]';
            } else if (submitted) {
              if (isRight) {
                rowStyle = 'bg-[#4cc38a]/[0.1] border-[#4cc38a]/50 text-[#ededed]';
              } else if (isPicked) {
                rowStyle = 'bg-[#e5484d]/[0.1] border-[#e5484d]/50 text-[#ededed]';
              } else {
                rowStyle = 'bg-[#141415] border-white/[0.05] text-[#85858b] opacity-65';
              }
            }

            return (
              <button
                key={opt.key}
                type="button"
                disabled={submitted}
                onClick={() => setSelectedKey(opt.key)}
                className={`w-full text-left px-4 py-3.5 rounded-lg border text-[15.5px] transition-colors flex items-start gap-3 ${
                  submitted ? 'cursor-default' : 'cursor-pointer'
                } ${rowStyle}`}
              >
                <span
                  className={`font-mono font-semibold text-[14px] w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                    !submitted && isPicked
                      ? 'bg-[#e5a94c]/20 border-[#e5a94c] text-[#e5a94c]'
                      : submitted && isRight
                        ? 'bg-[#4cc38a]/20 border-[#4cc38a] text-[#4cc38a]'
                        : submitted && isPicked
                          ? 'bg-[#e5484d]/20 border-[#e5484d] text-[#e5484d]'
                          : 'bg-[#19191b] border-white/[0.1] text-[#a1a1a6]'
                  }`}
                >
                  {opt.key}
                </span>
                <span className="leading-[1.6] flex-1 overflow-x-auto">
                  <RichMathText text={opt.text} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {!submitted ? (
          <button
            type="button"
            disabled={!selectedKey}
            onClick={handleSubmit}
            className="btn-primary min-h-[42px] px-5 rounded-lg text-[15px] font-medium disabled:opacity-45 cursor-pointer inline-flex items-center gap-2"
          >
            <Check className="w-4 h-4" strokeWidth={2} />
            <span>Periksa jawaban &amp; buka pembahasan lengkap</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleReset}
              className="btn-secondary min-h-[38px] px-4 rounded-lg text-[14px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#a1a1a6]" strokeWidth={1.5} />
              <span>Coba kerjakan ulang</span>
            </button>
          </div>
        )}

        {!submitted && (
          <span className="text-[13.5px] text-[#85858b]">
            Pembahasan runtut Diketahui–Ditanya–Dijawab terbuka setelah kamu memilih jawaban.
          </span>
        )}
      </div>

      {/* UNLOCKED FULL STEP-BY-STEP SOLUTION: DIKETAHUI -> DITANYA -> DIJAWAB */}
      {submitted && (
        <div className="space-y-5 pt-4 border-t border-white/[0.08]">
          {/* Result Feedback Banner */}
          <div
            className={`rounded-r-lg bg-[#141415] border-l-2 border-y border-r border-white/[0.06] px-4.5 py-3.5 flex items-start gap-3 ${
              isCorrect ? 'border-l-[#4cc38a]' : 'border-l-[#e5484d]'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-[#4cc38a] shrink-0 mt-0.5" strokeWidth={1.75} />
            ) : (
              <XCircle className="w-5 h-5 text-[#e5484d] shrink-0 mt-0.5" strokeWidth={1.75} />
            )}
            <div className="space-y-1">
              <div className="text-[16px] font-semibold text-[#ededed]">
                {isCorrect
                  ? 'Jawaban tepat! Progres latihan modul ini tercatat.'
                  : `Belum tepat — kunci jawaban yang benar adalah opsi ${practice.correctKey}.`}
              </div>
              <p className="text-[15px] text-[#a1a1a6] leading-relaxed prose-measure">
                {isCorrect
                  ? 'Cocokkan alur penurunanmu dengan konstruksi lengkap Diketahui–Ditanya–Dijawab di bawah agar siap diterapkan di lembar esai UAS.'
                  : 'Tidak masalah — mari bedah konstruksi penyelesaiannya secara runtut dari Diketahui, Ditanya, hingga olah persamaan langkah demi langkah di bawah.'}
              </p>
            </div>
          </div>

          {/* 1. DIKETAHUI */}
          <div className="rounded-xl bg-[#141415] border border-white/[0.08] p-5 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded bg-[#e5a94c]/15 border border-[#e5a94c]/35 font-mono text-[13px] font-semibold text-[#e5a94c]">
                1 · DIKETAHUI
              </span>
              <span className="text-[14px] text-[#85858b]">Variabel, nilai awal, dan konteks sistem</span>
            </div>

            <div className="space-y-3">
              {practice.diketahui.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-[#19191b] border border-white/[0.06] p-4 space-y-1.5"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    {item.symbolTex && (
                      <span className="font-mono text-[#e5a94c] font-medium">
                        <MathTex tex={item.symbolTex} />
                      </span>
                    )}
                    <span className="text-[15.5px] font-semibold text-[#ededed]">{item.label}</span>
                  </div>
                  {item.valueTex && (
                    <div className="text-[#ededed] overflow-x-auto">
                      <MathTex tex={item.valueTex} block className="my-1!" />
                    </div>
                  )}
                  <p className="text-[15px] text-[#a1a1a6] leading-relaxed prose-measure">
                    <RichMathText text={item.context} />
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. DITANYA */}
          <div className="rounded-xl bg-[#141415] border border-white/[0.08] p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded bg-[#e5a94c]/15 border border-[#e5a94c]/35 font-mono text-[13px] font-semibold text-[#e5a94c]">
                2 · DITANYA
              </span>
              <span className="text-[14px] text-[#85858b]">Output &amp; kesimpulan yang diinginkan</span>
            </div>

            <ol className="space-y-2 type-body prose-measure text-[#ededed]">
              {practice.ditanya.map((qText, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="font-mono text-[14px] text-[#e5a94c] pt-0.5 shrink-0">
                    ({String.fromCharCode(97 + idx)})
                  </span>
                  <span>
                    <RichMathText text={qText} />
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* 3. DIJAWAB */}
          <div className="rounded-xl bg-[#141415] border border-white/[0.08] p-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded bg-[#4cc38a]/15 border border-[#4cc38a]/35 font-mono text-[13px] font-semibold text-[#4cc38a]">
                3 · DIJAWAB
              </span>
              <span className="text-[14px] text-[#85858b]">
                Konstruksi langkah demi langkah disertai rumus &amp; olah persamaan
              </span>
            </div>

            <div className="space-y-4">
              {practice.dijawab.map((st, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-[#19191b] border border-white/[0.07] p-4.5 space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-[16px] font-semibold text-[#ededed]">
                    <span className="font-mono text-[13.5px] text-[#e5a94c] tabular-nums">
                      Langkah {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>· {st.stepTitle}</span>
                  </div>

                  {st.formulaTex && (
                    <div className="rounded-lg bg-[#111113] border border-white/[0.06] px-4 py-3 space-y-1">
                      <div className="text-[13px] font-mono text-[#e5a94c]">
                        Rumus dasar{st.formulaName ? `: ${st.formulaName}` : ''}
                      </div>
                      <MathTex tex={st.formulaTex} block className="my-0!" />
                    </div>
                  )}

                  <p className="type-body prose-measure text-[#a1a1a6]">
                    <RichMathText text={st.explanation} />
                  </p>

                  <div className="rounded-lg bg-[#141415] border border-white/[0.06] px-4 py-3">
                    <div className="text-[12.5px] font-mono text-[#85858b] mb-1">Olah persamaan</div>
                    <MathTex tex={st.derivationTex} block className="my-0!" />
                  </div>
                </div>
              ))}
            </div>

            {/* Verified Final Answer & Sanity Check */}
            <div className="space-y-3 pt-1">
              <div className="rounded-lg border-l-2 border-l-[#4cc38a] bg-[#19191b] border-y border-r border-white/[0.07] p-4.5">
                <div className="text-[13.5px] font-mono text-[#4cc38a] mb-1.5">
                  Kesimpulan akhir terverifikasi
                </div>
                <MathTex tex={practice.kesimpulanTex} block className="my-0!" />
              </div>

              <div className="rounded-lg border-l-2 border-l-[#e5a94c] bg-[#19191b] border-y border-r border-white/[0.06] px-4.5 py-3.5 text-[15px] text-[#a1a1a6] leading-relaxed">
                <div className="prose-measure">
                  <span className="text-[#ededed] font-semibold">Cek kewajaran (verifikasi cepat): </span>
                  <RichMathText text={practice.verifikasiCepat} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const CurriculumView: React.FC<CurriculumViewProps> = ({
  selectedModuleId,
  onSelectModule,
  completedModules,
  solvedPracticeModuleIds,
  onToggleComplete,
  onMarkPracticeSolved,
  onOpenLab,
  onOpenLibraryTopic,
  onOpenAiForModule,
  onOpenVideoForModule,
  onOpenExam,
}) => {
  const [trackFilter, setTrackFilter] = useState<'all' | 'core-uas' | 'extended'>('all');

  const filteredModules = CURRICULUM_MODULES.filter((m) =>
    trackFilter === 'all' ? true : m.track === trackFilter
  );
  const currentIdx = Math.max(
    0,
    CURRICULUM_MODULES.findIndex((m) => m.id === selectedModuleId)
  );
  const current = CURRICULUM_MODULES[currentIdx] ?? CURRICULUM_MODULES[0];
  const prevMod = currentIdx > 0 ? CURRICULUM_MODULES[currentIdx - 1] : null;
  const nextMod = currentIdx < CURRICULUM_MODULES.length - 1 ? CURRICULUM_MODULES[currentIdx + 1] : null;
  const isCompleted = completedModules.includes(current.id);
  const isPracticeSolved = solvedPracticeModuleIds.includes(current.id);
  const pedCtx = MODULE_PEDAGOGY_CONTEXT[current.id];
  const practiceProblem = MODULE_PRACTICE_PROBLEMS[current.id];

  const prereqLinks = pedCtx
    ? pedCtx.prerequisiteTopicIds
        .map((id) => MATH_PREREQ_TOPICS.find((t) => t.id === id))
        .filter((t): t is NonNullable<typeof t> => Boolean(t))
    : [];

  const jumpToModule = (id: string) => {
    onSelectModule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Module List Column — locked (sticky) while reading */}
      <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-[76px] self-start lg:max-h-[calc(100vh-96px)] lg:overflow-y-auto lg:pr-1 space-y-3">
        <div className="flex gap-1 p-1 rounded-lg bg-[#0f0f10] border border-white/[0.08]">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'core-uas', label: 'Inti UAS' },
            { id: 'extended', label: 'Pengayaan' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setTrackFilter(f.id as 'all' | 'core-uas' | 'extended')}
              className={`flex-1 min-h-[32px] rounded-md text-[13.5px] cursor-pointer transition-colors duration-150 ${
                trackFilter === f.id
                  ? 'bg-[#232325] text-[#ededed] font-medium'
                  : 'text-[#85858b] hover:text-[#ededed]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          {filteredModules.map((mod) => {
            const active = mod.id === current.id;
            const done = completedModules.includes(mod.id);
            const pracDone = solvedPracticeModuleIds.includes(mod.id);
            return (
              <button
                key={mod.id}
                onClick={() => jumpToModule(mod.id)}
                className={`w-full min-h-[42px] px-3 py-2 rounded-lg flex items-center gap-2.5 text-left cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'nav-active-row text-[#ededed]'
                    : 'border border-transparent text-[#a1a1a6] hover:text-[#ededed] hover:bg-white/[0.04]'
                }`}
              >
                <span className="font-mono text-[12.5px] tabular-nums text-[#85858b] w-5 shrink-0">
                  {String(mod.number).padStart(2, '0')}
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: mod.track === 'core-uas' ? '#e5a94c' : '#52525b' }}
                />
                <span className="text-[14.5px] truncate flex-1">{mod.shortTitle}</span>
                {done ? (
                  <Check className="w-4 h-4 text-[#4cc38a] shrink-0" strokeWidth={1.75} />
                ) : pracDone ? (
                  <span
                    title="Soal latihan mandiri sudah tuntas"
                    className="w-2 h-2 rounded-full bg-[#4cc38a] shrink-0"
                  />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#85858b] shrink-0" strokeWidth={1.5} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Module Reading Column — Natural Point-of-Need Pedagogical Arc */}
      <div className="lg:col-span-8 xl:col-span-9 space-y-6">
        {/* 1. Module Header — Focused, calm, high-readability Web Typography */}
        <div className="surface-card rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 text-[13.5px] font-mono text-[#85858b]">
              <span className={current.track === 'core-uas' ? 'text-[#e5a94c] font-medium' : 'text-[#a1a1a6]'}>
                {current.track === 'core-uas' ? 'Inti UAS' : 'Pengayaan diskrit'}
              </span>
              <span>·</span>
              <span>Modul {String(current.number).padStart(2, '0')}</span>
              <span>·</span>
              <span>{current.slides}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onOpenVideoForModule && (
                <button
                  onClick={() => onOpenVideoForModule(current.id)}
                  className="btn-secondary min-h-[36px] px-3.5 rounded-lg text-[13.5px] flex items-center gap-1.5 cursor-pointer"
                >
                  <Film className="w-4 h-4 text-[#e5a94c]" strokeWidth={1.6} />
                  <span>Video animasi</span>
                </button>
              )}
              <button
                onClick={() => onOpenAiForModule(current.id)}
                className="btn-secondary min-h-[36px] px-3.5 rounded-lg text-[13.5px] flex items-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#a1a1a6]" strokeWidth={1.5} />
                <span>Tanya Tutor AI</span>
              </button>
              <button
                onClick={() => onOpenLab(current.recommendedLab)}
                className="btn-secondary min-h-[36px] px-3.5 rounded-lg text-[13.5px] flex items-center gap-1.5 cursor-pointer"
              >
                <span>Uji di lab</span>
                <ArrowUpRight className="w-4 h-4 text-[#85858b]" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <h1 className="type-display text-[#ededed]">
            {current.title}
          </h1>
          <p className="type-body prose-measure text-[#a1a1a6]">
            <RichMathText text={current.summary} />
          </p>
        </div>

        {/* 2. Opening Orientation: Why Learn + Backward Red String ONLY + Quick SMA Bridge */}
        {pedCtx && (
          <div className="surface-card rounded-xl p-6 space-y-5">
            <div className="border-l-2 border-l-[#e5a94c] pl-4.5 space-y-2">
              <div className="text-[13.5px] font-mono text-[#e5a94c]">
                Mengapa mempelajari materi ini (sudut pandang engineer)
              </div>
              <p className="type-body prose-measure text-[#ededed]">
                <RichMathText text={pedCtx.whyLearn} />
              </p>
            </div>

            {/* Backward Red String ONLY at top of page */}
            <div className="rounded-lg bg-[#141415] border border-white/[0.07] p-4.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[14.5px] font-semibold text-[#ededed]">
                  Benang merah dari materi sebelumnya
                </span>
                {prevMod && (
                  <button
                    onClick={() => jumpToModule(prevMod.id)}
                    className="text-[13.5px] font-mono text-[#a1a1a6] hover:text-[#e5a94c] flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>
                      Ulas Modul {String(prevMod.number).padStart(2, '0')}: {prevMod.shortTitle}
                    </span>
                  </button>
                )}
              </div>
              <p className="type-body prose-measure text-[#a1a1a6]">
                <RichMathText text={pedCtx.bridgeFromPrevious} />
              </p>
            </div>

            {/* Prerequisite SMA Math Bridge Pills (placed right before formulas begin) */}
            {prereqLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.06]">
                <span className="text-[13.5px] text-[#85858b] flex items-center gap-1.5">
                  <Library className="w-4 h-4" strokeWidth={1.5} />
                  Bekal matematika dasar (SMA):
                </span>
                {prereqLinks.map((pr) => (
                  <button
                    key={pr.id}
                    onClick={() => onOpenLibraryTopic(pr.id)}
                    className="px-3 min-h-[32px] rounded-md bg-[#141415] border border-white/[0.08] hover:border-[#e5a94c]/45 text-[13.5px] text-[#a1a1a6] hover:text-[#ededed] transition-colors cursor-pointer"
                  >
                    {pr.index} · {pr.title.split(':')[0]}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. Intuition & Physical Analogy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="surface-card rounded-xl p-6 border-l-2 border-l-[#e5a94c] space-y-2.5">
            <h2 className="type-h3 text-[#ededed]">Intuisi utama</h2>
            <p className="type-body prose-measure text-[#a1a1a6]">
              <RichMathText text={current.intuition} />
            </p>
          </div>
          <div className="surface-card rounded-xl p-6 space-y-2.5">
            <h2 className="type-h3 text-[#ededed]">Analogi fisis</h2>
            <p className="type-body prose-measure text-[#a1a1a6]">
              <RichMathText text={current.physicalAnalogy} />
            </p>
          </div>
        </div>

        {/* 4. Variable Definitions, Initial Forms & Unified 3D Suspension Spotlight (exact point of need!) */}
        {pedCtx && pedCtx.variables.length > 0 && (
          <div className="surface-card rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="type-h2 text-[#ededed]">
                Definisi variabel kunci &amp; bentuk awal
              </h2>
              <span className="text-[13.5px] text-[#85858b]">
                Dipetakan langsung ke kasus Suspensi Kendaraan 3D
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[15px]">
                <thead>
                  <tr className="border-b border-white/[0.08] text-[#85858b] text-[13.5px]">
                    <th className="py-3 pr-3 font-medium">Simbol</th>
                    <th className="py-3 pr-3 font-medium">Nama &amp; arti</th>
                    <th className="py-3 pr-3 font-medium">Bentuk awal</th>
                    <th className="py-3 font-medium">Peran di Suspensi 3D</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-[#a1a1a6]">
                  {pedCtx.variables.map((v) => (
                    <tr key={v.symbolTex} className="align-top">
                      <td className="py-3.5 pr-3 font-mono text-[#e5a94c] whitespace-nowrap">
                        <MathTex tex={v.symbolTex} />
                      </td>
                      <td className="py-3.5 pr-3 max-w-[260px]">
                        <div className="text-[#ededed] font-semibold">{v.name}</div>
                        <div className="text-[14.5px] mt-1 leading-relaxed">
                          <RichMathText text={v.meaning} />
                        </div>
                      </td>
                      <td className="py-3.5 pr-3 font-mono text-[13.5px] text-[#ededed] max-w-[210px] leading-relaxed">
                        {v.initialForm}
                      </td>
                      <td className="py-3.5 text-[14.5px] leading-relaxed max-w-[280px]">
                        <RichMathText text={v.masterCaseRole} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Unified Master 3D Case Spotlight right where variables come alive */}
            <div className="rounded-lg bg-[#111113] border border-white/[0.08] p-4.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[#ededed]">
                  <Compass className="w-4 h-4 text-[#e5a94c]" strokeWidth={1.5} />
                  <span>Lihat variabel ini hidup di Kasus Besar 3D: Suspensi Kendaraan</span>
                </div>
                <p className="text-[15px] text-[#a1a1a6] leading-relaxed prose-measure">
                  <RichMathText text={pedCtx.masterCaseSpotlight} />
                </p>
              </div>
              <button
                onClick={() => onOpenLab('vehicle3d')}
                className="btn-primary min-h-[40px] px-4 rounded-lg text-[14px] font-medium shrink-0 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Simulasikan di 3D</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        )}

        {/* 5. Key Formulas */}
        <div className="surface-card rounded-xl p-6 space-y-4">
          <h2 className="type-h2 text-[#ededed]">Rumus kunci</h2>
          <div className="space-y-3.5">
            {current.formulas.map((f, idx) => (
              <div key={idx} className="rounded-lg bg-[#141415] border border-white/[0.06] p-4.5 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[15.5px] font-semibold text-[#ededed]">{f.label}</span>
                  <span className="text-[14px] text-[#85858b]">{f.note}</span>
                </div>
                <MathTex tex={f.tex} block className="my-0!" />
              </div>
            ))}
          </div>
        </div>

        {/* 6. Core Concept Sections */}
        <div className="space-y-4">
          {current.keyConcepts.map((section, idx) => (
            <div key={idx} className="surface-card rounded-xl p-6 space-y-3.5">
              <h2 className="type-h3 text-[#ededed]">{section.heading}</h2>
              <ul className="space-y-3 type-body prose-measure text-[#a1a1a6]">
                {section.bullets.map((b, bi) => (
                  <li key={bi} className="flex gap-3">
                    <span className="font-mono text-[#85858b] select-none">—</span>
                    <span>
                      <RichMathText text={b} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 7. Worked Case Studies (Contoh Soal) */}
        <div className="space-y-4">
          <h2 className="type-h2 text-[#ededed]">Contoh soal &amp; penurunan bertahap</h2>
          {current.caseStudies.map((cs) => (
            <CaseStudyBlock key={cs.id} cs={cs} />
          ))}
        </div>

        {/* 8. Real Practice Problem per Module (Diketahui -> Ditanya -> Dijawab after answering!) */}
        {practiceProblem && (
          <ModulePracticeBlock
            practice={practiceProblem}
            previouslySolved={isPracticeSolved}
            onSolved={() => onMarkPracticeSolved(current.id)}
          />
        )}

        {/* 9. Common Exam Traps (memorable right after solving the real practice problem) */}
        <div className="surface-card rounded-xl p-6 border-l-2 border-l-[#e5484d] space-y-3">
          <h2 className="type-h3 text-[#ededed]">Kesalahan umum saat ujian</h2>
          <ul className="space-y-2.5 type-body prose-measure text-[#a1a1a6]">
            {current.examTraps.map((trap, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-mono text-[13.5px] text-[#e5484d] pt-0.5 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <RichMathText text={trap} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* 10. End-of-Module Closure & Forward Red String (Placed naturally at the bottom of the page!) */}
        {pedCtx && (
          <div className="surface-card rounded-xl p-6 space-y-5 border-l-2 border-l-[#e5a94c]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <div className="space-y-1">
                <div className="text-[13px] font-mono text-[#e5a94c]">
                  Penutup Modul {String(current.number).padStart(2, '0')} · Benang merah ke materi selanjutnya
                </div>
                <h2 className="type-h2 text-[#ededed]">
                  {nextMod
                    ? `Siap melangkah ke Modul ${String(nextMod.number).padStart(2, '0')}: ${nextMod.shortTitle}`
                    : 'Rantai Sistem Linier tuntas — saatnya uji kesiapan UAS'}
                </h2>
              </div>

              <button
                onClick={() => onToggleComplete(current.id)}
                className={`min-h-[38px] px-4 rounded-lg text-[14px] font-medium border flex items-center gap-2 cursor-pointer transition-colors duration-150 ${
                  isCompleted
                    ? 'bg-[#4cc38a]/12 border-[#4cc38a]/35 text-[#4cc38a]'
                    : 'bg-[#232325] border-white/[0.12] text-[#ededed] hover:bg-[#2a2a2d]'
                }`}
              >
                {isCompleted && <Check className="w-4 h-4" strokeWidth={1.75} />}
                <span>{isCompleted ? 'Modul selesai dipelajari' : 'Tandai modul selesai'}</span>
              </button>
            </div>

            <p className="type-body prose-measure text-[#a1a1a6]">
              <RichMathText text={pedCtx.bridgeToNext} />
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              {prevMod ? (
                <button
                  onClick={() => jumpToModule(prevMod.id)}
                  className="btn-secondary min-h-[42px] px-4 rounded-lg text-[14.5px] inline-flex items-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#a1a1a6]" strokeWidth={1.5} />
                  <span>
                    Modul {String(prevMod.number).padStart(2, '0')}: {prevMod.shortTitle}
                  </span>
                </button>
              ) : (
                <span className="text-[14px] text-[#85858b]">Modul pembuka kurikulum</span>
              )}

              {nextMod ? (
                <button
                  onClick={() => jumpToModule(nextMod.id)}
                  className="btn-primary min-h-[44px] px-5 rounded-lg text-[15px] font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    Lanjut ke Modul {String(nextMod.number).padStart(2, '0')}: {nextMod.shortTitle}
                  </span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
              ) : (
                <button
                  onClick={onOpenExam}
                  className="btn-primary min-h-[44px] px-5 rounded-lg text-[15px] font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Mulai Simulasi UAS 60 Menit</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
