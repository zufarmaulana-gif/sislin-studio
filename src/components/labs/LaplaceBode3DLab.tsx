import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import { MathTex } from '../MathTex';
import { getPlotPalette, useThemeMode } from '../../utils/theme';
import { Complex, PoleZeroSystem, cAbs, evalBodePoint, evalPoleZero } from '../../utils/mathEngine';

interface SystemPreset {
  id: string;
  name: string;
  formulaTex: string;
  description: string;
  defaultWc: number;
  defaultQ: number;
  hasQ?: boolean;
  build: (wc: number, q: number) => PoleZeroSystem;
  asymptoticSlopeText: string;
}

const PRESETS: SystemPreset[] = [
  {
    id: 'lpf1',
    name: 'LPF orde-1',
    formulaTex: 'H(s) = \\frac{\\omega_c}{s + \\omega_c}',
    description:
      'Satu pole real di s = −ωc. Pada ω = ωc, magnitudo turun −3.01 dB dengan fase −45° dan roll-off −20 dB/dekade.',
    defaultWc: 2.0,
    defaultQ: 0.707,
    build: (wc) => ({ gain: wc, zeros: [], poles: [{ re: -wc, im: 0 }] }),
    asymptoticSlopeText: '0 dB/dec → −20 dB/dec',
  },
  {
    id: 'lpf2-butter',
    name: 'LPF orde-2 Butterworth',
    formulaTex: 'H(s) = \\frac{\\omega_o^2}{s^2 + (\\omega_o/Q)s + \\omega_o^2}',
    description:
      'Pada Q = 0.707 kurva passband mendatar maksimal. Nilai Q > 1 menggeser pole mendekati sumbu jω dan memunculkan puncak resonansi.',
    defaultWc: 2.5,
    defaultQ: 0.707,
    hasQ: true,
    build: (wc, q) => {
      const b = wc / q;
      const disc = b * b - 4 * wc * wc;
      const poles: Complex[] =
        disc >= 0
          ? [
              { re: (-b + Math.sqrt(disc)) / 2, im: 0 },
              { re: (-b - Math.sqrt(disc)) / 2, im: 0 },
            ]
          : [
              { re: -b / 2, im: Math.sqrt(-disc) / 2 },
              { re: -b / 2, im: -Math.sqrt(-disc) / 2 },
            ];
      return { gain: wc * wc, zeros: [], poles };
    },
    asymptoticSlopeText: '0 dB/dec → −40 dB/dec',
  },
  {
    id: 'hpf1',
    name: 'HPF orde-1',
    formulaTex: 'H(s) = \\frac{s}{s + \\omega_c}',
    description:
      'Zero di titik asal s = 0 meredam DC, lalu kurva naik +20 dB/dekade hingga mendatar di 0 dB untuk ω ≫ ωc.',
    defaultWc: 2.0,
    defaultQ: 0.707,
    build: (wc) => ({ gain: 1, zeros: [{ re: 0, im: 0 }], poles: [{ re: -wc, im: 0 }] }),
    asymptoticSlopeText: '+20 dB/dec → 0 dB/dec',
  },
  {
    id: 'bpf',
    name: 'Band-pass kaskade',
    formulaTex: 'H(s) = \\left(\\frac{s}{s + \\omega_1}\\right)\\left(\\frac{\\omega_2}{s + \\omega_2}\\right)',
    description:
      'Perkalian HPF (ω₁) dan LPF (ω₂). Meloloskan pita frekuensi tengah dengan sudut fase 0° pada pusat geometris √(ω₁ω₂).',
    defaultWc: 2.0,
    defaultQ: 0.707,
    build: (wc) => {
      const w1 = Math.max(0.3, wc * 0.35);
      const w2 = wc * 3.5;
      return {
        gain: w2,
        zeros: [{ re: 0, im: 0 }],
        poles: [
          { re: -w1, im: 0 },
          { re: -w2, im: 0 },
        ],
      };
    },
    asymptoticSlopeText: '+20 → 0 → −20 dB/dec',
  },
  {
    id: 'notch',
    name: 'Notch filter',
    formulaTex: 'H(s) = \\frac{s^2 + \\omega_n^2}{s^2 + (\\omega_n/Q)s + \\omega_n^2}',
    description:
      'Zero di ±jωn memotong respons tepat ke nol pada ωn, sedangkan pole di LHP dekat sumbu jω menjaga penguatan di luar takik tetap 0 dB.',
    defaultWc: 2.5,
    defaultQ: 3.0,
    hasQ: true,
    build: (wc, q) => {
      const b = wc / q;
      const disc = b * b - 4 * wc * wc;
      const poles: Complex[] =
        disc >= 0
          ? [
              { re: (-b + Math.sqrt(disc)) / 2, im: 0 },
              { re: (-b - Math.sqrt(disc)) / 2, im: 0 },
            ]
          : [
              { re: -b / 2, im: Math.sqrt(-disc) / 2 },
              { re: -b / 2, im: -Math.sqrt(-disc) / 2 },
            ];
      return {
        gain: 1,
        zeros: [
          { re: 0, im: wc },
          { re: 0, im: -wc },
        ],
        poles,
      };
    },
    asymptoticSlopeText: '0 dB di DC & ∞, notch di ωₙ',
  },
  {
    id: 'slide8-ex2',
    name: 'Contoh Slide 8',
    formulaTex: 'H(s) = \\frac{10(s^2 + 100)}{s(s + 10)^2}',
    description:
      'Persis Contoh 2 Slide 8. Geser scrubber ke ω = 1.00 rad/s untuk melihat |H(j1)| = 9.80 (+19.8 dB) dan ∠H(j1) = −101.42°.',
    defaultWc: 10,
    defaultQ: 0.707,
    build: () => ({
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
    }),
    asymptoticSlopeText: '−20 dB/dec, notch di ω = 10',
  },
  {
    id: 'unstable',
    name: 'Pole RHP (tak stabil)',
    formulaTex: 'H(s) = \\frac{\\omega_o^2}{(s - 0.6)^2 + \\omega_o^2}',
    description:
      'Pole di Right-Half Plane (σ = +0.6 > 0) memindahkan puncak 3D ke kanan sumbu jω dan membuat respons waktu tumbuh tak terbatas.',
    defaultWc: 2.5,
    defaultQ: 0.707,
    build: (wc) => ({
      gain: wc * wc,
      zeros: [],
      poles: [
        { re: 0.6, im: wc },
        { re: 0.6, im: -wc },
      ],
    }),
    asymptoticSlopeText: 'Pole di RHP (σ > 0)',
  },
];

