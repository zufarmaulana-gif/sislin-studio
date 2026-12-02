import React, { useMemo, useState } from 'react';
import { Check, Copy, Printer, Search } from 'lucide-react';
import { MathTex } from '../components/MathTex';

interface CheatSection {
  category: string;
  track: 'core-uas' | 'extended';
  items: { title: string; tex: string; tip: string }[];
}

const CHEAT_SECTIONS: CheatSection[] = [
  {
    category: '01 · Linearitas, norma, dan matriks (Slide 1–3)',
    track: 'core-uas',
    items: [
      {
        title: 'Uji linearitas (superposisi)',
        tex: 'T\\{\\alpha x_1 + \\beta x_2\\} = \\alpha T\\{x_1\\} + \\beta T\\{x_2\\}, \\qquad T\\{0\\} = 0',
        tip: 'Jika terdapat konstanta offset (+c), sistem bersifat nonlinear',
      },
      {
        title: 'Norma L1, L2 (energi), dan L∞',
        tex: '\\|x\\|_1 = \\sum |x_i|, \\quad \\|x\\|_2 = \\sqrt{\\sum x_i^2}, \\quad E = \\|x\\|_2^2, \\quad \\|x\\|_\\infty = \\max|x_i|',
        tip: 'Selalu berlaku ||x||∞ ≤ ||x||₂ ≤ ||x||₁',
      },
      {
        title: 'Model state-space dan invers 2×2',
        tex: '\\dot{x} = Ax + Bu, \\; y = Cx + Du, \\qquad \\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix}^{-1} = \\frac{1}{ad-bc}\\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix}',
        tip: 'Massa-pegas mÿ + bẏ + ky = u menghasilkan A = [[0, 1], [-k/m, -b/m]], B = [0, 1/m]ᵀ',
      },
    ],
  },
  {
    category: '02 · Eigenvalue, diagonalisasi, dan matriks eksponensial (Slide 4–5)',
    track: 'core-uas',
    items: [
      {
        title: 'Eigenvalue dan verifikasi 2×2',
        tex: '\\det(A - \\lambda I) = 0, \\qquad \\lambda_1+\\lambda_2 = \\operatorname{tr}(A), \\qquad \\lambda_1\\lambda_2 = \\det(A)',
        tip: 'Jika (A − λI) memiliki invers maka v = 0, kontradiksi dengan syarat v ≠ 0',
      },
      {
        title: 'Diagonalisasi dan matriks eksponensial',
        tex: 'A = PDP^{-1} \\implies e^{At} = P e^{Dt} P^{-1}, \\qquad e^{A\\cdot 0} = I',
        tip: 'Kolom P adalah eigenvector, diagonal D adalah eigenvalue; pastikan t = 0 menghasilkan I',
      },
      {
        title: 'Variation of parameters (solusi lengkap)',
        tex: 'x(t) = e^{At}x(0) + \\int_0^t e^{A(t-\\tau)}Bu(\\tau)\\,d\\tau',
        tip: 'Suku pertama adalah respons homogen (zero-input), suku kedua respons paksa (konvolusi)',
      },
    ],
  },
  {
    category: '03 · Transformasi Laplace dan fungsi alih (Slide 6)',
    track: 'core-uas',
    items: [
      {
        title: 'Sifat turunan Laplace dengan kondisi awal',
        tex: '\\mathcal{L}\\{\\dot{y}\\} = sY(s) - y(0), \\qquad \\mathcal{L}\\{\\ddot{y}\\} = s^2 Y(s) - s\\,y(0) - \\dot{y}(0)',
        tip: 'Untuk fungsi alih H(s) = Y(s)/U(s), seluruh kondisi awal ditetapkan nol',
      },
      {
        title: 'Tabel pasangan Laplace inti',
        tex: '\\delta(t)\\leftrightarrow 1,\\; u(t)\\leftrightarrow \\frac{1}{s},\\; t\\leftrightarrow \\frac{1}{s^2},\\; e^{-at}\\leftrightarrow \\frac{1}{s+a},\\; te^{-at}\\leftrightarrow \\frac{1}{(s+a)^2}',
        tip: 'Underdamped: e⁻ᵃᵗ cos(ωt) ↔ (s+a)/[(s+a)²+ω²]; e⁻ᵃᵗ sin(ωt) ↔ ω/[(s+a)²+ω²]',
      },
      {
        title: 'State-space ke fungsi alih (pole = eigenvalue)',
        tex: 'H(s) = C(sI - A)^{-1}B + D = \\frac{C\\,\\operatorname{adj}(sI-A)\\,B}{\\det(sI-A)} + D',
        tip: 'Penyebut det(sI − A) = 0 identik dengan persamaan karakteristik matriks A',
      },
    ],
  },
  {
    category: '04 · Kestabilan bidang-s dan Routh-Hurwitz (Slide 7)',
    track: 'core-uas',
    items: [
      {
        title: 'Klasifikasi pole s = σ + jω',
        tex: '\\sigma < 0\\;(\\text{LHP}) \\to \\text{Stabil}; \\quad \\sigma=0\\;(\\text{tunggal}) \\to \\text{Marjinal}; \\quad \\sigma>0 \\text{ atau } j\\omega\\text{ berulang} \\to \\text{Tak Stabil}',
        tip: 'Pole ganda di s = 0 (1/s²) menghasilkan sinyal ramp t sehingga tak stabil',
      },
      {
        title: 'Rumus larik Routh-Hurwitz',
        tex: 'b_1 = \\frac{a_{n-1}a_{n-2} - a_n a_{n-3}}{a_{n-1}}, \\qquad \\text{Orde-3 stabil} \\iff a_i > 0 \\text{ dan } a_2 a_1 > a_3 a_0',
        tip: 'Jumlah perubahan tanda Kolom 1 sama dengan jumlah pole RHP; baris nol diselesaikan via dA/ds',
      },
    ],
  },
  {
    category: '05 · Fourier, respons frekuensi, Bode, dan filter analog (Slide 8–10A)',
    track: 'core-uas',
    items: [
      {
        title: 'Jembatan Fourier dan deret Fourier',
        tex: 'y(t) = x(t)*h(t) \\xleftrightarrow{\\mathcal{F}} Y(j\\omega) = X(j\\omega)H(j\\omega), \\qquad f(t)=a_0+\\sum[a_n\\cos(n\\omega_0 t)+b_n\\sin(n\\omega_0 t)]',
        tip: 'Gelombang kotak unipolar: a₀ = 1/2, aₙ = 0, bₙ = 2/(nπ) untuk n ganjil; CTFT pulsa berbentuk sinc',
      },
      {
        title: 'Evaluasi polar H(jω) dan respons sinusoida',
        tex: 'H(j\\omega) = H(s)|_{s=j\\omega}, \\quad y_{ss}(t) = A|H(j\\omega)|\\cos(\\omega t + \\angle H(j\\omega))',
        tip: '|H| = |N|/|D|, ∠H = ∠N − ∠D; sudut fase negatif menandakan kelambatan waktu (lag)',
      },
      {
        title: 'Skala dB, cutoff −3 dB, dan kemiringan orde-N',
        tex: '|H|_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|, \\quad \\omega_c = 2\\pi f_c, \\quad 20\\log_{10}(1/\\sqrt{2}) \\approx -3.01\\text{ dB}, \\quad \\text{Slope} = \\pm 20N\\text{ dB/dec}',
        tip: 'Satu pole s = −p: −20 dB/dec dan fase 0° ke −90°; satu zero s = −z: +20 dB/dec dan fase 0° ke +90°',
      },
      {
        title: 'Butterworth, BPF kaskade, dan notch filter',
        tex: 'Q_{\\text{Butterworth}} = \\frac{1}{\\sqrt{2}} \\approx 0.707, \\quad H_{\\text{BPF}} = \\frac{s}{s+\\omega_1}\\cdot\\frac{\\omega_2}{s+\\omega_2}, \\quad H_{\\text{Notch}} = \\frac{s^2+\\omega_n^2}{s^2+\\frac{\\omega_n}{Q}s+\\omega_n^2}',
        tip: 'Notch menempatkan zero di ±jωₙ (redaman total) dan pole di LHP dekat sumbu imajiner agar selektif',
      },
    ],
  },
  {
    category: '06 · Pengayaan: Nyquist, DFT/FFT, transformasi Z, dan filter digital (Slide 10B–12)',
    track: 'extended',
    items: [
      {
        title: 'Nyquist, DFT, dan FFT',
        tex: 'f_s > 2f_{\\max}, \\quad W_N = e^{-j\\frac{2\\pi}{N}}, \\quad W_N^{k+N/2} = -W_N^k, \\quad F_2 = \\begin{bmatrix}1 & 1\\\\ 1 & -1\\end{bmatrix}',
        tip: 'Kompleksitas komputasi turun dari O(N²) ke O(N log₂ N); bit-reversal membalik urutan bit indeks n',
      },
      {
        title: 'Transformasi Z, bilinear, dan struktur DF-I vs DF-II',
        tex: 'z = e^{sT} \\;(|z|<1 \\text{ stabil}), \\quad a^n u[n] \\leftrightarrow \\frac{z}{z-a}, \\quad s = \\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}',
        tip: 'FIR memiliki aₖ = 0 sehingga selalu stabil; DF-II kanonik hanya memakai max(N, M) elemen delay',
      },
    ],
  },
];

