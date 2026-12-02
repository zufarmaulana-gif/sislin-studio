import React, { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, Compass, Search } from 'lucide-react';
import { GLOBAL_VARIABLE_GLOSSARY, MATH_PREREQ_TOPICS } from '../data/mathLibrary';
import { LabId } from '../data/types';
import { MathTex, RichMathText } from '../components/MathTex';

interface MathLibraryViewProps {
  selectedTopicId: string;
  onSelectTopic: (id: string) => void;
  onOpenModule: (moduleId: string) => void;
  onOpenLab: (labId: LabId) => void;
}

export const MathLibraryView: React.FC<MathLibraryViewProps> = ({
  selectedTopicId,
  onSelectTopic,
  onOpenModule,
  onOpenLab,
}) => {
  const [subTab, setSubTab] = useState<'bridge' | 'glossary'>('bridge');
  const [query, setQuery] = useState('');

  const currentTopic =
    MATH_PREREQ_TOPICS.find((t) => t.id === selectedTopicId) ?? MATH_PREREQ_TOPICS[0];

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOBAL_VARIABLE_GLOSSARY;
    return GLOBAL_VARIABLE_GLOSSARY.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.symbolTex.toLowerCase().includes(q) ||
        item.initialForm.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.vehicleRole.toLowerCase().includes(q) ||
        item.moduleLabel.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-6 view-enter">
      {/* Header & Mode Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <h1 className="type-display text-[#ededed]">
            Pustaka dasar &amp; rumus penopang
          </h1>
          <p className="type-body prose-measure text-[#a1a1a6]">
            Jembatan ramah dari bekal matematika SMA (integral awal &amp; matriks dasar) menuju konsep Sistem Linier, disertai kamus seluruh variabel dan bentuk awalnya.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex gap-1 bg-[#111113] p-1 rounded-lg border border-white/[0.08]">
            <button
              onClick={() => setSubTab('bridge')}
              className={`px-3.5 min-h-[36px] rounded-md text-[14px] font-medium cursor-pointer transition-colors ${
                subTab === 'bridge'
                  ? 'bg-[#232325] text-[#ededed] border border-white/[0.12]'
                  : 'text-[#85858b] hover:text-[#ededed] border border-transparent'
              }`}
            >
              Jembatan SMA (6 bab)
            </button>
            <button
              onClick={() => setSubTab('glossary')}
              className={`px-3.5 min-h-[36px] rounded-md text-[14px] font-medium cursor-pointer transition-colors ${
                subTab === 'glossary'
                  ? 'bg-[#232325] text-[#ededed] border border-white/[0.12]'
                  : 'text-[#85858b] hover:text-[#ededed] border border-transparent'
              }`}
            >
              Kamus variabel ({GLOBAL_VARIABLE_GLOSSARY.length})
            </button>
          </div>
        </div>
      </div>

      {subTab === 'bridge' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left topic selector — locked (sticky) while reading */}
          <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-[76px] self-start lg:max-h-[calc(100vh-96px)] lg:overflow-y-auto lg:pr-1 space-y-1.5">
            {MATH_PREREQ_TOPICS.map((t) => {
              const active = t.id === currentTopic.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    onSelectTopic(t.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full px-3.5 py-3 rounded-lg flex items-start gap-2.5 text-left cursor-pointer transition-colors ${
                    active
                      ? 'nav-active-row text-[#ededed]'
                      : 'border border-transparent text-[#a1a1a6] hover:text-[#ededed] hover:bg-white/[0.04]'
                  }`}
                >
                  <span
                    className={`font-mono text-[12.5px] pt-0.5 shrink-0 ${
                      active ? 'text-[#e5a94c]' : 'text-[#85858b]'
                    }`}
                  >
                    {t.index}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[14.5px] font-medium leading-snug">{t.title}</div>
                    <div className="text-[12.5px] font-mono text-[#85858b] mt-0.5">{t.levelBadge}</div>
                  </div>
                </button>
              );
            })}

            <div className="pt-3">
              <button
                onClick={() => onOpenLab('vehicle3d')}
                className="btn-secondary w-full min-h-[40px] px-3.5 rounded-lg text-[14px] font-medium flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#e5a94c]" strokeWidth={1.5} />
                  Lihat di Suspensi 3D
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#85858b]" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Right reading area */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Topic header */}
            <div className="surface-card rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[13.5px] font-mono text-[#e5a94c]">
                  Pustaka {currentTopic.index} · {currentTopic.levelBadge}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentTopic.usedInModules.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => onOpenModule(m.id)}
                      className="px-3 min-h-[32px] rounded-md bg-[#141415] border border-white/[0.08] hover:border-[#e5a94c]/45 text-[13px] text-[#a1a1a6] hover:text-[#ededed] flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#85858b]" strokeWidth={1.5} />
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <h2 className="type-h2 text-[#ededed]">
                {currentTopic.title}
              </h2>

              {/* SMA Anchor -> University Need */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="rounded-lg bg-[#141415] border border-white/[0.06] p-4.5 space-y-2">
                  <div className="text-[14.5px] font-semibold text-[#ededed]">Dari bekal SMA</div>
                  <p className="type-body prose-measure text-[#a1a1a6]">
                    <RichMathText text={currentTopic.smaAnchor} />
                  </p>
                </div>
                <div className="rounded-lg bg-[#141415] border-l-2 border-l-[#e5a94c] border-y border-r border-white/[0.06] p-4.5 space-y-2">
                  <div className="text-[14.5px] font-semibold text-[#ededed]">Kenapa dibutuhkan di Sistem Linier</div>
                  <p className="type-body prose-measure text-[#a1a1a6]">
                    <RichMathText text={currentTopic.whyNeededHere} />
                  </p>
                </div>
              </div>
            </div>

            {/* Core Rules */}
            <div className="surface-card rounded-xl p-6 space-y-4">
              <h3 className="type-h2 text-[#ededed]">Rumus &amp; aturan penopang</h3>
              <div className="space-y-3.5">
                {currentTopic.rules.map((r, i) => (
                  <div
                    key={i}
                    className="rounded-lg bg-[#141415] border border-white/[0.06] p-4.5 space-y-2.5"
                  >
                    <div className="text-[15.5px] font-semibold text-[#ededed]">{r.label}</div>
                    <MathTex tex={r.tex} block className="my-0!" />
                    <p className="type-body prose-measure text-[#a1a1a6]">
                      <RichMathText text={r.explanation} />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Worked Mini Example */}
            <div className="surface-card rounded-xl p-6 space-y-4">
              <h3 className="type-h2 text-[#ededed]">Contoh hitung cepat</h3>
              <div className="rounded-lg bg-[#141415] border border-white/[0.08] p-4 type-body prose-measure text-[#ededed]">
                <RichMathText text={currentTopic.workedMiniExample.prompt} />
              </div>
              <div className="space-y-3">
                {currentTopic.workedMiniExample.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg bg-[#141415]/75 border border-white/[0.06] p-4 space-y-2"
                  >
                    <div className="flex items-start gap-2.5 text-[15px] text-[#a1a1a6] leading-relaxed">
                      <span className="font-mono text-[13px] text-[#e5a94c] pt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <RichMathText text={st.note} />
                    </div>
                    <MathTex tex={st.tex} block className="my-0!" />
                  </div>
                ))}
              </div>
            </div>

            {/* Beginner Pitfall */}
            <div className="surface-card rounded-xl p-5 border-l-2 border-l-[#e5484d] space-y-2">
              <div className="type-h3 text-[#ededed]">Jebakan umum pemula</div>
              <p className="type-body prose-measure text-[#a1a1a6]">
                <RichMathText text={currentTopic.beginnerPitfall} />
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Global Searchable Variable Glossary */
        <div className="surface-card rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="type-h2 text-[#ededed]">
                Kamus variabel Sistem Linier (bentuk awal &amp; kasus besar 3D)
              </h2>
              <p className="text-[14.5px] text-[#85858b] mt-1">
                Klik modul terkait untuk membaca penurunan rumusnya atau buka simulator suspensi 3D
              </p>
            </div>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#85858b] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.5}
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari simbol atau nama variabel"
                className="pl-9 pr-3.5 h-10 rounded-lg bg-[#111113] border border-white/[0.1] text-[14.5px] text-[#ededed] placeholder:text-[#85858b] focus:border-[#e5a94c]/60 focus:outline-none w-72 transition-colors"
              />
            </div>
          </div>

          {filteredGlossary.length === 0 ? (
            <div className="py-10 text-center text-[15.5px] text-[#a1a1a6]">
              Tidak ada variabel yang cocok dengan kata kunci tersebut
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[14.5px]">
                <thead>
                  <tr className="border-b border-white/[0.08] text-[#85858b]">
                    <th className="py-3 pr-3 font-medium">Simbol</th>
                    <th className="py-3 pr-3 font-medium">Nama</th>
                    <th className="py-3 pr-3 font-medium">Bentuk awal</th>
                    <th className="py-3 pr-3 font-medium">Arti matematis</th>
                    <th className="py-3 pr-3 font-medium">Peran di Suspensi Mobil 3D</th>
                    <th className="py-3 font-medium text-right">Modul</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-[#a1a1a6]">
                  {filteredGlossary.map((v) => (
                    <tr key={v.symbolTex} className="align-top hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 pr-3 font-mono text-[#e5a94c] whitespace-nowrap">
                        <MathTex tex={v.symbolTex} />
                      </td>
                      <td className="py-3.5 pr-3 text-[#ededed] font-medium whitespace-nowrap">
                        {v.name}
                      </td>
                      <td className="py-3.5 pr-3 font-mono text-[13.5px] text-[#ededed] max-w-[210px]">
                        {v.initialForm}
                      </td>
                      <td className="py-3.5 pr-3 leading-relaxed max-w-[260px]">
                        <RichMathText text={v.meaning} />
                      </td>
                      <td className="py-3.5 pr-3 leading-relaxed max-w-[270px]">
                        <RichMathText text={v.vehicleRole} />
                      </td>
                      <td className="py-3.5 text-right whitespace-nowrap">
                        <button
                          onClick={() => onOpenModule(v.moduleId)}
                          className="btn-secondary min-h-[32px] px-3 rounded-md text-[13px] font-mono cursor-pointer"
                        >
                          {v.moduleLabel}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
