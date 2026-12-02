import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Camera, Pause, Play, RotateCcw } from 'lucide-react';
import { MathTex } from '../MathTex';
import { getPlotPalette, useThemeMode } from '../../utils/theme';

type RoadInputMode = 'step' | 'sine' | 'impulse' | 'free';
type CameraPreset = 'iso' | 'side' | 'front';

interface SimParams {
  m: number;        // Massa bodi (kg skala lab)
  k: number;        // Kekakuan pegas (N/m)
  b: number;        // Redaman shock absorber (N·s/m)
  roadMode: RoadInputMode;
  amp: number;      // Amplitudo jalan u(t) (m)
  omega: number;    // Frekuensi jalan sinus (rad/s)
  y0: number;       // Simpangan awal kabin y(0) (m)
  v0: number;       // Kecepatan awal kabin ẏ(0) (m/s)
}

const DEFAULT_PARAMS: SimParams = {
  m: 1.0,
  k: 25.0,
  b: 2.0,
  roadMode: 'step',
  amp: 0.45,
  omega: 3.0,
  y0: 0.0,
  v0: 0.0,
};

interface ScenarioPreset {
  id: string;
  label: string;
  caption: string;
  params: SimParams;
}

const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: 'default',
    label: 'Bentuk awal (Underdamped)',
    caption: 'm=1, k=25, b=2 · ζ=0.20, memantul lalu tenang',
    params: { ...DEFAULT_PARAMS },
  },
  {
    id: 'critical',
    label: 'Nyaman optimal (Critically damped)',
    caption: 'b=10 · ζ=1.00, mereda tercepat tanpa pantulan',
    params: { ...DEFAULT_PARAMS, b: 10.0, roadMode: 'step' },
  },
  {
    id: 'butterworth',
    label: 'Butterworth LPF (Q=0.707)',
    caption: 'b=7.07 · ζ=0.707, Bode datar maksimal',
    params: { ...DEFAULT_PARAMS, b: 7.07, roadMode: 'sine', omega: 5.0 },
  },
  {
    id: 'resonance',
    label: 'Resonansi jalan (Puncak Bode)',
    caption: 'ω = ωn = 5 rad/s, b=1.5 · guncangan menguat >10 dB',
    params: { ...DEFAULT_PARAMS, b: 1.5, roadMode: 'sine', omega: 5.0, amp: 0.35 },
  },
  {
    id: 'unstable',
    label: 'Kontrol rusak (Tak stabil RHP)',
    caption: 'b = −0.6 · pole di RHP (σ > 0), osilasi membesar',
    params: { ...DEFAULT_PARAMS, b: -0.6, roadMode: 'impulse', amp: 0.3 },
  },
];

function evalRoadHeight(t: number, p: SimParams): number {
  if (p.roadMode === 'free') return 0;
  if (p.roadMode === 'step') {
    if (t < 0.6) return 0;
    const s = Math.min(1, (t - 0.6) / 0.14);
    const smooth = s * s * (3 - 2 * s);
    return p.amp * smooth;
  }
  if (p.roadMode === 'impulse') {
    const d = (t - 0.9) / 0.12;
    return p.amp * 1.45 * Math.exp(-d * d);
  }
  const fade = Math.min(1, t / 0.4);
  return p.amp * fade * Math.sin(p.omega * t);
}

/** Build a smooth 3D helical spring geometry spanning yBottom..yTop */
function createHelixGeometry(
  yBottom: number,
  yTop: number,
  radius = 0.24,
  turns = 6.5,
  segments = 110
): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const span = Math.max(0.25, yTop - yBottom);
  for (let i = 0; i <= segments; i++) {
    const f = i / segments;
    const angle = f * Math.PI * 2 * turns;
    const y = yBottom + f * span;
    const r = f < 0.05 || f > 0.95 ? radius * 0.85 : radius;
    pts.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, segments, 0.032, 7, false);
}

interface TracePoint {
  t: number;
  u: number;
  y: number;
}