export const FormulaSheetView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [copiedTitle, setCopiedTitle] = useState<string | null>(null);

  const handleCopyTex = (title: string, tex: string) => {
    navigator.clipboard?.writeText(tex).catch(() => {});
    setCopiedTitle(title);
    window.setTimeout(() => {
      setCopiedTitle((cur) => (cur === title ? null : cur));
    }, 1600);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CHEAT_SECTIONS;
    return CHEAT_SECTIONS.map((sec) => ({
      ...sec,
      items: sec.items.filter(
        (it) =>
          it.title.toLowerCase().includes(q) ||
          it.tip.toLowerCase().includes(q) ||
          it.tex.toLowerCase().includes(q) ||
          sec.category.toLowerCase().includes(q)
      ),
    })).filter((sec) => sec.items.length > 0);
  }, [query]);

  return (
    <div className="space-y-6 view-enter">
      {/* Sticky Header & Search */}
      <div className="sticky top-14 z-10 bg-[#141415]/95 backdrop-blur -mx-5 sm:-mx-8 px-5 sm:px-8 py-3.5 -mt-3 border-b border-white/[0.08] flex flex-wrap items-end justify-between gap-4 no-print">
        <div className="space-y-1.5">
          <h1 className="type-display text-[#ededed]">
            Ringkasan rumus Sistem Linier
          </h1>
          <p className="text-[15.5px] text-[#a1a1a6]">
            Identitas utama dan catatan verifikasi dari Slide 1 hingga 12
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#85858b] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari rumus"
              className="pl-9 pr-3.5 h-10 rounded-lg bg-[#111113] border border-[#ededed]/[0.1] text-[14.5px] text-[#ededed] placeholder:text-[#85858b] focus:border-[#e5a94c]/60 focus:outline-none w-60 transition-colors"
            />
          </div>
          <button
            onClick={() => window.print()}
            className="btn-primary px-4 h-10 rounded-lg font-medium text-[14.5px] flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" strokeWidth={1.5} />
            Cetak PDF
          </button>
        </div>
      </div>

      {/* Sections */}
      {filtered.length === 0 ? (
        <div className="surface-card rounded-xl p-10 text-center space-y-3">
          <div className="text-[16px] font-medium text-[#ededed]">
            Tidak ada rumus yang cocok dengan pencarian
          </div>
          <button
            onClick={() => setQuery('')}
            className="btn-secondary px-4 h-9 rounded-lg text-[14px] font-medium cursor-pointer"
          >
            Reset pencarian
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {filtered.map((sec) => (
            <div key={sec.category} className="surface-card rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ededed]/[0.08] pb-3.5">
                <h2 className="type-h3 text-[#ededed]">{sec.category}</h2>
                <span
                  className={`text-[13px] font-medium px-2.5 py-1 rounded border ${
                    sec.track === 'core-uas'
                      ? 'bg-[#e5a94c]/[0.1] border-[#e5a94c]/30 text-[#e5a94c]'
                      : 'bg-[#141415] border-[#ededed]/[0.08] text-[#85858b]'
                  }`}
                >
                  {sec.track === 'core-uas' ? 'Inti UAS' : 'Pengayaan'}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3.5">
                {sec.items.map((item) => {
                  const isCopied = copiedTitle === item.title;
                  return (
                    <div
                      key={item.title}
                      className="rounded-lg bg-[#141415] border border-white/[0.08] p-4.5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="text-[15.5px] font-semibold text-[#ededed]">{item.title}</div>
                          <div className="text-[14.5px] text-[#a1a1a6] leading-relaxed prose-measure">
                            {item.tip}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyTex(item.title, item.tex)}
                          aria-label={`Salin LaTeX ${item.title}`}
                          className="btn-secondary no-print h-8 px-2.5 rounded-md text-[13px] font-mono inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                        >
                          <span className="relative inline-flex w-3.5 h-3.5 items-center justify-center">
                            <Copy
                              className={`w-3.5 h-3.5 absolute transition-[opacity,filter,transform] duration-200 ${
                                isCopied ? 'opacity-0 scale-50 blur-[2px]' : 'opacity-100 scale-100 blur-0'
                              }`}
                              strokeWidth={1.5}
                            />
                            <Check
                              className={`w-3.5 h-3.5 text-[#4cc38a] absolute transition-[opacity,filter,transform] duration-200 ${
                                isCopied ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-50 blur-[2px]'
                              }`}
                              strokeWidth={1.75}
                            />
                          </span>
                          <span>{isCopied ? 'Tersalin' : 'LaTeX'}</span>
                        </button>
                      </div>
                      <MathTex tex={item.tex} block />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
