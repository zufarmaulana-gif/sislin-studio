import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckSquare,
  Clock,
  FlaskConical,
  HelpCircle,
  Play,
  RotateCcw,
  Square,
} from 'lucide-react';
import { EXAM_PACKETS } from '../data/exams';
import { ExamAttemptRecord, ExamPacket, LabId } from '../data/types';
import { MathTex, RichMathText } from '../components/MathTex';

interface ExamSimulatorViewProps {
  examHistory: ExamAttemptRecord[];
  onSaveAttempt: (record: ExamAttemptRecord) => void;
  onOpenModule: (moduleId: string) => void;
  onOpenLab: (labId: LabId) => void;
}

type ExamPhase = 'lobby' | 'running' | 'grading';

function formatMMSS(totalSec: number): string {
  const clamped = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getLetterGrade(score: number): { letter: string; label: string; colorClass: string } {
  if (score >= 85) return { letter: 'A', label: 'Sangat siap menghadapi UAS', colorClass: 'text-[#4cc38a]' };
  if (score >= 75) return { letter: 'B+', label: 'Siap, perkuat ketelitian aljabar', colorClass: 'text-[#ededed]' };
  if (score >= 65) return { letter: 'B', label: 'Cukup baik, ulas bagian lemah', colorClass: 'text-[#e5a94c]' };
  if (score >= 55) return { letter: 'C+', label: 'Perlu latihan tambahan', colorClass: 'text-[#e5a94c]' };
  return { letter: 'C', label: 'Pelajari ulang modul inti dan lab', colorClass: 'text-[#e5484d]' };
}

export const ExamSimulatorView: React.FC<ExamSimulatorViewProps> = ({
  examHistory,
  onSaveAttempt,
  onOpenModule,
  onOpenLab,
}) => {
  const [phase, setPhase] = useState<ExamPhase>('lobby');
  const [selectedPacketId, setSelectedPacketId] = useState<string>(EXAM_PACKETS[0].id);
  const [strictMode, setStrictMode] = useState<boolean>(true);

  const [activeQIndex, setActiveQIndex] = useState<0 | 1 | 2>(0);
  const [remainingSec, setRemainingSec] = useState<number>(3600);
  const [paused, setPaused] = useState<boolean>(false);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [shownHints, setShownHints] = useState<Record<string, boolean>>({});
  const [checkedRubrics, setCheckedRubrics] = useState<Record<string, boolean>>({});
  const [savedThisRun, setSavedThisRun] = useState<boolean>(false);

  const packet: ExamPacket = useMemo(
    () => EXAM_PACKETS.find((p) => p.id === selectedPacketId) ?? EXAM_PACKETS[0],
    [selectedPacketId]
  );

  useEffect(() => {
    if (phase !== 'running' || paused) return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setPhase('grading');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, paused]);

  const startExam = (pId: string, strict: boolean) => {
    setSelectedPacketId(pId);
    setStrictMode(strict);
    setActiveQIndex(0);
    setRemainingSec(60 * 60);
    setPaused(false);
    setNotes({});
    setShownHints({});
    setCheckedRubrics({});
    setSavedThisRun(false);
    setPhase('running');
  };

  const toggleRubric = (id: string) => {
    setCheckedRubrics((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalScore = useMemo(() => {
    let sum = 0;
    packet.questions.forEach((q) => {
      q.subParts.forEach((sp) => {
        sp.rubricChecks.forEach((rc) => {
          if (checkedRubrics[rc.id]) sum += rc.points;
        });
      });
    });
    return sum;
  }, [packet, checkedRubrics]);

  const handleSaveScore = () => {
    const checkedIds = Object.keys(checkedRubrics).filter((k) => checkedRubrics[k]);
    onSaveAttempt({
      packetId: packet.id,
      packetTitle: `${packet.code} · ${packet.difficulty}`,
      dateIso: new Date().toISOString(),
      score: totalScore,
      totalPoints: packet.totalPoints,
      elapsedSeconds: 3600 - remainingSec,
      checkedRubricIds: checkedIds,
    });
    setSavedThisRun(true);
  };

  const elapsedSec = 3600 - remainingSec;
  const paceStyle =
    remainingSec < 300
      ? 'text-[#e5484d] border-[#e5484d]/35 bg-[#e5484d]/[0.08]'
      : remainingSec < 900
        ? 'text-[#e5a94c] border-[#e5a94c]/35 bg-[#e5a94c]/[0.08]'
        : 'text-[#ededed] border-[#ededed]/[0.12] bg-[#141415]';

  // ==================== LOBBY VIEW ====================
  if (phase === 'lobby') {
    return (
      <div className="space-y-8 view-enter">
        <div className="space-y-2.5 max-w-3xl">
          <h1 className="type-display text-[#ededed]">
            Simulasi UAS esai 3 nomor
          </h1>
          <p className="type-body prose-measure text-[#a1a1a6]">
            Siapkan kertas buram dan pulpen seperti ujian tulis asli. Pilih satu dari 3 paket esai terverifikasi dengan durasi 60 menit dan cakupan materi awal hingga Fourier dan Bode plot, lalu nilai jawabanmu menggunakan rubrik langkah demi langkah.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {EXAM_PACKETS.map((p) => (
            <div
              key={p.id}
              className="surface-card rounded-xl p-6 flex flex-col justify-between gap-5 transition-colors hover:border-[#ededed]/[0.16]"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-mono font-medium text-[#e5a94c]">
                    {p.code} · {p.difficulty}
                  </span>
                  <span className="text-[13px] font-mono text-[#85858b] tabular-nums">
                    60 menit · 100 poin
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="type-h3 text-[#ededed]">
                    {p.title}
                  </h2>
                  <p className="text-[15px] text-[#a1a1a6] leading-relaxed">{p.description}</p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-[#ededed]/[0.08]">
                  {p.questions.map((q) => (
                    <div key={q.id} className="flex items-start justify-between gap-2 text-[14px]">
                      <div className="flex items-start gap-2 min-w-0">
                        <span className="font-mono text-[#85858b] tabular-nums shrink-0">
                          0{q.number}
                        </span>
                        <span className="text-[#ededed] truncate">
                          {q.topicTag.split('•')[1]?.trim() || q.topicTag}
                        </span>
                      </div>
                      <span className="font-mono text-[#85858b] tabular-nums shrink-0">
                        {q.totalPoints} poin
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => startExam(p.id, true)}
                  className="btn-primary w-full min-h-[42px] rounded-lg font-medium text-[14.5px] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4" strokeWidth={1.75} />
                  Mulai ujian ketat (60 menit)
                </button>
                <button
                  onClick={() => startExam(p.id, false)}
                  className="btn-secondary w-full min-h-[40px] rounded-lg font-medium text-[14.5px] cursor-pointer"
                >
                  Mode latihan dengan petunjuk
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Past Exam History */}
        {examHistory.length > 0 && (
          <div className="surface-card rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="type-h3 text-[#ededed]">Riwayat nilai simulasi</h3>
              <span className="text-[13.5px] font-mono text-[#85858b] tabular-nums">
                {examHistory.length} percobaan
              </span>
            </div>
            <div className="divide-y divide-[#ededed]/[0.08] border-t border-[#ededed]/[0.08]">
              {examHistory.slice(0, 6).map((h, i) => {
                const g = getLetterGrade(h.score);
                return (
                  <div key={i} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="text-[15.5px] font-medium text-[#ededed]">{h.packetTitle}</div>
                      <div className="text-[13.5px] text-[#85858b] font-mono tabular-nums">
                        Durasi {formatMMSS(h.elapsedSeconds)} · {new Date(h.dateIso).toLocaleDateString('id-ID')}
                      </div>
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[14px] text-[#a1a1a6]">Nilai {g.letter}</span>
                      <span className={`text-[18px] font-mono font-semibold tabular-nums ${g.colorClass}`}>
                        {h.score} / 100
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== RUNNING EXAM VIEW ====================
  const activeQuestion = packet.questions[activeQIndex];

  if (phase === 'running') {
    return (
      <div className="space-y-6 view-enter">
        {/* Sticky Top Exam Control Bar — locked cleanly below desktop top bar */}
        <div className="sticky top-14 lg:top-[68px] z-10 rounded-xl border border-[#ededed]/[0.1] bg-[#19191b]/95 backdrop-blur px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono text-[#a1a1a6]">
              {packet.code} · {strictMode ? 'Ujian ketat' : 'Mode latihan'}
            </span>
            <div className="flex items-center gap-1 bg-[#111113] p-1 rounded-lg border border-[#ededed]/[0.08]">
              {packet.questions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setActiveQIndex(idx as 0 | 1 | 2)}
                  className={`px-3 h-7 rounded-md text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                    activeQIndex === idx
                      ? 'bg-[#232325] text-[#ededed] border border-[#ededed]/[0.12]'
                      : 'text-[#85858b] hover:text-[#ededed] border border-transparent'
                  }`}
                >
                  No. {q.number} <span className="text-[#85858b] ml-1">{q.totalPoints}p</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`px-3 h-8 rounded-lg border font-mono text-sm font-medium tabular-nums flex items-center gap-2 ${paceStyle}`}
            >
              <Clock className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              {formatMMSS(remainingSec)}
            </div>
            <button
              onClick={() => setPaused((p) => !p)}
              className="btn-secondary px-3 h-8 rounded-lg text-xs font-medium cursor-pointer"
            >
              {paused ? 'Lanjutkan' : 'Jeda'}
            </button>
            <button
              onClick={() => setPhase('grading')}
              className="btn-primary px-3.5 h-8 rounded-lg text-xs font-medium cursor-pointer"
            >
              Selesai dan nilai
            </button>
          </div>
        </div>

        {/* Active Essay Question Workspace */}
        <div className="surface-card rounded-xl p-6 space-y-6">
          <div className="border-b border-[#ededed]/[0.08] pb-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
              <span className="text-[#e5a94c] font-medium">{activeQuestion.topicTag}</span>
              <span className="font-mono text-[#85858b] tabular-nums">
                Target ±{activeQuestion.recommendedMinutes} menit · Bobot {activeQuestion.totalPoints} poin
              </span>
            </div>
            <h2 className="type-h2 text-[#ededed]">
              Esai nomor {activeQuestion.number}: {activeQuestion.title}
            </h2>
            <p className="type-body prose-measure text-[#a1a1a6]">
              <RichMathText text={activeQuestion.stem} />
            </p>
            {activeQuestion.stemTex && <MathTex tex={activeQuestion.stemTex} block />}
          </div>

          {/* Sub-parts a, b, c */}
          <div className="space-y-4">
            {activeQuestion.subParts.map((sp) => {
              const key = `${activeQuestion.id}-${sp.label}`;
              return (
                <div
                  key={key}
                  className="rounded-lg border border-[#ededed]/[0.08] bg-[#141415] p-5 space-y-3.5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="type-body prose-measure text-[#ededed] flex-1">
                      <span className="font-mono font-semibold text-[#e5a94c] mr-2">({sp.label})</span>
                      <RichMathText text={sp.prompt} />
                    </div>
                    <span className="text-[13.5px] font-mono text-[#85858b] tabular-nums shrink-0">
                      {sp.points} poin
                    </span>
                  </div>

                  <textarea
                    rows={3}
                    value={notes[key] || ''}
                    onChange={(e) => setNotes((prev) => ({ ...prev, [key]: e.target.value }))}
                    placeholder="Catat langkah kunci atau hasil akhirmu untuk dicocokkan dengan rubrik"
                    className="w-full rounded-lg bg-[#111113] border border-[#ededed]/[0.08] focus:border-[#e5a94c]/60 focus:outline-none p-3.5 text-[14.5px] font-mono text-[#ededed] placeholder:text-[#85858b] transition-colors"
                  />

                  {!strictMode && (
                    <div>
                      <button
                        onClick={() => setShownHints((h) => ({ ...h, [key]: !h[key] }))}
                        className="text-[14px] text-[#a1a1a6] hover:text-[#ededed] flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <HelpCircle className="w-4 h-4 text-[#85858b]" strokeWidth={1.5} />
                        {shownHints[key] ? 'Sembunyikan petunjuk' : 'Lihat petunjuk strategi'}
                      </button>
                      {shownHints[key] && (
                        <div className="mt-2.5 rounded-r-lg bg-[#111113] border-l-2 border-[#e5a94c] px-4 py-3 text-[15px] text-[#a1a1a6] prose-measure leading-relaxed">
                          <RichMathText text={sp.hint} />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Next/Prev Question Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-[#ededed]/[0.08]">
            <button
              disabled={activeQIndex === 0}
              onClick={() => setActiveQIndex((i) => Math.max(0, i - 1) as 0 | 1 | 2)}
              className="btn-secondary px-3.5 h-9 rounded-lg disabled:opacity-40 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#a1a1a6]" strokeWidth={1.5} />
              Nomor sebelumnya
            </button>
            {activeQIndex < 2 ? (
              <button
                onClick={() => setActiveQIndex((i) => Math.min(2, i + 1) as 0 | 1 | 2)}
                className="btn-primary px-4 h-9 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer"
              >
                Lanjut ke esai no. {activeQIndex + 2}
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            ) : (
              <button
                onClick={() => setPhase('grading')}
                className="btn-primary px-4 h-9 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer"
              >
                Kumpulkan dan buka rubrik
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==================== GRADING & MODEL SOLUTION VIEW ====================
  const grade = getLetterGrade(totalScore);

  return (
    <div className="space-y-6 view-enter">
      {/* Score Summary Header */}
      <div className="surface-card rounded-xl p-6 flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="text-xs font-mono text-[#e5a94c]">
            Evaluasi mandiri · {packet.code}
          </div>
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#ededed]">
            Cocokkan jawaban dan centang poin rubrik
          </h2>
          <p className="text-xs text-[#a1a1a6] tabular-nums">
            Waktu pengerjaan <span className="font-mono text-[#ededed]">{formatMMSS(elapsedSec)}</span> dari 60:00 · Predikat{' '}
            <span className={`font-medium ${grade.colorClass}`}>
              {grade.letter} ({grade.label})
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <div className="text-right">
            <div className="text-3xl font-semibold text-[#ededed] font-mono tabular-nums tracking-[-0.02em]">
              {totalScore}
              <span className="text-sm font-normal text-[#85858b]"> / 100</span>
            </div>
            <div className={`text-xs font-medium ${grade.colorClass}`}>Nilai {grade.letter}</div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={handleSaveScore}
              disabled={savedThisRun}
              className={`px-4 h-9 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                savedThisRun
                  ? 'bg-[#4cc38a]/[0.12] text-[#4cc38a] border border-[#4cc38a]/30'
                  : 'btn-primary'
              }`}
            >
              {savedThisRun && <Check className="w-4 h-4" strokeWidth={1.75} />}
              {savedThisRun ? 'Skor tersimpan' : 'Simpan skor ke riwayat'}
            </button>
            <button
              onClick={() => setPhase('lobby')}
              className="btn-secondary px-4 h-8 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#a1a1a6]" strokeWidth={1.5} />
              Pilih paket lain
            </button>
          </div>
        </div>
      </div>

      {/* Detailed Solutions & Interactive Rubric Checkboxes */}
      {packet.questions.map((q) => (
        <div key={q.id} className="surface-card rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ededed]/[0.08] pb-4">
            <div className="space-y-0.5">
              <div className="text-xs font-mono text-[#85858b] tabular-nums">
                Esai nomor {q.number} · {q.totalPoints} poin
              </div>
              <h3 className="text-base font-semibold text-[#ededed]">{q.title}</h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenModule(q.relatedModuleId)}
                className="btn-secondary px-3 h-8 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#a1a1a6]" strokeWidth={1.5} />
                Buka modul
              </button>
              <button
                onClick={() => onOpenLab(q.relatedLab)}
                className="btn-secondary px-3 h-8 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer"
              >
                <FlaskConical className="w-3.5 h-3.5 text-[#a1a1a6]" strokeWidth={1.5} />
                Uji di lab
              </button>
            </div>
          </div>

          {q.subParts.map((sp) => {
            const key = `${q.id}-${sp.label}`;
            return (
              <div
                key={key}
                className="rounded-lg border border-[#ededed]/[0.08] bg-[#141415] p-4 space-y-4"
              >
                <div className="type-body prose-measure text-[#ededed]">
                  <span className="font-mono font-semibold text-[#e5a94c] mr-2">({sp.label})</span>
                  <RichMathText text={sp.prompt} />
                </div>

                {notes[key] && (
                  <div className="rounded-lg bg-[#111113] border border-[#ededed]/[0.08] px-3.5 py-3 text-[14.5px] font-mono text-[#ededed]">
                    <span className="text-[#85858b] font-sans font-medium mr-1.5">Catatanmu:</span>
                    {notes[key]}
                  </div>
                )}

                {/* Model Solution Steps */}
                <div className="space-y-3">
                  <div className="text-[14.5px] font-semibold text-[#ededed]">Pembahasan langkah demi langkah</div>
                  {sp.modelSolutionSteps.map((st, si) => (
                    <div
                      key={si}
                      className="rounded-lg bg-[#19191b] border border-[#ededed]/[0.06] p-4 space-y-2"
                    >
                      <div className="flex items-center gap-2.5 text-[15px] font-semibold text-[#ededed]">
                        <span className="font-mono text-[13.5px] text-[#e5a94c] tabular-nums">
                          {String(si + 1).padStart(2, '0')}
                        </span>
                        <span>{st.title}</span>
                      </div>
                      <p className="type-body prose-measure text-[#a1a1a6]">
                        <RichMathText text={st.explanation} />
                      </p>
                      {st.tex && <MathTex tex={st.tex} block />}
                    </div>
                  ))}
                  <div className="rounded-r-lg bg-[#111113] border-l-2 border-[#4cc38a] px-4 py-3 text-[15px] font-mono text-[#ededed]">
                    <span className="text-[#4cc38a] font-sans font-semibold mr-2">Hasil akhir:</span>
                    {sp.finalAnswer}
                  </div>
                </div>

                {/* Common Mistake Warning */}
                <div className="rounded-r-lg bg-[#111113] border-l-2 border-[#e5484d] px-4 py-3 text-[15px] text-[#a1a1a6] flex items-start gap-2.5">
                  <AlertTriangle className="w-4.5 h-4.5 text-[#e5484d] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span className="leading-relaxed prose-measure">
                    <span className="text-[#ededed] font-semibold">Kesalahan umum: </span>
                    <RichMathText text={sp.commonMistake} />
                  </span>
                </div>

                {/* Interactive Rubric Checkboxes */}
                <div className="pt-3 border-t border-[#ededed]/[0.08] space-y-2.5">
                  <div className="text-[14.5px] font-medium text-[#a1a1a6]">
                    Centang poin rubrik yang sesuai dengan jawabanmu
                  </div>
                  {sp.rubricChecks.map((rc) => {
                    const checked = Boolean(checkedRubrics[rc.id]);
                    return (
                      <button
                        key={rc.id}
                        onClick={() => toggleRubric(rc.id)}
                        className={`w-full text-left px-3.5 py-3 rounded-lg border text-[14.5px] flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                          checked
                            ? 'bg-[#4cc38a]/[0.08] border-[#4cc38a]/35 text-[#ededed]'
                            : 'bg-[#19191b] border-[#ededed]/[0.08] text-[#a1a1a6] hover:border-[#ededed]/[0.16] hover:text-[#ededed]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          {checked ? (
                            <CheckSquare className="w-4 h-4 text-[#4cc38a] shrink-0" strokeWidth={1.5} />
                          ) : (
                            <Square className="w-4 h-4 text-[#85858b] shrink-0" strokeWidth={1.5} />
                          )}
                          <span>{rc.text}</span>
                        </span>
                        <span className="font-mono text-[#e5a94c] tabular-nums shrink-0">
                          +{rc.points} poin
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
