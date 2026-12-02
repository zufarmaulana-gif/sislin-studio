import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { MathTex } from '../MathTex';
import { getPlotPalette, useThemeMode } from '../../utils/theme';
import { Complex, PoleZeroSystem, cAbs, evalPoleZero } from '../../utils/mathEngine';

interface ZPreset {
  id: string;
  name: string;
  formulaTex: string;
  diffEq: string;
  sys: PoleZeroSystem;
  df1Delays: number;
  df2Delays: number;
  note: string;
}

const Z_PRESETS: ZPreset[] = [
  {
    id: 'stable-1st',
    name: 'Stabil orde-1 (p = 0.5)',
    formulaTex: 'H(z) = \\frac{z}{z - 0.5}',
    diffEq: 'y[n] = x[n] + 0.5 y[n-1]',
    sys: { gain: 1, zeros: [{ re: 0, im: 0 }], poles: [{ re: 0.5, im: 0 }] },
    df1Delays: 1,
    df2Delays: 1,
    note: 'Pole di z = 0.5 berada di dalam lingkaran satuan (|0.5| < 1), sehingga h[n] = (0.5)ⁿ meluruh ke nol.',
  },
  {
    id: 'unstable-1st',
    name: 'Tak stabil (p = 1.4)',
    formulaTex: 'H(z) = \\frac{z}{z - 1.4}',
    diffEq: 'y[n] = x[n] + 1.4 y[n-1]',
    sys: { gain: 1, zeros: [{ re: 0, im: 0 }], poles: [{ re: 1.4, im: 0 }] },
    df1Delays: 1,
    df2Delays: 1,
    note: 'Pole di luar lingkaran satuan (|1.4| > 1) menyebabkan respons impuls h[n] = (1.4)ⁿ tumbuh tanpa batas.',
  },
  {
    id: 'fir-notch',
    name: 'FIR notch Nyquist (z = −1)',
    formulaTex: 'H(z) = 1 + z^{-1} = \\frac{z + 1}{z}',
    diffEq: 'y[n] = x[n] + x[n-1]',
    sys: { gain: 1, zeros: [{ re: -1, im: 0 }], poles: [{ re: 0, im: 0 }] },
    df1Delays: 1,
    df2Delays: 1,
    note: 'Zero pada lingkaran satuan di z = e^(jπ) = −1 meredam total komponen frekuensi Nyquist ω = π.',
  },
  {
    id: 'iir-resonator',
    name: 'IIR resonator ω = π/2',
    formulaTex: 'H(z) = \\frac{1}{1 + 0.81z^{-2}} = \\frac{z^2}{z^2 + 0.81}',
    diffEq: 'y[n] = x[n] - 0.81 y[n-2]',
    sys: {
      gain: 1,
      zeros: [{ re: 0, im: 0 }, { re: 0, im: 0 }],
      poles: [{ re: 0, im: 0.9 }, { re: 0, im: -0.9 }],
    },
    df1Delays: 2,
    df2Delays: 2,
    note: 'Sepasang pole di z = ±j0.9 (r = 0.9 < 1) menghasilkan puncak resonansi pada frekuensi digital ω = π/2.',
  },
  {
    id: 'bilinear-hpf',
    name: 'Bilinear HPF orde-1',
    formulaTex: 'H(z) = \\frac{\\frac{2}{3} - \\frac{2}{3}z^{-1}}{1 - \\frac{1}{3}z^{-1}}',
    diffEq: 'y[n] = (2/3)x[n] - (2/3)x[n-1] + (1/3)y[n-1]',
    sys: { gain: 2 / 3, zeros: [{ re: 1, im: 0 }], poles: [{ re: 1 / 3, im: 0 }] },
    df1Delays: 2,
    df2Delays: 1,
    note: 'Konversi bilinear dari Ha(s) = s/(s+1). Zero di z = 1 memblokir DC dan pole di z = 1/3 tetap stabil.',
  },
];

