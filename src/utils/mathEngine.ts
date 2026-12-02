export interface Complex {
  re: number;
  im: number;
}

export const cAdd = (a: Complex, b: Complex): Complex => ({ re: a.re + b.re, im: a.im + b.im });
export const cSub = (a: Complex, b: Complex): Complex => ({ re: a.re - b.re, im: a.im - b.im });
export const cMul = (a: Complex, b: Complex): Complex => ({
  re: a.re * b.re - a.im * b.im,
  im: a.re * b.im + a.im * b.re,
});
export const cDiv = (a: Complex, b: Complex): Complex => {
  const denom = b.re * b.re + b.im * b.im;
  if (denom < 1e-18) return { re: 1e9, im: 0 };
  return {
    re: (a.re * b.re + a.im * b.im) / denom,
    im: (a.im * b.re - a.re * b.im) / denom,
  };
};
export const cAbs = (a: Complex): number => Math.hypot(a.re, a.im);
export const cArgDeg = (a: Complex): number => (Math.atan2(a.im, a.re) * 180) / Math.PI;

/**
 * Evaluate polynomial with descending powers: coeffs[0]*s^n + ... + coeffs[n]
 */
export function evalPoly(coeffs: number[], s: Complex): Complex {
  let acc: Complex = { re: 0, im: 0 };
  for (let i = 0; i < coeffs.length; i++) {
    acc = cAdd(cMul(acc, s), { re: coeffs[i], im: 0 });
  }
  return acc;
}

/**
 * Evaluate rational transfer function H(s) = K * prod(s - z_i) / prod(s - p_i)
 * Computes exact complex value, magnitude, dB, and continuous unwrapped Bode phase (degrees).
 */
export interface PoleZeroSystem {
  gain: number;
  zeros: Complex[];
  poles: Complex[];
}

export function evalPoleZero(sys: PoleZeroSystem, s: Complex): Complex {
  let num: Complex = { re: sys.gain, im: 0 };
  for (const z of sys.zeros) {
    num = cMul(num, cSub(s, z));
  }
  let den: Complex = { re: 1, im: 0 };
  for (const p of sys.poles) {
    den = cMul(den, cSub(s, p));
  }
  return cDiv(num, den);
}

/**
 * Computes exact unwrapped Bode phase at s = j*w by summing factor angles individually.
 * Avoids 360-deg wrapping jumps on Bode phase plots.
 */
export function evalBodePoint(
  sys: PoleZeroSystem,
  omega: number
): { mag: number; db: number; phaseDeg: number } {
  const s: Complex = { re: 0, im: omega };
  const val = evalPoleZero(sys, s);
  const mag = cAbs(val);
  const db = mag > 1e-12 ? 20 * Math.log10(mag) : -120;

  let phaseDeg = sys.gain < 0 ? 180 : 0;
  for (const z of sys.zeros) {
    const diff = cSub(s, z);
    phaseDeg += cArgDeg(diff);
  }
  for (const p of sys.poles) {
    const diff = cSub(s, p);
    phaseDeg -= cArgDeg(diff);
  }
  return { mag, db, phaseDeg };
}

/**
 * Durand-Kerner complex polynomial root finder.
 * coeffs: descending powers [a_n, ..., a_0].
 */
