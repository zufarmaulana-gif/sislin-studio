import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { MathTex } from '../MathTex';
import { getPlotPalette, useThemeMode } from '../../utils/theme';
import { analyzeMatrix2x2, expm2x2 } from '../../utils/mathEngine';

type MatrixViewMode = 'phase' | 'transform' | 'norms';

interface MatrixPreset {
  id: string;
  name: string;
  a: number;
  b: number;
  c: number;
  d: number;
}

const MATRIX_PRESETS: MatrixPreset[] = [
  { id: 'slide5-mimo', name: 'Slide 5 MIMO (overdamped)', a: 0, b: 1, c: -2, d: -3 },
  { id: 'msd-under', name: 'Massa-pegas underdamped', a: 0, b: 1, c: -5, d: -1.2 },
  { id: 'msd-crit', name: 'Critically damped', a: 0, b: 1, c: -4, d: -4 },
  { id: 'marginal', name: 'Osilator murni (marjinal)', a: 0, b: 1, c: -4, d: 0 },
  { id: 'slide4-sym', name: 'Slide 4 simetris (tak stabil)', a: 2, b: 1, c: 1, d: 2 },
  { id: 'rot45', name: 'Rotasi 45°', a: 0.71, b: -0.71, c: 0.71, d: 0.71 },
];

