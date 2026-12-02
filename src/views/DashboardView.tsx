import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CURRICULUM_MODULES, CORE_UAS_MODULES } from '../data/curriculum';
import { QUIZ_BANK } from '../data/quizBank';
import { AppTab, ExamAttemptRecord, LabId } from '../data/types';
import { evalBodePoint, PoleZeroSystem } from '../utils/mathEngine';
import { getPlotPalette, useThemeMode } from '../utils/theme';
import SpotlightCard from '../components/ui/SpotlightCard';

interface DashboardViewProps {
  completedModules: string[];
  solvedPracticeModuleIds: string[];
  correctQuizIds: string[];
  examHistory: ExamAttemptRecord[];
  onNavigate: (tab: AppTab) => void;
  onOpenModule: (moduleId: string) => void;
  onOpenLab: (labId: LabId) => void;
}

interface PreviewSystem {
  id: string;
  label: string;
  formula: string;
  cutoffNote: string;
  sys: PoleZeroSystem;
  refSys: PoleZeroSystem;
  asymptoteFn?: (w: number) => number;
}

const PREVIEW_SYSTEMS: PreviewSystem[] = [
  {
    id: 'butterworth',
    label: 'Butterworth orde-2',
    formula: 'H(s) = ω₀² / (s² + √2·ω₀s + ω₀²)',
    cutoffNote: 'Q = 0.707 · −3.01 dB di ω = 10 rad/s · −40 dB/dekade',
    sys: {
      gain: 100,
      zeros: [],
      poles: [
        { re: -7.071, im: 7.071 },
        { re: -7.071, im: -7.071 },
      ],
    },
    refSys: {
      gain: 10,
      zeros: [],
      poles: [{ re: -10, im: 0 }],
    },
    asymptoteFn: (w: number) => (w <= 10 ? 0 : -40 * Math.log10(w / 10)),
  },
  {
    id: 'notch',
    label: 'Notch filter',
    formula: 'H(s) = (s² + ωₙ²) / (s² + (ωₙ/Q)s + ωₙ²)',
    cutoffNote: 'Zero di ±j10 · Q = 4.0 · redaman penuh di ω = 10 rad/s',
    sys: {
      gain: 1,
      zeros: [
        { re: 0, im: 10 },
        { re: 0, im: -10 },
      ],
      poles: [
        { re: -1.25, im: 9.92 },
        { re: -1.25, im: -9.92 },
      ],
    },
    refSys: {
      gain: 1,
      zeros: [
        { re: 0, im: 10 },
        { re: 0, im: -10 },
      ],
      poles: [
        { re: -5, im: 8.66 },
        { re: -5, im: -8.66 },
      ],
    },
  },
  {
    id: 'slide8',
    label: 'Contoh Slide 8',
    formula: 'H(s) = 10(s² + 100) / [s(s + 10)²]',
    cutoffNote: 'Di ω = 1 rad/s: |H(j1)| = 9.80 (+19.8 dB), ∠H = −101.42°',
    sys: {
      gain: 10,
      zeros: [
        { re: 0, im: 10 },
        { re: 0, im: -10 },
      ],
      poles: [
        { re: 0, im: 0 },
        { re: -10, im: 0 },
        { re: -10, im: 0 },
      ],
    },
    refSys: {
      gain: 10,
      zeros: [],
      poles: [{ re: -10, im: 0 }],
    },
    // Asymptote: 10/w (-20 dB/dec) for w<=10; at w=10 double zero (+40) cancels double pole (-40) -> stays -20 dB/dec
    asymptoteFn: (w: number) => 20 - 20 * Math.log10(w),
  },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  completedModules,
  solvedPracticeModuleIds,
  correctQuizIds,
  examHistory,
  onNavigate,
  onOpenModule,
  onOpenLab,
}) => {
  const theme = useThemeMode();
  const palette = useMemo(() => getPlotPalette(theme), [theme]);

  const [previewId, setPreviewId] = useState<string>('butterworth');
  const [hoverLogW, setHoverLogW] = useState<number | null>(null);
  const activePreview = PREVIEW_SYSTEMS.find((p) => p.id === previewId) ?? PREVIEW_SYSTEMS[0];

  const coreDone = CORE_UAS_MODULES.filter((m) => completedModules.includes(m.id)).length;
  const bestExam = examHistory.length > 0 ? Math.max(...examHistory.map((e) => e.score)) : null;
  const nextRecommendedModule =
    CORE_UAS_MODULES.find((m) => !completedModules.includes(m.id)) ??
    CURRICULUM_MODULES.find((m) => !completedModules.includes(m.id)) ??
    null;

  // Build smooth interactive Bode trace + minor decade ticks + straight-line asymptote overlay
  const chartData = useMemo(() => {
    const W = 720;
    const H = 264;
    const padL = 46;
    const padR = 16;
    const padT = 18;
    const padB = 30;
    const logMin = -0.5;
    const logMax = 2.5; // 0.316 .. 316 rad/s

    const mapX = (lw: number) => padL + ((lw - logMin) / (logMax - logMin)) * (W - padL - padR);
    const mapY = (db: number) => padT + ((30 - db) / 90) * (H - padT - padB); // +30 to -60 dB

    const mainPts: string[] = [];
    const refPts: string[] = [];
    const asymPts: string[] = [];
    const phasePts: string[] = [];

    for (let i = 0; i <= 180; i++) {
      const lw = logMin + ((logMax - logMin) * i) / 180;
      const w = Math.pow(10, lw);
      const m = evalBodePoint(activePreview.sys, w);
      const r = evalBodePoint(activePreview.refSys, w);
      const x = mapX(lw);
      const yMain = mapY(Math.max(-60, Math.min(30, m.db)));
      const yRef = mapY(Math.max(-60, Math.min(30, r.db)));
      const phNorm = Math.max(-180, Math.min(90, m.phaseDeg));
      const yPh = padT + ((90 - phNorm) / 270) * (H - padT - padB);

      mainPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yMain.toFixed(1)}`);
      refPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yRef.toFixed(1)}`);
      phasePts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yPh.toFixed(1)}`);

      if (activePreview.asymptoteFn) {
        const aDb = Math.max(-60, Math.min(30, activePreview.asymptoteFn(w)));
        asymPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${mapY(aDb).toFixed(1)}`);
      }
    }

    // Minor logarithmic grid ticks (2..9 per decade)
    const minorTicks: number[] = [];
    for (let dec = -1; dec <= 2; dec++) {
      for (let m = 2; m <= 9; m++) {
        const lw = Math.log10(m * Math.pow(10, dec));
        if (lw >= logMin && lw <= logMax) minorTicks.push(mapX(lw));
      }
    }

    const cutoffX = mapX(1);
    const cutoffDb = Math.max(-60, Math.min(30, evalBodePoint(activePreview.sys, 10).db));
    const cutoffY = mapY(cutoffDb);

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      logMin,
      logMax,
      mapX,
      mapY,
      minorTicks,
      mainPath: mainPts.join(' '),
      refPath: refPts.join(' '),
      asymPath: asymPts.join(' '),
      phasePath: phasePts.join(' '),
      cutoffX,
      cutoffY,
    };
  }, [activePreview]);

  const hoverInspect = useMemo(() => {
    if (hoverLogW === null) return null;
    const w = Math.pow(10, hoverLogW);
    const pt = evalBodePoint(activePreview.sys, w);
    return {
      w,
      mag: pt.mag,
      db: pt.db,
      phaseDeg: pt.phaseDeg,
      x: chartData.mapX(hoverLogW),
      y: chartData.mapY(Math.max(-60, Math.min(30, pt.db))),
    };
  }, [hoverLogW, activePreview, chartData]);

  const handleSvgMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * chartData.W;
    const plotW = chartData.W - chartData.padL - chartData.padR;
    const frac = Math.max(0, Math.min(1, (relX - chartData.padL) / plotW));
    setHoverLogW(chartData.logMin + frac * (chartData.logMax - chartData.logMin));
  };

  return (
    <div className="space-y-8">
      {/* Page Header — calm context, 1 primary + 1 secondary action */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2.5">
          <h1 className="type-display text-[#ededed]">
            Sistem Linier <span className="text-[#85858b] font-normal">SA 2026</span>
          </h1>
          <p className="type-body prose-measure text-[#a1a1a6] [text-wrap:pretty]">
            Ruang belajar dan simulasi UAS esai 3 nomor dalam 60 menit untuk Teknik Komputer FILKOM UB — materi awal hingga Fourier dan Plot Bode.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => onNavigate('exam')}
            className="btn-primary min-h-[42px] px-4.5 rounded-lg text-[15px] font-medium cursor-pointer"
          >
            Mulai simulasi 60 menit
          </button>
          <button
            onClick={() => onNavigate('videos')}
            className="btn-secondary min-h-[42px] px-4.5 rounded-lg text-[15px] font-normal cursor-pointer"
          >
            Video animasi (10 bab)
          </button>
          <button
            onClick={() => onOpenLab('vehicle3d')}
            className="btn-secondary min-h-[42px] px-4.5 rounded-lg text-[15px] font-normal cursor-pointer"
          >
            Simulasi 3D kendaraan
          </button>
        </div>
      </div>

      {/* Stat Cards Row — 3 pure-number cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="surface-card rounded-xl p-5 flex flex-col justify-between min-h-[126px]">
          <div className="text-[14.5px] text-[#a1a1a6]">Modul inti UAS &amp; latihan mandiri</div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-[32px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-[#ededed]">
              {coreDone} / {CORE_UAS_MODULES.length}
            </span>
            <span className="text-[13.5px] font-mono text-[#e5a94c] tabular-nums">
              · {solvedPracticeModuleIds.length}/{CURRICULUM_MODULES.length} soal tuntas
            </span>
          </div>
          <div className="mt-2.5 text-[13px] font-mono text-[#85858b]">
            Slide 1–9 dan Fourier selesai dipetakan
          </div>
        </div>

        <div className="surface-card rounded-xl p-5 flex flex-col justify-between min-h-[126px]">
          <div className="text-[14.5px] text-[#a1a1a6]">Bank soal modul</div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-[32px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-[#ededed]">
              {correctQuizIds.length} / {QUIZ_BANK.length}
            </span>
          </div>
          <div className="mt-2.5 text-[13px] font-mono text-[#85858b]">
            {Math.round((correctQuizIds.length / QUIZ_BANK.length) * 100)}% dikuasai dari 2 modul soal resmi
          </div>
        </div>

        <div className="surface-card rounded-xl p-5 flex flex-col justify-between min-h-[126px]">
          <div className="text-[14.5px] text-[#a1a1a6]">Skor simulasi terbaik</div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-[32px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-[#ededed]">
              {bestExam !== null ? `${bestExam} / 100` : '—'}
            </span>
          </div>
          <div className="mt-2.5 text-[13px] font-mono">
            {bestExam !== null ? (
              <span className={bestExam >= 80 ? 'text-[#4cc38a]' : 'text-[#e5a94c]'}>
                {examHistory.length} percobaan · target 80 dalam 55m
              </span>
            ) : (
              <span className="text-[#85858b]">Belum ada percobaan · target 80 / 100</span>
            )}
          </div>
        </div>
      </div>

      {/* Hooked UX Ethical Resume Trigger — 1-click path directly into the next step */}
      {nextRecommendedModule && (
        <div className="surface-card rounded-xl px-5 py-4 border-l-2 border-l-[#e5a94c] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="text-[13px] font-mono text-[#e5a94c]">
              {completedModules.length === 0 ? 'Mulai perjalanan belajar' : 'Lanjutkan dari progres terakhirmu'}
            </div>
            <div className="text-[17px] font-semibold text-[#ededed]">
              Modul {String(nextRecommendedModule.number).padStart(2, '0')} · {nextRecommendedModule.title}
            </div>
            <p className="text-[14.5px] text-[#a1a1a6] prose-measure leading-relaxed">
              Dilengkapi alasan rekayasa, peta variabel 3D, studi kasus bertahap, dan soal latihan mandiri dengan pembahasan Diketahui–Ditanya–Dijawab.
            </p>
          </div>
          <button
            onClick={() => onOpenModule(nextRecommendedModule.id)}
            className="btn-primary min-h-[42px] px-4.5 rounded-lg text-[15px] font-medium inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Buka Modul {String(nextRecommendedModule.number).padStart(2, '0')}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>
      )}

      {/* Main Asymmetric Section (8/4): Oscilloscope Bode Reference Plot + Narrow UAS Pacing Table */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-8 surface-card rounded-xl p-5 flex flex-col justify-between">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <div className="text-[14.5px] text-[#a1a1a6]">Referensi respons frekuensi</div>
              <div className="mt-1 font-mono text-[15.5px] text-[#ededed]">
                {activePreview.formula}
              </div>
              <div className="mt-1 text-[13.5px] font-mono tabular-nums text-[#85858b]">
                {hoverInspect ? (
                  <span className="text-[#ededed]">
                    Inspeksi: ω = {hoverInspect.w < 10 ? hoverInspect.w.toFixed(2) : hoverInspect.w.toFixed(1)} rad/s ·{' '}
                    <span className="text-[#e5a94c]">
                      {hoverInspect.db >= 0 ? '+' : ''}
                      {hoverInspect.db.toFixed(2)} dB
                    </span>{' '}
                    (|H| = {hoverInspect.mag.toFixed(3)}) · ∠H = {hoverInspect.phaseDeg.toFixed(1)}°
                  </span>
                ) : (
                  activePreview.cutoffNote
                )}
              </div>
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#141415] border border-white/[0.08]">
              {PREVIEW_SYSTEMS.map((p) => {
                const active = p.id === activePreview.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setPreviewId(p.id)}
                    className={`px-3 min-h-[32px] rounded-md text-[13.5px] cursor-pointer transition-colors duration-150 ${
                      active
                        ? 'bg-[#232325] text-[#ededed]'
                        : 'text-[#85858b] hover:text-[#ededed]'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg bg-[#111113] border border-white/[0.06] overflow-hidden">
            <svg
              viewBox={`0 0 ${chartData.W} ${chartData.H}`}
              className="w-full h-auto block cursor-crosshair select-none"
              onMouseMove={handleSvgMove}
              onMouseLeave={() => setHoverLogW(null)}
            >
              {/* Minor logarithmic ticks */}
              {chartData.minorTicks.map((mx, i) => (
                <line
                  key={`mt-${i}`}
                  x1={mx}
                  y1={chartData.padT}
                  x2={mx}
                  y2={chartData.H - chartData.padB}
                  stroke={palette.gridLine}
                  strokeOpacity={0.5}
                  strokeWidth={0.75}
                />
              ))}

              {/* Muted dB horizontal grid */}
              {[20, 0, -20, -40, -60].map((db) => {
                const y = chartData.mapY(db);
                return (
                  <g key={db}>
                    <line
                      x1={chartData.padL}
                      y1={y}
                      x2={chartData.W - chartData.padR}
                      y2={y}
                      stroke={db === 0 ? palette.axisLine : palette.gridLine}
                      strokeWidth={1}
                    />
                    <text
                      x={chartData.padL - 8}
                      y={y + 3}
                      textAnchor="end"
                      className="fill-[#85858b] text-[10px] font-mono"
                    >
                      {db}
                    </text>
                  </g>
                );
              })}

              {/* Decade vertical grid */}
              {[0, 1, 2].map((dec) => {
                const x = chartData.mapX(dec);
                return (
                  <g key={dec}>
                    <line
                      x1={x}
                      y1={chartData.padT}
                      x2={x}
                      y2={chartData.H - chartData.padB}
                      stroke={palette.gridLine}
                      strokeWidth={1}
                    />
                    <text
                      x={x}
                      y={chartData.H - 10}
                      textAnchor="middle"
                      className="fill-[#85858b] text-[10px] font-mono"
                    >
                      {Math.pow(10, dec)} rad/s
                    </text>
                  </g>
                );
              })}

              {/* -3.01 dB reference reticle */}
              <line
                x1={chartData.padL}
                y1={chartData.mapY(-3.01)}
                x2={chartData.W - chartData.padR}
                y2={chartData.mapY(-3.01)}
                stroke={palette.accentSoft}
                strokeDasharray="3 4"
                strokeWidth={1}
              />

              {/* Straight-line Bode Asymptotic Approximation */}
              {chartData.asymPath && (
                <path
                  d={chartData.asymPath}
                  fill="none"
                  stroke={palette.textMuted}
                  strokeOpacity={0.75}
                  strokeWidth={1.25}
                  strokeDasharray="6 4"
                />
              )}

              {/* Subtle reference curve (orde-1 comparison) */}
              <path
                d={chartData.refPath}
                fill="none"
                stroke={palette.refLine}
                strokeOpacity={0.55}
                strokeWidth={1.15}
                strokeDasharray="2 3"
              />

              {/* Subtle phase trace */}
              <path
                d={chartData.phasePath}
                fill="none"
                stroke={palette.positive}
                strokeOpacity={0.45}
                strokeWidth={1.25}
              />

              {/* Primary Bode Magnitude Curve */}
              <path
                d={chartData.mainPath}
                fill="none"
                stroke={palette.accent}
                strokeWidth={2.25}
                strokeLinecap="round"
              />

              {/* Key marker at ω = 10 rad/s */}
              <circle
                cx={chartData.cutoffX}
                cy={chartData.cutoffY}
                r={4}
                fill={palette.accent}
                stroke={palette.canvasBgCss}
                strokeWidth={2}
              />

              {/* Interactive hover crosshair */}
              {hoverInspect && (
                <g pointerEvents="none">
                  <line
                    x1={hoverInspect.x}
                    y1={chartData.padT}
                    x2={hoverInspect.x}
                    y2={chartData.H - chartData.padB}
                    stroke={palette.axisLine}
                    strokeDasharray="3 3"
                    strokeWidth={1}
                  />
                  <circle
                    cx={hoverInspect.x}
                    cy={hoverInspect.y}
                    r={4.5}
                    fill={palette.textPrimary}
                    stroke={palette.accent}
                    strokeWidth={2}
                  />
                </g>
              )}
            </svg>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
            <div className="flex flex-wrap items-center gap-4 text-[#85858b] font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-[2px] inline-block" style={{ backgroundColor: palette.accent }} /> |H(jω)| dB
              </span>
              {chartData.asymPath && (
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-[1px] border-t border-dashed inline-block" style={{ borderColor: palette.textMuted }} /> Asimtotik
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-[2px] inline-block opacity-60" style={{ backgroundColor: palette.positive }} /> Fase ∠H
              </span>
              <span className="text-[12.5px] opacity-80">Arahkan kursor untuk inspeksi</span>
            </div>
            <button
              onClick={() => onOpenLab('laplace3d')}
              className="text-[#ededed] hover:text-[#e5a94c] flex items-center gap-1 cursor-pointer transition-colors duration-150 font-medium"
            >
              Buka permukaan 3D bidang-s <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Right 4 cols: Narrow structured table — 60-min pacing + 5 verification checks */}
        <div className="xl:col-span-4 surface-card rounded-xl p-5 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="type-h3 text-[#ededed]">Struktur UAS 60 menit</h2>
              <span className="font-mono text-[13.5px] text-[#85858b]">100 poin</span>
            </div>
            <div className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
              {[
                { num: '01', topic: 'State-space, eigen & eᴬᵗ', time: '20m', pts: '35p' },
                { num: '02', topic: 'Laplace ODE & Routh-Hurwitz', time: '20m', pts: '30p' },
                { num: '03', topic: 'Fourier, polar & Plot Bode', time: '20m', pts: '35p' },
              ].map((r) => (
                <div key={r.num} className="py-3 flex items-center gap-3 text-[14.5px]">
                  <span className="font-mono text-[13.5px] text-[#e5a94c] w-6 shrink-0">{r.num}</span>
                  <span className="text-[#ededed] truncate flex-1">{r.topic}</span>
                  <span className="font-mono text-[13px] tabular-nums text-[#85858b]">{r.time}</span>
                  <span className="font-mono text-[13px] tabular-nums text-[#a1a1a6] w-9 text-right">{r.pts}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[15px] font-semibold text-[#ededed] mb-2.5">
              Cek cepat sebelum kumpul (2 menit per soal)
            </h3>
            <ul className="space-y-2.5 text-[14.5px] text-[#a1a1a6] leading-relaxed">
              {[
                { n: '01', text: 'Eigen 2×2: cek λ₁ + λ₂ = tr(A) dan λ₁·λ₂ = det(A)' },
                { n: '02', text: 'Matriks eᴬᵗ: substitusi t = 0 harus menghasilkan I' },
                { n: '03', text: 'Laplace ODE: cek y(0) dan ẏ(0) cocok dengan soal' },
                { n: '04', text: 'Routh-Hurwitz: periksa tanda kolom 1 dan baris nol A(s)' },
                { n: '05', text: 'Bode: gunakan 20 log₁₀|H| dan ubah fc Hz ke ωc = 2πfc' },
              ].map((c) => (
                <li key={c.n} className="flex gap-2.5">
                  <span className="font-mono text-[12.5px] text-[#85858b] pt-0.5 shrink-0">{c.n}</span>
                  <span>{c.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Quick Learning Foundations Strip with restrained React Bits SpotlightCard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            tag: 'Kasus besar 3D',
            title: 'Suspensi kendaraan listrik',
            desc: 'Seret pole bidang-s atau ubah m, k, b, dan u(t) pada model 3D tersinkronisasi Plot Bode',
            action: () => onOpenLab('vehicle3d'),
          },
          {
            tag: 'Pustaka dasar (SMA+)',
            title: 'Jembatan matematika & variabel',
            desc: 'Ringkasan integral awal SMA ke Laplace, bilangan kompleks j, logaritma dB, dan kamus 20 variabel',
            action: () => onNavigate('library'),
          },
          {
            tag: 'Tutor AI generatif',
            title: 'Uji hipotesis & tanya jawab',
            desc: 'Validasi dugaan pemahamanmu secara langsung dengan Ollama lokal (qwen2.5:3b) atau Gemini API',
            action: () => onNavigate('ai'),
          },
        ].map((card) => (
          <SpotlightCard
            key={card.title}
            theme={theme}
            spotlightColor={palette.accent}
            intensity={theme === 'light' ? 0.08 : 0.07}
            borderGlow={0.4}
            proximity={72}
            spotlightSize={220}
            className="rounded-xl! p-0!"
            style={
              {
                '--spotlight-card-surface': theme === 'light' ? '#ffffff' : '#19191b',
                '--spotlight-card-border':
                  theme === 'light' ? 'rgba(24, 24, 27, 0.09)' : 'rgba(237, 237, 237, 0.08)',
                '--spotlight-card-shadow':
                  theme === 'light'
                    ? '0px 1px 2px -1px rgba(24, 24, 27, 0.06), 0px 2px 6px 0px rgba(24, 24, 27, 0.035)'
                    : 'none',
              } as React.CSSProperties
            }
          >
            <button
              onClick={card.action}
              className="group w-full h-full p-5 text-left cursor-pointer flex flex-col justify-between gap-2.5 rounded-xl focus-visible:outline-none"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-mono text-[#e5a94c]">{card.tag}</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#85858b] group-hover:text-[#ededed] transition-colors"
                  strokeWidth={1.5}
                />
              </div>
              <div className="type-h3 text-[#ededed]">{card.title}</div>
              <p className="text-[15px] text-[#a1a1a6] leading-[1.6] [text-wrap:pretty]">{card.desc}</p>
            </button>
          </SpotlightCard>
        ))}
      </div>

      {/* Syllabus Index */}
      <div className="surface-card rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
          <div>
            <h2 className="type-h2 text-[#ededed]">Silabus terstruktur Slide 1 hingga 12</h2>
            <p className="text-[15px] text-[#85858b] mt-1">
              Pilih modul untuk mempelajari teori, alasan rekayasa, variabel awal, studi kasus, dan soal latihan mandiri
            </p>
          </div>
          <div className="flex items-center gap-4 text-[13.5px] text-[#85858b]">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#e5a94c]" /> Inti UAS (01–08)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#52525b]" /> Pengayaan diskrit (09–10)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 divide-y divide-white/[0.06] md:divide-y-0 mt-1">
          {CURRICULUM_MODULES.map((mod) => {
            const done = completedModules.includes(mod.id);
            const practiceSolved = solvedPracticeModuleIds.includes(mod.id);
            const isCore = mod.track === 'core-uas';
            const num = String(mod.number).padStart(2, '0');
            return (
              <button
                key={mod.id}
                onClick={() => onOpenModule(mod.id)}
                className="group w-full py-3.5 px-3 -mx-3 rounded-lg flex items-center gap-3 text-left hover:bg-white/[0.03] transition-colors duration-150 cursor-pointer border-b border-white/[0.05] last:border-b-0"
              >
                <span className="font-mono text-[13.5px] tabular-nums text-[#85858b] w-6 shrink-0">
                  {num}
                </span>
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: isCore ? palette.accent : '#71717a' }}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[15.5px] font-medium text-[#ededed] group-hover:text-white truncate">
                    {mod.shortTitle}
                  </div>
                  <div className="text-[13.5px] text-[#85858b] mt-0.5">
                    {mod.slides} · {mod.caseStudies.length} studi kasus ·{' '}
                    <span className={practiceSolved ? 'text-[#4cc38a]' : ''}>
                      {practiceSolved ? 'soal mandiri tuntas' : '1 soal mandiri'}
                    </span>
                  </div>
                </div>
                {done ? (
                  <span className="w-6 h-6 rounded flex items-center justify-center text-[#4cc38a] shrink-0">
                    <Check className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                ) : (
                  <ArrowUpRight className="w-4 h-4 text-[#85858b] opacity-0 group-hover:opacity-100 transition-opacity duration-150 shrink-0" strokeWidth={1.5} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