export function findPolynomialRoots(rawCoeffs: number[]): Complex[] {
  // Trim leading zeros
  let start = 0;
  while (start < rawCoeffs.length - 1 && Math.abs(rawCoeffs[start]) < 1e-12) start++;
  const coeffs = rawCoeffs.slice(start);
  const n = coeffs.length - 1;
  if (n <= 0) return [];
  const lead = coeffs[0];
  const monic = coeffs.map((c) => c / lead);

  if (n === 1) {
    return [{ re: -monic[1], im: 0 }];
  }
  if (n === 2) {
    const b = monic[1];
    const c = monic[2];
    const disc = b * b - 4 * c;
    if (disc >= 0) {
      const sq = Math.sqrt(disc);
      return [
        { re: (-b + sq) / 2, im: 0 },
        { re: (-b - sq) / 2, im: 0 },
      ];
    }
    const sq = Math.sqrt(-disc);
    return [
      { re: -b / 2, im: sq / 2 },
      { re: -b / 2, im: -sq / 2 },
    ];
  }

  // Cauchy bound radius for initial circle guesses
  const maxCoeff = Math.max(...monic.slice(1).map(Math.abs), 1);
  const radius = 1 + Math.min(maxCoeff, 5);
  const roots: Complex[] = [];
  for (let k = 0; k < n; k++) {
    const angle = (2 * Math.PI * k) / n + 0.37;
    roots.push({ re: radius * Math.cos(angle), im: radius * Math.sin(angle) });
  }

  for (let iter = 0; iter < 150; iter++) {
    let maxStep = 0;
    for (let i = 0; i < n; i++) {
      const pVal = evalPoly(monic, roots[i]);
      let denom: Complex = { re: 1, im: 0 };
      for (let j = 0; j < n; j++) {
        if (i !== j) {
          denom = cMul(denom, cSub(roots[i], roots[j]));
        }
      }
      const delta = cDiv(pVal, denom);
      roots[i] = cSub(roots[i], delta);
      maxStep = Math.max(maxStep, cAbs(delta));
    }
    if (maxStep < 1e-10) break;
  }

  // Clean tiny imaginary noise
  return roots.map((r) => ({
    re: Math.abs(r.re) < 1e-7 ? 0 : r.re,
    im: Math.abs(r.im) < 1e-6 ? 0 : r.im,
  }));
}

/**
 * Routh-Hurwitz Table Builder with Zero-Row Auxiliary Polynomial A(s) and epsilon handling.
 */
export interface RouthRow {
  power: number;
  values: number[];
  note?: string;
  isZeroRow?: boolean;
  isEpsilonRow?: boolean;
}

export interface RouthAnalysis {
  normalizedCoeffs: number[];
  necessaryPassed: boolean;
  necessaryReason: string;
  rows: RouthRow[];
  firstColumn: number[];
  signChanges: number;
  hasZeroRow: boolean;
  auxiliaryPolyText?: string;
  auxiliaryRoots?: Complex[];
  roots: Complex[];
  stability: 'Asimtotik Stabil' | 'Stabil Marjinal' | 'Tidak Stabil';
  summary: string;
}

