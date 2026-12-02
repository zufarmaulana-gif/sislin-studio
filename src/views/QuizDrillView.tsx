import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Filter, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_BANK } from '../data/quizBank';
import { RichMathText } from '../components/MathTex';

interface QuizDrillViewProps {
  correctQuizIds: string[];
  onMarkQuizCorrect: (id: string) => void;
  onResetQuizProgress: () => void;
  onOpenModule: (moduleId: string) => void;
}

export const QuizDrillView: React.FC<QuizDrillViewProps> = ({
  correctQuizIds,
  onMarkQuizCorrect,
  onResetQuizProgress,
  onOpenModule,
}) => {
  const [trackFilter, setTrackFilter] = useState<'all' | 'core-uas' | 'extended'>('core-uas');
  const [topicFilter, setTopicFilter] = useState<string>('Semua');
  const [onlyUnmastered, setOnlyUnmastered] = useState<boolean>(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  const topics = useMemo(() => {
    const filteredByTrack = QUIZ_BANK.filter((q) =>
      trackFilter === 'all' ? true : q.track === trackFilter
    );
    return ['Semua', ...Array.from(new Set(filteredByTrack.map((q) => q.topic)))];
  }, [trackFilter]);

  const visibleQuestions = useMemo(() => {
    return QUIZ_BANK.filter((q) => {
      if (trackFilter !== 'all' && q.track !== trackFilter) return false;
      if (topicFilter !== 'Semua' && q.topic !== topicFilter) return false;
      if (onlyUnmastered && correctQuizIds.includes(q.id)) return false;
      return true;
    });
  }, [trackFilter, topicFilter, onlyUnmastered, correctQuizIds]);

  const handleChoose = (qId: string, key: string, correctKey: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: key }));
    if (key === correctKey) {
      onMarkQuizCorrect(qId);
    }
  };

  return (
    <div className="space-y-6 view-enter">
      {/* Page Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="type-display text-[#ededed]">
            Bank latihan konsep
          </h1>
          <p className="type-body text-[#a1a1a6]">
            Latihan cepat dari 2 modul resmi kuliah · Terkuasai{' '}
            <span className="font-mono text-[#ededed] tabular-nums">
              {correctQuizIds.length} / {QUIZ_BANK.length}
            </span>{' '}
            soal
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setOnlyUnmastered((v) => !v)}
            className={`px-3.5 min-h-[38px] rounded-lg text-[14px] font-medium border flex items-center gap-2 cursor-pointer transition-colors ${
              onlyUnmastered
                ? 'bg-[#e5a94c]/[0.12] border-[#e5a94c]/40 text-[#e5a94c]'
                : 'bg-[#19191b] border-[#ededed]/[0.08] text-[#a1a1a6] hover:text-[#ededed]'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                onlyUnmastered ? 'bg-[#e5a94c]' : 'bg-[#85858b]'
              }`}
            />
            Hanya belum dikuasai
          </button>
          <button
            onClick={() => {
              setSelectedAnswers({});
              onResetQuizProgress();
            }}
            className="btn-secondary px-3.5 min-h-[38px] rounded-lg text-[14px] font-medium flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#a1a1a6]" strokeWidth={1.5} />
            Reset skor
          </button>
        </div>
      </div>

      {/* Sticky Filter Bar — locked below top bar while scrolling questions */}
      <div className="lg:sticky lg:top-[68px] z-10 surface-card rounded-xl p-4 space-y-3 backdrop-blur">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-1 bg-[#111113] p-1 rounded-lg border border-[#ededed]/[0.08]">
            {[
              { id: 'core-uas', label: 'Inti UAS (32)' },
              { id: 'extended', label: 'Pengayaan diskrit (12)' },
              { id: 'all', label: 'Semua (44)' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTrackFilter(t.id as 'all' | 'core-uas' | 'extended');
                  setTopicFilter('Semua');
                }}
                className={`px-3.5 min-h-[34px] rounded-md text-[14px] font-medium transition-colors cursor-pointer ${
                  trackFilter === t.id
                    ? 'bg-[#232325] text-[#ededed] border border-[#ededed]/[0.12]'
                    : 'text-[#85858b] hover:text-[#ededed] border border-transparent'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <span className="text-[13.5px] font-mono text-[#85858b] tabular-nums ml-auto">
            {visibleQuestions.length} soal ditampilkan
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap pt-2.5 border-t border-[#ededed]/[0.08]">
          <Filter className="w-4 h-4 text-[#85858b] mr-1 shrink-0" strokeWidth={1.5} />
          {topics.map((tp) => (
            <button
              key={tp}
              onClick={() => setTopicFilter(tp)}
              className={`px-3 py-1.5 rounded-md text-[13.5px] font-medium border transition-colors cursor-pointer ${
                topicFilter === tp
                  ? 'bg-[#e5a94c]/[0.12] border-[#e5a94c]/40 text-[#e5a94c]'
                  : 'bg-[#141415] border-[#ededed]/[0.08] text-[#a1a1a6] hover:text-[#ededed]'
              }`}
            >
              {tp}
            </button>
          ))}
        </div>
      </div>

      {/* Question List */}
      {visibleQuestions.length === 0 ? (
        <div className="surface-card rounded-xl p-10 text-center space-y-3">
          <CheckCircle2 className="w-6 h-6 text-[#4cc38a] mx-auto" strokeWidth={1.5} />
          <div className="text-[16px] font-medium text-[#ededed]">
            Semua soal pada filter ini sudah dikuasai
          </div>
          <button
            onClick={() => setOnlyUnmastered(false)}
            className="btn-secondary px-4 min-h-[38px] rounded-lg text-[14px] font-medium cursor-pointer"
          >
            Tampilkan semua soal
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleQuestions.map((q, idx) => {
            const chosen = selectedAnswers[q.id];
            const answered = Boolean(chosen);
            const isCorrect = chosen === q.answer;
            const previouslyMastered = correctQuizIds.includes(q.id);

            return (
              <div key={q.id} className="surface-card rounded-xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5 text-[13.5px]">
                    <span className="font-mono font-medium text-[#e5a94c] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-[#141415] border border-[#ededed]/[0.08] text-[#a1a1a6]">
                      {q.topic}
                    </span>
                    <span className="text-[#85858b]">{q.source}</span>
                  </div>
                  {previouslyMastered && (
                    <span className="text-[13.5px] text-[#4cc38a] font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
                      Dikuasai
                    </span>
                  )}
                </div>

                <div className="type-body prose-measure text-[#ededed]">
                  <RichMathText text={q.question} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {q.options.map((opt) => {
                    const isPicked = chosen === opt.key;
                    const isRightOpt = opt.key === q.answer;
                    let cls =
                      'bg-[#141415] border-[#ededed]/[0.08] text-[#ededed] hover:border-[#ededed]/[0.2] hover:bg-[#1e1e21]';
                    if (answered) {
                      if (isRightOpt) {
                        cls = 'bg-[#4cc38a]/[0.08] border-[#4cc38a]/45 text-[#ededed]';
                      } else if (isPicked) {
                        cls = 'bg-[#e5484d]/[0.08] border-[#e5484d]/45 text-[#ededed]';
                      } else {
                        cls = 'bg-[#141415] border-[#ededed]/[0.05] text-[#85858b] opacity-60';
                      }
                    }
                    return (
                      <button
                        key={opt.key}
                        onClick={() => handleChoose(q.id, opt.key, q.answer)}
                        className={`text-left px-4 py-3 rounded-lg border text-[15px] transition-colors cursor-pointer flex items-start gap-2.5 ${cls}`}
                      >
                        <span className="font-mono font-medium uppercase text-[#a1a1a6] shrink-0">
                          {opt.key}.
                        </span>
                        <span className="leading-relaxed">
                          <RichMathText text={opt.text} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`rounded-r-lg bg-[#111113] border-l-2 p-4 text-[15px] leading-relaxed flex flex-wrap items-start justify-between gap-3 ${
                      isCorrect ? 'border-[#4cc38a]' : 'border-[#e5484d]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 flex-1 min-w-0">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#4cc38a] shrink-0 mt-0.5" strokeWidth={1.5} />
                      ) : (
                        <XCircle className="w-4.5 h-4.5 text-[#e5484d] shrink-0 mt-0.5" strokeWidth={1.5} />
                      )}
                      <div className="space-y-1">
                        <div className="font-semibold text-[#ededed]">
                          {isCorrect
                            ? 'Jawaban tepat'
                            : `Belum tepat · Kunci ${q.answer.toUpperCase()}`}
                        </div>
                        <div className="text-[#a1a1a6] prose-measure">
                          <RichMathText text={q.explanation} />
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => onOpenModule(q.relatedModuleId)}
                      className="btn-secondary px-3.5 min-h-[34px] rounded-md text-[13.5px] font-medium flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <BookOpen className="w-4 h-4 text-[#a1a1a6]" strokeWidth={1.5} />
                      Buka modul
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