export const MatrixEigenLab: React.FC = () => {
  const theme = useThemeMode();
  const plotPalette = useMemo(() => getPlotPalette(theme), [theme]);
  const [a, setA] = useState<number>(0);
  const [b, setB] = useState<number>(1);
  const [c, setC] = useState<number>(-2);
  const [d, setD] = useState<number>(-3);
  const [activePreset, setActivePreset] = useState<string>('slide5-mimo');
  const [mode, setMode] = useState<MatrixViewMode>('phase');
  const [msdMode, setMsdMode] = useState<boolean>(false);
  const [mass, setMass] = useState<number>(1);
  const [damp, setDamp] = useState<number>(1.2);
  const [stiff, setStiff] = useState<number>(5);

  const [vecX, setVecX] = useState<number>(1.5);
  const [vecY, setVecY] = useState<number>(-1.0);
  const [playing, setPlaying] = useState<boolean>(true);
  const [simTime, setSimTime] = useState<number>(0);

  const effA = msdMode ? 0 : a;
  const effB = msdMode ? 1 : b;
  const effC = msdMode ? -stiff / mass : c;
  const effD = msdMode ? -damp / mass : d;

  const eigen = useMemo(() => analyzeMatrix2x2(effA, effB, effC, effD), [effA, effB, effC, effD]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setSimTime((prev) => (prev + dt > 8 ? 0 : prev + dt));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const applyPreset = (p: MatrixPreset) => {
    setMsdMode(false);
    setActivePreset(p.id);
    setA(p.a);
    setB(p.b);
    setC(p.c);
    setD(p.d);
    setSimTime(0);
  };

  const timeCurve = useMemo(() => {
    const pts: { t: number; x1: number; x2: number }[] = [];
    const mat: [[number, number], [number, number]] = [
      [effA, effB],
      [effC, effD],
    ];
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * 8;
      const E = expm2x2(mat, t);
      pts.push({
        t,
        x1: Math.max(-4, Math.min(4, E[0][0])),
        x2: Math.max(-4, Math.min(4, E[1][0])),
      });
    }
    return pts;
  }, [effA, effB, effC, effD]);

  const currentPos = useMemo(() => {
    const mat: [[number, number], [number, number]] = [
      [effA, effB],
      [effC, effD],
    ];
    return Math.max(-2.2, Math.min(2.2, expm2x2(mat, simTime)[0][0]));
  }, [effA, effB, effC, effD, simTime]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 480;
    const H = 360;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = plotPalette.canvasBgCss;
    ctx.fillRect(0, 0, W, H);

    const cx = W / 2;
    const cy = H / 2;
    const scale = mode === 'norms' ? 58 : 48;
    const toPx = (x: number, y: number): [number, number] => [cx + x * scale, cy - y * scale];

    ctx.strokeStyle = plotPalette.gridLine;
    ctx.lineWidth = 1;
    for (let i = -5; i <= 5; i++) {
      const [gx] = toPx(i, 0);
      const [, gy] = toPx(0, i);
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }

    ctx.strokeStyle = plotPalette.axisLine;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(W, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, H);
    ctx.stroke();

    if (mode === 'phase') {
      for (let gx = -4; gx <= 4; gx += 0.8) {
        for (let gy = -3; gy <= 3; gy += 0.8) {
          const dx = effA * gx + effB * gy;
          const dy = effC * gx + effD * gy;
          const mag = Math.hypot(dx, dy);
          if (mag < 1e-4) continue;
          const len = Math.min(16, 5 + Math.log1p(mag) * 4.2);
          const ux = (dx / mag) * len;
          const uy = (-dy / mag) * len;
          const [px, py] = toPx(gx, gy);
          ctx.strokeStyle = 'rgba(161, 161, 166, 0.28)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px - ux * 0.4, py - uy * 0.4);
          ctx.lineTo(px + ux * 0.6, py + uy * 0.6);
          ctx.stroke();
          ctx.fillStyle = 'rgba(161, 161, 166, 0.5)';
          ctx.beginPath();
          ctx.arc(px + ux * 0.6, py + uy * 0.6, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const drawEigenLine = (v: [number, number], col: string) => {
        const nrm = Math.hypot(v[0], v[1]) || 1;
        const ux = (v[0] / nrm) * 8;
        const uy = (v[1] / nrm) * 8;
        const [x1, y1] = toPx(-ux, -uy);
        const [x2, y2] = toPx(ux, uy);
        ctx.save();
        ctx.strokeStyle = col;
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.restore();
      };
      if (eigen.v1) drawEigenLine(eigen.v1, '#e5a94c');
      if (eigen.v2) drawEigenLine(eigen.v2, '#a1a1a6');

      const seeds: [number, number][] = [
        [2.5, 0], [-2.5, 0], [0, 2.2], [0, -2.2],
        [2.0, 2.0], [-2.0, -2.0], [-2.2, 1.8], [2.2, -1.8],
      ];
      seeds.forEach(([sx, sy]) => {
        let x = sx;
        let y = sy;
        ctx.strokeStyle = eigen.stability === 'Tidak Stabil' ? '#e5484d' : '#4cc38a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        const [p0x, p0y] = toPx(x, y);
        ctx.moveTo(p0x, p0y);
        const h = 0.03;
        for (let step = 0; step < 160; step++) {
          const k1x = effA * x + effB * y;
          const k1y = effC * x + effD * y;
          const k2x = effA * (x + 0.5 * h * k1x) + effB * (y + 0.5 * h * k1y);
          const k2y = effC * (x + 0.5 * h * k1x) + effD * (y + 0.5 * h * k1y);
          x += h * k2x;
          y += h * k2y;
          if (Math.hypot(x, y) > 12) break;
          const [px, py] = toPx(x, y);
          ctx.lineTo(px, py);
        }
        ctx.stroke();
      });

      const mat: [[number, number], [number, number]] = [
        [effA, effB],
        [effC, effD],
      ];
      const E = expm2x2(mat, simTime * 0.65);
      const ax = E[0][0] * 2.2;
      const ay = E[1][0] * 2.2;
      if (Math.hypot(ax, ay) < 8) {
        const [apx, apy] = toPx(ax, ay);
        ctx.fillStyle = '#e5a94c';
        ctx.beginPath();
        ctx.arc(apx, apy, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (mode === 'transform') {
      ctx.strokeStyle = 'rgba(229, 169, 76, 0.25)';
      ctx.lineWidth = 1;
      for (let i = -3; i <= 3; i++) {
        const [x1, y1] = toPx(effA * i + effB * -3, effC * i + effD * -3);
        const [x2, y2] = toPx(effA * i + effB * 3, effC * i + effD * 3);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        const [hx1, hy1] = toPx(effA * -3 + effB * i, effC * -3 + effD * i);
        const [hx2, hy2] = toPx(effA * 3 + effB * i, effC * 3 + effD * i);
        ctx.beginPath();
        ctx.moveTo(hx1, hy1);
        ctx.lineTo(hx2, hy2);
        ctx.stroke();
      }

      const drawArrow = (x: number, y: number, col: string, label: string) => {
        const [px, py] = toPx(x, y);
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '11px IBM Plex Mono, monospace';
        ctx.fillText(label, px + 8, py - 4);
      };

      drawArrow(effA, effC, '#4cc38a', 'Aî');
      drawArrow(effB, effD, '#a1a1a6', 'Aĵ');
      drawArrow(vecX, vecY, '#85858b', `v (${vecX.toFixed(1)}, ${vecY.toFixed(1)})`);
      const avx = effA * vecX + effB * vecY;
      const avy = effC * vecX + effD * vecY;
      drawArrow(avx, avy, '#e5a94c', `Av (${avx.toFixed(1)}, ${avy.toFixed(1)})`);
    } else {
      ctx.strokeStyle = '#a1a1a6';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(cx - scale, cy - scale, scale * 2, scale * 2);

      ctx.strokeStyle = '#e5a94c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, scale, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#4cc38a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx + scale, cy);
      ctx.lineTo(cx, cy - scale);
      ctx.lineTo(cx - scale, cy);
      ctx.lineTo(cx, cy + scale);
      ctx.closePath();
      ctx.stroke();

      const [px, py] = toPx(vecX, vecY);
      ctx.strokeStyle = '#ededed';
      ctx.fillStyle = '#ededed';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '11px IBM Plex Mono, monospace';
      ctx.fillStyle = '#a1a1a6';
      ctx.fillText('L∞ = 1 (persegi)', 12, 20);
      ctx.fillStyle = '#e5a94c';
      ctx.fillText('L2 = 1 (lingkaran)', 12, 36);
      ctx.fillStyle = '#4cc38a';
      ctx.fillText('L1 = 1 (belah ketupat)', 12, 52);
    }
  }, [effA, effB, effC, effD, mode, eigen, vecX, vecY, simTime, plotPalette]);

  const l1 = Math.abs(vecX) + Math.abs(vecY);
  const l2 = Math.hypot(vecX, vecY);
  const linf = Math.max(Math.abs(vecX), Math.abs(vecY));

  const expmLatex = useMemo(() => {
    if (!eigen.isComplex && eigen.pMatrix && eigen.pInv) {
      const l1s = eigen.lambda1.re.toFixed(2);
      const l2s = eigen.lambda2.re.toFixed(2);
      const P = eigen.pMatrix;
      const PI = eigen.pInv;
      return `e^{At} = \\begin{bmatrix}${P[0][0].toFixed(2)} & ${P[0][1].toFixed(2)} \\\\ ${P[1][0].toFixed(2)} & ${P[1][1].toFixed(2)}\\end{bmatrix}\\begin{bmatrix}e^{${l1s}t} & 0 \\\\ 0 & e^{${l2s}t}\\end{bmatrix}\\begin{bmatrix}${PI[0][0].toFixed(2)} & ${PI[0][1].toFixed(2)} \\\\ ${PI[1][0].toFixed(2)} & ${PI[1][1].toFixed(2)}\\end{bmatrix}`;
    }
    if (eigen.isComplex) {
      const sig = eigen.lambda1.re.toFixed(2);
      const om = Math.abs(eigen.lambda1.im).toFixed(2);
      return `\\lambda_{1,2} = ${sig} \\pm j${om} \\implies x_h(t) \\propto e^{${sig}t}\\cos(${om}t + \\phi)`;
    }
    return `\\lambda_1 = \\lambda_2 = ${eigen.lambda1.re.toFixed(2)} \\implies x_h(t) = (c_1 + c_2 t)e^{${eigen.lambda1.re.toFixed(2)}t}`;
  }, [eigen]);

  return (
    <div className="space-y-5">
      <div className="surface-card rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {MATRIX_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p)}
                className={`h-8 px-3 rounded-lg text-[12.5px] cursor-pointer transition-colors duration-150 ${
                  !msdMode && activePreset === p.id
                    ? 'nav-active-row text-[#ededed]'
                    : 'bg-[#141415] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed]'
                }`}
              >
                {p.name}
              </button>
            ))}
            <button
              onClick={() => setMsdMode((v) => !v)}
              className={`h-8 px-3 rounded-lg text-[12.5px] cursor-pointer transition-colors duration-150 ${
                msdMode
                  ? 'bg-[#e5a94c]/15 border border-[#e5a94c]/40 text-[#e5a94c]'
                  : 'bg-[#141415] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed]'
              }`}
            >
              Parameter fisik (m, b, k)
            </button>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#141415] border border-white/[0.08]">
            {[
              { id: 'phase', label: 'Phase portrait' },
              { id: 'transform', label: 'Transformasi 2D' },
              { id: 'norms', label: 'Norma L1/L2/L∞' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setMode(tab.id as MatrixViewMode)}
                className={`h-7 px-2.5 rounded-md text-[12px] cursor-pointer transition-colors duration-150 ${
                  mode === tab.id ? 'bg-[#232325] text-[#ededed]' : 'text-[#85858b] hover:text-[#ededed]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {msdMode ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-white/[0.08]">
            {[
              { label: 'Massa (m)', val: `${mass.toFixed(1)} kg`, min: 0.5, max: 5, value: mass, set: setMass },
              { label: 'Redaman (b)', val: `${damp.toFixed(1)} N·s/m`, min: 0, max: 8, value: damp, set: setDamp },
              { label: 'Pegas (k)', val: `${stiff.toFixed(1)} N/m`, min: 0.5, max: 10, value: stiff, set: setStiff },
            ].map((s) => (
              <div key={s.label} className="rounded-lg bg-[#141415] border border-white/[0.08] p-3">
                <div className="flex justify-between text-[12px] mb-1.5">
                  <span className="text-[#a1a1a6]">{s.label}</span>
                  <span className="font-mono tabular-nums text-[#ededed]">{s.val}</span>
                </div>
                <input type="range" min={s.min} max={s.max} step={0.1} value={s.value} onChange={(e) => s.set(parseFloat(e.target.value))} className="w-full cursor-pointer" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-white/[0.08]">
            {[
              { label: 'a₁₁', val: a, set: setA },
              { label: 'a₁₂', val: b, set: setB },
              { label: 'a₂₁', val: c, set: setC },
              { label: 'a₂₂', val: d, set: setD },
            ].map((item) => (
              <div key={item.label} className="rounded-lg bg-[#141415] border border-white/[0.08] p-3">
                <div className="flex justify-between text-[12px] mb-1">
                  <span className="text-[#85858b] font-mono">{item.label}</span>
                  <span className="font-mono tabular-nums text-[#ededed]">{item.val.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={-5}
                  max={5}
                  step={0.1}
                  value={item.val}
                  onChange={(e) => {
                    setActivePreset('custom');
                    item.set(parseFloat(e.target.value));
                  }}
                  className="w-full cursor-pointer"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-6 surface-card rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-medium text-[#ededed]">
              {mode === 'phase'
                ? 'Phase portrait 2D: ẋ(t) = Ax(t)'
                : mode === 'transform'
                  ? 'Transformasi linier grid 2D (v → Av)'
                  : 'Bola satuan norma L1, L2, dan L∞'}
            </h3>
            <button
              onClick={() => setPlaying((p) => !p)}
              className="btn-secondary h-7 px-2.5 rounded-md text-[12px] flex items-center gap-1.5 cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5 text-[#85858b]" strokeWidth={1.5} /> : <Play className="w-3.5 h-3.5 text-[#85858b]" strokeWidth={1.5} />}
              <span>{playing ? 'Jeda' : 'Putar'}</span>
            </button>
          </div>

          <canvas ref={canvasRef} className="w-full rounded-lg border border-white/[0.06]" style={{ aspectRatio: '4/3' }} />

          {(mode === 'transform' || mode === 'norms') && (
            <div className="grid grid-cols-2 gap-3 rounded-lg bg-[#141415] border border-white/[0.08] p-3">
              <div>
                <div className="flex justify-between text-[12px] mb-1">
                  <span className="text-[#85858b]">v₁ (x)</span>
                  <span className="font-mono tabular-nums text-[#ededed]">{vecX.toFixed(2)}</span>
                </div>
                <input type="range" min={-2.5} max={2.5} step={0.1} value={vecX} onChange={(e) => setVecX(parseFloat(e.target.value))} className="w-full cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between text-[12px] mb-1">
                  <span className="text-[#85858b]">v₂ (y)</span>
                  <span className="font-mono tabular-nums text-[#ededed]">{vecY.toFixed(2)}</span>
                </div>
                <input type="range" min={-2.5} max={2.5} step={0.1} value={vecY} onChange={(e) => setVecY(parseFloat(e.target.value))} className="w-full cursor-pointer" />
              </div>
              {mode === 'norms' && (
                <div className="col-span-2 flex flex-wrap justify-between gap-2 text-[12px] font-mono tabular-nums border-t border-white/[0.06] pt-2 text-[#a1a1a6]">
                  <span>‖v‖₁ = {l1.toFixed(2)}</span>
                  <span className="text-[#e5a94c]">‖v‖₂ = {l2.toFixed(2)} (E = {(l2 * l2).toFixed(2)})</span>
                  <span>‖v‖∞ = {linf.toFixed(2)}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="xl:col-span-6 space-y-5">
          <div className="surface-card rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[14px] font-medium text-[#ededed]">Analisis eigen &amp; diagonalisasi eᴬᵗ</h3>
              <span className="text-[12px] font-mono text-[#a1a1a6] flex items-center gap-1.5">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor:
                      eigen.stability === 'Asimtotik Stabil'
                        ? '#4cc38a'
                        : eigen.stability === 'Stabil Marjinal'
                          ? '#e5a94c'
                          : '#e5484d',
                  }}
                />
                {eigen.dampingType}
              </span>
            </div>

            <MathTex
              tex={`A = \\begin{bmatrix}${effA.toFixed(2)} & ${effB.toFixed(2)} \\\\ ${effC.toFixed(2)} & ${effD.toFixed(2)}\\end{bmatrix}, \\quad \\operatorname{tr}(A) = ${eigen.trace.toFixed(2)}, \\quad \\det(A) = ${eigen.det.toFixed(2)}`}
              block
              className="my-0!"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px]">
              <div className="rounded-lg bg-[#141415] border border-white/[0.06] p-3">
                <div className="text-[#85858b] mb-1">Eigenvalue</div>
                <div className="font-mono tabular-nums text-[#e5a94c]">
                  {eigen.isComplex
                    ? `λ₁,₂ = ${eigen.lambda1.re.toFixed(2)} ± j${Math.abs(eigen.lambda1.im).toFixed(2)}`
                    : `λ₁ = ${eigen.lambda1.re.toFixed(2)}, λ₂ = ${eigen.lambda2.re.toFixed(2)}`}
                </div>
              </div>
              <div className="rounded-lg bg-[#141415] border border-white/[0.06] p-3">
                <div className="text-[#85858b] mb-1">Eigenvector</div>
                <div className="font-mono tabular-nums text-[#ededed]">
                  {eigen.v1 && eigen.v2
                    ? `v₁=[${eigen.v1[0]}, ${eigen.v1[1]}]ᵀ · v₂=[${eigen.v2[0]}, ${eigen.v2[1]}]ᵀ`
                    : eigen.isComplex
                      ? 'Kompleks konjugat (mode osilasi)'
                      : 'Akar kembar (generalized)'}
                </div>
              </div>
            </div>

            <div>
              <div className="text-[12px] text-[#85858b] mb-1.5">Matriks transisi keadaan eᴬᵗ</div>
              <MathTex tex={expmLatex} block className="my-0!" />
            </div>
          </div>

          <div className="surface-card rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-[13px] font-medium text-[#ededed]">Respons homogen x₁(t) dari x(0) = [1, 0]ᵀ</h4>
              <span className="text-[12px] font-mono tabular-nums text-[#e5a94c]">t = {simTime.toFixed(2)} s</span>
            </div>

            <svg viewBox="0 0 460 68" className="w-full h-auto bg-[#111113] rounded-lg border border-white/[0.06]">
              <rect x={14} y={10} width={8} height={48} fill="#3f3f46" rx={2} />
              <line x1={230} y1={8} x2={230} y2={60} stroke="rgba(237,237,237,0.12)" strokeDasharray="3 3" />
              {(() => {
                const massX = 230 + currentPos * 68;
                const coils = 9;
                const startX = 22;
                const endX = Math.max(58, massX - 22);
                const step = (endX - startX) / coils;
                let path = `M ${startX} 34`;
                for (let i = 0; i < coils; i++) {
                  path += ` L ${startX + i * step + step * 0.25} 21 L ${startX + i * step + step * 0.75} 47 L ${startX + (i + 1) * step} 34`;
                }
                return (
                  <>
                    <path d={path} fill="none" stroke="#a1a1a6" strokeWidth={1.6} />
                    <rect
                      x={Math.max(40, Math.min(395, massX - 22))}
                      y={15}
                      width={44}
                      height={38}
                      rx={6}
                      fill="#232325"
                      stroke={eigen.stability === 'Tidak Stabil' ? '#e5484d' : '#e5a94c'}
                      strokeWidth={1.5}
                    />
                    <text
                      x={Math.max(62, Math.min(417, massX))}
                      y={38}
                      textAnchor="middle"
                      className="fill-[#ededed] text-[10.5px] font-mono"
                    >
                      m
                    </text>
                  </>
                );
              })()}
            </svg>

            <svg viewBox="0 0 460 112" className="w-full h-auto bg-[#111113] rounded-lg border border-white/[0.06]">
              <line x1={28} y1={56} x2={446} y2={56} stroke="rgba(237,237,237,0.1)" strokeWidth={1} />
              <path
                d={timeCurve
                  .map((p, i) => {
                    const px = 28 + (p.t / 8) * 416;
                    const py = 56 - Math.max(-2.2, Math.min(2.2, p.x1)) * 20;
                    return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
                  })
                  .join(' ')}
                fill="none"
                stroke="#e5a94c"
                strokeWidth={2}
              />
              <circle
                cx={28 + (simTime / 8) * 416}
                cy={56 - Math.max(-2.2, Math.min(2.2, currentPos)) * 20}
                r={4}
                fill="#ededed"
              />
              <text x={34} y={14} className="fill-[#85858b] text-[10px] font-mono">
                x₁(t) · 0 sampai 8 detik
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