export function computeRouthHurwitz(rawCoeffs: number[]): RouthAnalysis {
  let start = 0;
  while (start < rawCoeffs.length - 1 && Math.abs(rawCoeffs[start]) < 1e-12) start++;
  let coeffs = rawCoeffs.slice(start);
  const n = coeffs.length - 1;
  if (n < 1) {
    return {
      normalizedCoeffs: coeffs,
      necessaryPassed: false,
      necessaryReason: 'Polinomial harus berderajat minimal 1.',
      rows: [],
      firstColumn: [],
      signChanges: 0,
      hasZeroRow: false,
      roots: [],
      stability: 'Tidak Stabil',
      summary: 'Masukkan koefisien polinomial yang valid.',
    };
  }
  // Ensure leading coefficient positive for standard Routh convention
  if (coeffs[0] < 0) {
    coeffs = coeffs.map((c) => -c);
  }

  const allPositive = coeffs.every((c) => c > 1e-12);
  const necessaryPassed = allPositive;
  const necessaryReason = allPositive
    ? 'Semua koefisien lengkap dan bertanda positif (Syarat Perlu terpenuhi — lanjut uji Larik Routh).'
    : 'Ada koefisien bernilai nol atau negatif (Syarat Perlu GAGAL — sistem tidak mungkin stabil asimtotik).';

  const cols = Math.ceil((n + 1) / 2);
  const row0: number[] = [];
  const row1: number[] = [];
  for (let i = 0; i < cols; i++) {
    row0.push(coeffs[2 * i] ?? 0);
    row1.push(coeffs[2 * i + 1] ?? 0);
  }

  const rows: RouthRow[] = [
    { power: n, values: row0 },
    { power: n - 1, values: row1 },
  ];

  let hasZeroRow = false;
  let auxiliaryPolyText: string | undefined;
  let auxiliaryRoots: Complex[] | undefined;

  for (let r = 2; r <= n; r++) {
    const power = n - r;
    const prev2 = rows[r - 2].values;
    const prev1 = rows[r - 1].values;
    const pivot = prev1[0];

    const vals: number[] = [];
    const safePivot = Math.abs(pivot) < 1e-10 ? 1e-6 : pivot;
    for (let c = 0; c < cols; c++) {
      const a = prev1[0];
      const b = prev2[c + 1] ?? 0;
      const d = prev2[0];
      const e = prev1[c + 1] ?? 0;
      const num = a * b - d * e;
      const val = Math.abs(pivot) < 1e-10 ? (1e-6 * b - d * e) / 1e-6 : num / safePivot;
      vals.push(Math.abs(val) < 1e-10 ? 0 : val);
    }

    const isAllZero = vals.every((v) => Math.abs(v) < 1e-9);
    if (isAllZero) {
      hasZeroRow = true;
      // Auxiliary polynomial from previous row (power + 1)
      const auxPow = power + 1;
      const auxTerms: string[] = [];
      const auxFullCoeffs = new Array(auxPow + 1).fill(0);
      const derivVals: number[] = new Array(cols).fill(0);

      for (let c = 0; c < cols; c++) {
        const p = auxPow - 2 * c;
        if (p >= 0 && Math.abs(prev1[c]) > 1e-10) {
          auxFullCoeffs[auxPow - p] = prev1[c];
          const coefStr = Number(prev1[c].toFixed(3));
          auxTerms.push(p === 0 ? `${coefStr}` : p === 1 ? `${coefStr}s` : `${coefStr}s^${p}`);
          if (p > 0) {
            derivVals[c] = prev1[c] * p;
          }
        }
      }
      auxiliaryPolyText = `A(s) = ${auxTerms.join(' + ').replace(/\+ -/g, '- ')} = 0`;
      auxiliaryRoots = findPolynomialRoots(auxFullCoeffs);

      const prettyAux = auxiliaryPolyText
        .replace(/\^2/g, '²')
        .replace(/\^3/g, '³')
        .replace(/\^4/g, '⁴')
        .replace(/\^5/g, '⁵')
        .replace(/\^6/g, '⁶');
      rows.push({
        power,
        values: derivVals,
        isZeroRow: true,
        note: `Baris nol! Diganti koefisien dA/ds dari ${prettyAux}`,
      });
    } else if (Math.abs(vals[0]) < 1e-9) {
      const epsVals = [...vals];
      epsVals[0] = 1e-5;
      rows.push({
        power,
        values: epsVals,
        isEpsilonRow: true,
        note: 'Elemen pertama = 0 (bukan seluruh baris): didekati ε → 0⁺',
      });
    } else {
      rows.push({ power, values: vals });
    }
  }

  const firstColumn = rows.map((row) => row.values[0]);
  let signChanges = 0;
  let lastSign = Math.sign(firstColumn[0] || 1);
  for (let i = 1; i < firstColumn.length; i++) {
    const s = Math.sign(firstColumn[i]);
    if (s !== 0 && s !== lastSign) {
      signChanges++;
      lastSign = s;
    }
  }

  const roots = findPolynomialRoots(coeffs);
  const rhpRoots = roots.filter((r) => r.re > 1e-4);
  const jwRoots = roots.filter((r) => Math.abs(r.re) <= 1e-4);

  // Check repeated jw roots
  let repeatedJw = false;
  for (let i = 0; i < jwRoots.length; i++) {
    for (let j = i + 1; j < jwRoots.length; j++) {
      if (Math.hypot(jwRoots[i].re - jwRoots[j].re, jwRoots[i].im - jwRoots[j].im) < 1e-2) {
        repeatedJw = true;
      }
    }
  }

  let stability: 'Asimtotik Stabil' | 'Stabil Marjinal' | 'Tidak Stabil';
  let summary: string;

  if (rhpRoots.length > 0 || signChanges > 0) {
    stability = 'Tidak Stabil';
    summary = `Terdapat ${signChanges} perubahan tanda pada kolom pertama (${rhpRoots.length} pole berada di Right-Half Plane, σ > 0). Sistem TIDAK STABIL.`;
  } else if (repeatedJw) {
    stability = 'Tidak Stabil';
    summary =
      'Terdapat pole berulang pada sumbu imajiner (menghasilkan suku ramp t yang tumbuh tak terbatas). Sistem TIDAK STABIL.';
  } else if (jwRoots.length > 0 || hasZeroRow) {
    stability = 'Stabil Marjinal';
    summary = `0 perubahan tanda (0 pole di RHP), namun terdapat ${jwRoots.length} pole sederhana pada sumbu imajiner (σ = 0). Sistem STABIL MARJINAL.`;
  } else {
    stability = 'Asimtotik Stabil';
    summary =
      'Seluruh elemen kolom pertama positif (0 perubahan tanda) dan semua pole berada di Left-Half Plane (σ < 0). Sistem STABIL ASIMTOTIK.';
  }

  return {
    normalizedCoeffs: coeffs,
    necessaryPassed,
    necessaryReason,
    rows,
    firstColumn,
    signChanges,
    hasZeroRow,
    auxiliaryPolyText,
    auxiliaryRoots,
    roots,
    stability,
    summary,
  };
}