type CameraViewMode = 'iso' | 'top' | 'bode';

export const LaplaceBode3DLab: React.FC = () => {
  const theme = useThemeMode();
  const plotPalette = useMemo(() => getPlotPalette(theme), [theme]);
  const [presetId, setPresetId] = useState<string>('lpf2-butter');
  const [showAsymptote, setShowAsymptote] = useState<boolean>(true);
  const [wc, setWc] = useState<number>(2.5);
  const [qVal, setQVal] = useState<number>(0.707);
  const [probeOmega, setProbeOmega] = useState<number>(2.5);
  const [cameraMode, setCameraMode] = useState<CameraViewMode>('iso');

  const mountRef = useRef<HTMLDivElement | null>(null);
  const cameraStateRef = useRef({ theta: 0.72, phi: 0.92, radius: 13.5, dragging: false, lx: 0, ly: 0 });

  const preset = useMemo(() => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0], [presetId]);
  const sys = useMemo(() => preset.build(wc, qVal), [preset, wc, qVal]);

  const handleSelectPreset = (id: string) => {
    const next = PRESETS.find((p) => p.id === id) ?? PRESETS[0];
    setPresetId(id);
    setWc(next.defaultWc);
    setQVal(next.defaultQ);
    setProbeOmega(id === 'slide8-ex2' ? 1.0 : next.defaultWc);
  };

  const applyCameraPreset = (mode: CameraViewMode) => {
    setCameraMode(mode);
    if (mode === 'iso') {
      cameraStateRef.current.theta = 0.72;
      cameraStateRef.current.phi = 0.92;
      cameraStateRef.current.radius = 13.5;
    } else if (mode === 'top') {
      cameraStateRef.current.theta = 0.001;
      cameraStateRef.current.phi = 0.08;
      cameraStateRef.current.radius = 13.5;
    } else {
      cameraStateRef.current.theta = 0.0;
      cameraStateRef.current.phi = 1.32;
      cameraStateRef.current.radius = 12.8;
    }
  };

  const domainSpan = presetId === 'slide8-ex2' ? 14 : 6;

  // Three.js 3D s-Plane Magnitude Surface tuned for graphite instrument backdrop #111113
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(plotPalette.canvasBgHex);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const dirLight = new THREE.DirectionalLight(0xfff4e0, 0.95);
    dirLight.position.set(8, 14, 10);
    scene.add(dirLight);
    const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.4);
    fillLight.position.set(-10, 8, -8);
    scene.add(fillLight);

    const gridHelper = new THREE.GridHelper(10, 10, plotPalette.gridPrimaryHex, plotPalette.gridSecondaryHex);
    scene.add(gridHelper);

    const lhpPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5, 10),
      new THREE.MeshBasicMaterial({ color: 0x4cc38a, transparent: true, opacity: 0.06, side: THREE.DoubleSide })
    );
    lhpPlane.rotation.x = -Math.PI / 2;
    lhpPlane.position.set(-2.5, 0.005, 0);
    scene.add(lhpPlane);

    const rhpPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5, 10),
      new THREE.MeshBasicMaterial({ color: 0xe5484d, transparent: true, opacity: 0.07, side: THREE.DoubleSide })
    );
    rhpPlane.rotation.x = -Math.PI / 2;
    rhpPlane.position.set(2.5, 0.005, 0);
    scene.add(rhpPlane);

    const sliceWall = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 4.4),
      new THREE.MeshBasicMaterial({
        color: 0xe5a94c,
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    sliceWall.rotation.y = Math.PI / 2;
    sliceWall.position.set(0, 2.2, 0);
    scene.add(sliceWall);

    const segs = 76;
    const geom = new THREE.PlaneGeometry(10, 10, segs, segs);
    geom.rotateX(-Math.PI / 2);

    const pos = geom.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const maxHeight = 4.2;
    const colorObj = new THREE.Color();
    const mapHeight = (mag: number) => Math.min(maxHeight, Math.max(0, Math.log10(1 + mag * 3.2) * 1.95));

    for (let i = 0; i < pos.count; i++) {
      const gx = pos.getX(i);
      const gz = pos.getZ(i);
      const sigma = (gx / 5) * domainSpan;
      const omega = (gz / 5) * domainSpan;
      const mag = cAbs(evalPoleZero(sys, { re: sigma, im: omega }));
      const h = mapHeight(mag);
      pos.setY(i, h);

      const t = h / maxHeight;
      // Scientific thermal ramp: deep slate-teal -> warm amber -> bright gold/coral at pole peaks
      if (t < 0.4) {
        const u = t / 0.4;
        colorObj.setRGB(0.14 + u * 0.14, 0.22 + u * 0.24, 0.28 + u * 0.18);
      } else if (t < 0.75) {
        const u = (t - 0.4) / 0.35;
        colorObj.setRGB(0.28 + u * 0.62, 0.46 + u * 0.22, 0.46 - u * 0.16);
      } else {
        const u = (t - 0.75) / 0.25;
        colorObj.setRGB(0.9 + u * 0.08, 0.68 - u * 0.28, 0.3 - u * 0.04);
      }
      colors[i * 3] = colorObj.r;
      colors[i * 3 + 1] = colorObj.g;
      colors[i * 3 + 2] = colorObj.b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.computeVertexNormals();

    const surfMat = new THREE.MeshPhongMaterial({
      vertexColors: true,
      shininess: 35,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88,
    });
    scene.add(new THREE.Mesh(geom, surfMat));

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xa1a1a6,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    scene.add(new THREE.Mesh(geom, wireMat));

    // Amber jω Bode Slice Curve along sigma = 0
    const slicePts: THREE.Vector3[] = [];
    for (let k = 0; k <= 160; k++) {
      const gz = -5 + (10 * k) / 160;
      const omega = (gz / 5) * domainSpan;
      const mag = cAbs(evalPoleZero(sys, { re: 0, im: omega }));
      slicePts.push(new THREE.Vector3(0.02, mapHeight(mag) + 0.05, gz));
    }
    const sliceGeom = new THREE.BufferGeometry().setFromPoints(slicePts);
    scene.add(new THREE.Line(sliceGeom, new THREE.LineBasicMaterial({ color: 0xe5a94c })));

    const probeGz = Math.max(-5, Math.min(5, (probeOmega / domainSpan) * 5));
    const probeMag = cAbs(evalPoleZero(sys, { re: 0, im: probeOmega }));
    const probeSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xededed })
    );
    probeSphere.position.set(0.03, mapHeight(probeMag) + 0.06, probeGz);
    scene.add(probeSphere);

    sys.poles.forEach((p) => {
      const px = (p.re / domainSpan) * 5;
      const pz = (p.im / domainSpan) * 5;
      if (Math.abs(px) <= 5.2 && Math.abs(pz) <= 5.2) {
        const pillar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.035, 0.035, maxHeight, 8),
          new THREE.MeshBasicMaterial({ color: 0xe5484d, transparent: true, opacity: 0.72 })
        );
        pillar.position.set(px, maxHeight / 2, pz);
        scene.add(pillar);

        const baseMarker = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 12, 12),
          new THREE.MeshBasicMaterial({ color: 0xe5484d })
        );
        baseMarker.position.set(px, 0.08, pz);
        scene.add(baseMarker);
      }
    });

    sys.zeros.forEach((z) => {
      const zx = (z.re / domainSpan) * 5;
      const zz = (z.im / domainSpan) * 5;
      if (Math.abs(zx) <= 5.2 && Math.abs(zz) <= 5.2) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.17, 0.05, 10, 24),
          new THREE.MeshBasicMaterial({ color: 0x4cc38a })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.set(zx, 0.09, zz);
        scene.add(ring);
      }
    });

    const dom = renderer.domElement;
    const onDown = (e: PointerEvent) => {
      cameraStateRef.current.dragging = true;
      cameraStateRef.current.lx = e.clientX;
      cameraStateRef.current.ly = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!cameraStateRef.current.dragging) return;
      const dx = e.clientX - cameraStateRef.current.lx;
      const dy = e.clientY - cameraStateRef.current.ly;
      cameraStateRef.current.lx = e.clientX;
      cameraStateRef.current.ly = e.clientY;
      cameraStateRef.current.theta -= dx * 0.008;
      cameraStateRef.current.phi = Math.max(0.08, Math.min(1.48, cameraStateRef.current.phi - dy * 0.008));
    };
    const onUp = () => {
      cameraStateRef.current.dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      cameraStateRef.current.radius = Math.max(7.5, Math.min(22, cameraStateRef.current.radius + e.deltaY * 0.008));
    };

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    const resizeObs = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObs.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const { theta, phi, radius } = cameraStateRef.current;
      camera.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) + 1.0,
        radius * Math.sin(phi) * Math.sin(theta)
      );
      camera.lookAt(0, 1.0, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      dom.removeEventListener('wheel', onWheel);
      geom.dispose();
      surfMat.dispose();
      wireMat.dispose();
      sliceGeom.dispose();
      renderer.dispose();
    };
  }, [sys, domainSpan, probeOmega, plotPalette]);

  const logMin = -1;
  const logMax = presetId === 'slide8-ex2' ? 2.5 : 2;

  const bodeSamples = useMemo(() => {
    const pts: { w: number; logW: number; db: number; asymDb: number; phase: number; mag: number }[] = [];
    const N = 220;
    const baseDb = 20 * Math.log10(Math.max(1e-9, Math.abs(sys.gain)));
    for (let i = 0; i <= N; i++) {
      const logW = logMin + ((logMax - logMin) * i) / N;
      const w = Math.pow(10, logW);
      const res = evalBodePoint(sys, w);
      let asym = baseDb;
      for (const z of sys.zeros) {
        asym += 20 * Math.log10(Math.max(w, Math.hypot(z.re, z.im), 1e-6));
      }
      for (const p of sys.poles) {
        asym -= 20 * Math.log10(Math.max(w, Math.hypot(p.re, p.im), 1e-6));
      }
      pts.push({
        w,
        logW,
        db: Math.max(-60, Math.min(40, res.db)),
        asymDb: Math.max(-60, Math.min(40, asym)),
        phase: Math.max(-270, Math.min(180, res.phaseDeg)),
        mag: res.mag,
      });
    }
    return pts;
  }, [sys, logMin, logMax]);

  const probeMetrics = useMemo(() => evalBodePoint(sys, probeOmega), [sys, probeOmega]);
  const isStable = useMemo(() => sys.poles.every((p) => p.re < -1e-6), [sys]);
  const isMarginal = useMemo(() => !isStable && sys.poles.every((p) => p.re <= 1e-6), [sys, isStable]);

  const svgW = 540;
  const magH = 190;
  const phH = 152;
  const padL = 48;
  const padR = 16;
  const padT = 14;
  const padB = 26;
  const plotW = svgW - padL - padR;

  const mapLogX = (logW: number) => padL + ((logW - logMin) / (logMax - logMin)) * plotW;
  const mapDbY = (db: number) => padT + ((40 - db) / 100) * (magH - padT - padB);
  const mapPhY = (deg: number) => padT + ((180 - deg) / 360) * (phH - padT - padB);

  const magPath = bodeSamples
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapLogX(p.logW).toFixed(1)} ${mapDbY(p.db).toFixed(1)}`)
    .join(' ');
  const asymPath = bodeSamples
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapLogX(p.logW).toFixed(1)} ${mapDbY(p.asymDb).toFixed(1)}`)
    .join(' ');
  const phasePath = bodeSamples
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapLogX(p.logW).toFixed(1)} ${mapPhY(Math.max(-180, Math.min(180, p.phase))).toFixed(1)}`)
    .join(' ');

  const sinW = 540;
  const sinH = 136;
  const sinPoints = useMemo(() => {
    const inPts: string[] = [];
    const outPts: string[] = [];
    const gainClamped = Math.min(2.2, probeMetrics.mag);
    const phaseRad = (probeMetrics.phaseDeg * Math.PI) / 180;
    for (let i = 0; i <= 140; i++) {
      const frac = i / 140;
      const x = 36 + frac * (sinW - 52);
      const angle = frac * 4 * Math.PI;
      const yin = Math.cos(angle);
      const yout =
        isStable || isMarginal
          ? gainClamped * Math.cos(angle + phaseRad)
          : Math.min(2.6, Math.exp(frac * 2.1) * 0.25) * Math.cos(angle);
      inPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(sinH / 2 - yin * 28).toFixed(1)}`);
      outPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(sinH / 2 - Math.max(-2.1, Math.min(2.1, yout)) * 28).toFixed(1)}`);
    }
    return { inPath: inPts.join(' '), outPath: outPts.join(' ') };
  }, [probeMetrics, isStable, isMarginal]);

  const probeX = mapLogX(Math.max(logMin, Math.min(logMax, Math.log10(probeOmega))));

  return (
    <div className="space-y-5">
      {/* Control Strip — quiet graphite card */}
      <div className="surface-card rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => {
              const active = presetId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectPreset(p.id)}
                  className={`h-8 px-3 rounded-lg text-[12.5px] cursor-pointer transition-colors duration-150 ${
                    active
                      ? 'nav-active-row text-[#ededed]'
                      : 'bg-[#141415] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed]'
                  }`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-[12px] font-mono">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: isStable ? '#4cc38a' : isMarginal ? '#e5a94c' : '#e5484d' }}
            />
            <span className="text-[#a1a1a6]">
              {isStable ? 'Asimtotik stabil (LHP)' : isMarginal ? 'Stabil marjinal (jω)' : 'Tidak stabil (RHP)'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pt-4 border-t border-white/[0.08]">
          <div className="lg:col-span-5 space-y-2">
            <MathTex tex={preset.formulaTex} block className="my-0!" />
            <p className="text-[12.5px] text-[#a1a1a6] leading-relaxed">{preset.description}</p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {presetId !== 'slide8-ex2' && (
              <div className="rounded-lg bg-[#141415] border border-white/[0.08] p-3">
                <div className="flex justify-between text-[12px] mb-1.5">
                  <span className="text-[#a1a1a6]">Frekuensi cutoff (ωc)</span>
                  <span className="font-mono tabular-nums text-[#ededed]">{wc.toFixed(2)} rad/s</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={5.0}
                  step={0.1}
                  value={wc}
                  onChange={(e) => setWc(parseFloat(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>
            )}

            {preset.hasQ && (
              <div className="rounded-lg bg-[#141415] border border-white/[0.08] p-3">
                <div className="flex justify-between text-[12px] mb-1.5">
                  <span className="text-[#a1a1a6]">Faktor kualitas (Q)</span>
                  <span className="font-mono tabular-nums text-[#ededed]">
                    {qVal.toFixed(3)} {Math.abs(qVal - 0.707) < 0.03 ? '· Butterworth' : ''}
                  </span>
                </div>
                <input
                  type="range"
                  min={0.35}
                  max={6.0}
                  step={0.01}
                  value={qVal}
                  onChange={(e) => setQVal(parseFloat(e.target.value))}
                  className="w-full cursor-pointer"
                />
                <div className="flex gap-1.5 mt-2">
                  {[
                    { v: 0.5, label: '0.5' },
                    { v: 0.707, label: '0.707' },
                    { v: 3.5, label: '3.5' },
                  ].map((qBtn) => (
                    <button
                      key={qBtn.label}
                      onClick={() => setQVal(qBtn.v)}
                      className="px-2 h-6 rounded bg-[#232325] border border-white/[0.08] text-[11px] font-mono text-[#a1a1a6] hover:text-[#ededed] cursor-pointer"
                    >
                      Q = {qBtn.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-lg bg-[#141415] border border-white/[0.08] p-3 sm:col-span-2">
              <div className="flex flex-wrap justify-between items-center text-[12px] mb-1.5 gap-2">
                <span className="text-[#a1a1a6]">Frekuensi uji (ω)</span>
                <span className="font-mono tabular-nums text-[#e5a94c]">
                  ω = {probeOmega.toFixed(2)} rad/s · |H| = {probeMetrics.mag.toFixed(3)} ({probeMetrics.db.toFixed(2)} dB) · ∠H = {probeMetrics.phaseDeg.toFixed(1)}°
                </span>
              </div>
              <input
                type="range"
                min={logMin}
                max={logMax}
                step={0.01}
                value={Math.max(logMin, Math.min(logMax, Math.log10(probeOmega)))}
                onChange={(e) => setProbeOmega(Math.pow(10, parseFloat(e.target.value)))}
                className="w-full cursor-pointer"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[
                  { label: 'ω = 1 rad/s', w: 1.0 },
                  { label: `ω = ωc (${wc.toFixed(1)})`, w: wc },
                  { label: '10·ωc (+1 dekade)', w: wc * 10 },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    onClick={() => setProbeOmega(btn.w)}
                    className="px-2.5 h-6 rounded bg-[#232325] border border-white/[0.08] text-[11px] font-mono text-[#a1a1a6] hover:text-[#ededed] cursor-pointer"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split: 3D WebGL Surface + Synchronized 2D Bode & Sinusoid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-6 surface-card rounded-xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-[14px] font-medium text-[#ededed]">Permukaan 3D bidang-s: |H(σ + jω)|</h3>
              <p className="text-[12px] text-[#85858b]">Kurva amber pada σ = 0 adalah irisan Plot Bode</p>
            </div>
            <div className="flex items-center gap-1">
              {(['iso', 'top', 'bode'] as CameraViewMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => applyCameraPreset(mode)}
                  className={`h-7 px-2.5 rounded-md text-[11.5px] cursor-pointer transition-colors duration-150 ${
                    cameraMode === mode
                      ? 'bg-[#232325] text-[#ededed] border border-white/[0.12]'
                      : 'text-[#85858b] hover:text-[#ededed]'
                  }`}
                >
                  {mode === 'iso' ? 'Isometrik' : mode === 'top' ? 'Bidang-s' : 'Irisan jω'}
                </button>
              ))}
              <button
                onClick={() => applyCameraPreset('iso')}
                title="Reset sudut kamera"
                className="h-7 w-7 rounded-md bg-[#232325] border border-white/[0.08] text-[#85858b] hover:text-[#ededed] flex items-center justify-center cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div ref={mountRef} className="w-full h-[380px] relative cursor-grab active:cursor-grabbing" />

          <div className="px-5 py-3 bg-[#141415] border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-mono text-[#85858b]">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#e5484d]" /> Pole
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full border border-[#4cc38a]" /> Zero
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-[2px] bg-[#e5a94c]" /> Irisan |H(jω)|
              </span>
            </div>
            <span>LHP hijau · RHP merah</span>
          </div>
        </div>

        <div className="xl:col-span-6 space-y-5">
          <div className="surface-card rounded-xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <h3 className="text-[14px] font-medium text-[#ededed]">Plot Bode logaritmik</h3>
                <button
                  onClick={() => setShowAsymptote((v) => !v)}
                  className={`h-6 px-2 rounded text-[11px] font-mono border transition-colors cursor-pointer ${
                    showAsymptote
                      ? 'bg-[#e5a94c]/[0.12] border-[#e5a94c]/40 text-[#e5a94c]'
                      : 'bg-[#141415] border-white/[0.08] text-[#85858b]'
                  }`}
                >
                  Asimtotik
                </button>
              </div>
              <span className="text-[12px] font-mono text-[#85858b]">{preset.asymptoticSlopeText}</span>
            </div>

            <svg
              viewBox={`0 0 ${svgW} ${magH}`}
              className="w-full h-auto bg-[#111113] rounded-lg border border-white/[0.06] cursor-crosshair select-none"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const relX = ((e.clientX - rect.left) / rect.width) * svgW;
                const frac = Math.max(0, Math.min(1, (relX - padL) / plotW));
                const nextW = Math.pow(10, logMin + frac * (logMax - logMin));
                setProbeOmega(Math.max(0.1, Math.min(presetId === 'slide8-ex2' ? 200 : 100, Number(nextW.toFixed(2)))));
              }}
            >
              {[40, 20, 0, -20, -40, -60].map((db) => (
                <g key={db}>
                  <line
                    x1={padL}
                    y1={mapDbY(db)}
                    x2={svgW - padR}
                    y2={mapDbY(db)}
                    stroke={db === 0 ? 'rgba(237,237,237,0.16)' : 'rgba(237,237,237,0.06)'}
                    strokeWidth={1}
                  />
                  <text x={padL - 8} y={mapDbY(db) + 3} textAnchor="end" className="fill-[#85858b] text-[9.5px] font-mono">
                    {db} dB
                  </text>
                </g>
              ))}
              <line
                x1={padL}
                y1={mapDbY(-3.01)}
                x2={svgW - padR}
                y2={mapDbY(-3.01)}
                stroke="rgba(229,169,76,0.3)"
                strokeDasharray="3 4"
                strokeWidth={1}
              />
              {[-1, 0, 1, 2].map((dec) => {
                if (dec < logMin || dec > logMax) return null;
                const x = mapLogX(dec);
                return (
                  <g key={dec}>
                    <line x1={x} y1={padT} x2={x} y2={magH - padB} stroke="rgba(237,237,237,0.06)" strokeWidth={1} />
                    <text x={x} y={magH - 8} textAnchor="middle" className="fill-[#85858b] text-[9.5px] font-mono">
                      {Math.pow(10, dec)}
                    </text>
                  </g>
                );
              })}
              {showAsymptote && (
                <path
                  d={asymPath}
                  fill="none"
                  stroke={plotPalette.textMuted}
                  strokeOpacity={0.75}
                  strokeWidth={1.3}
                  strokeDasharray="6 4"
                />
              )}
              <path d={magPath} fill="none" stroke="#e5a94c" strokeWidth={2.2} />
              <line x1={probeX} y1={padT} x2={probeX} y2={magH - padB} stroke="rgba(237,237,237,0.35)" strokeDasharray="3 3" strokeWidth={1} />
              <circle cx={probeX} cy={mapDbY(Math.max(-60, Math.min(40, probeMetrics.db)))} r={4} fill="#ededed" stroke="#111113" strokeWidth={1.5} />
              <text x={svgW - padR - 4} y={padT + 10} textAnchor="end" className="fill-[#a1a1a6] text-[9.5px] font-mono">
                20 log₁₀|H(jω)| · batas −3.01 dB
              </text>
            </svg>

            <svg viewBox={`0 0 ${svgW} ${phH}`} className="w-full h-auto mt-3 bg-[#111113] rounded-lg border border-white/[0.06]">
              {[180, 90, 0, -90, -180].map((deg) => (
                <g key={deg}>
                  <line
                    x1={padL}
                    y1={mapPhY(deg)}
                    x2={svgW - padR}
                    y2={mapPhY(deg)}
                    stroke={deg === 0 ? 'rgba(237,237,237,0.16)' : 'rgba(237,237,237,0.06)'}
                    strokeWidth={1}
                  />
                  <text x={padL - 8} y={mapPhY(deg) + 3} textAnchor="end" className="fill-[#85858b] text-[9.5px] font-mono">
                    {deg}°
                  </text>
                </g>
              ))}
              {[-1, 0, 1, 2].map((dec) => {
                if (dec < logMin || dec > logMax) return null;
                const x = mapLogX(dec);
                return (
                  <g key={dec}>
                    <line x1={x} y1={padT} x2={x} y2={phH - padB} stroke="rgba(237,237,237,0.06)" strokeWidth={1} />
                    <text x={x} y={phH - 8} textAnchor="middle" className="fill-[#85858b] text-[9.5px] font-mono">
                      ω = {Math.pow(10, dec)}
                    </text>
                  </g>
                );
              })}
              <path d={phasePath} fill="none" stroke="#4cc38a" strokeWidth={2.1} />
              <line x1={probeX} y1={padT} x2={probeX} y2={phH - padB} stroke="rgba(237,237,237,0.35)" strokeDasharray="3 3" strokeWidth={1} />
              <circle cx={probeX} cy={mapPhY(Math.max(-180, Math.min(180, probeMetrics.phaseDeg)))} r={4} fill="#ededed" stroke="#111113" strokeWidth={1.5} />
              <text x={svgW - padR - 4} y={padT + 10} textAnchor="end" className="fill-[#a1a1a6] text-[9.5px] font-mono">
                Fase ∠H(jω) (derajat)
              </text>
            </svg>
          </div>

          <div className="surface-card rounded-xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h4 className="text-[13px] font-medium text-[#ededed]">
                Respons sinusoida tunak pada ω = {probeOmega.toFixed(2)} rad/s
              </h4>
              <span className="text-[12px] font-mono text-[#85858b]">
                {probeMetrics.phaseDeg < -1 ? 'Tertinggal (lag)' : probeMetrics.phaseDeg > 1 ? 'Mendahului (lead)' : 'Sefase (0°)'}
              </span>
            </div>
            <svg viewBox={`0 0 ${sinW} ${sinH}`} className="w-full h-auto bg-[#111113] rounded-lg border border-white/[0.06]">
              <line x1={36} y1={sinH / 2} x2={sinW - 16} y2={sinH / 2} stroke="rgba(237,237,237,0.1)" strokeWidth={1} />
              <path d={sinPoints.inPath} fill="none" stroke="#71717a" strokeDasharray="4 4" strokeWidth={1.6} />
              <path d={sinPoints.outPath} fill="none" stroke={isStable || isMarginal ? '#e5a94c' : '#e5484d'} strokeWidth={2.2} />
              <text x={42} y={18} className="fill-[#85858b] text-[10px] font-mono">
                --- Input cos(ωt)
              </text>
              <text x={176} y={18} className={isStable || isMarginal ? 'fill-[#e5a94c] text-[10px] font-mono' : 'fill-[#e5484d] text-[10px] font-mono'}>
                ─── Output {isStable || isMarginal ? `${probeMetrics.mag.toFixed(2)} cos(ωt ${probeMetrics.phaseDeg >= 0 ? '+' : ''}${probeMetrics.phaseDeg.toFixed(1)}°)` : 'tumbuh tak terbatas'}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