export const VehicleSuspension3DLab: React.FC = () => {
  const theme = useThemeMode();
  const plotPalette = useMemo(() => getPlotPalette(theme), [theme]);

  const [params, setParams] = useState<SimParams>({ ...DEFAULT_PARAMS });
  const [playing, setPlaying] = useState<boolean>(true);
  const [showForces, setShowForces] = useState<boolean>(true);
  const [camPreset, setCamPreset] = useState<CameraPreset>('iso');
  const [simVersion, setSimVersion] = useState<number>(0);

  // Interactive Bode hover inspection & s-plane pole dragging state
  const [bodeHoverLogW, setBodeHoverLogW] = useState<number | null>(null);
  const [draggingPole, setDraggingPole] = useState<boolean>(false);

  const [liveHud, setLiveHud] = useState<{
    t: number;
    u: number;
    y: number;
    v: number;
    fk: number;
    fb: number;
    peakY: number;
    energy: number;
    clampedUnstable: boolean;
    trace: TracePoint[];
  }>({
    t: 0,
    u: 0,
    y: 0,
    v: 0,
    fk: 0,
    fb: 0,
    peakY: 0,
    energy: 0,
    clampedUnstable: false,
    trace: [],
  });

  const mountRef = useRef<HTMLDivElement>(null);
  const paramsRef = useRef<SimParams>(params);
  const playingRef = useRef<boolean>(playing);
  const showForcesRef = useRef<boolean>(showForces);
  const cameraTargetRef = useRef<{ theta: number; phi: number; dist: number }>({
    theta: 0.62,
    phi: 1.18,
    dist: 6.2,
  });

  const simStateRef = useRef({
    t: 0,
    y: params.y0,
    v: params.v0,
    peakY: Math.abs(params.y0),
    energy: 0,
    clampedUnstable: false,
    trace: [] as TracePoint[],
  });

  useEffect(() => {
    paramsRef.current = params;
  }, [params]);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    showForcesRef.current = showForces;
  }, [showForces]);

  const selectCameraPreset = (preset: CameraPreset) => {
    setCamPreset(preset);
    if (preset === 'iso') {
      cameraTargetRef.current = { theta: 0.62, phi: 1.18, dist: 6.2 };
    } else if (preset === 'side') {
      cameraTargetRef.current = { theta: Math.PI / 2, phi: 1.42, dist: 5.8 };
    } else {
      cameraTargetRef.current = { theta: 0.04, phi: 1.38, dist: 5.4 };
    }
  };

  const resetSimulation = (nextParams?: SimParams) => {
    const p = nextParams ?? paramsRef.current;
    const initY = p.roadMode === 'free' ? (Math.abs(p.y0) < 0.05 ? 0.6 : p.y0) : p.y0;
    simStateRef.current = {
      t: 0,
      y: initY,
      v: p.v0,
      peakY: Math.abs(initY),
      energy: 0,
      clampedUnstable: false,
      trace: [],
    };
    setSimVersion((v) => v + 1);
  };

  const applyPreset = (preset: ScenarioPreset) => {
    const p = { ...preset.params };
    setParams(p);
    paramsRef.current = p;
    setPlaying(true);
    resetSimulation(p);
  };

  const updateParam = <K extends keyof SimParams>(key: K, value: SimParams[K]) => {
    setParams((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'roadMode') {
        if (value === 'free' && Math.abs(next.y0) < 0.05) {
          next.y0 = 0.6;
        }
        paramsRef.current = next;
        resetSimulation(next);
      }
      return next;
    });
  };

  // ==================== DERIVED ANALYTICAL LINEAR SYSTEMS METRICS ====================
  const analysis = useMemo(() => {
    const { m, k, b, omega } = params;
    const wn = Math.sqrt(k / m);
    const zeta = b / (2 * Math.sqrt(k * m));
    const qFactor = Math.abs(zeta) > 0.001 ? 1 / (2 * zeta) : Infinity;

    const halfTrace = -b / (2 * m);
    const disc = halfTrace * halfTrace - k / m;
    let p1 = { re: 0, im: 0 };
    let p2 = { re: 0, im: 0 };
    if (disc >= 0) {
      const sq = Math.sqrt(disc);
      p1 = { re: halfTrace + sq, im: 0 };
      p2 = { re: halfTrace - sq, im: 0 };
    } else {
      const sq = Math.sqrt(-disc);
      p1 = { re: halfTrace, im: sq };
      p2 = { re: halfTrace, im: -sq };
    }

    let regime: string;
    let stability: 'stable' | 'marginal' | 'unstable';
    if (b < -0.001) {
      regime = 'Tak stabil (Pole di RHP)';
      stability = 'unstable';
    } else if (Math.abs(b) <= 0.001) {
      regime = 'Stabil marjinal (Osilasi abadi)';
      stability = 'marginal';
    } else if (zeta < 0.98) {
      regime = 'Underdamped (Memantul lalu tenang)';
      stability = 'stable';
    } else if (zeta <= 1.03) {
      regime = 'Critically damped (Optimal)';
      stability = 'stable';
    } else {
      regime = 'Overdamped (Kaku / lambat)';
      stability = 'stable';
    }

    const evalH = (w: number) => {
      const num = k / m;
      const denRe = k / m - w * w;
      const denIm = (b / m) * w;
      const denMag = Math.max(1e-6, Math.hypot(denRe, denIm));
      const mag = num / denMag;
      const db = 20 * Math.log10(Math.max(1e-5, mag));
      const phaseDeg = -(Math.atan2(denIm, denRe) * 180) / Math.PI;
      return { mag, db, phaseDeg };
    };

    const atOmega = evalH(omega);

    const bodePts: { lw: number; db: number; asymDb: number }[] = [];
    const logMin = Math.log10(0.4);
    const logMax = Math.log10(32);
    for (let i = 0; i <= 110; i++) {
      const lw = logMin + ((logMax - logMin) * i) / 110;
      const w = Math.pow(10, lw);
      const asymDb = w <= wn ? 0 : -40 * Math.log10(w / wn);
      bodePts.push({
        lw,
        db: Math.max(-45, Math.min(25, evalH(w).db)),
        asymDb: Math.max(-45, Math.min(25, asymDb)),
      });
    }

    return {
      wn,
      zeta,
      qFactor,
      p1,
      p2,
      regime,
      stability,
      evalH,
      atOmega,
      bodePts,
      logMin,
      logMax,
    };
  }, [params]);

  // ==================== THREE.JS 3D QUARTER-CAR SUSPENSION SCENE ====================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = 390;

    const isLight = theme === 'light';
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(plotPalette.canvasBgHex);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    let theta = cameraTargetRef.current.theta;
    let phi = cameraTargetRef.current.phi;
    let camDist = cameraTargetRef.current.dist;

    const updateCamera = () => {
      camera.position.set(
        camDist * Math.sin(phi) * Math.cos(theta),
        0.95 + camDist * Math.cos(phi),
        camDist * Math.sin(phi) * Math.sin(theta)
      );
      camera.lookAt(0, 1.05, 0);
    };
    updateCamera();

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio lighting
    scene.add(new THREE.AmbientLight(0xffffff, isLight ? 0.8 : 0.65));
    const keyLight = new THREE.DirectionalLight(0xfff5e4, 0.95);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xa1a1aa, 0.45);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    // Reference ground grid
    const grid = new THREE.GridHelper(12, 16, plotPalette.gridPrimaryHex, plotPalette.gridSecondaryHex);
    grid.position.y = -0.02;
    scene.add(grid);

    // 1. Dynamic 3D road ribbon that visibly scrolls & deforms to u(t)
    const roadSegs = 64;
    const roadLen = 10;
    const roadGeo = new THREE.PlaneGeometry(roadLen, 1.8, roadSegs, 1);
    roadGeo.rotateX(-Math.PI / 2);
    const roadMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0xd4d4dc : 0x1c1c20,
      roughness: 0.9,
      metalness: 0.1,
    });
    const roadMesh = new THREE.Mesh(roadGeo, roadMat);
    scene.add(roadMesh);

    const roadLinePositions = new Float32Array((roadSegs + 1) * 3);
    const roadLineGeo = new THREE.BufferGeometry();
    roadLineGeo.setAttribute('position', new THREE.BufferAttribute(roadLinePositions, 3));
    const roadLineMat = new THREE.LineBasicMaterial({ color: isLight ? 0x52525b : 0x85858b });
    const roadLine = new THREE.Line(roadLineGeo, roadLineMat);
    scene.add(roadLine);

    // 2. Wheel assembly (Tire + alloy rim + spokes)
    const wheelGroup = new THREE.Group();
    const wheelRadius = 0.46;
    const tireMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(wheelRadius, wheelRadius, 0.34, 32),
      new THREE.MeshStandardMaterial({ color: 0x1e1e22, roughness: 0.85, metalness: 0.15 })
    );
    tireMesh.rotation.x = Math.PI / 2;
    wheelGroup.add(tireMesh);

    const rimMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(wheelRadius * 0.58, wheelRadius * 0.58, 0.36, 20),
      new THREE.MeshStandardMaterial({ color: 0xb8b8be, roughness: 0.35, metalness: 0.65 })
    );
    rimMesh.rotation.x = Math.PI / 2;
    wheelGroup.add(rimMesh);

    const spokeMat = new THREE.MeshStandardMaterial({ color: isLight ? 0xb4690e : 0xe5a94c, roughness: 0.4 });
    for (let s = 0; s < 3; s++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(wheelRadius * 1.05, 0.055, 0.38), spokeMat);
      spoke.rotation.z = (s * Math.PI) / 3;
      wheelGroup.add(spoke);
    }

    const hubCap = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.14, 0.48),
      new THREE.MeshStandardMaterial({ color: 0x3b3b42, metalness: 0.5, roughness: 0.4 })
    );
    hubCap.position.y = 0.08;
    const axleAssembly = new THREE.Group();
    axleAssembly.add(wheelGroup);
    axleAssembly.add(hubCap);
    scene.add(axleAssembly);

    // 2b. Hinged Lower Control Arm (Wishbone linkage connecting chassis sub-frame to wheel hub)
    const armMat = new THREE.MeshStandardMaterial({ color: 0x52525b, metalness: 0.6, roughness: 0.35 });
    const controlArmGeo = new THREE.BoxGeometry(0.95, 0.065, 0.28);
    controlArmGeo.translate(0.475, 0, 0); // pivot at origin
    const controlArm = new THREE.Mesh(controlArmGeo, armMat);
    scene.add(controlArm);

    // 3. Dynamic 3D Helical Coil Spring
    const springMat = new THREE.MeshStandardMaterial({
      color: isLight ? 0xb4690e : 0xe5a94c,
      roughness: 0.32,
      metalness: 0.55,
    });
    const baseSpringGeo = createHelixGeometry(0, 1.0, 0.25, 6.5, 96);
    const springMesh = new THREE.Mesh(baseSpringGeo, springMat);
    scene.add(springMesh);

    // 4. 3D Hydraulic Damper (Shock Absorber cylinder + piston rod)
    const damperOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.65, 18),
      new THREE.MeshStandardMaterial({ color: 0x2f2f35, metalness: 0.6, roughness: 0.35 })
    );
    scene.add(damperOuter);

    const damperRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.85, 16),
      new THREE.MeshStandardMaterial({ color: 0xededed, metalness: 0.8, roughness: 0.2 })
    );
    scene.add(damperRod);

    // 4b. Live 3D Force Vector Arrows: Spring F_k (amber) & Damper F_b (green / red)
    const fkArrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(0.58, 1.2, 0.34),
      0.4,
      isLight ? 0xb4690e : 0xe5a94c,
      0.16,
      0.11
    );
    const fbArrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(-0.58, 1.2, 0.34),
      0.4,
      isLight ? 0x15803d : 0x4cc38a,
      0.16,
      0.11
    );
    scene.add(fkArrow);
    scene.add(fbArrow);

    // 5. Vehicle Quarter-Car Chassis & Sleek Cabin Body (Mass m)
    const bodyGroup = new THREE.Group();
    const chassisMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 0.34, 1.18),
      new THREE.MeshStandardMaterial({ color: 0x252529, metalness: 0.35, roughness: 0.45 })
    );
    chassisMesh.position.y = 0.17;
    bodyGroup.add(chassisMesh);

    // Sub-frame bracket where control arm pivots
    const subFrameMount = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.42, 0.36),
      new THREE.MeshStandardMaterial({ color: 0x3f3f46, metalness: 0.5, roughness: 0.4 })
    );
    subFrameMount.position.set(-0.92, -0.18, 0);
    bodyGroup.add(subFrameMount);

    const cabinMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.46, 1.06),
      new THREE.MeshStandardMaterial({ color: 0x323238, metalness: 0.3, roughness: 0.38 })
    );
    cabinMesh.position.set(-0.12, 0.56, 0);
    bodyGroup.add(cabinMesh);

    const headLight = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.08, 0.92),
      new THREE.MeshBasicMaterial({ color: 0xe5a94c })
    );
    headLight.position.set(1.18, 0.2, 0);
    bodyGroup.add(headLight);

    const tailLight = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.07, 0.86),
      new THREE.MeshBasicMaterial({ color: 0xe5484d })
    );
    tailLight.position.set(-1.18, 0.2, 0);
    bodyGroup.add(tailLight);

    const chassisEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.36, 0.35, 1.19)),
      new THREE.LineBasicMaterial({
        color: isLight ? 0x18181b : 0xededed,
        transparent: true,
        opacity: isLight ? 0.28 : 0.18,
      })
    );
    chassisEdges.position.y = 0.17;
    bodyGroup.add(chassisEdges);

    // Vertical reference ruler + equilibrium line y=0
    const rulerGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(1.55, 0, 0),
      new THREE.Vector3(1.55, 2.7, 0),
    ]);
    scene.add(
      new THREE.Line(
        rulerGeo,
        new THREE.LineBasicMaterial({ color: isLight ? 0xa1a1aa : 0x35353a })
      )
    );

    const eqY = 1.65;
    const eqMarkerGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(1.32, eqY, 0),
      new THREE.Vector3(1.75, eqY, 0),
    ]);
    scene.add(
      new THREE.Line(
        eqMarkerGeo,
        new THREE.LineBasicMaterial({ color: isLight ? 0x15803d : 0x4cc38a })
      )
    );

    const livePtr = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 12, 12),
      new THREE.MeshBasicMaterial({ color: isLight ? 0xb4690e : 0xe5a94c })
    );
    livePtr.position.set(1.55, eqY, 0);
    scene.add(livePtr);

    scene.add(bodyGroup);

    // Pointer orbit & wheel zoom controls
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      theta += (e.clientX - prevX) * 0.009;
      phi = Math.max(0.35, Math.min(1.48, phi - (e.clientY - prevY) * 0.009));
      cameraTargetRef.current = { theta, phi, dist: camDist };
      prevX = e.clientX;
      prevY = e.clientY;
      updateCamera();
    };
    const onUp = () => {
      isDragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      camDist = Math.max(3.8, Math.min(10.5, camDist + e.deltaY * 0.004));
      cameraTargetRef.current = { theta, phi, dist: camDist };
      updateCamera();
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('wheel', onWheel, { passive: false });

    const roadSpeed = 3.2;
    let lastNow = performance.now();
    let hudTimer = 0;
    let raf = 0;

    const rk4Step = (state: { t: number; y: number; v: number }, dt: number, p: SimParams) => {
      const accel = (time: number, y: number, v: number) => {
        const u = evalRoadHeight(time, p);
        return (p.k * (u - y) - p.b * v) / p.m;
      };
      const k1y = state.v;
      const k1v = accel(state.t, state.y, state.v);

      const k2y = state.v + 0.5 * dt * k1v;
      const k2v = accel(state.t + 0.5 * dt, state.y + 0.5 * dt * k1y, k2y);

      const k3y = state.v + 0.5 * dt * k2v;
      const k3v = accel(state.t + 0.5 * dt, state.y + 0.5 * dt * k2y, k3y);

      const k4y = state.v + dt * k3v;
      const k4v = accel(state.t + dt, state.y + dt * k3y, k4y);

      state.y += (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
      state.v += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
      state.t += dt;
    };

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      const rawDt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      // Smoothly ease camera toward preset target when user clicks Isometrik/Samping/Depan
      if (!isDragging) {
        const tgt = cameraTargetRef.current;
        const lerp = 1 - Math.exp(-rawDt * 8);
        if (
          Math.abs(theta - tgt.theta) > 0.002 ||
          Math.abs(phi - tgt.phi) > 0.002 ||
          Math.abs(camDist - tgt.dist) > 0.002
        ) {
          theta += (tgt.theta - theta) * lerp;
          phi += (tgt.phi - phi) * lerp;
          camDist += (tgt.dist - camDist) * lerp;
          updateCamera();
        }
      }

      const p = paramsRef.current;
      const st = simStateRef.current;

      if (playingRef.current) {
        const substeps = 4;
        const subDt = rawDt / substeps;
        for (let s = 0; s < substeps; s++) {
          rk4Step(st, subDt, p);
          if (Math.abs(st.y) > 2.2) {
            st.y = Math.sign(st.y) * 2.2;
            st.v *= -0.45;
            st.clampedUnstable = true;
          }
          st.peakY = Math.max(st.peakY, Math.abs(st.y));
          st.energy += st.y * st.y * subDt;
        }

        wheelGroup.rotation.z -= rawDt * (roadSpeed / wheelRadius);

        const uNow = evalRoadHeight(st.t, p);
        if (st.trace.length === 0 || st.t - st.trace[st.trace.length - 1].t >= 0.025) {
          st.trace.push({ t: st.t, u: uNow, y: st.y });
          if (st.trace.length > 260) st.trace.shift();
        }
      }

      // Update 3D road contour vertices
      const posAttr = roadGeo.attributes.position as THREE.BufferAttribute;
      const lineAttr = roadLineGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i <= roadSegs; i++) {
        const x = -roadLen / 2 + (i / roadSegs) * roadLen;
        const tAtX = Math.max(0, st.t + x / roadSpeed);
        const h = evalRoadHeight(tAtX, p);
        posAttr.setY(i, h);
        posAttr.setY(i + (roadSegs + 1), h);
        lineAttr.setXYZ(i, x, h + 0.015, 0);
      }
      posAttr.needsUpdate = true;
      roadGeo.computeVertexNormals();
      lineAttr.needsUpdate = true;

      const uWheel = evalRoadHeight(st.t, p);
      const axleY = uWheel + wheelRadius;
      const bodyBaseY = eqY + st.y;

      axleAssembly.position.y = axleY;
      bodyGroup.position.y = bodyBaseY;
      bodyGroup.rotation.z = Math.max(-0.14, Math.min(0.14, -st.v * 0.035));

      // Update hinged lower control arm between chassis sub-frame (-0.92, bodyBaseY-0.32) and wheel hub (0, axleY)
      const pivotX = -0.92;
      const pivotY = bodyBaseY - 0.34;
      controlArm.position.set(pivotX, pivotY, 0);
      const dxArm = 0 - pivotX;
      const dyArm = axleY - pivotY;
      controlArm.rotation.z = Math.atan2(dyArm, dxArm);
      controlArm.scale.x = Math.hypot(dxArm, dyArm) / 0.95;

      // Scale coil spring & damper cleanly
      const springBottom = axleY + 0.14;
      const springTop = Math.max(springBottom + 0.25, bodyBaseY + 0.02);
      const springSpan = springTop - springBottom;
      springMesh.position.y = springBottom;
      springMesh.scale.y = springSpan;

      if (p.b < 0 || st.clampedUnstable) {
        springMat.color.setHex(isLight ? 0xdc2626 : 0xe5484d);
      } else {
        springMat.color.setHex(isLight ? 0xb4690e : 0xe5a94c);
      }

      damperOuter.position.y = springBottom + 0.32;
      damperRod.position.y = springTop - 0.36;
      livePtr.position.y = bodyBaseY;

      // Update live 3D force arrows (F_k = k(u-y), F_b = -b v)
      const fk = p.k * (uWheel - st.y);
      const fb = -p.b * st.v;
      const showVec = showForcesRef.current;
      fkArrow.visible = showVec && Math.abs(fk) > 0.15;
      fbArrow.visible = showVec && Math.abs(fb) > 0.08;
      if (fkArrow.visible) {
        fkArrow.position.set(0.56, (springBottom + springTop) * 0.5, 0.36);
        fkArrow.setDirection(new THREE.Vector3(0, fk >= 0 ? 1 : -1, 0));
        fkArrow.setLength(Math.min(1.1, 0.18 + Math.abs(fk) * 0.045), 0.15, 0.095);
      }
      if (fbArrow.visible) {
        fbArrow.position.set(-0.56, (springBottom + springTop) * 0.5, 0.36);
        fbArrow.setDirection(new THREE.Vector3(0, fb >= 0 ? 1 : -1, 0));
        fbArrow.setLength(Math.min(1.1, 0.18 + Math.abs(fb) * 0.09), 0.15, 0.095);
        fbArrow.setColor(
          p.b < 0 ? (isLight ? 0xdc2626 : 0xe5484d) : isLight ? 0x15803d : 0x4cc38a
        );
      }

      renderer.render(scene, camera);

      hudTimer += rawDt;
      if (hudTimer >= 0.075) {
        hudTimer = 0;
        setLiveHud({
          t: st.t,
          u: uWheel,
          y: st.y,
          v: st.v,
          fk,
          fb,
          peakY: st.peakY,
          energy: st.energy,
          clampedUnstable: st.clampedUnstable,
          trace: [...st.trace],
        });
      }
    };

    raf = requestAnimationFrame(animate);

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 640;
      camera.aspect = nw / height;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, height);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('wheel', onWheel);
      baseSpringGeo.dispose();
      controlArmGeo.dispose();
      roadGeo.dispose();
      roadLineGeo.dispose();
      renderer.dispose();
    };
  }, [simVersion, theme, plotPalette]);

  // ==================== TIME-DOMAIN OSCILLOSCOPE SVG PATHS ====================
  const scopePaths = useMemo(() => {
    const W = 380;
    const H = 148;
    const padL = 34;
    const padR = 12;
    const padT = 14;
    const padB = 22;
    const tr = liveHud.trace;
    if (tr.length < 2) {
      return { W, H, padL, padR, padT, padB, uPath: '', yPath: '' };
    }
    const tMax = Math.max(6, tr[tr.length - 1].t);
    const tMin = Math.max(0, tMax - 6);
    const mapX = (t: number) => padL + ((t - tMin) / Math.max(0.1, tMax - tMin)) * (W - padL - padR);
    const mapY = (val: number) => {
      const clamped = Math.max(-1.2, Math.min(1.2, val));
      return padT + ((1.2 - clamped) / 2.4) * (H - padT - padB);
    };
    const uPath = tr
      .filter((pt) => pt.t >= tMin)
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.t).toFixed(1)} ${mapY(pt.u).toFixed(1)}`)
      .join(' ');
    const yPath = tr
      .filter((pt) => pt.t >= tMin)
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.t).toFixed(1)} ${mapY(pt.y).toFixed(1)}`)
      .join(' ');
    return { W, H, padL, padR, padT, padB, uPath, yPath };
  }, [liveHud.trace]);

  // ==================== BODE PLOT SVG PATH + ASYMPTOTE + HOVER ====================
  const bodeSvg = useMemo(() => {
    const W = 380;
    const H = 148;
    const padL = 36;
    const padR = 12;
    const padT = 14;
    const padB = 22;
    const mapX = (lw: number) =>
      padL + ((lw - analysis.logMin) / (analysis.logMax - analysis.logMin)) * (W - padL - padR);
    const mapY = (db: number) => padT + ((25 - db) / 70) * (H - padT - padB);

    const path = analysis.bodePts
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.lw).toFixed(1)} ${mapY(pt.db).toFixed(1)}`)
      .join(' ');
    const asymPath = analysis.bodePts
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.lw).toFixed(1)} ${mapY(pt.asymDb).toFixed(1)}`)
      .join(' ');

    const opLw = Math.max(analysis.logMin, Math.min(analysis.logMax, Math.log10(params.omega)));
    const opX = mapX(opLw);
    const opY = mapY(Math.max(-45, Math.min(25, analysis.atOmega.db)));
    const wnX = mapX(Math.max(analysis.logMin, Math.min(analysis.logMax, Math.log10(analysis.wn))));
    return { W, H, padL, padR, padT, padB, mapX, mapY, path, asymPath, opX, opY, wnX };
  }, [analysis, params.omega]);

  const bodeHoverInfo = useMemo(() => {
    if (bodeHoverLogW === null) return null;
    const w = Math.pow(10, bodeHoverLogW);
    const res = analysis.evalH(w);
    return {
      w,
      db: res.db,
      phaseDeg: res.phaseDeg,
      x: bodeSvg.mapX(bodeHoverLogW),
      y: bodeSvg.mapY(Math.max(-45, Math.min(25, res.db))),
    };
  }, [bodeHoverLogW, analysis, bodeSvg]);

  // ==================== INTERACTIVE DRAGGABLE s-PLANE POLE MAP ====================
  const sPlane = useMemo(() => {
    const W = 380;
    const H = 164;
    const padL = 30;
    const padR = 14;
    const padT = 14;
    const padB = 22;
    const reMin = -9.5;
    const reMax = 2.0;
    const imMax = 8.5;
    const mapX = (re: number) => padL + ((re - reMin) / (reMax - reMin)) * (W - padL - padR);
    const mapY = (im: number) => padT + ((imMax - im) / (2 * imMax)) * (H - padT - padB);
    const invX = (px: number) => reMin + ((px - padL) / (W - padL - padR)) * (reMax - reMin);
    const invY = (py: number) => imMax - ((py - padT) / (H - padT - padB)) * (2 * imMax);
    const zeroX = mapX(0);
    const zeroY = mapY(0);
    return { W, H, padL, padR, padT, padB, reMin, reMax, imMax, mapX, mapY, invX, invY, zeroX, zeroY };
  }, []);

  const updatePolesFromPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * sPlane.W;
    const py = ((e.clientY - rect.top) / rect.height) * sPlane.H;
    const sigma = Math.max(-9.0, Math.min(0.6, sPlane.invX(px)));
    const wd = Math.max(0, Math.min(8.0, Math.abs(sPlane.invY(py))));

    const m = paramsRef.current.m;
    const nextB = Math.max(-1.2, Math.min(18.0, -2 * m * sigma));
    const nextK = Math.max(4.0, Math.min(64.0, m * (sigma * sigma + wd * wd)));

    setParams((prev) => ({
      ...prev,
      b: Math.round(nextB * 10) / 10,
      k: Math.round(nextK),
    }));
  };

  const statusColor =
    analysis.stability === 'unstable'
      ? 'text-[#e5484d]'
      : analysis.stability === 'marginal'
        ? 'text-[#e5a94c]'
        : 'text-[#4cc38a]';

  return (
    <div className="space-y-5">
      {/* Intro & Scenario Presets Bar */}
      <div className="surface-card rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <div className="text-[12px] font-mono text-[#e5a94c]">
              Satu kasus besar terpadu · Linked Multi-Domain (3D ↔ Waktu ↔ Bidang-s ↔ Bode)
            </div>
            <h2 className="text-[18px] font-medium tracking-[-0.015em] text-[#ededed]">
              Simulator 3D Suspensi Kendaraan Listrik (Quarter-Car)
            </h2>
            <p className="text-[13px] text-[#a1a1a6] leading-relaxed [text-wrap:pretty]">
              Ubah slider <span className="font-mono text-[#ededed]">m, k, b, ω</span> atau{' '}
              <span className="text-[#ededed] font-medium">seret langsung pole × di Peta Bidang-s</span>{' '}
              untuk mengamati kaitan fisik langsung antara lokasi pole, vektor gaya pegas/peredam 3D, respons waktu, dan Plot Bode.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setPlaying((p) => !p)}
              className="btn-secondary h-8 px-3 rounded-lg text-[12px] flex items-center gap-1.5 cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" strokeWidth={1.5} /> : <Play className="w-3.5 h-3.5" strokeWidth={1.5} />}
              <span>{playing ? 'Jeda' : 'Lanjut'}</span>
            </button>
            <button
              onClick={() => resetSimulation()}
              className="btn-secondary h-8 px-3 rounded-lg text-[12px] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Ulangi animasi</span>
            </button>
            <button
              onClick={() => applyPreset(SCENARIO_PRESETS[0])}
              className="btn-primary h-8 px-3 rounded-lg text-[12px] font-medium cursor-pointer"
            >
              Reset bentuk awal
            </button>
          </div>
        </div>

        {/* Scenario Presets */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.08]">
          {SCENARIO_PRESETS.map((pr) => (
            <button
              key={pr.id}
              onClick={() => applyPreset(pr)}
              className="px-3 py-1.5 rounded-lg bg-[#141415] border border-white/[0.08] hover:border-[#e5a94c]/50 text-left transition-colors cursor-pointer"
            >
              <div className="text-[12px] font-medium text-[#ededed]">{pr.label}</div>
              <div className="text-[11px] font-mono text-[#85858b]">{pr.caption}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Main 12-col Workbench */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left 7 cols: 3D Suspension Scene + Synchronized Plots */}
        <div className="xl:col-span-7 space-y-4">
          <div className="surface-card rounded-xl p-4 space-y-3">
            {/* 3D Viewport Toolbar: Status + Camera Presets + Force Vector Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <div className="flex items-center gap-2.5">
                <span className={`font-medium ${statusColor}`}>{analysis.regime}</span>
                <span className="text-[#85858b] font-mono tabular-nums">t = {liveHud.t.toFixed(1)} s</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => setShowForces((v) => !v)}
                  className={`h-7 px-2.5 rounded-md text-[11px] font-mono border transition-colors cursor-pointer ${
                    showForces
                      ? 'bg-[#e5a94c]/[0.12] border-[#e5a94c]/40 text-[#e5a94c]'
                      : 'bg-[#141415] border-white/[0.08] text-[#85858b] hover:text-[#ededed]'
                  }`}
                >
                  Vektor gaya 3D
                </button>
                <div className="flex items-center gap-0.5 p-0.5 rounded-md bg-[#141415] border border-white/[0.08]">
                  <Camera className="w-3 h-3 text-[#85858b] ml-1.5 mr-0.5" strokeWidth={1.5} />
                  {(
                    [
                      { id: 'iso', label: 'Isometrik' },
                      { id: 'side', label: 'Samping' },
                      { id: 'front', label: 'Depan' },
                    ] as const
                  ).map((c) => (
                    <button
                      key={c.id}
                      onClick={() => selectCameraPreset(c.id)}
                      className={`px-2 h-6 rounded text-[11px] cursor-pointer transition-colors ${
                        camPreset === c.id
                          ? 'bg-[#232325] text-[#ededed]'
                          : 'text-[#85858b] hover:text-[#ededed]'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              ref={mountRef}
              className="w-full h-[390px] rounded-lg overflow-hidden border border-white/[0.08] bg-[#111113] cursor-grab active:cursor-grabbing"
            />

            {/* Live Scalar & Force Telemetry Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <div className="rounded-lg bg-[#141415] border border-white/[0.06] px-2.5 py-2">
                <div className="text-[10.5px] text-[#85858b]">Jalan u(t)</div>
                <div className="font-mono text-[13px] text-[#ededed] tabular-nums">
                  {liveHud.u >= 0 ? '+' : ''}
                  {liveHud.u.toFixed(2)} m
                </div>
              </div>
              <div className="rounded-lg bg-[#141415] border border-white/[0.06] px-2.5 py-2">
                <div className="text-[10.5px] text-[#85858b]">Kabin y(t)</div>
                <div className="font-mono text-[13px] text-[#e5a94c] tabular-nums">
                  {liveHud.y >= 0 ? '+' : ''}
                  {liveHud.y.toFixed(2)} m
                </div>
              </div>
              <div className="rounded-lg bg-[#141415] border border-white/[0.06] px-2.5 py-2">
                <div className="text-[10.5px] text-[#85858b]">Gaya pegas Fk</div>
                <div className="font-mono text-[13px] text-[#e5a94c] tabular-nums">
                  {liveHud.fk >= 0 ? '+' : ''}
                  {liveHud.fk.toFixed(1)} N
                </div>
              </div>
              <div className="rounded-lg bg-[#141415] border border-white/[0.06] px-2.5 py-2">
                <div className="text-[10.5px] text-[#85858b]">Gaya damper Fb</div>
                <div className="font-mono text-[13px] text-[#4cc38a] tabular-nums">
                  {liveHud.fb >= 0 ? '+' : ''}
                  {liveHud.fb.toFixed(1)} N
                </div>
              </div>
              <div className="rounded-lg bg-[#141415] border border-white/[0.06] px-2.5 py-2 col-span-2 sm:col-span-1">
                <div className="text-[10.5px] text-[#85858b]">Gain ω={params.omega.toFixed(1)}</div>
                <div className="font-mono text-[13px] text-[#ededed] tabular-nums">
                  {analysis.atOmega.db >= 0 ? '+' : ''}
                  {analysis.atOmega.db.toFixed(1)} dB
                </div>
              </div>
            </div>
          </div>

          {/* Synchronized Time-Domain & Bode Plots */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Oscilloscope y(t) vs u(t) */}
            <div className="surface-card rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-[#ededed] font-medium">Domain waktu: y(t) vs jalan u(t)</span>
                <span className="font-mono text-[11px] text-[#85858b] tabular-nums">
                  ||y||∞ = {liveHud.peakY.toFixed(2)} m
                </span>
              </div>
              <div className="rounded-lg bg-[#111113] border border-white/[0.06] overflow-hidden">
                <svg viewBox={`0 0 ${scopePaths.W} ${scopePaths.H}`} className="w-full h-auto block">
                  {[-1, 0, 1].map((v) => {
                    const y =
                      scopePaths.padT +
                      ((1.2 - v) / 2.4) * (scopePaths.H - scopePaths.padT - scopePaths.padB);
                    return (
                      <g key={v}>
                        <line
                          x1={scopePaths.padL}
                          y1={y}
                          x2={scopePaths.W - scopePaths.padR}
                          y2={y}
                          stroke={v === 0 ? plotPalette.axisLine : plotPalette.gridLine}
                        />
                        <text
                          x={scopePaths.padL - 6}
                          y={y + 3}
                          textAnchor="end"
                          className="fill-[#85858b] text-[9px] font-mono"
                        >
                          {v}
                        </text>
                      </g>
                    );
                  })}
                  {scopePaths.uPath && (
                    <path
                      d={scopePaths.uPath}
                      fill="none"
                      stroke={plotPalette.textMuted}
                      strokeWidth={1.4}
                      strokeDasharray="3 3"
                    />
                  )}
                  {scopePaths.yPath && (
                    <path d={scopePaths.yPath} fill="none" stroke={plotPalette.accent} strokeWidth={2} />
                  )}
                </svg>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#85858b]">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-[2px]" style={{ backgroundColor: plotPalette.accent }} /> Kabin y(t)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-[1px] border-t border-dashed" style={{ borderColor: plotPalette.textMuted }} /> Jalan u(t)
                </span>
              </div>
            </div>

            {/* Live Bode Plot with Asymptotic Approximation & Interactive Hover Crosshair */}
            <div className="surface-card rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-[#ededed] font-medium">Plot Bode |H(jω)| dB</span>
                <span className="font-mono text-[11px] text-[#e5a94c] tabular-nums">
                  {bodeHoverInfo
                    ? `ω=${bodeHoverInfo.w.toFixed(1)} · ${bodeHoverInfo.db >= 0 ? '+' : ''}${bodeHoverInfo.db.toFixed(1)} dB`
                    : `ωn = ${analysis.wn.toFixed(2)} rad/s`}
                </span>
              </div>
              <div className="rounded-lg bg-[#111113] border border-white/[0.06] overflow-hidden">
                <svg
                  viewBox={`0 0 ${bodeSvg.W} ${bodeSvg.H}`}
                  className="w-full h-auto block cursor-crosshair select-none"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const relX = ((e.clientX - rect.left) / rect.width) * bodeSvg.W;
                    const plotW = bodeSvg.W - bodeSvg.padL - bodeSvg.padR;
                    const frac = Math.max(0, Math.min(1, (relX - bodeSvg.padL) / plotW));
                    setBodeHoverLogW(analysis.logMin + frac * (analysis.logMax - analysis.logMin));
                  }}
                  onMouseLeave={() => setBodeHoverLogW(null)}
                >
                  {[20, 0, -20, -40].map((db) => {
                    const y = bodeSvg.mapY(db);
                    return (
                      <g key={db}>
                        <line
                          x1={bodeSvg.padL}
                          y1={y}
                          x2={bodeSvg.W - bodeSvg.padR}
                          y2={y}
                          stroke={db === 0 ? plotPalette.axisLine : plotPalette.gridLine}
                        />
                        <text
                          x={bodeSvg.padL - 6}
                          y={y + 3}
                          textAnchor="end"
                          className="fill-[#85858b] text-[9px] font-mono"
                        >
                          {db}
                        </text>
                      </g>
                    );
                  })}
                  {/* -3.01 dB reference line */}
                  <line
                    x1={bodeSvg.padL}
                    y1={bodeSvg.mapY(-3.01)}
                    x2={bodeSvg.W - bodeSvg.padR}
                    y2={bodeSvg.mapY(-3.01)}
                    stroke={plotPalette.accentSoft}
                    strokeDasharray="2 3"
                  />
                  {/* Natural frequency vertical marker */}
                  <line
                    x1={bodeSvg.wnX}
                    y1={bodeSvg.padT}
                    x2={bodeSvg.wnX}
                    y2={bodeSvg.H - bodeSvg.padB}
                    stroke={plotPalette.positive}
                    strokeOpacity={0.4}
                    strokeDasharray="3 3"
                  />
                  {[1, 5, 10, 20].map((w) => (
                    <text
                      key={w}
                      x={bodeSvg.mapX(Math.log10(w))}
                      y={bodeSvg.H - 6}
                      textAnchor="middle"
                      className="fill-[#85858b] text-[9px] font-mono"
                    >
                      {w}
                    </text>
                  ))}
                  {/* Straight-line asymptotic overlay (-40 dB/dec) */}
                  <path
                    d={bodeSvg.asymPath}
                    fill="none"
                    stroke={plotPalette.textMuted}
                    strokeOpacity={0.65}
                    strokeWidth={1.2}
                    strokeDasharray="5 4"
                  />
                  {/* Exact magnitude curve */}
                  <path d={bodeSvg.path} fill="none" stroke={plotPalette.accent} strokeWidth={2} />
                  {/* Operating frequency marker */}
                  <circle
                    cx={bodeSvg.opX}
                    cy={bodeSvg.opY}
                    r={4.2}
                    fill={plotPalette.textPrimary}
                    stroke={plotPalette.canvasBgCss}
                    strokeWidth={1.8}
                  />
                  {/* Hover crosshair */}
                  {bodeHoverInfo && (
                    <g pointerEvents="none">
                      <line
                        x1={bodeHoverInfo.x}
                        y1={bodeSvg.padT}
                        x2={bodeHoverInfo.x}
                        y2={bodeSvg.H - bodeSvg.padB}
                        stroke={plotPalette.axisLine}
                        strokeDasharray="2 2"
                      />
                      <circle
                        cx={bodeHoverInfo.x}
                        cy={bodeHoverInfo.y}
                        r={3.5}
                        fill={plotPalette.accent}
                        stroke={plotPalette.canvasBgCss}
                        strokeWidth={1.5}
                      />
                    </g>
                  )}
                </svg>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#85858b] tabular-nums">
                <span>Penanda titik: ω jalan = {params.omega.toFixed(1)} rad/s</span>
                <span>
                  ∠H = {(bodeHoverInfo ? bodeHoverInfo.phaseDeg : analysis.atOmega.phaseDeg).toFixed(0)}°
                </span>
              </div>
            </div>
          </div>

          {/* 3rd Synchronized Linked-Domain Panel: Draggable Interactive s-Plane Pole Map */}
          <div className="surface-card rounded-xl p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <div>
                <span className="text-[#ededed] font-medium">Peta pole bidang-s interaktif</span>
                <span className="text-[#85858b] ml-2 text-[11.5px]">
                  Seret tanda × untuk mengatur b dan k langsung dari domain Laplace
                </span>
              </div>
              <span className={`font-mono text-[11.5px] tabular-nums ${statusColor}`}>
                λ₁,₂ ={' '}
                {analysis.p1.im !== 0
                  ? `${analysis.p1.re.toFixed(2)} ± j${Math.abs(analysis.p1.im).toFixed(2)}`
                  : `${analysis.p1.re.toFixed(2)}, ${analysis.p2.re.toFixed(2)}`}
              </span>
            </div>

            <div className="rounded-lg bg-[#111113] border border-white/[0.06] overflow-hidden">
              <svg
                viewBox={`0 0 ${sPlane.W} ${sPlane.H}`}
                className={`w-full h-auto block select-none touch-none ${
                  draggingPole ? 'cursor-grabbing' : 'cursor-grab'
                }`}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDraggingPole(true);
                  updatePolesFromPointer(e);
                }}
                onPointerMove={(e) => {
                  if (!draggingPole) return;
                  updatePolesFromPointer(e);
                }}
                onPointerUp={(e) => {
                  if (draggingPole) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                    setDraggingPole(false);
                  }
                }}
              >
                {/* LHP Stable Zone (subtle green tint) & RHP Unstable Zone (subtle crimson tint) */}
                <rect
                  x={sPlane.padL}
                  y={sPlane.padT}
                  width={Math.max(0, sPlane.zeroX - sPlane.padL)}
                  height={sPlane.H - sPlane.padT - sPlane.padB}
                  fill={plotPalette.positive}
                  fillOpacity={0.05}
                />
                <rect
                  x={sPlane.zeroX}
                  y={sPlane.padT}
                  width={Math.max(0, sPlane.W - sPlane.padR - sPlane.zeroX)}
                  height={sPlane.H - sPlane.padT - sPlane.padB}
                  fill={plotPalette.negative}
                  fillOpacity={0.08}
                />

                {/* Grid & Butterworth 45-degree damping rays (ζ = 0.707) */}
                {[-8, -6, -4, -2, 0, 1].map((re) => (
                  <g key={`re-${re}`}>
                    <line
                      x1={sPlane.mapX(re)}
                      y1={sPlane.padT}
                      x2={sPlane.mapX(re)}
                      y2={sPlane.H - sPlane.padB}
                      stroke={re === 0 ? plotPalette.axisLine : plotPalette.gridLine}
                      strokeWidth={re === 0 ? 1.4 : 0.8}
                    />
                    <text
                      x={sPlane.mapX(re)}
                      y={sPlane.H - 6}
                      textAnchor="middle"
                      className="fill-[#85858b] text-[9px] font-mono"
                    >
                      {re}
                    </text>
                  </g>
                ))}

                {/* Real axis (jω = 0) */}
                <line
                  x1={sPlane.padL}
                  y1={sPlane.zeroY}
                  x2={sPlane.W - sPlane.padR}
                  y2={sPlane.zeroY}
                  stroke={plotPalette.axisLine}
                  strokeWidth={1.1}
                />

                {/* Butterworth ζ=0.707 diagonal rays */}
                <line
                  x1={sPlane.zeroX}
                  y1={sPlane.zeroY}
                  x2={sPlane.mapX(-7.5)}
                  y2={sPlane.mapY(7.5)}
                  stroke={plotPalette.accentSoft}
                  strokeDasharray="3 4"
                  strokeWidth={1}
                />
                <line
                  x1={sPlane.zeroX}
                  y1={sPlane.zeroY}
                  x2={sPlane.mapX(-7.5)}
                  y2={sPlane.mapY(-7.5)}
                  stroke={plotPalette.accentSoft}
                  strokeDasharray="3 4"
                  strokeWidth={1}
                />

                {/* Zone captions */}
                <text x={sPlane.padL + 6} y={sPlane.padT + 12} className="fill-[#85858b] text-[9px] font-mono">
                  LHP Stabil (σ &lt; 0) · garis miring ζ=0.707
                </text>
                <text
                  x={sPlane.W - sPlane.padR - 4}
                  y={sPlane.padT + 12}
                  textAnchor="end"
                  fill={plotPalette.negative}
                  className="text-[9px] font-mono"
                >
                  RHP
                </text>

                {/* Live draggable poles p1 & p2 */}
                {[analysis.p1, analysis.p2].map((pole, idx) => {
                  const cx = Math.max(sPlane.padL + 4, Math.min(sPlane.W - sPlane.padR - 4, sPlane.mapX(pole.re)));
                  const cy = Math.max(sPlane.padT + 4, Math.min(sPlane.H - sPlane.padB - 4, sPlane.mapY(pole.im)));
                  const col =
                    analysis.stability === 'unstable'
                      ? plotPalette.negative
                      : analysis.stability === 'marginal'
                        ? plotPalette.accent
                        : plotPalette.accent;
                  return (
                    <g key={idx}>
                      <circle cx={cx} cy={cy} r={9} fill={col} fillOpacity={0.14} />
                      <line x1={cx - 4.5} y1={cy - 4.5} x2={cx + 4.5} y2={cy + 4.5} stroke={col} strokeWidth={2.2} strokeLinecap="round" />
                      <line x1={cx + 4.5} y1={cy - 4.5} x2={cx - 4.5} y2={cy + 4.5} stroke={col} strokeWidth={2.2} strokeLinecap="round" />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Variable Sliders + Live Mathematical Identity */}
        <div className="xl:col-span-5 space-y-4">
          {/* Interactive Controls */}
          <div className="surface-card rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-medium text-[#ededed]">Atur variabel sistem</h3>
              <span className="text-[11px] font-mono text-[#85858b]">Bentuk awal tercantum</span>
            </div>

            {/* Road Input Mode */}
            <div className="space-y-1.5">
              <div className="text-[12px] text-[#a1a1a6]">Bentuk sinyal jalan u(t)</div>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'step', label: 'Polisi tidur (Step)' },
                  { id: 'sine', label: 'Jalan sinus (ω)' },
                  { id: 'impulse', label: 'Kejutan lubang (Impuls)' },
                  { id: 'free', label: 'Respon bebas y(0)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => updateParam('roadMode', opt.id as RoadInputMode)}
                    className={`h-8 px-2.5 rounded-lg text-[12px] border text-left transition-colors cursor-pointer ${
                      params.roadMode === opt.id
                        ? 'bg-[#e5a94c]/[0.12] border-[#e5a94c]/40 text-[#e5a94c]'
                        : 'bg-[#141415] border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-3.5 pt-1">
              <div className="space-y-1">
                <div className="flex items-baseline justify-between text-[12px]">
                  <label htmlFor="veh-m" className="text-[#ededed]">
                    Massa bodi <span className="font-mono text-[#e5a94c]">m</span>
                  </label>
                  <span className="font-mono tabular-nums text-[#ededed]">
                    {params.m.toFixed(1)} kg <span className="text-[#85858b]">(awal: 1.0)</span>
                  </span>
                </div>
                <input
                  id="veh-m"
                  type="range"
                  min={0.5}
                  max={4.0}
                  step={0.1}
                  value={params.m}
                  onChange={(e) => updateParam('m', parseFloat(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline justify-between text-[12px]">
                  <label htmlFor="veh-k" className="text-[#ededed]">
                    Kekakuan pegas <span className="font-mono text-[#e5a94c]">k</span>
                  </label>
                  <span className="font-mono tabular-nums text-[#ededed]">
                    {params.k.toFixed(0)} N/m <span className="text-[#85858b]">(awal: 25)</span>
                  </span>
                </div>
                <input
                  id="veh-k"
                  type="range"
                  min={4}
                  max={64}
                  step={1}
                  value={params.k}
                  onChange={(e) => updateParam('k', parseFloat(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline justify-between text-[12px]">
                  <label htmlFor="veh-b" className="text-[#ededed]">
                    Redaman damper <span className="font-mono text-[#e5a94c]">b</span>
                  </label>
                  <span className="font-mono tabular-nums text-[#ededed]">
                    {params.b.toFixed(2)} N·s/m <span className="text-[#85858b]">(awal: 2.0)</span>
                  </span>
                </div>
                <input
                  id="veh-b"
                  type="range"
                  min={-1.2}
                  max={18}
                  step={0.1}
                  value={params.b}
                  onChange={(e) => updateParam('b', parseFloat(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline justify-between text-[12px]">
                  <label htmlFor="veh-w" className="text-[#ededed]">
                    Frekuensi jalan <span className="font-mono text-[#e5a94c]">ω</span>
                  </label>
                  <span className="font-mono tabular-nums text-[#ededed]">
                    {params.omega.toFixed(1)} rad/s <span className="text-[#85858b]">(awal: 3.0)</span>
                  </span>
                </div>
                <input
                  id="veh-w"
                  type="range"
                  min={0.5}
                  max={16}
                  step={0.1}
                  value={params.omega}
                  onChange={(e) => updateParam('omega', parseFloat(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>

              {params.roadMode === 'free' ? (
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between text-[12px]">
                    <label htmlFor="veh-y0" className="text-[#ededed]">
                      Simpangan awal <span className="font-mono text-[#e5a94c]">y(0)</span>
                    </label>
                    <span className="font-mono tabular-nums text-[#ededed]">
                      {params.y0.toFixed(2)} m <span className="text-[#85858b]">(awal: 0.60)</span>
                    </span>
                  </div>
                  <input
                    id="veh-y0"
                    type="range"
                    min={-0.9}
                    max={0.9}
                    step={0.05}
                    value={params.y0}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      const next = { ...params, y0: val };
                      setParams(next);
                      paramsRef.current = next;
                      resetSimulation(next);
                    }}
                    className="w-full cursor-pointer"
                  />
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between text-[12px]">
                    <label htmlFor="veh-amp" className="text-[#ededed]">
                      Tinggi gundukan <span className="font-mono text-[#e5a94c]">Au</span>
                    </label>
                    <span className="font-mono tabular-nums text-[#ededed]">
                      {params.amp.toFixed(2)} m <span className="text-[#85858b]">(awal: 0.45)</span>
                    </span>
                  </div>
                  <input
                    id="veh-amp"
                    type="range"
                    min={0.1}
                    max={0.75}
                    step={0.05}
                    value={params.amp}
                    onChange={(e) => updateParam('amp', parseFloat(e.target.value))}
                    className="w-full cursor-pointer"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Live Substituted Linear Systems Equations */}
          <div className="surface-card rounded-xl p-5 space-y-3">
            <div className="text-[13px] font-medium text-[#ededed]">
              Model matematis aktif (tersinkronisasi)
            </div>
            <div className="space-y-2 text-[12px]">
              <div className="rounded-lg bg-[#141415] border border-white/[0.06] p-3">
                <div className="text-[11px] text-[#85858b] mb-1">ODE &amp; Fungsi Alih Laplace</div>
                <MathTex
                  tex={`H(s) = \\frac{${(params.k / params.m).toFixed(1)}}{s^2 ${params.b >= 0 ? '+' : '-'} ${Math.abs(params.b / params.m).toFixed(2)}s + ${(params.k / params.m).toFixed(1)}}`}
                  block
                  className="my-0!"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono text-[11.5px]">
                <div className="rounded-lg bg-[#141415] border border-white/[0.06] p-2.5">
                  <div className="text-[#85858b] text-[10.5px]">Eigenvalue / Pole (λ₁,₂)</div>
                  <div className={`mt-0.5 tabular-nums ${statusColor}`}>
                    {analysis.p1.im !== 0
                      ? `${analysis.p1.re.toFixed(2)} ± j${Math.abs(analysis.p1.im).toFixed(2)}`
                      : `${analysis.p1.re.toFixed(2)}, ${analysis.p2.re.toFixed(2)}`}
                  </div>
                </div>
                <div className="rounded-lg bg-[#141415] border border-white/[0.06] p-2.5">
                  <div className="text-[#85858b] text-[10.5px]">Redaman ζ &amp; Faktor Q</div>
                  <div className="mt-0.5 text-[#ededed] tabular-nums">
                    ζ = {analysis.zeta.toFixed(2)} · Q ={' '}
                    {Number.isFinite(analysis.qFactor) ? analysis.qFactor.toFixed(2) : '∞'}
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-[#141415] border border-white/[0.06] p-3">
                <div className="text-[11px] text-[#85858b] mb-1">Matriks State-Space A</div>
                <MathTex
                  tex={`A = \\begin{bmatrix} 0 & 1 \\\\ ${(-params.k / params.m).toFixed(1)} & ${(-params.b / params.m).toFixed(2)} \\end{bmatrix}, \\quad B = \\begin{bmatrix} 0 \\\\ ${(params.k / params.m).toFixed(1)} \\end{bmatrix}`}
                  block
                  className="my-0!"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Variable Reference Table */}
      <div className="surface-card rounded-xl p-5 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[14.5px] font-medium text-[#ededed]">
            Peta variabel kasus besar: bentuk awal &amp; efek rekayasa
          </h3>
          <span className="text-[12px] text-[#85858b]">
            Memetakan satu sistem fisik yang sama dari Slide 1 hingga Plot Bode
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead>
              <tr className="border-b border-white/[0.08] text-[#85858b]">
                <th className="py-2 pr-3 font-medium">Simbol</th>
                <th className="py-2 pr-3 font-medium">Nama &amp; Arti</th>
                <th className="py-2 pr-3 font-medium">Bentuk awal</th>
                <th className="py-2 pr-3 font-medium">Efek saat diubah pada kendaraan 3D</th>
                <th className="py-2 font-medium">Bab terkait</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-[#a1a1a6]">
              {[
                {
                  sym: 'm',
                  name: 'Massa bodi mobil',
                  init: '1.0 kg',
                  effect: 'Memperbesar m menurunkan frekuensi alami ωn = √(k/m) sehingga ayunan kabin lebih lambat.',
                  mod: 'Modul 02–05',
                },
                {
                  sym: 'k',
                  name: 'Kekakuan pegas koil',
                  init: '25 N/m',
                  effect: 'Memperbesar k membuat suspensi lebih keras dan menaikkan frekuensi resonansi ωn.',
                  mod: 'Modul 03–08',
                },
                {
                  sym: 'b',
                  name: 'Redaman shock absorber',
                  init: '2.0 N·s/m',
                  effect: 'Menggeser pole σ = −b/(2m): b=10 tenang optimal, b=0 memantul selamanya, b<0 tak stabil (RHP).',
                  mod: 'Modul 03, 06, 08',
                },
                {
                  sym: 'u(t),\\; \\omega',
                  name: 'Kontur & frekuensi jalan',
                  init: 'Au = 0.45 m, ω = 3.0 rad/s',
                  effect: 'Jika ω mendekati ωn (5 rad/s), terjadi resonansi hebat; jika ω ≫ ωn, kabin tetap tenang (LPF).',
                  mod: 'Modul 01, 07, 08',
                },
                {
                  sym: 'y(0)',
                  name: 'Simpangan awal kabin',
                  init: '0.0 m (0.6 m di mode bebas)',
                  effect: 'Menghidupkan respons homogen eᴬᵗx(0) tanpa memerlukan dorongan jalan luar.',
                  mod: 'Modul 04–05',
                },
              ].map((row) => (
                <tr key={row.sym} className="align-top">
                  <td className="py-2.5 pr-3 font-mono text-[#e5a94c] whitespace-nowrap">
                    <MathTex tex={row.sym} />
                  </td>
                  <td className="py-2.5 pr-3 text-[#ededed] whitespace-nowrap">{row.name}</td>
                  <td className="py-2.5 pr-3 font-mono text-[#ededed] whitespace-nowrap">{row.init}</td>
                  <td className="py-2.5 pr-3 leading-relaxed">{row.effect}</td>
                  <td className="py-2.5 font-mono text-[11.5px] text-[#85858b] whitespace-nowrap">
                    {row.mod}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