export const ZPlane3DLab: React.FC = () => {
  const theme = useThemeMode();
  const plotPalette = useMemo(() => getPlotPalette(theme), [theme]);
  const [presetId, setPresetId] = useState<string>('iir-resonator');
  const mountRef = useRef<HTMLDivElement | null>(null);
  const preset = useMemo(() => Z_PRESETS.find((p) => p.id === presetId) ?? Z_PRESETS[0], [presetId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const w = container.clientWidth || 580;
    const h = container.clientHeight || 350;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(plotPalette.canvasBgHex);

    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dl = new THREE.DirectionalLight(0xfff4e0, 0.9);
    dl.position.set(6, 12, 8);
    scene.add(dl);
    scene.add(new THREE.GridHelper(8, 8, plotPalette.gridPrimaryHex, plotPalette.gridSecondaryHex));

    const span = 1.8;
    const segs = 70;
    const geom = new THREE.PlaneGeometry(8, 8, segs, segs);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const maxH = 3.8;
    const col = new THREE.Color();
    const mapH = (m: number) => Math.min(maxH, Math.log10(1 + m * 2.5) * 1.9);

    for (let i = 0; i < pos.count; i++) {
      const gx = pos.getX(i);
      const gz = pos.getZ(i);
      const z: Complex = { re: (gx / 4) * span, im: (gz / 4) * span };
      const mag = cAbs(evalPoleZero(preset.sys, z));
      const y = mapH(mag);
      pos.setY(i, y);

      const inside = Math.hypot(z.re, z.im) <= 1.0;
      const t = y / maxH;
      if (inside) {
        col.setRGB(0.18 + t * 0.7, 0.3 + t * 0.38, 0.28 + t * 0.04);
      } else {
        col.setRGB(0.2 + t * 0.55, 0.19 + t * 0.22, 0.22 + t * 0.1);
      }
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.computeVertexNormals();

    scene.add(
      new THREE.Mesh(
        geom,
        new THREE.MeshPhongMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
      )
    );

    const floorCirclePts: THREE.Vector3[] = [];
    const ridgePts: THREE.Vector3[] = [];
    const rScale = (1 / span) * 4;
    for (let k = 0; k <= 160; k++) {
      const ang = (2 * Math.PI * k) / 160;
      const cx = Math.cos(ang);
      const cy = Math.sin(ang);
      floorCirclePts.push(new THREE.Vector3(cx * rScale, 0.04, cy * rScale));
      const mag = cAbs(evalPoleZero(preset.sys, { re: cx, im: cy }));
      ridgePts.push(new THREE.Vector3(cx * rScale, mapH(mag) + 0.06, cy * rScale));
    }
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(floorCirclePts), new THREE.LineBasicMaterial({ color: 0x4cc38a })));
    scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(ridgePts), new THREE.LineBasicMaterial({ color: 0xe5a94c })));

    let dragging = false;
    let lx = 0;
    let ly = 0;
    let theta = 0.78;
    let phi = 0.92;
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
      phi = Math.max(0.12, Math.min(1.45, phi - (e.clientY - ly) * 0.008));
      lx = e.clientX;
      ly = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      camera.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) + 0.8,
        radius * Math.sin(phi) * Math.sin(theta)
      );
      camera.lookAt(0, 0.8, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      geom.dispose();
      renderer.dispose();
    };
  }, [preset, plotPalette]);

  const dtftPath = useMemo(() => {
    const pts: string[] = [];
    const maxMag = Math.max(
      2.5,
      ...Array.from({ length: 120 }, (_, i) => {
        const w = (Math.PI * i) / 119;
        return Math.min(10, cAbs(evalPoleZero(preset.sys, { re: Math.cos(w), im: Math.sin(w) })));
      })
    );
    for (let i = 0; i <= 120; i++) {
      const w = (Math.PI * i) / 120;
      const m = Math.min(maxMag, cAbs(evalPoleZero(preset.sys, { re: Math.cos(w), im: Math.sin(w) })));
      pts.push(`${i === 0 ? 'M' : 'L'} ${(36 + (i / 120) * 380).toFixed(1)} ${(135 - (m / maxMag) * 105).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [preset, plotPalette]);

  const impulseSamples = useMemo(() => {
    const h: number[] = [];
    for (let n = 0; n < 15; n++) {
      const x = n === 0 ? 1 : 0;
      const xm1 = n === 1 ? 1 : 0;
      const ym1 = n >= 1 ? h[n - 1] : 0;
      const ym2 = n >= 2 ? h[n - 2] : 0;
      let y = 0;
      if (preset.id === 'stable-1st') y = x + 0.5 * ym1;
      else if (preset.id === 'unstable-1st') y = x + 1.4 * ym1;
      else if (preset.id === 'fir-notch') y = x + xm1;
      else if (preset.id === 'iir-resonator') y = x - 0.81 * ym2;
      else y = (2 / 3) * x - (2 / 3) * xm1 + (1 / 3) * ym1;
      h.push(y);
    }
    return h;
  }, [preset, plotPalette]);

  const isDiscreteStable = preset.sys.poles.every((p) => Math.hypot(p.re, p.im) < 1 - 1e-6);

  return (
    <div className="space-y-5">
      <div className="surface-card rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {Z_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => setPresetId(p.id)}
                className={`h-8 px-3 rounded-lg text-[12.5px] cursor-pointer transition-colors duration-150 ${
                  presetId === p.id
                    ? 'nav-active-row text-[#ededed]'
                    : 'bg-[#141415] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed]'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>

          <span className="text-[12px] font-mono text-[#a1a1a6] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: isDiscreteStable ? '#4cc38a' : '#e5484d' }} />
            {isDiscreteStable ? 'Stabil diskrit (|p| < 1)' : 'Tidak stabil (|p| > 1)'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pt-4 border-t border-white/[0.08]">
          <div className="lg:col-span-5">
            <MathTex tex={preset.formulaTex} block className="my-0!" />
          </div>
          <div className="lg:col-span-7 space-y-2 text-[13px]">
            <div className="font-mono text-[12.5px] text-[#ededed] bg-[#141415] border border-white/[0.08] rounded-lg px-3 py-2">
              {preset.diffEq}
            </div>
            <p className="text-[#a1a1a6] leading-relaxed">{preset.note}</p>
            <div className="flex gap-5 font-mono text-[12px] text-[#85858b]">
              <span>Direct Form I: {preset.df1Delays} blok z⁻¹</span>
              <span className="text-[#e5a94c]">Direct Form II: {preset.df2Delays} blok z⁻¹</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-6 surface-card rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-white/[0.08]">
            <h3 className="text-[14px] font-medium text-[#ededed]">Permukaan 3D bidang-z: |H(z)|</h3>
            <p className="text-[12px] text-[#85858b]">Kurva amber di atas lingkaran hijau |z| = 1 adalah spektrum DTFT</p>
          </div>
          <div ref={mountRef} className="w-full h-[350px] cursor-grab active:cursor-grabbing" />
        </div>

        <div className="xl:col-span-6 space-y-5">
          <div className="surface-card rounded-xl p-5">
            <h4 className="text-[13px] font-medium text-[#ededed] mb-3">Respons frekuensi DTFT |H(e^(jω))|</h4>
            <svg viewBox="0 0 440 160" className="w-full h-auto bg-[#111113] rounded-lg border border-white/[0.06]">
              <line x1={36} y1={135} x2={416} y2={135} stroke="rgba(237,237,237,0.14)" strokeWidth={1} />
              <path d={dtftPath} fill="none" stroke="#e5a94c" strokeWidth={2.2} />
              <text x={36} y={151} className="fill-[#85858b] text-[9.5px] font-mono">0 (DC)</text>
              <text x={226} y={151} textAnchor="middle" className="fill-[#85858b] text-[9.5px] font-mono">π/2</text>
              <text x={416} y={151} textAnchor="end" className="fill-[#85858b] text-[9.5px] font-mono">π (Nyquist)</text>
            </svg>
          </div>

          <div className="surface-card rounded-xl p-5">
            <h4 className="text-[13px] font-medium text-[#ededed] mb-3">Respons impuls diskrit h[n] (n = 0 hingga 14)</h4>
            <svg viewBox="0 0 440 155" className="w-full h-auto bg-[#111113] rounded-lg border border-white/[0.06]">
              <line x1={28} y1={85} x2={420} y2={85} stroke="rgba(237,237,237,0.14)" strokeWidth={1} />
              {(() => {
                const maxV = Math.max(1.2, ...impulseSamples.map((v) => Math.min(6, Math.abs(v))));
                return impulseSamples.map((v, n) => {
                  const clamped = Math.max(-6, Math.min(6, v));
                  const x = 38 + n * 26;
                  const y = 85 - (clamped / maxV) * 62;
                  const col = isDiscreteStable ? '#4cc38a' : '#e5484d';
                  return (
                    <g key={n}>
                      <line x1={x} y1={85} x2={x} y2={y} stroke={col} strokeWidth={1.8} />
                      <circle cx={x} cy={y} r={3.2} fill={col} />
                      <text x={x} y={145} textAnchor="middle" className="fill-[#85858b] text-[8.5px] font-mono">{n}</text>
                    </g>
                  );
                });
              })()}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