/**
 * Exact 2x2 Matrix Eigenvalue, Eigenvector & Diagonalization Analysis
 */
export interface Eigen2x2Result {
  trace: number;
  det: number;
  disc: number;
  isComplex: boolean;
  isRepeated: boolean;
  lambda1: Complex;
  lambda2: Complex;
  v1?: [number, number];
  v2?: [number, number];
  pMatrix?: [[number, number], [number, number]];
  pInv?: [[number, number], [number, number]];
  stability: 'Asimtotik Stabil' | 'Stabil Marjinal' | 'Tidak Stabil';
  dampingType: string;
}

export function analyzeMatrix2x2(a: number, b: number, c: number, d: number): Eigen2x2Result {
  const trace = a + d;
  const det = a * d - b * c;
  const disc = trace * trace - 4 * det;
  const isComplex = disc < -1e-9;
  const isRepeated = Math.abs(disc) <= 1e-9;

  let lambda1: Complex;
  let lambda2: Complex;
  let v1: [number, number] | undefined;
  let v2: [number, number] | undefined;
  let pMatrix: [[number, number], [number, number]] | undefined;
  let pInv: [[number, number], [number, number]] | undefined;

  if (isComplex) {
    const re = trace / 2;
    const im = Math.sqrt(-disc) / 2;
    lambda1 = { re, im };
    lambda2 = { re, im: -im };
  } else {
    const sq = Math.sqrt(Math.max(0, disc));
    lambda1 = { re: (trace + sq) / 2, im: 0 };
    lambda2 = { re: (trace - sq) / 2, im: 0 };

    const getRealEigvec = (lam: number): [number, number] => {
      const m11 = a - lam;
      const m12 = b;
      const m21 = c;
      const m22 = d - lam;
      if (Math.hypot(m11, m12) > 1e-7) {
        const vx = -m12;
        const vy = m11;
        const nrm = Math.hypot(vx, vy) || 1;
        // Nice scaling if possible
        if (Math.abs(vx) > 1e-5) {
          return [1, Number((vy / vx).toFixed(4))];
        }
        return [Number((vx / nrm).toFixed(4)), Number((vy / nrm).toFixed(4))];
      }
      if (Math.hypot(m21, m22) > 1e-7) {
        const vx = -m22;
        const vy = m21;
        if (Math.abs(vx) > 1e-5) {
          return [1, Number((vy / vx).toFixed(4))];
        }
        const nrm = Math.hypot(vx, vy) || 1;
        return [Number((vx / nrm).toFixed(4)), Number((vy / nrm).toFixed(4))];
      }
      return [1, 0];
    };

    if (!isRepeated) {
      v1 = getRealEigvec(lambda1.re);
      v2 = getRealEigvec(lambda2.re);
      const detP = v1[0] * v2[1] - v2[0] * v1[1];
      if (Math.abs(detP) > 1e-7) {
        pMatrix = [
          [v1[0], v2[0]],
          [v1[1], v2[1]],
        ];
        pInv = [
          [v2[1] / detP, -v2[0] / detP],
          [-v1[1] / detP, v1[0] / detP],
        ];
      }
    } else if (Math.abs(b) < 1e-7 && Math.abs(c) < 1e-7) {
      v1 = [1, 0];
      v2 = [0, 1];
      pMatrix = [
        [1, 0],
        [0, 1],
      ];
      pInv = [
        [1, 0],
        [0, 1],
      ];
    } else {
      v1 = getRealEigvec(lambda1.re);
    }
  }

  const maxRe = Math.max(lambda1.re, lambda2.re);
  let stability: 'Asimtotik Stabil' | 'Stabil Marjinal' | 'Tidak Stabil';
  if (maxRe > 1e-6) {
    stability = 'Tidak Stabil';
  } else if (Math.abs(maxRe) <= 1e-6) {
    // Repeated zero eigenvalue with non-zero off-diagonal => unstable
    if (isRepeated && (Math.abs(b) > 1e-6 || Math.abs(c) > 1e-6)) {
      stability = 'Tidak Stabil';
    } else {
      stability = 'Stabil Marjinal';
    }
  } else {
    stability = 'Asimtotik Stabil';
  }

  let dampingType = '';
  if (stability === 'Tidak Stabil') {
    dampingType = isComplex ? 'Osilasi Tumbuh (Tidak Stabil)' : 'Eksponensial Tumbuh / Saddle (Tidak Stabil)';
  } else if (stability === 'Stabil Marjinal') {
    dampingType = isComplex ? 'Undamped / Osilasi Harmonik Murni (σ = 0)' : 'Stabil Marjinal (Pole di s = 0)';
  } else if (isComplex) {
    dampingType = 'Underdamped (Osilasi Teredam)';
  } else if (isRepeated) {
    dampingType = 'Critically Damped (Akar Kembar)';
  } else {
    dampingType = 'Overdamped (Peluruhan Tanpa Osilasi)';
  }

  return {
    trace,
    det,
    disc,
    isComplex,
    isRepeated,
    lambda1,
    lambda2,
    v1,
    v2,
    pMatrix,
    pInv,
    stability,
    dampingType,
  };
}

