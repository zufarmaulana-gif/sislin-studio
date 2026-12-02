import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Pause, Play } from 'lucide-react';
import { MathTex, RichMathText } from '../MathTex';
import { getPlotPalette, useThemeMode } from '../../utils/theme';

type FourierSubMode = 'helix3d' | 'harmonics' | 'convolution';

export const FourierLab: React.FC = () => {
  const theme = useThemeMode();
  const plotPalette = useMemo(() => getPlotPalette(theme), [theme]);
  const [subMode, setSubMode] = useState<FourierSubMode>('helix3d');

  const [helixFreq, setHelixFreq] = useState<number>(2.0);
  const [helixAmp, setHelixAmp] = useState<number>(1.3);
  const [helixPlaying, setHelixPlaying] = useState<boolean>(true);
  const helixMountRef = useRef<HTMLDivElement | null>(null);
  const helixAngleRef = useRef<number>(0);

  const [maxHarmonic, setMaxHarmonic] = useState<number>(9);
  const [showSincMode, setShowSincMode] = useState<boolean>(false);
  const [showRawSinc, setShowRawSinc] = useState<boolean>(true);

  const [convT, setConvT] = useState<number>(1.2);
  const [convPlaying, setConvPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!convPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setConvT((prev) => (prev + dt * 1.1 > 4.5 ? -0.8 : prev + dt * 1.1));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [convPlaying]);

  useEffect(() => {
    if (subMode !== 'helix3d') return;
    const container = helixMountRef.current;
    if (!container) return;

    const w = container.clientWidth || 640;
    const h = container.clientHeight || 360;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(plotPalette.canvasBgHex);

    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    scene.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-4.5, 0, 0), new THREE.Vector3(4.5, 0, 0)]),
        new THREE.LineBasicMaterial({ color: 0x52525b })
      )
    );

    const floorGrid = new THREE.GridHelper(9, 12, plotPalette.gridPrimaryHex, plotPalette.gridSecondaryHex);
    floorGrid.position.y = -2.2;
    scene.add(floorGrid);

    const N = 260;
    const helixPts: THREE.Vector3[] = [];
    const cosWallPts: THREE.Vector3[] = [];
    const sinWallPts: THREE.Vector3[] = [];

    for (let i = 0; i <= N; i++) {
      const t = -4 + (8 * i) / N;
      const re = helixAmp * Math.cos(helixFreq * t);
      const im = helixAmp * Math.sin(helixFreq * t);
      helixPts.push(new THREE.Vector3(t, im, re));
      cosWallPts.push(new THREE.Vector3(t, -2.2, re));
      sinWallPts.push(new THREE.Vector3(t, im, -2.2));
    }

    const helixGeom = new THREE.BufferGeometry().setFromPoints(helixPts);
    scene.add(new THREE.Line(helixGeom, new THREE.LineBasicMaterial({ color: 0xe5a94c })));

    const cosGeom = new THREE.BufferGeometry().setFromPoints(cosWallPts);
    scene.add(new THREE.Line(cosGeom, new THREE.LineBasicMaterial({ color: 0x4cc38a })));

    const sinGeom = new THREE.BufferGeometry().setFromPoints(sinWallPts);
    scene.add(new THREE.Line(sinGeom, new THREE.LineBasicMaterial({ color: 0xa1a1a6 })));

    const tipSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xededed })
    );
    scene.add(tipSphere);

    let dragging = false;
    let lx = 0;
    let ly = 0;
    let theta = 0.72;
    let phi = 1.08;
    const radius = 11.2;

    const dom = renderer.domElement;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lx = e.clientX;
      ly = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      theta -= (e.clientX - lx) * 0.008;
      phi = Math.max(0.25, Math.min(1.45, phi - (e.clientY - ly) * 0.008));
      lx = e.clientX;
      ly = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (helixPlaying) {
        helixAngleRef.current = (helixAngleRef.current + 0.025) % (Math.PI * 2);
      }
      const tCur = -4 + (helixAngleRef.current / (Math.PI * 2)) * 8;
      tipSphere.position.set(tCur, helixAmp * Math.sin(helixFreq * tCur), helixAmp * Math.cos(helixFreq * tCur));
      camera.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
      camera.lookAt(0, -0.3, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      helixGeom.dispose();
      cosGeom.dispose();
      sinGeom.dispose();
      renderer.dispose();
    };
  }, [subMode, helixFreq, helixAmp, helixPlaying, plotPalette]);

  const harmonicWave = useMemo(() => {
    const N = 260;
    const idealPts: string[] = [];
    const approxPts: string[] = [];
    for (let i = 0; i <= N; i++) {
      const t = -Math.PI + (2 * Math.PI * i) / N;
      const xPx = 36 + (i / N) * 488;
      const ideal = t >= 0 ? 1 : 0;
      let sum = 0.5;
      for (let n = 1; n <= maxHarmonic; n += 2) {
        sum += (2 / (n * Math.PI)) * Math.sin(n * t);
      }
      idealPts.push(`${i === 0 ? 'M' : 'L'} ${xPx.toFixed(1)} ${(155 - ideal * 95).toFixed(1)}`);
      approxPts.push(`${i === 0 ? 'M' : 'L'} ${xPx.toFixed(1)} ${(155 - sum * 95).toFixed(1)}`);
    }
    return { idealPath: idealPts.join(' '), approxPath: approxPts.join(' ') };
  }, [maxHarmonic]);

  const convData = useMemo(() => {
    const xPts: string[] = [];
    const hShiftPts: string[] = [];
    const overlapPts: string[] = [];
    const yFullPts: string[] = [];
    const tauMin = -1.5;
    const tauMax = 5.0;
    const mapX = (tau: number) => 36 + ((tau - tauMin) / (tauMax - tauMin)) * 480;
    const mapY = (v: number) => 145 - v * 105;

    for (let i = 0; i <= 200; i++) {
      const tau = tauMin + ((tauMax - tauMin) * i) / 200;
      const xv = tau >= 0 ? Math.exp(-tau) : 0;
      const hv = convT - tau >= 0 ? Math.exp(-2 * (convT - tau)) : 0;
      const px = mapX(tau);
      xPts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${mapY(xv).toFixed(1)}`);
      hShiftPts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${mapY(hv).toFixed(1)}`);
      overlapPts.push(`${px.toFixed(1)},${mapY(xv * hv).toFixed(1)}`);
    }
    const overlapPoly = `${mapX(tauMin)},${mapY(0)} ${overlapPts.join(' ')} ${mapX(tauMax)},${mapY(0)}`;

    for (let i = 0; i <= 180; i++) {
      const tt = tauMin + ((tauMax - tauMin) * i) / 180;
      const yv = tt >= 0 ? Math.exp(-tt) - Math.exp(-2 * tt) : 0;
      yFullPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(tt).toFixed(1)} ${(135 - yv * 310).toFixed(1)}`);
    }
    const yCur = convT >= 0 ? Math.exp(-convT) - Math.exp(-2 * convT) : 0;
    return {
      xPath: xPts.join(' '),
      hShiftPath: hShiftPts.join(' '),
      overlapPoly,
      yFullPath: yFullPts.join(' '),
      curX: mapX(convT),
      curY: 135 - yCur * 310,
      yCur,
    };
  }, [convT]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'helix3d', label: '01 · Helix kompleks 3D' },
            { id: 'harmonics', label: '02 · Deret Fourier & CTFT sinc' },
            { id: 'convolution', label: '03 · Konvolusi & jembatan Fourier' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setSubMode(m.id as FourierSubMode)}
              className={`h-8 px-3 rounded-lg text-[12.5px] cursor-pointer transition-colors duration-150 ${
                subMode === m.id
                  ? 'nav-active-row text-[#ededed]'
                  : 'bg-[#19191b] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {subMode === 'helix3d' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-8 surface-card rounded-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-white/[0.08] flex items-center justify-between">
              <div>
                <h3 className="text-[14px] font-medium text-[#ededed]">Rumus Euler dalam 3D: e^(jωt)</h3>
                <p className="text-[12px] text-[#85858b]">Proyeksi lantai menunjukkan cos(ωt), proyeksi belakang menunjukkan sin(ωt)</p>
              </div>
              <button
                onClick={() => setHelixPlaying((p) => !p)}
                className="btn-secondary h-7 px-2.5 rounded-md text-[12px] flex items-center gap-1.5 cursor-pointer"
              >
                {helixPlaying ? <Pause className="w-3.5 h-3.5 text-[#85858b]" strokeWidth={1.5} /> : <Play className="w-3.5 h-3.5 text-[#85858b]" strokeWidth={1.5} />}
                <span>{helixPlaying ? 'Jeda' : 'Putar'}</span>
              </button>
            </div>
            <div ref={helixMountRef} className="w-full h-[380px] cursor-grab active:cursor-grabbing" />
          </div>

          <div className="xl:col-span-4 surface-card rounded-xl p-5 space-y-4">
            <h4 className="text-[14px] font-medium text-[#ededed]">Parameter spiral kompleks</h4>
            <MathTex
              tex={`\\begin{aligned} x(t) &= ${helixAmp.toFixed(1)}\\,e^{j(${helixFreq.toFixed(1)})t} \\\\ &= ${helixAmp.toFixed(1)}\\cos(${helixFreq.toFixed(1)}t) + j\\,${helixAmp.toFixed(1)}\\sin(${helixFreq.toFixed(1)}t) \\end{aligned}`}
              block
              className="text-[12.5px] my-0!"
            />

            <div className="space-y-3">
              <div className="rounded-lg bg-[#141415] border border-white/[0.08] p-3">
                <div className="flex justify-between text-[12px] mb-1">
                  <span className="text-[#a1a1a6]">Frekuensi sudut (ω)</span>
                  <span className="font-mono tabular-nums text-[#ededed]">{helixFreq.toFixed(1)} rad/s</span>
                </div>
                <input type="range" min={0.5} max={5.0} step={0.1} value={helixFreq} onChange={(e) => setHelixFreq(parseFloat(e.target.value))} className="w-full cursor-pointer" />
              </div>
              <div className="rounded-lg bg-[#141415] border border-white/[0.08] p-3">
                <div className="flex justify-between text-[12px] mb-1">
                  <span className="text-[#a1a1a6]">Amplitudo (A)</span>
                  <span className="font-mono tabular-nums text-[#ededed]">{helixAmp.toFixed(1)}</span>
                </div>
                <input type="range" min={0.4} max={1.8} step={0.1} value={helixAmp} onChange={(e) => setHelixAmp(parseFloat(e.target.value))} className="w-full cursor-pointer" />
              </div>
            </div>

            <div className="rounded-lg bg-[#141415] border border-white/[0.06] p-3.5 text-[12.5px] text-[#a1a1a6] space-y-2 leading-relaxed">
              <p>
                Transformasi Fourier <MathTex tex="X(j\omega) = \int x(t)e^{-j\omega t}dt" /> melilitkan sinyal pada spiral ini untuk mengukur bobot tiap frekuensi.
              </p>
              <div className="space-y-1 pt-1 font-mono text-[11.5px]">
                <div className="text-[#e5a94c]">— Kurva 3D e^(jωt)</div>
                <div className="text-[#4cc38a]">— Proyeksi real cos(ωt)</div>
                <div className="text-[#a1a1a6]">— Proyeksi imajiner sin(ωt)</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {subMode === 'harmonics' && (
        <div className="space-y-5">
          <div className="surface-card rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-[15px] font-medium text-[#ededed]">
                {showSincMode
                  ? 'CTFT pulsa persegi (T → ∞): fungsi sinc dan inversi fasa 180°'
                  : 'Sintesis Deret Fourier gelombang kotak unipolar (Slide 10)'}
              </h3>
              <p className="text-[12.5px] text-[#85858b] mt-0.5">
                {showSincMode
                  ? 'Ketika periode T → ∞, garis harmonik menyatu menjadi kurva kontinu F(ω) = 2 sin(ω)/ω'
                  : 'Hanya harmonik sinus ganjil (n = 1, 3, 5, ...) yang menyusun gelombang di sekitar a₀ = 1/2'}
              </p>
            </div>
            <button
              onClick={() => setShowSincMode((v) => !v)}
              className="btn-secondary h-8 px-3 rounded-lg text-[12px] cursor-pointer"
            >
              {showSincMode ? 'Kembali ke Deret Fourier' : 'Lihat transisi T → ∞ (CTFT sinc)'}
            </button>
          </div>

          {!showSincMode ? (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
              <div className="xl:col-span-7 surface-card rounded-xl p-5 space-y-3">
                <div className="flex justify-between text-[12.5px]">
                  <span className="text-[#a1a1a6]">Harmonik ganjil tertinggi (N = {maxHarmonic})</span>
                  <span className="font-mono text-[#e5a94c]">1 DC + {Math.ceil(maxHarmonic / 2)} harmonik</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={31}
                  step={2}
                  value={maxHarmonic}
                  onChange={(e) => setMaxHarmonic(parseInt(e.target.value, 10))}
                  className="w-full cursor-pointer"
                />
                <svg viewBox="0 0 560 200" className="w-full h-auto bg-[#111113] rounded-lg border border-white/[0.06]">
                  <line x1={36} y1={155} x2={530} y2={155} stroke="rgba(237,237,237,0.12)" strokeWidth={1} />
                  <line x1={36} y1={107.5} x2={530} y2={107.5} stroke="rgba(229,169,76,0.3)" strokeDasharray="4 4" strokeWidth={1} />
                  <line x1={280} y1={20} x2={280} y2={180} stroke="rgba(237,237,237,0.1)" strokeWidth={1} />
                  <path d={harmonicWave.idealPath} fill="none" stroke="#52525b" strokeDasharray="4 4" strokeWidth={1.5} />
                  <path d={harmonicWave.approxPath} fill="none" stroke="#e5a94c" strokeWidth={2.2} />
                  <text x={42} y={102} className="fill-[#85858b] text-[10px] font-mono">a₀ = 0.5</text>
                </svg>
                <MathTex tex="f(t) = \frac{1}{2} + \sum_{n=1,3,5,\dots}^{N} \frac{2}{n\pi}\sin(n\omega_0 t)" block className="my-0!" />
              </div>

              <div className="xl:col-span-5 surface-card rounded-xl p-5 space-y-3">
                <h4 className="text-[13.5px] font-medium text-[#ededed]">Spektrum garis diskrit |bₙ|</h4>
                <svg viewBox="0 0 380 220" className="w-full h-auto bg-[#111113] rounded-lg border border-white/[0.06]">
                  <line x1={32} y1={185} x2={360} y2={185} stroke="rgba(237,237,237,0.16)" strokeWidth={1} />
                  <rect x={44} y={185 - 0.5 * 180} width={14} height={0.5 * 180} fill="#a1a1a6" rx={2} />
                  <text x={51} y={201} textAnchor="middle" className="fill-[#85858b] text-[9px] font-mono">DC</text>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => {
                    const bn = n % 2 === 1 && n <= maxHarmonic ? 2 / (n * Math.PI) : 0;
                    const x = 68 + (n - 1) * 26;
                    const h = bn * 180;
                    return (
                      <g key={n}>
                        <rect x={x} y={185 - h} width={12} height={Math.max(2, h)} fill={bn > 0 ? '#e5a94c' : '#232325'} rx={2} />
                        <text x={x + 6} y={201} textAnchor="middle" className="fill-[#85858b] text-[9px] font-mono">{n}</text>
                      </g>
                    );
                  })}
                </svg>
                <p className="text-[12.5px] text-[#a1a1a6] leading-relaxed">
                  <RichMathText text="Fenomena Gibbs tampak pada tepi lompatan saat $N$ membesar. Harmonik genap ($n=2,4,6,\dots$) selalu bernilai **nol** karena $\cos(n\pi) = 1 \implies 1 - 1 = 0$." />
                </p>
              </div>
            </div>
          ) : (
            <div className="surface-card rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <MathTex tex="f(t) = 1 \text{ untuk } |t|<1 \;\xrightarrow{\;\mathcal{F}\;}\; F(\omega) = \frac{2\sin(\omega)}{\omega}" />
                <div className="flex gap-1 p-1 rounded-lg bg-[#141415] border border-white/[0.08]">
                  <button
                    onClick={() => setShowRawSinc(true)}
                    className={`h-7 px-2.5 rounded-md text-[12px] cursor-pointer ${showRawSinc ? 'bg-[#232325] text-[#ededed]' : 'text-[#85858b]'}`}
                  >
                    Raw CTFT F(ω)
                  </button>
                  <button
                    onClick={() => setShowRawSinc(false)}
                    className={`h-7 px-2.5 rounded-md text-[12px] cursor-pointer ${!showRawSinc ? 'bg-[#232325] text-[#ededed]' : 'text-[#85858b]'}`}
                  >
                    Magnitudo |F(ω)|
                  </button>
                </div>
              </div>
              <svg viewBox="0 0 640 210" className="w-full h-auto bg-[#111113] rounded-lg border border-white/[0.06]">
                <line x1={30} y1={145} x2={610} y2={145} stroke="rgba(237,237,237,0.16)" strokeWidth={1} />
                <line x1={320} y1={15} x2={320} y2={195} stroke="rgba(237,237,237,0.1)" strokeWidth={1} />
                {(() => {
                  const pts: string[] = [];
                  for (let i = 0; i <= 260; i++) {
                    const w = -14 + (28 * i) / 260;
                    const raw = Math.abs(w) < 1e-4 ? 2 : (2 * Math.sin(w)) / w;
                    const val = showRawSinc ? raw : Math.abs(raw);
                    pts.push(`${i === 0 ? 'M' : 'L'} ${(320 + (w / 14) * 285).toFixed(1)} ${(145 - val * 58).toFixed(1)}`);
                  }
                  return <path d={pts.join(' ')} fill="none" stroke="#e5a94c" strokeWidth={2.2} />;
                })()}
                <text x={332} y={26} className="fill-[#a1a1a6] text-[10.5px] font-mono">
                  {showRawSinc
                    ? 'Lobus negatif berarti pergeseran fasa 180° (−A = A∠180°)'
                    : 'Magnitudo |F(ω)| non-negatif, membentuk amplop spektrum DFT'}
                </text>
              </svg>
            </div>
          )}
        </div>
      )}

      {subMode === 'convolution' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-7 surface-card rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[14px] font-medium text-[#ededed]">
                Konvolusi: x(t) = e⁻ᵗu(t) * h(t) = e⁻²ᵗu(t)
              </h3>
              <button
                onClick={() => setConvPlaying((p) => !p)}
                className="btn-secondary h-7 px-2.5 rounded-md text-[12px] flex items-center gap-1.5 cursor-pointer"
              >
                {convPlaying ? <Pause className="w-3.5 h-3.5 text-[#85858b]" strokeWidth={1.5} /> : <Play className="w-3.5 h-3.5 text-[#85858b]" strokeWidth={1.5} />}
                <span>{convPlaying ? 'Jeda' : 'Animasikan'}</span>
              </button>
            </div>

            <div className="rounded-lg bg-[#141415] border border-white/[0.08] p-3">
              <div className="flex justify-between text-[12px] mb-1">
                <span className="text-[#a1a1a6]">Geser waktu pengamatan t</span>
                <span className="font-mono tabular-nums text-[#e5a94c]">
                  t = {convT.toFixed(2)} s · y(t) = {convData.yCur.toFixed(3)}
                </span>
              </div>
              <input type="range" min={-0.8} max={4.5} step={0.05} value={convT} onChange={(e) => setConvT(parseFloat(e.target.value))} className="w-full cursor-pointer" />
            </div>

            <svg viewBox="0 0 540 160" className="w-full h-auto bg-[#111113] rounded-lg border border-white/[0.06]">
              <line x1={36} y1={145} x2={516} y2={145} stroke="rgba(237,237,237,0.14)" strokeWidth={1} />
              <polygon points={convData.overlapPoly} fill="#e5a94c" fillOpacity={0.22} />
              <path d={convData.xPath} fill="none" stroke="#a1a1a6" strokeWidth={1.8} />
              <path d={convData.hShiftPath} fill="none" stroke="#e5a94c" strokeWidth={2} />
              <text x={42} y={18} className="fill-[#a1a1a6] text-[10px] font-mono">─── x(τ)</text>
              <text x={125} y={18} className="fill-[#e5a94c] text-[10px] font-mono">─── h(t − τ) pada t = {convT.toFixed(2)}</text>
            </svg>

            <svg viewBox="0 0 540 150" className="w-full h-auto bg-[#111113] rounded-lg border border-white/[0.06]">
              <line x1={36} y1={135} x2={516} y2={135} stroke="rgba(237,237,237,0.14)" strokeWidth={1} />
              <path d={convData.yFullPath} fill="none" stroke="#4cc38a" strokeWidth={2.2} />
              <circle cx={convData.curX} cy={convData.curY} r={4.5} fill="#ededed" stroke="#111113" strokeWidth={1.5} />
              <text x={42} y={18} className="fill-[#4cc38a] text-[10px] font-mono">y(t) = (e⁻ᵗ − e⁻²ᵗ) u(t)</text>
            </svg>
          </div>

          <div className="xl:col-span-5 surface-card rounded-xl p-5 space-y-4">
            <h4 className="text-[14px] font-medium text-[#ededed]">Domain waktu vs jembatan Fourier</h4>
            <div className="rounded-lg bg-[#141415] border border-white/[0.06] p-3.5 space-y-1.5">
              <div className="text-[12px] text-[#85858b]">Integral konvolusi (waktu)</div>
              <MathTex tex="y(t) = \int_0^t e^{-\tau} e^{-2(t-\tau)}\,d\tau = e^{-t} - e^{-2t}" block className="my-0!" />
            </div>
            <div className="rounded-lg bg-[#141415] border border-white/[0.08] border-l-2 border-l-[#e5a94c] p-3.5 space-y-2">
              <div className="text-[12px] text-[#e5a94c]">Perkalian aljabar (frekuensi)</div>
              <MathTex tex="X(j\omega) = \frac{1}{1+j\omega}, \quad H(j\omega) = \frac{1}{2+j\omega}" block className="my-0!" />
              <MathTex tex="Y(j\omega) = X(j\omega)\cdot H(j\omega) = \frac{1}{(1+j\omega)(2+j\omega)}" block className="my-0!" />
            </div>
            <p className="text-[13px] text-[#a1a1a6] leading-relaxed">
              <RichMathText text="Saat $t < 0$, luas irisan bernilai tepat **nol** karena kedua sinyal bersifat kausal. Ketika $t > 0$, integral konvolusi melacak luas arsiran di bawah hasil kali $x(\tau)h(t-\tau)$." />
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