/**
 * Compute 2x2 matrix exponential e^(A*t) numerically via Taylor/scaling-squaring (exact for all cases).
 */
export function expm2x2(
  A: [[number, number], [number, number]],
  t: number
): [[number, number], [number, number]] {
  const M: [[number, number], [number, number]] = [
    [A[0][0] * t, A[0][1] * t],
    [A[1][0] * t, A[1][1] * t],
  ];
  const norm = Math.max(
    Math.abs(M[0][0]) + Math.abs(M[0][1]),
    Math.abs(M[1][0]) + Math.abs(M[1][1])
  );
  const s = Math.max(0, Math.ceil(Math.log2(Math.max(1, norm * 2))));
  const scale = Math.pow(2, s);
  const S: [[number, number], [number, number]] = [
    [M[0][0] / scale, M[0][1] / scale],
    [M[1][0] / scale, M[1][1] / scale],
  ];

  const mul = (
    X: [[number, number], [number, number]],
    Y: [[number, number], [number, number]]
  ): [[number, number], [number, number]] => [
    [X[0][0] * Y[0][0] + X[0][1] * Y[1][0], X[0][0] * Y[0][1] + X[0][1] * Y[1][1]],
    [X[1][0] * Y[0][0] + X[1][1] * Y[1][0], X[1][0] * Y[0][1] + X[1][1] * Y[1][1]],
  ];

  let res: [[number, number], [number, number]] = [
    [1, 0],
    [0, 1],
  ];
  let term: [[number, number], [number, number]] = [
    [1, 0],
    [0, 1],
  ];
  for (let k = 1; k <= 14; k++) {
    term = mul(term, S);
    term = [
      [term[0][0] / k, term[0][1] / k],
      [term[1][0] / k, term[1][1] / k],
    ];
    res = [
      [res[0][0] + term[0][0], res[0][1] + term[0][1]],
      [res[1][0] + term[1][0], res[1][1] + term[1][1]],
    ];
  }
  for (let i = 0; i < s; i++) {
    res = mul(res, res);
  }
  return res;
}
