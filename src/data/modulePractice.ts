import { ModulePracticeProblem } from './types';

/**
 * 10 Soal Latihan Sungguhan (Uji Mandiri) — 1 per modul (Modul 01 s.d. 10).
 * Seluruh soal dibuat baru & terpisah dari Bank Soal (quizBank.ts),
 * Simulasi UAS (exams.ts), maupun Studi Kasus/Contoh Soal modul.
 * Setelah dijawab, terbuka pembahasan runtut lengkap berformat:
 *   1. DIKETAHUI (variabel, nilai awal, dan konteks rekayasa)
 *   2. DITANYA   (output & kesimpulan spesifik yang diinginkan)
 *   3. DIJAWAB   (konstruksi langkah demi langkah disertai rumus dasar & olah persamaan)
 */
export const MODULE_PRACTICE_PROBLEMS: Record<string, ModulePracticeProblem> = {
  'mod-1-linearity-norms': {
    id: 'prac-mod-1',
    moduleId: 'mod-1-linearity-norms',
    title: 'Uji Linearitas Pengkondisi Sinyal & Analisis Norma Error Akselerometer',
    contextTag: 'Sensor Sasis Kendaraan · Slide 1–2',
    estimatedMinutes: 6,
    problem:
      'Sebuah unit pengkondisi sinyal sensor akselerometer pada sasis kendaraan mempertimbangkan dua kandidat pemroses sinyal: Sistem $P$ dengan aturan $y_P(t) = 4x(t) - 2\\dot{x}(t)$ dan Sistem $Q$ dengan aturan $y_Q(t) = 4x(t) + 1.5$. Selain itu, vektor error percepatan selama 3 cuplikan terukur sebesar $\\mathbf{e} = [2, -6, 3]^T\\text{ m/s}^2$. Tentukan sistem mana yang **linear**, serta hitung norma $L_1$, norma $L_2$, energi sinyal $E = \\|\\mathbf{e}\\|_2^2$, dan norma puncak $L_\\infty$ dari $\\mathbf{e}$.',
    problemTex:
      'y_P(t) = 4x(t) - 2\\dot{x}(t), \\qquad y_Q(t) = 4x(t) + 1.5, \\qquad \\mathbf{e} = \\begin{bmatrix}2 \\\\ -6 \\\\ 3\\end{bmatrix}',
    hint: 'Gunakan uji cepat zero-input $x(t)=0$ untuk mengecek keberadaan offset konstanta, lalu hitung $\\|\\mathbf{e}\\|_2 = \\sqrt{e_1^2 + e_2^2 + e_3^2}$ dengan memperhatikan tanda negatif yang dikuadratkan.',
    options: [
      {
        key: 'A',
        text: 'Sistem $P$ dan $Q$ keduanya linear; $\\|\\mathbf{e}\\|_1 = -1$, $\\|\\mathbf{e}\\|_2 = 7$, $E = 49$, $\\|\\mathbf{e}\\|_\\infty = 3$',
      },
      {
        key: 'B',
        text: 'Hanya Sistem $P$ linear; $\\|\\mathbf{e}\\|_1 = 11$, $\\|\\mathbf{e}\\|_2 = 7$, $E = 49$, $\\|\\mathbf{e}\\|_\\infty = 6$',
      },
      {
        key: 'C',
        text: 'Hanya Sistem $Q$ linear; $\\|\\mathbf{e}\\|_1 = 11$, $\\|\\mathbf{e}\\|_2 = \\sqrt{41}$, $E = 41$, $\\|\\mathbf{e}\\|_\\infty = 6$',
      },
      {
        key: 'D',
        text: 'Hanya Sistem $P$ linear; $\\|\\mathbf{e}\\|_1 = 11$, $\\|\\mathbf{e}\\|_2 = 49$, $E = 7$, $\\|\\mathbf{e}\\|_\\infty = 6$',
      },
    ],
    correctKey: 'B',
    diketahui: [
      {
        symbolTex: 'T_P\\{x\\}',
        label: 'Kandidat Pemroses Sinyal P',
        valueTex: 'y_P(t) = 4x(t) - 2\\dot{x}(t)',
        context: 'Kombinasi penguatan proporsional dan turunan laju perubahan sinyal masukan.',
      },
      {
        symbolTex: 'T_Q\\{x\\}',
        label: 'Kandidat Pemroses Sinyal Q',
        valueTex: 'y_Q(t) = 4x(t) + 1.5',
        context: 'Penguatan proporsional yang diberi bias/offset tegangan konstan sebesar $+1.5$.',
      },
      {
        symbolTex: '\\mathbf{e}',
        label: 'Vektor Error Percepatan (3 cuplikan)',
        valueTex: '\\mathbf{e} = [2,\\; -6,\\; 3]^T\\text{ m/s}^2',
        context: 'Selisih antara percepatan target dan percepatan aktual sasis mobil pada 3 titik waktu.',
      },
    ],
    ditanya: [
      'Menentukan mana di antara Sistem $P$ dan Sistem $Q$ yang memenuhi sifat **linearitas (superposisi)** disertai bukti formal.',
      'Menghitung nilai eksak norma $\\|\\mathbf{e}\\|_1$, norma Euclidean $\\|\\mathbf{e}\\|_2$, energi sinyal $E = \\|\\mathbf{e}\\|_2^2$, dan norma puncak $\\|\\mathbf{e}\\|_\\infty$.',
    ],
    dijawab: [
      {
        stepTitle: 'Uji Superposisi Sistem P',
        formulaName: 'Syarat Perlu & Cukup Linearitas (Superposisi)',
        formulaTex: 'T\\{\\alpha x_1(t) + \\beta x_2(t)\\} = \\alpha T\\{x_1(t)\\} + \\beta T\\{x_2(t)\\}',
        explanation:
          'Substitusikan kombinasi linear masukan $x(t) = \\alpha x_1(t) + \\beta x_2(t)$ ke operator $T_P$ dan manfaatkan sifat linearitas operator turunan $\\frac{d}{dt}(\\alpha x_1 + \\beta x_2) = \\alpha\\dot{x}_1 + \\beta\\dot{x}_2$.',
        derivationTex:
          '\\begin{aligned} T_P\\{\\alpha x_1 + \\beta x_2\\} &= 4(\\alpha x_1 + \\beta x_2) - 2\\frac{d}{dt}(\\alpha x_1 + \\beta x_2) \\\\ &= 4\\alpha x_1 + 4\\beta x_2 - 2\\alpha\\dot{x}_1 - 2\\beta\\dot{x}_2 \\\\ &= \\alpha(4x_1 - 2\\dot{x}_1) + \\beta(4x_2 - 2\\dot{x}_2) \\\\ &= \\alpha T_P\\{x_1\\} + \\beta T_P\\{x_2\\} \\quad \\text{(Linear ✓)} \\end{aligned}',
      },
      {
        stepTitle: 'Uji Linearitas Sistem Q (Deteksi Offset)',
        formulaName: 'Uji Zero-Input & Homogenitas',
        formulaTex: '\\text{Linear} \\implies T\\{0\\} = 0 \\quad \\text{dan} \\quad T\\{\\alpha x\\} = \\alpha T\\{x\\}',
        explanation:
          'Cek respons saat masukan nol ($x(t) = 0$) dan uji homogenitas dengan pengali skalar $\\alpha = 2$.',
        derivationTex:
          '\\begin{aligned} T_Q\\{0\\} &= 4(0) + 1.5 = 1.5 \\neq 0 \\quad \\text{(Gagal zero-input!)} \\\\ T_Q\\{2x\\} &= 4(2x) + 1.5 = 8x + 1.5 \\\\ 2\\,T_Q\\{x\\} &= 2(4x + 1.5) = 8x + 3.0 \\neq T_Q\\{2x\\} \\quad \\text{(Nonlinear / Affine ✗)} \\end{aligned}',
      },
      {
        stepTitle: 'Hitung Norma L1 (Manhattan) dan Norma L∞ (Puncak)',
        formulaName: 'Definisi Norma L1 dan Norma L∞',
        formulaTex: '\\|\\mathbf{e}\\|_1 = \\sum_{i=1}^{n} |e_i|, \\qquad \\|\\mathbf{e}\\|_\\infty = \\max_{i} |e_i|',
        explanation:
          'Ambil nilai mutlak setiap komponen (jangan menjumlahkan tanda negatif mentah-mentah), lalu jumlahkan untuk $L_1$ dan pilih nilai mutlak terbesar untuk $L_\\infty$.',
        derivationTex:
          '\\begin{aligned} \\|\\mathbf{e}\\|_1 &= |2| + |-6| + |3| = 2 + 6 + 3 = 11 \\\\ \\|\\mathbf{e}\\|_\\infty &= \\max(|2|,\\; |-6|,\\; |3|) = \\max(2,\\; 6,\\; 3) = 6 \\end{aligned}',
      },
      {
        stepTitle: 'Hitung Norma L2 (Euclidean) dan Energi Sinyal E',
        formulaName: 'Definisi Norma L2 & Energi Sinyal',
        formulaTex: '\\|\\mathbf{e}\\|_2 = \\sqrt{\\sum_{i=1}^{n} e_i^2}, \\qquad E = \\|\\mathbf{e}\\|_2^2',
        explanation:
          'Kuadratkan seluruh elemen vektor error, jumlahkan untuk mendapatkan energi $E$, lalu tarik akar kuadratnya untuk norma $L_2$.',
        derivationTex:
          '\\begin{aligned} E = \\|\\mathbf{e}\\|_2^2 &= (2)^2 + (-6)^2 + (3)^2 = 4 + 36 + 9 = 49 \\\\ \\|\\mathbf{e}\\|_2 &= \\sqrt{49} = 7 \\end{aligned}',
      },
    ],
    kesimpulanTex:
      '\\text{Sistem } P \\text{ Linear},\\; \\text{Sistem } Q \\text{ Nonlinear}; \\quad \\|\\mathbf{e}\\|_1 = 11,\\; \\|\\mathbf{e}\\|_2 = 7,\\; E = 49,\\; \\|\\mathbf{e}\\|_\\infty = 6',
    verifikasiCepat:
      'Cek ketaksamaan universal norma: $\\|\\mathbf{e}\\|_\\infty \\le \\|\\mathbf{e}\\|_2 \\le \\|\\mathbf{e}\\|_1 \\iff 6 \\le 7 \\le 11$ (terpenuhi tepat).',
  },

  'mod-2-matrices-statespace': {
    id: 'prac-mod-2',
    moduleId: 'mod-2-matrices-statespace',
    title: 'Konstruksi Model State-Space Suspensi Mini & Invers Matriks Dinamika A',
    contextTag: 'Pemodelan Mekanik · Slide 3',
    estimatedMinutes: 8,
    problem:
      'Prototipe suspensi mini bermassa $m = 2\\text{ kg}$, peredam $b = 6\\text{ N}\\cdot\\text{s/m}$, dan pegas $k = 10\\text{ N/m}$ memenuhi persamaan gerak $m\\ddot{y} + b\\dot{y} + ky = u(t)$. Dengan memilih variabel keadaan $x_1 = y$ (posisi) dan $x_2 = \\dot{y}$ (kecepatan) serta output $y = x_1$, susun matriks State-Space $(A, B, C, D)$ lalu hitung $\\det(A)$ dan invers matriks $A^{-1}$.',
    problemTex: '2\\ddot{y}(t) + 6\\dot{y}(t) + 10y(t) = u(t), \\qquad \\mathbf{x} = \\begin{bmatrix}y \\\\ \\dot{y}\\end{bmatrix}',
    hint: 'Bagi seluruh persamaan dengan $m=2$ terlebih dahulu agar koefisien $\\ddot{y}$ menjadi $1$, baru susun $\\dot{x}_2$ dan gunakan rumus invers $2\\times 2$.',
    options: [
      {
        key: 'A',
        text: '$A = \\begin{bmatrix}0 & 1\\\\-10 & -6\\end{bmatrix},\\; B = \\begin{bmatrix}0\\\\1\\end{bmatrix},\\; \\det(A)=10,\\; A^{-1} = \\begin{bmatrix}-0.6 & -0.1\\\\1 & 0\\end{bmatrix}$',
      },
      {
        key: 'B',
        text: '$A = \\begin{bmatrix}0 & 1\\\\-3 & -5\\end{bmatrix},\\; B = \\begin{bmatrix}0\\\\0.5\\end{bmatrix},\\; \\det(A)=3,\\; A^{-1} = \\begin{bmatrix}-5/3 & -1/3\\\\1 & 0\\end{bmatrix}$',
      },
      {
        key: 'C',
        text: '$A = \\begin{bmatrix}0 & 1\\\\-5 & -3\\end{bmatrix},\\; B = \\begin{bmatrix}0\\\\0.5\\end{bmatrix},\\; \\det(A)=5,\\; A^{-1} = \\begin{bmatrix}-0.6 & -0.2\\\\1 & 0\\end{bmatrix}$',
      },
      {
        key: 'D',
        text: '$A = \\begin{bmatrix}0 & 1\\\\5 & 3\\end{bmatrix},\\; B = \\begin{bmatrix}0\\\\0.5\\end{bmatrix},\\; \\det(A)=-5,\\; A^{-1} = \\begin{bmatrix}-0.6 & 0.2\\\\1 & 0\\end{bmatrix}$',
      },
    ],
    correctKey: 'C',
    diketahui: [
      {
        symbolTex: 'm,\\; b,\\; k',
        label: 'Parameter Fisik Suspensi Mini',
        valueTex: 'm = 2\\text{ kg},\\quad b = 6\\text{ N}\\cdot\\text{s/m},\\quad k = 10\\text{ N/m}',
        context: 'Inersia massa, konstanta redaman damper, dan konstanta kekakuan pegas.',
      },
      {
        symbolTex: '\\text{ODE}',
        label: 'Persamaan Gerak Hukum II Newton',
        valueTex: '2\\ddot{y} + 6\\dot{y} + 10y = u(t)',
        context: 'Gaya dorong luar $u(t)$ melawan inersia, gesekan damper, dan gaya pegas.',
      },
      {
        symbolTex: '\\mathbf{x},\\; y',
        label: 'Definisi State & Sensor Keluaran',
        valueTex: 'x_1 = y,\\quad x_2 = \\dot{y},\\quad y = x_1',
        context: 'Dua penyimpan energi (pegas & massa) memerlukan tepat 2 variabel state.',
      },
    ],
    ditanya: [
      'Menyusun bentuk matriks State-Space $\\dot{\\mathbf{x}} = A\\mathbf{x} + Bu$ dan $y = C\\mathbf{x} + Du$ beserta nilai $(A, B, C, D)$.',
      'Menghitung determinan $\\det(A)$ dan invers matriks $A^{-1}$.',
    ],
    dijawab: [
      {
        stepTitle: 'Normalisasi Persamaan Diferensial terhadap Massa m',
        formulaName: 'Isolasi Turunan Orde Tertinggi',
        formulaTex: '\\ddot{y} = -\\frac{k}{m}y - \\frac{b}{m}\\dot{y} + \\frac{1}{m}u(t)',
        explanation:
          'Bagi kedua ruas ODE dengan $m = 2$, lalu pindahkan suku $\\dot{y}$ dan $y$ ke ruas kanan (perhatikan perubahan tanda menjadi negatif).',
        derivationTex:
          '\\begin{aligned} 2\\ddot{y} + 6\\dot{y} + 10y &= u(t) \\\\ \\ddot{y} + 3\\dot{y} + 5y &= 0.5\\,u(t) \\\\ \\ddot{y} &= -5y - 3\\dot{y} + 0.5\\,u(t) \\end{aligned}',
      },
      {
        stepTitle: 'Ubah ke Sistem Persamaan Orde-1 & Susun Matriks (A, B, C, D)',
        formulaName: 'Bentuk Baku State-Space LTI',
        formulaTex: '\\dot{\\mathbf{x}} = A\\mathbf{x} + Bu, \\qquad y = C\\mathbf{x} + Du',
        explanation:
          'Substitusikan $x_1 = y$, $x_2 = \\dot{y}$, sehingga $\\dot{x}_1 = x_2$ dan $\\dot{x}_2 = \\ddot{y}$. Susun koefisiennya ke baris matriks.',
        derivationTex:
          '\\begin{aligned} \\dot{x}_1 &= 0\\cdot x_1 + 1\\cdot x_2 + 0\\cdot u \\\\ \\dot{x}_2 &= -5\\,x_1 - 3\\,x_2 + 0.5\\,u \\\\[4pt] \\begin{bmatrix}\\dot{x}_1 \\\\ \\dot{x}_2\\end{bmatrix} &= \\underbrace{\\begin{bmatrix}0 & 1 \\\\ -5 & -3\\end{bmatrix}}_{A}\\begin{bmatrix}x_1 \\\\ x_2\\end{bmatrix} + \\underbrace{\\begin{bmatrix}0 \\\\ 0.5\\end{bmatrix}}_{B}u(t) \\\\ y &= \\underbrace{\\begin{bmatrix}1 & 0\\end{bmatrix}}_{C}\\begin{bmatrix}x_1 \\\\ x_2\\end{bmatrix} + \\underbrace{0}_{D}\\,u(t) \\end{aligned}',
      },
      {
        stepTitle: 'Hitung Determinan det(A) dan Invers Matriks A⁻¹',
        formulaName: 'Rumus Determinan & Invers Matriks 2×2',
        formulaTex: '\\det\\begin{bmatrix}a & b\\\\c & d\\end{bmatrix} = ad - bc, \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix}d & -b\\\\-c & a\\end{bmatrix}',
        explanation:
          'Hitung $\\det(A)$ untuk memastikan matriks non-singular ($\\det \\neq 0$), lalu tukar elemen diagonal utama dan balik tanda diagonal samping.',
        derivationTex:
          '\\begin{aligned} \\det(A) &= (0)(-3) - (1)(-5) = 0 + 5 = 5 \\neq 0 \\\\[4pt] A^{-1} &= \\frac{1}{5}\\begin{bmatrix}-3 & -1 \\\\ -(-5) & 0\\end{bmatrix} = \\frac{1}{5}\\begin{bmatrix}-3 & -1 \\\\ 5 & 0\\end{bmatrix} = \\begin{bmatrix}-0.6 & -0.2 \\\\ 1 & 0\\end{bmatrix} \\end{aligned}',
      },
    ],
    kesimpulanTex:
      'A = \\begin{bmatrix}0 & 1 \\\\ -5 & -3\\end{bmatrix},\\; B = \\begin{bmatrix}0 \\\\ 0.5\\end{bmatrix},\\; C = \\begin{bmatrix}1 & 0\\end{bmatrix},\\; D = 0, \\quad \\det(A) = 5, \\quad A^{-1} = \\begin{bmatrix}-0.6 & -0.2 \\\\ 1 & 0\\end{bmatrix}',
    verifikasiCepat:
      'Cek perkalian $A A^{-1} = \\begin{bmatrix}0 & 1\\\\-5 & -3\\end{bmatrix}\\begin{bmatrix}-0.6 & -0.2\\\\1 & 0\\end{bmatrix} = \\begin{bmatrix}1 & 0\\\\3-3 & 1\\end{bmatrix} = I$ ✓.',
  },

  'mod-3-eigenvalues': {
    id: 'prac-mod-3',
    moduleId: 'mod-3-eigenvalues',
    title: 'Eigenvalue, Eigenvector & Kestabilan Sistem Termal CPU–Heatsink',
    contextTag: 'Analisis Mode Alami · Slide 4',
    estimatedMinutes: 8,
    problem:
      'Dinamika perpindahan panas antara prosesor ($x_1$) dan heatsink ($x_2$) dimodelkan sebagai $\\dot{\\mathbf{x}} = A\\mathbf{x}$ dengan $A = \\begin{bmatrix}-4 & 2 \\\\ 1 & -3\\end{bmatrix}$. Tentukan seluruh eigenvalue $\\lambda_1, \\lambda_2$, eigenvector $\\mathbf{v}_1, \\mathbf{v}_2$, serta klasifikasi kestabilan alaminya.',
    problemTex: 'A = \\begin{bmatrix}-4 & 2 \\\\ 1 & -3\\end{bmatrix}',
    hint: 'Susun $\\det(A - \\lambda I) = 0$ hingga membentuk persamaan kuadrat $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$, lalu substitusikan tiap $\\lambda$ ke $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$.',
    options: [
      {
        key: 'A',
        text: '$\\lambda_1 = 2,\\; \\mathbf{v}_1 = [1, 1]^T$; $\\lambda_2 = 5,\\; \\mathbf{v}_2 = [2, 1]^T$; **Tak stabil**',
      },
      {
        key: 'B',
        text: '$\\lambda_1 = -2,\\; \\mathbf{v}_1 = [1, -1]^T$; $\\lambda_2 = -5,\\; \\mathbf{v}_2 = [2, 1]^T$; **Stabil asimtotik**',
      },
      {
        key: 'C',
        text: '$\\lambda_1 = -3,\\; \\mathbf{v}_1 = [2, 1]^T$; $\\lambda_2 = -4,\\; \\mathbf{v}_2 = [1, 0]^T$; **Stabil marjinal**',
      },
      {
        key: 'D',
        text: '$\\lambda_1 = -2,\\; \\mathbf{v}_1 = [1, 1]^T$; $\\lambda_2 = -5,\\; \\mathbf{v}_2 = [-2, 1]^T$; **Stabil asimtotik (overdamped)**',
      },
    ],
    correctKey: 'D',
    diketahui: [
      {
        symbolTex: 'A',
        label: 'Matriks Dinamika Termal Terkopel',
        valueTex: 'A = \\begin{bmatrix}-4 & 2 \\\\ 1 & -3\\end{bmatrix}',
        context: 'Diagonal negatif menyatakan pendinginan masing-masing node; elemen luar diagonal menyatakan pertukaran panas CPU ↔ heatsink.',
      },
      {
        symbolTex: '\\operatorname{tr}(A),\\; \\det(A)',
        label: 'Invarian Cepat Matriks 2×2',
        valueTex: '\\operatorname{tr}(A) = -4 + (-3) = -7, \\qquad \\det(A) = (-4)(-3) - (2)(1) = 10',
        context: 'Berguna sebagai cek silang langsung hasil akar persamaan karakteristik.',
      },
    ],
    ditanya: [
      'Menghitung seluruh eigenvalue $\\lambda_1$ dan $\\lambda_2$ dari matriks $A$.',
      'Menentukan eigenvector $\\mathbf{v}_1$ dan $\\mathbf{v}_2$ yang bersesuaian.',
      'Menyimpulkan sifat kestabilan dan pola respons alami sistem termal.',
    ],
    dijawab: [
      {
        stepTitle: 'Bentuk dan Selesaikan Persamaan Karakteristik',
        formulaName: 'Persamaan Karakteristik Eigenvalue',
        formulaTex: '\\det(A - \\lambda I) = 0',
        explanation:
          'Kurangkan $\\lambda$ pada diagonal utama matriks $A$, hitung determinannya, lalu faktorkan persamaan kuadrat yang terbentuk.',
        derivationTex:
          '\\begin{aligned} \\det\\begin{bmatrix}-4 - \\lambda & 2 \\\\ 1 & -3 - \\lambda\\end{bmatrix} &= 0 \\\\ (-4 - \\lambda)(-3 - \\lambda) - (2)(1) &= 0 \\\\ (12 + 4\\lambda + 3\\lambda + \\lambda^2) - 2 &= 0 \\\\ \\lambda^2 + 7\\lambda + 10 &= 0 \\\\ (\\lambda + 2)(\\lambda + 5) &= 0 \\implies \\lambda_1 = -2,\\quad \\lambda_2 = -5 \\end{aligned}',
      },
      {
        stepTitle: 'Cari Eigenvector v₁ untuk λ₁ = −2',
        formulaName: 'Persamaan Ruang Nol Eigenvector',
        formulaTex: '(A - \\lambda_1 I)\\mathbf{v}_1 = \\mathbf{0}, \\qquad \\mathbf{v}_1 \\neq \\mathbf{0}',
        explanation:
          'Substitusikan $\\lambda_1 = -2$ ke $A - \\lambda_1 I$ dan selesaikan relasi antar komponen $v_{11}$ dan $v_{12}$.',
        derivationTex:
          '\\begin{aligned} \\begin{bmatrix}-4 - (-2) & 2 \\\\ 1 & -3 - (-2)\\end{bmatrix}\\begin{bmatrix}v_{11} \\\\ v_{12}\\end{bmatrix} &= \\begin{bmatrix}0 \\\\ 0\\end{bmatrix} \\\\ \\begin{bmatrix}-2 & 2 \\\\ 1 & -1\\end{bmatrix}\\begin{bmatrix}v_{11} \\\\ v_{12}\\end{bmatrix} &= \\begin{bmatrix}0 \\\\ 0\\end{bmatrix} \\implies v_{11} - v_{12} = 0 \\implies v_{11} = v_{12} \\\\[4pt] \\text{Pilih } v_{12} = 1 \\implies \\mathbf{v}_1 &= \\begin{bmatrix}1 \\\\ 1\\end{bmatrix} \\end{aligned}',
      },
      {
        stepTitle: 'Cari Eigenvector v₂ untuk λ₂ = −5',
        formulaName: 'Persamaan Ruang Nol Eigenvector',
        formulaTex: '(A - \\lambda_2 I)\\mathbf{v}_2 = \\mathbf{0}, \\qquad \\mathbf{v}_2 \\neq \\mathbf{0}',
        explanation:
          'Substitusikan $\\lambda_2 = -5$ ke $A - \\lambda_2 I$ sehingga kedua baris saling kelipatan (tanda matriks singular benar).',
        derivationTex:
          '\\begin{aligned} \\begin{bmatrix}-4 - (-5) & 2 \\\\ 1 & -3 - (-5)\\end{bmatrix}\\begin{bmatrix}v_{21} \\\\ v_{22}\\end{bmatrix} &= \\begin{bmatrix}0 \\\\ 0\\end{bmatrix} \\\\ \\begin{bmatrix}1 & 2 \\\\ 1 & 2\\end{bmatrix}\\begin{bmatrix}v_{21} \\\\ v_{22}\\end{bmatrix} &= \\begin{bmatrix}0 \\\\ 0\\end{bmatrix} \\implies v_{21} + 2v_{22} = 0 \\implies v_{21} = -2v_{22} \\\\[4pt] \\text{Pilih } v_{22} = 1 \\implies \\mathbf{v}_2 &= \\begin{bmatrix}-2 \\\\ 1\\end{bmatrix} \\end{aligned}',
      },
      {
        stepTitle: 'Analisis Kestabilan Alami dari Tanda Bagian Real',
        formulaName: 'Kriteria Kestabilan Eigenvalue Kontinu',
        formulaTex: '\\operatorname{Re}(\\lambda_i) < 0\\; \\forall i \\implies \\text{Stabil Asimtotik}',
        explanation:
          'Kedua mode alami berbentuk $e^{-2t}$ dan $e^{-5t}$ yang meluruh monoton menuju nol tanpa suku sinus/kosinus.',
        derivationTex:
          '\\lambda_1 = -2 < 0,\\quad \\lambda_2 = -5 < 0 \\;(\\text{real berbeda negatif}) \\implies \\text{Stabil Asimtotik (Overdamped)}',
      },
    ],
    kesimpulanTex:
      '\\lambda_1 = -2,\\; \\mathbf{v}_1 = \\begin{bmatrix}1 \\\\ 1\\end{bmatrix}; \\quad \\lambda_2 = -5,\\; \\mathbf{v}_2 = \\begin{bmatrix}-2 \\\\ 1\\end{bmatrix}; \\quad \\text{Stabil Asimtotik}',
    verifikasiCepat:
      'Trace: $\\lambda_1 + \\lambda_2 = -2 + (-5) = -7 = \\operatorname{tr}(A)$ ✓; Determinan: $(-2)(-5) = 10 = \\det(A)$ ✓; dan $A\\mathbf{v}_2 = [10, -5]^T = -5\\mathbf{v}_2$ ✓.',
  },

  'mod-4-solving-statespace': {
    id: 'prac-mod-4',
    moduleId: 'mod-4-solving-statespace',
    title: 'Konstruksi Matriks Eksponensial eᴬᵗ & Solusi Respon Homogen x(t)',
    contextTag: 'Diagonalisasi & Solusi Waktu · Slide 5',
    estimatedMinutes: 10,
    problem:
      'Diketahui sistem linear kaskade tanpa input $\\dot{\\mathbf{x}} = A\\mathbf{x}$ dengan $A = \\begin{bmatrix}-2 & 3 \\\\ 0 & -5\\end{bmatrix}$ dan kondisi awal $\\mathbf{x}(0) = \\begin{bmatrix}4 \\\\ 2\\end{bmatrix}$. Tentukan matriks eksponensial $e^{At} = P e^{Dt} P^{-1}$ serta solusi lengkap $\\mathbf{x}(t) = e^{At}\\mathbf{x}(0)$.',
    problemTex: '\\dot{\\mathbf{x}} = \\begin{bmatrix}-2 & 3 \\\\ 0 & -5\\end{bmatrix}\\mathbf{x}, \\qquad \\mathbf{x}(0) = \\begin{bmatrix}4 \\\\ 2\\end{bmatrix}',
    hint: 'Karena $A$ matriks segitiga atas, eigenvalue langsung terbaca di diagonal utamanya ($-2$ dan $-5$). Susun $P = [\\mathbf{v}_1\\; \\mathbf{v}_2]$, cari $P^{-1}$, kalikan $P e^{Dt} P^{-1}$, lalu verifikasi $e^{A\\cdot 0} = I$.',
    options: [
      {
        key: 'A',
        text: '$e^{At} = \\begin{bmatrix}e^{-2t} & e^{-2t}-e^{-5t}\\\\ 0 & e^{-5t}\\end{bmatrix},\\quad \\mathbf{x}(t) = \\begin{bmatrix}6e^{-2t} - 2e^{-5t}\\\\ 2e^{-5t}\\end{bmatrix}$',
      },
      {
        key: 'B',
        text: '$e^{At} = \\begin{bmatrix}e^{-2t} & e^{3t}\\\\ 0 & e^{-5t}\\end{bmatrix},\\quad \\mathbf{x}(t) = \\begin{bmatrix}4e^{-2t} + 2e^{3t}\\\\ 2e^{-5t}\\end{bmatrix}$',
      },
      {
        key: 'C',
        text: '$e^{At} = \\begin{bmatrix}e^{-2t} & e^{-5t}-e^{-2t}\\\\ 0 & e^{-5t}\\end{bmatrix},\\quad \\mathbf{x}(t) = \\begin{bmatrix}2e^{-2t} + 2e^{-5t}\\\\ 2e^{-5t}\\end{bmatrix}$',
      },
      {
        key: 'D',
        text: '$e^{At} = \\begin{bmatrix}e^{-2t} & 0\\\\ e^{-2t}-e^{-5t} & e^{-5t}\\end{bmatrix},\\quad \\mathbf{x}(t) = \\begin{bmatrix}4e^{-2t}\\\\ 4e^{-2t} - 2e^{-5t}\\end{bmatrix}$',
      },
    ],
    correctKey: 'A',
    diketahui: [
      {
        symbolTex: 'A',
        label: 'Matriks Dinamika Segitiga Atas',
        valueTex: 'A = \\begin{bmatrix}-2 & 3 \\\\ 0 & -5\\end{bmatrix}',
        context: 'State $x_2$ meluruh mandiri dan memberi dorongan kopling searah ($+3x_2$) ke laju perubahan $x_1$.',
      },
      {
        symbolTex: '\\mathbf{x}(0)',
        label: 'Vektor Keadaan Awal pada t = 0',
        valueTex: '\\mathbf{x}(0) = [4,\\; 2]^T',
        context: 'Nilai energi awal masing-masing state saat sistem dilepas bebas tanpa input luar ($u(t)=0$).',
      },
    ],
    ditanya: [
      'Menyusun diagonalisasi $A = PDP^{-1}$ (matriks eigenvector $P$, invers $P^{-1}$, dan matriks diagonal $D$).',
      'Menghitung matriks transisi keadaan $e^{At} = P e^{Dt} P^{-1}$.',
      'Menentukan solusi waktu eksplisit $\\mathbf{x}(t) = e^{At}\\mathbf{x}(0)$.',
    ],
    dijawab: [
      {
        stepTitle: 'Cari Eigenvalue & Eigenvector untuk Menyusun P dan D',
        formulaName: 'Diagonalisasi Matriks',
        formulaTex: 'A = P D P^{-1}, \\qquad D = \\operatorname{diag}(\\lambda_1, \\lambda_2), \\qquad P = \\begin{bmatrix}\\mathbf{v}_1 & \\mathbf{v}_2\\end{bmatrix}',
        explanation:
          'Determinan matriks segitiga adalah hasil kali diagonal utamanya, sehingga $\\lambda_1 = -2$ dan $\\lambda_2 = -5$. Cari masing-masing eigenvector dari $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$.',
        derivationTex:
          '\\begin{aligned} \\det(A - \\lambda I) &= (-2-\\lambda)(-5-\\lambda) = 0 \\implies \\lambda_1 = -2,\\; \\lambda_2 = -5 \\\\[4pt] \\lambda_1 = -2 &: \\begin{bmatrix}0 & 3 \\\\ 0 & -3\\end{bmatrix}\\mathbf{v}_1 = \\mathbf{0} \\implies 3v_{12} = 0 \\implies v_{12}=0 \\implies \\mathbf{v}_1 = \\begin{bmatrix}1 \\\\ 0\\end{bmatrix} \\\\ \\lambda_2 = -5 &: \\begin{bmatrix}3 & 3 \\\\ 0 & 0\\end{bmatrix}\\mathbf{v}_2 = \\mathbf{0} \\implies 3v_{21} + 3v_{22} = 0 \\implies v_{21} = -v_{22} \\implies \\mathbf{v}_2 = \\begin{bmatrix}-1 \\\\ 1\\end{bmatrix} \\\\[4pt] P &= \\begin{bmatrix}1 & -1 \\\\ 0 & 1\\end{bmatrix}, \\qquad D = \\begin{bmatrix}-2 & 0 \\\\ 0 & -5\\end{bmatrix} \\end{aligned}',
      },
      {
        stepTitle: 'Hitung Invers P⁻¹ dan Kalikan eᴬᵗ = P eᴰᵗ P⁻¹',
        formulaName: 'Matriks Eksponensial via Diagonalisasi',
        formulaTex: 'e^{At} = P \\begin{bmatrix}e^{\\lambda_1 t} & 0 \\\\ 0 & e^{\\lambda_2 t}\\end{bmatrix} P^{-1}',
        explanation:
          'Hitung $P^{-1}$ (determinan $P$ adalah $1$), lalu lakukan perkalian tiga matriks secara berurutan tanpa melompati tanda.',
        derivationTex:
          '\\begin{aligned} P^{-1} &= \\frac{1}{(1)(1)-0}\\begin{bmatrix}1 & 1 \\\\ 0 & 1\\end{bmatrix} = \\begin{bmatrix}1 & 1 \\\\ 0 & 1\\end{bmatrix} \\\\[4pt] e^{At} &= \\begin{bmatrix}1 & -1 \\\\ 0 & 1\\end{bmatrix}\\begin{bmatrix}e^{-2t} & 0 \\\\ 0 & e^{-5t}\\end{bmatrix}\\begin{bmatrix}1 & 1 \\\\ 0 & 1\\end{bmatrix} \\\\ &= \\begin{bmatrix}e^{-2t} & -e^{-5t} \\\\ 0 & e^{-5t}\\end{bmatrix}\\begin{bmatrix}1 & 1 \\\\ 0 & 1\\end{bmatrix} \\\\ &= \\begin{bmatrix}e^{-2t} & e^{-2t} - e^{-5t} \\\\ 0 & e^{-5t}\\end{bmatrix} \\end{aligned}',
      },
      {
        stepTitle: 'Hitung Solusi Respon Homogen x(t) = eᴬᵗ x(0)',
        formulaName: 'Solusi Zero-Input State-Space',
        formulaTex: '\\mathbf{x}(t) = e^{At}\\mathbf{x}(0)',
        explanation:
          'Kalikan matriks $e^{At}$ dengan vektor kondisi awal $[4, 2]^T$ lalu gabungkan suku eksponensial yang sejenis.',
        derivationTex:
          '\\begin{aligned} \\mathbf{x}(t) &= \\begin{bmatrix}e^{-2t} & e^{-2t} - e^{-5t} \\\\ 0 & e^{-5t}\\end{bmatrix}\\begin{bmatrix}4 \\\\ 2\\end{bmatrix} \\\\ &= \\begin{bmatrix}4e^{-2t} + 2(e^{-2t} - e^{-5t}) \\\\ 2e^{-5t}\\end{bmatrix} = \\begin{bmatrix}6e^{-2t} - 2e^{-5t} \\\\ 2e^{-5t}\\end{bmatrix} \\end{aligned}',
      },
    ],
    kesimpulanTex:
      'e^{At} = \\begin{bmatrix}e^{-2t} & e^{-2t}-e^{-5t} \\\\ 0 & e^{-5t}\\end{bmatrix}, \\qquad \\mathbf{x}(t) = \\begin{bmatrix}6e^{-2t} - 2e^{-5t} \\\\ 2e^{-5t}\\end{bmatrix}',
    verifikasiCepat:
      'Cek $t=0$: $e^{A\\cdot 0} = \\begin{bmatrix}1 & 0\\\\0 & 1\\end{bmatrix} = I$ ✓ dan $\\mathbf{x}(0) = [6-2, 2]^T = [4, 2]^T$ ✓. Cek turunan: $\\dot{x}_1 = -12e^{-2t}+10e^{-5t} = -2(6e^{-2t}-2e^{-5t}) + 3(2e^{-5t}) = -2x_1 + 3x_2$ ✓.',
  },

  'mod-5-laplace-transfer': {
    id: 'prac-mod-5',
    moduleId: 'mod-5-laplace-transfer',
    title: 'Menyelesaikan ODE Kondisi Awal Tidak Nol dengan Transformasi Laplace',
    contextTag: 'Respon Step Aktuator · Slide 6',
    estimatedMinutes: 10,
    problem:
      'Sebuah aktuator linier memenuhi persamaan diferensial $\\ddot{y}(t) + 5\\dot{y}(t) + 6y(t) = 12\\,u(t)$ untuk $t \\ge 0$ dengan kondisi awal $y(0) = 1$ dan $\\dot{y}(0) = 0$. Dengan menggunakan Transformasi Laplace dan dekomposisi pecahan parsial, tentukan fungsi waktu lengkap $y(t)$.',
    problemTex: '\\ddot{y}(t) + 5\\dot{y}(t) + 6y(t) = 12\\,u(t), \\qquad y(0)=1,\\; \\dot{y}(0)=0',
    hint: 'Jangan lupa memasukkan suku $-s\\,y(0) - \\dot{y}(0)$ dan $-5y(0)$ saat mentransformasi ruas kiri! Setelah mendapat $Y(s) = \\frac{s^2+5s+12}{s(s+2)(s+3)}$, gunakan trik tutup-jari Heaviside.',
    options: [
      {
        key: 'A',
        text: '$y(t) = \\left(2 - 6e^{-2t} + 4e^{-3t}\\right)u(t)$',
      },
      {
        key: 'B',
        text: '$y(t) = \\left(2 + 3e^{-2t} - 4e^{-3t}\\right)u(t)$',
      },
      {
        key: 'C',
        text: '$y(t) = \\left(2 - 3e^{-2t} + 2e^{-3t}\\right)u(t)$',
      },
      {
        key: 'D',
        text: '$y(t) = \\left(1 - 3e^{-2t} + 2e^{-3t}\\right)u(t)$',
      },
    ],
    correctKey: 'C',
    diketahui: [
      {
        symbolTex: '\\text{ODE}',
        label: 'Persamaan Diferensial Aktuator Orde-2',
        valueTex: '\\ddot{y}(t) + 5\\dot{y}(t) + 6y(t) = 12\\,u(t)',
        context: 'Sistem orde-2 teredam kuat yang menerima sinyal step beramplitudo $12$.',
      },
      {
        symbolTex: 'y(0),\\; \\dot{y}(0)',
        label: 'Kondisi Awal Tidak Nol',
        valueTex: 'y(0) = 1, \\qquad \\dot{y}(0) = 0',
        context: 'Aktuator mulai dari posisi $1$ dalam keadaan diam sebelum step $12u(t)$ diberikan.',
      },
    ],
    ditanya: [
      'Menyatakan $Y(s)$ secara eksplisit di domain Laplace dengan memperhitungkan kondisi awal.',
      'Menentukan koefisien pecahan parsial $A, B, C$ melalui metode *Heaviside cover-up*.',
      'Menentukan solusi waktu lengkap $y(t)$ beserta pengecekan $y(0)$, $\\dot{y}(0)$, dan $y(\\infty)$.',
    ],
    dijawab: [
      {
        stepTitle: 'Transformasi Laplace Kedua Ruas dengan Kondisi Awal',
        formulaName: 'Sifat Turunan Transformasi Laplace',
        formulaTex: '\\mathcal{L}\\{\\ddot{y}\\} = s^2Y(s)-sy(0)-\\dot{y}(0), \\quad \\mathcal{L}\\{\\dot{y}\\} = sY(s)-y(0), \\quad \\mathcal{L}\\{12u(t)\\} = \\frac{12}{s}',
        explanation:
          'Terapkan sifat turunan pada setiap suku di ruas kiri, substitusikan $y(0)=1$ dan $\\dot{y}(0)=0$, lalu kumpulkan suku $Y(s)$.',
        derivationTex:
          '\\begin{aligned} [s^2Y(s) - s(1) - 0] + 5[sY(s) - 1] + 6Y(s) &= \\frac{12}{s} \\\\ (s^2 + 5s + 6)Y(s) - s - 5 &= \\frac{12}{s} \\\\ (s+2)(s+3)Y(s) &= s + 5 + \\frac{12}{s} = \\frac{s^2 + 5s + 12}{s} \\\\ Y(s) &= \\frac{s^2 + 5s + 12}{s(s+2)(s+3)} \\end{aligned}',
      },
      {
        stepTitle: 'Dekomposisi Pecahan Parsial (Trik Heaviside Cover-Up)',
        formulaName: 'Ekspansi Pole Tunggal Berbeda',
        formulaTex: 'Y(s) = \\frac{A}{s} + \\frac{B}{s+2} + \\frac{C}{s+3}',
        explanation:
          'Tutup faktor penyebut masing-masing dan substitusikan akar pole-nya ($s=0$, $s=-2$, $s=-3$) ke sisa ekspresi.',
        derivationTex:
          '\\begin{aligned} A &= \\left.\\frac{s^2 + 5s + 12}{(s+2)(s+3)}\\right|_{s=0} = \\frac{12}{(2)(3)} = 2 \\\\[4pt] B &= \\left.\\frac{s^2 + 5s + 12}{s(s+3)}\\right|_{s=-2} = \\frac{(-2)^2 + 5(-2) + 12}{(-2)(1)} = \\frac{4 - 10 + 12}{-2} = \\frac{6}{-2} = -3 \\\\[4pt] C &= \\left.\\frac{s^2 + 5s + 12}{s(s+2)}\\right|_{s=-3} = \\frac{(-3)^2 + 5(-3) + 12}{(-3)(-1)} = \\frac{9 - 15 + 12}{3} = \\frac{6}{3} = 2 \\\\[4pt] Y(s) &= \\frac{2}{s} - \\frac{3}{s+2} + \\frac{2}{s+3} \\end{aligned}',
      },
      {
        stepTitle: 'Transformasi Laplace Invers ke Domain Waktu',
        formulaName: 'Pasangan Tabel Laplace Dasar',
        formulaTex: '\\mathcal{L}^{-1}\\left\\{\\frac{1}{s}\\right\\} = u(t), \\qquad \\mathcal{L}^{-1}\\left\\{\\frac{1}{s+a}\\right\\} = e^{-at}u(t)',
        explanation:
          'Konversikan ketiga suku pecahan parsial secara langsung ke fungsi eksponensial waktu $t \\ge 0$.',
        derivationTex:
          'y(t) = \\left(2 - 3e^{-2t} + 2e^{-3t}\\right)u(t)',
      },
    ],
    kesimpulanTex: 'y(t) = \\left(2 - 3e^{-2t} + 2e^{-3t}\\right)u(t)',
    verifikasiCepat:
      'Cek syarat awal & tunak: $y(0) = 2 - 3 + 2 = 1$ ✓; $\\dot{y}(0) = 6 - 6 = 0$ ✓; saat $t\\to\\infty$, $y(\\infty) = 2$ dan $6y(\\infty)=12$ ✓. (Opsi A adalah jebakan klasik jika lupa kondisi awal $y(0)=1$!)',
  },

  'mod-6-stability-routh': {
    id: 'prac-mod-6',
    moduleId: 'mod-6-stability-routh',
    title: 'Menentukan Rentang Aman Gain Kontrol K & Frekuensi Osilasi Kritis',
    contextTag: 'Desain Kendali Stabil · Slide 7',
    estimatedMinutes: 8,
    problem:
      'Sebuah sistem kendali umpan balik suspensi aktif memiliki polinomial karakteristik orde-3: $D(s) = s^3 + 6s^2 + 11s + (6 + K) = 0$. Gunakan Kriteria Routh-Hurwitz untuk menentukan rentang nilai gain $K$ agar sistem **stabil asimtotik**, serta nilai kritis $K_{\\text{kritis}}$ dan frekuensi osilasi marjinal $\\omega_{\\text{osc}}$ saat pole menyentuh sumbu imajiner.',
    problemTex: 'D(s) = s^3 + 6s^2 + 11s + (6 + K) = 0',
    hint: 'Susun baris $s^3, s^2, s^1, s^0$ lalu paksa seluruh elemen Kolom 1 bernilai positif ($> 0$). Saat $b_1 = 0$, bentuk polinomial pembantu $A(s)$ dari baris $s^2$.',
    options: [
      {
        key: 'A',
        text: 'Stabil untuk $0 < K < 66$; kritis di $K_{\\text{kritis}} = 66$ dengan $\\omega_{\\text{osc}} = \\sqrt{6} \\approx 2.45\\text{ rad/s}$',
      },
      {
        key: 'B',
        text: 'Stabil untuk $-6 < K < 60$; kritis di $K_{\\text{kritis}} = 60$ dengan $\\omega_{\\text{osc}} = \\sqrt{11} \\approx 3.32\\text{ rad/s}$',
      },
      {
        key: 'C',
        text: 'Stabil untuk $-6 < K < 66$; kritis di $K_{\\text{kritis}} = 66$ dengan $\\omega_{\\text{osc}} = 11\\text{ rad/s}$',
      },
      {
        key: 'D',
        text: 'Stabil untuk $K > -6$ tanpa batas atas karena semua koefisien sudah positif',
      },
    ],
    correctKey: 'B',
    diketahui: [
      {
        symbolTex: 'D(s)',
        label: 'Polinomial Karakteristik Orde-3',
        valueTex: 'D(s) = a_3 s^3 + a_2 s^2 + a_1 s + a_0 = s^3 + 6s^2 + 11s + (6+K)',
        context: 'Koefisien $a_3=1$, $a_2=6$, $a_1=11$, dan $a_0 = 6+K$ bergantung pada gain $K$.',
      },
      {
        symbolTex: 'K',
        label: 'Gain Penguat Proporsional',
        valueTex: 'K \\in \\mathbb{R}',
        context: 'Parameter rekayasa yang akan ditentukan batas aman operasinya.',
      },
    ],
    ditanya: [
      'Menyusun larik Routh-Hurwitz lengkap dalam variabel $K$.',
      'Menentukan rentang nilai $K$ yang menjamin seluruh pole berada di LHP ($\\sigma < 0$).',
      'Menentukan $K_{\\text{kritis}}$ dan frekuensi osilasi abadi $\\omega_{\\text{osc}}$ melalui polinomial pembantu $A(s)$.',
    ],
    dijawab: [
      {
        stepTitle: 'Susun Larik Routh-Hurwitz',
        formulaName: 'Rumus Elemen Baris Routh',
        formulaTex: 'b_1 = \\frac{a_2 a_1 - a_3 a_0}{a_2}',
        explanation:
          'Isi baris $s^3$ dengan koefisien pangkat ganjil $(1,\\; 11)$ dan baris $s^2$ dengan pangkat genap $(6,\\; 6+K)$, lalu hitung elemen baris $s^1$ dan $s^0$.',
        derivationTex:
          '\\begin{aligned} \\begin{array}{c|cc} s^3 & 1 & 11 \\\\ s^2 & 6 & 6+K \\\\ s^1 & b_1 & 0 \\\\ s^0 & 6+K & 0 \\end{array} \\qquad b_1 &= \\frac{(6)(11) - (1)(6+K)}{6} = \\frac{66 - 6 - K}{6} = \\frac{60 - K}{6} \\end{aligned}',
      },
      {
        stepTitle: 'Terapkan Syarat Kolom Pertama Positif',
        formulaName: 'Kriteria Stabil Asimtotik Routh-Hurwitz',
        formulaTex: '\\text{Tidak ada perubahan tanda di Kolom 1} \\iff \\text{semua entri Kolom 1} > 0',
        explanation:
          'Karena entri $s^3$ ($1 > 0$) dan $s^2$ ($6 > 0$) sudah positif, kita wajib memaksa dua entri sisanya ($b_1$ dan $6+K$) juga positif.',
        derivationTex:
          '\\begin{aligned} \\text{Baris } s^0 &: 6 + K > 0 \\implies K > -6 \\\\ \\text{Baris } s^1 &: \\frac{60 - K}{6} > 0 \\implies 60 - K > 0 \\implies K < 60 \\\\[4pt] \\text{Irisan rentang aman} &: -6 < K < 60 \\end{aligned}',
      },
      {
        stepTitle: 'Hitung K_kritis & Frekuensi Osilasi Marjinal via Polinomial Pembantu A(s)',
        formulaName: 'Polinomial Pembantu Baris Genap',
        formulaTex: 'A(s) = a_2 s^2 + a_0 = 0 \\quad \\text{saat } b_1 = 0',
        explanation:
          'Saat $K = K_{\\text{kritis}} = 60$, baris $s^1$ menjadi seluruhnya nol. Akar polinomial pembantu dari baris $s^2$ tepat merupakan pasangan pole di sumbu imajiner $\\pm j\\omega_{\\text{osc}}$.',
        derivationTex:
          '\\begin{aligned} K_{\\text{kritis}} &= 60 \\implies a_0 = 6 + 60 = 66 \\\\ A(s) &= 6s^2 + 66 = 0 \\\\ s^2 &= -11 \\implies s = \\pm j\\sqrt{11} \\approx \\pm j3.317\\text{ rad/s} \\implies \\omega_{\\text{osc}} = \\sqrt{11}\\text{ rad/s} \\end{aligned}',
      },
    ],
    kesimpulanTex:
      '-6 < K < 60, \\qquad K_{\\text{kritis}} = 60, \\qquad \\omega_{\\text{osc}} = \\sqrt{11} \\approx 3.32\\text{ rad/s}',
    verifikasiCepat:
      'Substitusi balik $s = j\\sqrt{11}$ dan $K=60$ ke $D(s)$: $(j\\sqrt{11})^3 + 6(-11) + 11(j\\sqrt{11}) + 66 = -11j\\sqrt{11} - 66 + 11j\\sqrt{11} + 66 = 0$ ✓.',
  },

  'mod-7-fourier-bode': {
    id: 'prac-mod-7',
    moduleId: 'mod-7-fourier-bode',
    title: 'Evaluasi Polar H(jω), Gain Desibel & Keluaran Steady-State Sinusoida',
    contextTag: 'Respons Frekuensi & Bode · Slide 8',
    estimatedMinutes: 7,
    problem:
      'Sebuah filter pengkondisi sinyal sensor memiliki fungsi alih $H(s) = \\frac{20}{s + 10}$. Jika sistem diberi masukan gelombang sinusoida $x(t) = 6\\cos(10t + 30^\\circ)$, hitung bentuk polar $H(j10)$, magnitudo dalam desibel (dB), serta sinyal keluaran kondisi tunak (*steady-state*) $y_{ss}(t)$.',
    problemTex: 'H(s) = \\frac{20}{s + 10}, \\qquad x(t) = 6\\cos(10t + 30^\\circ)',
    hint: 'Substitusikan $s = j\\omega$ dengan $\\omega = 10\\text{ rad/s}$, ubah pembilang dan penyebut ke bentuk polar $r\\angle\\theta$, lalu gunakan $y_{ss}(t) = A|H(j\\omega)|\\cos(\\omega t + \\phi + \\angle H(j\\omega))$.',
    options: [
      {
        key: 'A',
        text: '$H(j10) = 2\\angle{-45^\\circ}$ ($+6.02\\text{ dB}$), $y_{ss}(t) = 12\\cos(10t - 15^\\circ)$',
      },
      {
        key: 'B',
        text: '$H(j10) = \\sqrt{2}\\angle{+45^\\circ}$ ($+3.01\\text{ dB}$), $y_{ss}(t) = 6\\sqrt{2}\\cos(10t + 75^\\circ)$',
      },
      {
        key: 'C',
        text: '$H(j10) = \\frac{1}{\\sqrt{2}}\\angle{-45^\\circ}$ ($-3.01\\text{ dB}$), $y_{ss}(t) = 3\\sqrt{2}\\cos(10t - 15^\\circ)$',
      },
      {
        key: 'D',
        text: '$H(j10) = \\sqrt{2}\\angle{-45^\\circ}$ ($+3.01\\text{ dB}$), $y_{ss}(t) = 6\\sqrt{2}\\cos(10t - 15^\\circ)$',
      },
    ],
    correctKey: 'D',
    diketahui: [
      {
        symbolTex: 'H(s)',
        label: 'Fungsi Alih Filter Orde-1',
        valueTex: 'H(s) = \\frac{20}{s + 10}',
        context: 'Pole di $s = -10$ (stabil LHP), gain DC $H(0) = 20/10 = 2$ ($+6.02\\text{ dB}$), cutoff di $\\omega_c = 10\\text{ rad/s}$.',
      },
      {
        symbolTex: 'x(t)',
        label: 'Sinyal Masukan Sinusoida',
        valueTex: 'x(t) = 6\\cos(10t + 30^\\circ)',
        context: 'Amplitudo $A = 6$, frekuensi sudut $\\omega = 10\\text{ rad/s}$, dan fasa awal $\\phi = +30^\\circ$.',
      },
    ],
    ditanya: [
      'Menentukan nilai kompleks polar $|H(j10)|$ dan sudut fasa $\\angle H(j10)$.',
      'Menghitung besar magnitudo $|H(j10)|_{\\text{dB}}$ dalam skala desibel.',
      'Menyusun persamaan keluaran tunak $y_{ss}(t)$.',
    ],
    dijawab: [
      {
        stepTitle: 'Substitusi s = jω dan Konversi ke Bentuk Polar',
        formulaName: 'Bentuk Polar Bilangan Kompleks',
        formulaTex: 'a + jb = \\sqrt{a^2 + b^2}\\angle\\arctan\\!\\left(\\frac{b}{a}\\right), \\qquad \\frac{r_1\\angle\\theta_1}{r_2\\angle\\theta_2} = \\frac{r_1}{r_2}\\angle(\\theta_1 - \\theta_2)',
        explanation:
          'Karena pole stabil di LHP, evaluasi $H(s)$ tepat di $s = j10$, lalu ubah pembilang dan penyebut ke magnitudo-sudut.',
        derivationTex:
          '\\begin{aligned} H(j10) &= \\frac{20}{10 + j10} \\\\ \\text{Pembilang} &: 20 = 20\\angle 0^\\circ \\\\ \\text{Penyebut} &: 10 + j10 = \\sqrt{10^2 + 10^2}\\angle\\arctan\\!\\left(\\frac{10}{10}\\right) = 10\\sqrt{2}\\angle 45^\\circ \\\\[4pt] H(j10) &= \\frac{20\\angle 0^\\circ}{10\\sqrt{2}\\angle 45^\\circ} = \\frac{2}{\\sqrt{2}}\\angle(0^\\circ - 45^\\circ) = \\sqrt{2}\\angle{-45^\\circ} \\approx 1.414\\angle{-45^\\circ} \\end{aligned}',
      },
      {
        stepTitle: 'Konversi Magnitudo ke Skala Desibel (dB)',
        formulaName: 'Definisi Magnitudo Plot Bode',
        formulaTex: '|H(j\\omega)|_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|',
        explanation:
          'Masukkan $|H(j10)| = \\sqrt{2} = 2^{1/2}$ ke rumus logaritma basis-10.',
        derivationTex:
          '\\begin{aligned} |H(j10)|_{\\text{dB}} &= 20\\log_{10}(\\sqrt{2}) = 20\\cdot\\frac{1}{2}\\log_{10}(2) \\\\ &= 10(0.3010) \\approx +3.01\\text{ dB} \\end{aligned}',
      },
      {
        stepTitle: 'Konstruksi Sinyal Keluaran Steady-State y_ss(t)',
        formulaName: 'Teorema Respons Frekuensi LTI Sinusoida',
        formulaTex: 'y_{ss}(t) = A\\,|H(j\\omega)|\\cos\\bigl(\\omega t + \\phi + \\angle H(j\\omega)\\bigr)',
        explanation:
          'Kalikan amplitudo input dengan $|H(j10)|$ dan jumlahkan fasa input $+30^\\circ$ dengan pergeseran fasa sistem $-45^\\circ$.',
        derivationTex:
          '\\begin{aligned} y_{ss}(t) &= 6\\cdot\\sqrt{2}\\cos(10t + 30^\\circ - 45^\\circ) \\\\ &= 6\\sqrt{2}\\cos(10t - 15^\\circ) \\approx 8.49\\cos(10t - 15^\\circ) \\end{aligned}',
      },
    ],
    kesimpulanTex:
      'H(j10) = \\sqrt{2}\\angle{-45^\\circ}\\; (+3.01\\text{ dB}), \\qquad y_{ss}(t) = 6\\sqrt{2}\\cos(10t - 15^\\circ)',
    verifikasiCepat:
      'Cek konsistensi cutoff: gain DC adalah $H(0) = 2 \\to +6.02\\text{ dB}$. Tepat di frekuensi cutoff $\\omega_c = 10\\text{ rad/s}$, gain turun tepat $3.01\\text{ dB}$ dari $+6.02\\text{ dB}$ menjadi $+3.01\\text{ dB}$ dengan lag $-45^\\circ$ ✓.',
  },

  'mod-8-analog-filters': {
    id: 'prac-mod-8',
    moduleId: 'mod-8-analog-filters',
    title: 'Desain Filter Low-Pass Butterworth Orde-2 & Redaman Noise 1 Dekade',
    contextTag: 'Sintesis Filter Analog · Slide 9–10A',
    estimatedMinutes: 8,
    problem:
      'Rancang sebuah **Low-Pass Filter Butterworth orde-2** ($Q = 1/\\sqrt{2} \\approx 0.707$, gain DC $= 1$) dengan frekuensi cutoff $\\omega_c = 100\\text{ rad/s}$ untuk meredam gangguan noise di $\\omega_{\\text{noise}} = 1000\\text{ rad/s}$. Susun fungsi alih $H(s)$, lokasi pole-nya, serta hitung redaman (dB) dan persen amplitudo noise yang lolos di $\\omega = 1000\\text{ rad/s}$.',
    problemTex: 'N = 2,\\quad Q = \\frac{1}{\\sqrt{2}},\\quad \\omega_c = 100\\text{ rad/s},\\quad \\omega_{\\text{noise}} = 1000\\text{ rad/s}',
    hint: 'Gunakan bentuk standar LPF orde-2 $H(s) = \\frac{\\omega_c^2}{s^2 + (\\omega_c/Q)s + \\omega_c^2}$ dan rumus magnitudo Butterworth $|H(j\\omega)| = \\frac{1}{\\sqrt{1 + (\\omega/\\omega_c)^{2N}}}$.',
    options: [
      {
        key: 'A',
        text: '$H(s) = \\frac{10000}{s^2 + 200s + 10000}$, pole ganda $-100$, redaman $-20.00\\text{ dB}$ ($\\approx 10\\%$ lolos)',
      },
      {
        key: 'B',
        text: '$H(s) = \\frac{10000}{s^2 + 141.42s + 10000}$, pole $-70.71 \\pm j70.71$, redaman $-40.00\\text{ dB}$ ($\\approx 1\\%$ lolos)',
      },
      {
        key: 'C',
        text: '$H(s) = \\frac{100s}{s^2 + 141.42s + 10000}$, pole $-70.71 \\pm j70.71$, redaman $-40.00\\text{ dB}$ ($\\approx 1\\%$ lolos)',
      },
      {
        key: 'D',
        text: '$H(s) = \\frac{10000}{s^2 + 70.71s + 10000}$, pole $-35.36 \\pm j93.54$, redaman $-60.00\\text{ dB}$ ($\\approx 0.1\\%$ lolos)',
      },
    ],
    correctKey: 'B',
    diketahui: [
      {
        symbolTex: 'N,\\; Q,\\; \\zeta',
        label: 'Spesifikasi Butterworth Orde-2',
        valueTex: 'N = 2, \\quad Q = \\frac{1}{\\sqrt{2}} \\approx 0.7071, \\quad \\zeta = \\frac{1}{2Q} = \\frac{1}{\\sqrt{2}}',
        context: 'Menghasilkan passband datar maksimal (*maximally flat*) tanpa puncak resonansi.',
      },
      {
        symbolTex: '\\omega_c,\\; \\omega_{\\text{noise}}',
        label: 'Frekuensi Cutoff & Frekuensi Noise',
        valueTex: '\\omega_c = 100\\text{ rad/s}, \\qquad \\omega_{\\text{noise}} = 1000\\text{ rad/s} = 10\\,\\omega_c',
        context: 'Noise terletak tepat 1 dekade di atas frekuensi cutoff filter.',
      },
    ],
    ditanya: [
      'Menyusun fungsi alih $H(s)$ dan menentukan koordinat kedua pole pada bidang-$s$.',
      'Menghitung magnitudo eksak dalam dB pada $\\omega = \\omega_c$ dan $\\omega = 1000\\text{ rad/s}$.',
      'Menghitung persentase amplitudo sinyal noise yang masih lolos di keluaran filter.',
    ],
    dijawab: [
      {
        stepTitle: 'Konstruksi Fungsi Alih LPF Orde-2 Butterworth',
        formulaName: 'Prototipe Low-Pass Filter Orde-2',
        formulaTex: 'H(s) = \\frac{\\omega_c^2}{s^2 + \\frac{\\omega_c}{Q}s + \\omega_c^2}',
        explanation:
          'Substitusikan $\\omega_c = 100$ dan $1/Q = \\sqrt{2} \\approx 1.4142$ ke bentuk standar LPF.',
        derivationTex:
          '\\begin{aligned} H(s) &= \\frac{100^2}{s^2 + (\\sqrt{2}\\cdot 100)s + 100^2} \\\\ &= \\frac{10000}{s^2 + 100\\sqrt{2}\\,s + 10000} \\approx \\frac{10000}{s^2 + 141.42s + 10000} \\end{aligned}',
      },
      {
        stepTitle: 'Tentukan Lokasi Pole di Bidang-s',
        formulaName: 'Rumus Akar Kuadratik / Lingkaran Butterworth',
        formulaTex: 's_{1,2} = -\\zeta\\omega_c \\pm j\\omega_c\\sqrt{1-\\zeta^2}',
        explanation:
          'Karena $\\zeta = 1/\\sqrt{2}$, bagian real dan bagian imajiner sama besar (terletak pada sudut $135^\\circ$ dan $225^\\circ$ di lingkaran radius $\\omega_c = 100$).',
        derivationTex:
          '\\begin{aligned} s_{1,2} &= -\\frac{100}{\\sqrt{2}} \\pm j\\,100\\sqrt{1 - \\frac{1}{2}} \\\\ &= -50\\sqrt{2} \\pm j50\\sqrt{2} \\approx -70.71 \\pm j70.71\\text{ rad/s} \\end{aligned}',
      },
      {
        stepTitle: 'Hitung Magnitudo dB & Persentase Noise yang Lolos di ω = 1000 rad/s',
        formulaName: 'Rumus Eksak Magnitudo Butterworth Orde-N',
        formulaTex: '|H(j\\omega)| = \\frac{1}{\\sqrt{1 + (\\omega/\\omega_c)^{2N}}}, \\qquad |H|_{\\text{dB}} = -10\\log_{10}\\!\\left(1 + (\\omega/\\omega_c)^{2N}\\right)',
        explanation:
          'Substitusikan $2N = 4$ pada $\\omega = 100$ (cek $-3\\text{ dB}$) dan pada $\\omega = 1000$ ($\\omega/\\omega_c = 10$).',
        derivationTex:
          '\\begin{aligned} \\text{Di } \\omega = 100 &: |H(j100)| = \\frac{1}{\\sqrt{1 + 1^4}} = \\frac{1}{\\sqrt{2}} \\implies -3.01\\text{ dB} \\\\[4pt] \\text{Di } \\omega = 1000 &: |H(j1000)| = \\frac{1}{\\sqrt{1 + 10^4}} = \\frac{1}{\\sqrt{10001}} \\approx 0.0099995 \\approx 0.01\\;(1\\%) \\\\ |H(j1000)|_{\\text{dB}} &= -10\\log_{10}(10001) \\approx -40.00\\text{ dB} \\end{aligned}',
      },
    ],
    kesimpulanTex:
      'H(s) = \\frac{10000}{s^2 + 141.42s + 10000}, \\quad s_{1,2} = -70.71 \\pm j70.71, \\quad |H(j1000)|_{\\text{dB}} \\approx -40.00\\text{ dB}\\;(1\\%\\text{ lolos})',
    verifikasiCepat:
      'Kemiringan asimtotik filter orde-2 adalah $-20N = -40\\text{ dB/dekade}$. Karena $1000\\text{ rad/s}$ tepat $1$ dekade di atas $\\omega_c = 100$, redaman $-40\\text{ dB}$ ($10^{-40/20} = 0.01 = 1\\%$) cocok sempurna ✓.',
  },

  'mod-9-sampling-dft-fft': {
    id: 'prac-mod-9',
    moduleId: 'mod-9-sampling-dft-fft',
    title: 'Syarat Sampling Nyquist & Perhitungan Manual 4-Point DFT / FFT',
    contextTag: 'Pengayaan Diskrit · Slide 10B–11',
    estimatedMinutes: 8,
    problem:
      'Sebuah sensor getaran membaca sinyal dengan frekuensi tertinggi $f_{\\max} = 45\\text{ Hz}$ dan merekam 4 sampel berurutan $x[n] = [1,\\; 2,\\; 1,\\; 0]$ untuk $n = 0,1,2,3$. Tentukan frekuensi sampling minimum $f_s$ agar bebas aliasing, seluruh spektrum 4-point DFT $X[k]$ ($k=0,1,2,3$), serta magnitudo $|X[1]|$.',
    problemTex: 'f_{\\max} = 45\\text{ Hz}, \\qquad x[n] = [1,\\; 2,\\; 1,\\; 0]',
    hint: 'Syarat Nyquist: $f_s > 2 f_{\\max}$. Untuk $N = 4$, twiddle factor dasarnya sangat sederhana: $W_4 = e^{-j\\pi/2} = -j$, sehingga $W_4^0 = 1$, $W_4^1 = -j$, $W_4^2 = -1$, $W_4^3 = j$.',
    options: [
      {
        key: 'A',
        text: '$f_s > 45\\text{ Hz}$; $X[k] = [4,\\; 2j,\\; 0,\\; -2j]$; $|X[1]| = 2$',
      },
      {
        key: 'B',
        text: '$f_s > 90\\text{ Hz}$; $X[k] = [4,\\; 2-2j,\\; 0,\\; 2+2j]$; $|X[1]| = 2\\sqrt{2}$',
      },
      {
        key: 'C',
        text: '$f_s > 90\\text{ Hz}$; $X[k] = [4,\\; -2j,\\; 0,\\; 2j]$; $|X[1]| = 2$',
      },
      {
        key: 'D',
        text: '$f_s > 90\\text{ Hz}$; $X[k] = [4,\\; 0,\\; -2,\\; 0]$; $|X[1]| = 0$',
      },
    ],
    correctKey: 'C',
    diketahui: [
      {
        symbolTex: 'f_{\\max}',
        label: 'Frekuensi Tertinggi Sinyal Analog',
        valueTex: 'f_{\\max} = 45\\text{ Hz}',
        context: 'Batas pita spektrum sinyal getaran yang tidak boleh mengalami pelipatan (*aliasing*).',
      },
      {
        symbolTex: 'x[n],\\; N',
        label: 'Barisan Sampel Diskrit 4-Titik',
        valueTex: 'x[0]=1,\\; x[1]=2,\\; x[2]=1,\\; x[3]=0 \\quad (N = 4)',
        context: 'Blok cuplikan berpanjang pangkat 2 ($2^2$) yang siap ditransformasi ke domain frekuensi diskrit.',
      },
    ],
    ditanya: [
      'Menentukan batas minimum frekuensi sampling $f_s$ menurut Teorema Nyquist-Shannon.',
      'Menghitung keempat koefisien spektrum diskrit $X[0], X[1], X[2], X[3]$ secara runtut.',
      'Menghitung magnitudo komponen fundamental $|X[1]|$.',
    ],
    dijawab: [
      {
        stepTitle: 'Tentukan Batas Sampling Minimum (Teorema Nyquist)',
        formulaName: 'Kriteria Bebas Aliasing Nyquist',
        formulaTex: 'f_s > 2\\,f_{\\max}',
        explanation:
          'Frekuensi pencuplikan wajib lebih besar dari dua kali frekuensi tertinggi sinyal agar salinan spektrum tidak saling tumpang tindih.',
        derivationTex: 'f_s > 2(45\\text{ Hz}) = 90\\text{ Hz}',
      },
      {
        stepTitle: 'Siapkan Pangkat Twiddle Factor W₄ untuk N = 4',
        formulaName: 'Definisi Twiddle Factor & DFT',
        formulaTex: 'X[k] = \\sum_{n=0}^{N-1} x[n]\\,W_N^{kn}, \\qquad W_4 = e^{-j\\frac{2\\pi}{4}} = e^{-j\\frac{\\pi}{2}} = -j',
        explanation:
          'Pangkat $W_4$ berputar searah jarum jam setiap $90^\\circ$ di bidang kompleks dan berulang setiap kelipatan 4.',
        derivationTex: 'W_4^0 = 1, \\quad W_4^1 = -j, \\quad W_4^2 = -1, \\quad W_4^3 = +j',
      },
      {
        stepTitle: 'Hitung X[0], X[1], X[2], X[3] dan Magnitudo |X[1]|',
        formulaName: 'Ekspansi 4-Point DFT',
        formulaTex: 'X[k] = x[0]W_4^0 + x[1]W_4^k + x[2]W_4^{2k} + x[3]W_4^{3k}',
        explanation:
          'Substitusikan $x[0]=1, x[1]=2, x[2]=1, x[3]=0$ untuk setiap indeks bin $k = 0, 1, 2, 3$.',
        derivationTex:
          '\\begin{aligned} X[0] &= 1(1) + 2(1) + 1(1) + 0(1) = 4 \\\\ X[1] &= 1(1) + 2(-j) + 1(-1) + 0(j) = 1 - 2j - 1 = -2j \\\\ X[2] &= 1(1) + 2(-1) + 1(1) + 0(-1) = 1 - 2 + 1 = 0 \\\\ X[3] &= 1(1) + 2(j) + 1(-1) + 0(-j) = 1 + 2j - 1 = +2j \\\\[4pt] |X[1]| &= |-2j| = \\sqrt{0^2 + (-2)^2} = 2 \\end{aligned}',
      },
    ],
    kesimpulanTex:
      'f_s > 90\\text{ Hz}, \\qquad X[k] = [4,\\; -2j,\\; 0,\\; 2j], \\qquad |X[1]| = 2',
    verifikasiCepat:
      'Cek Teorema Parseval & simetri konjugat: $X[3] = X^*[1]$ ✓; energi waktu $\\sum|x[n]|^2 = 1+4+1+0 = 6$ tepat sama dengan energi frekuensi $\\frac{1}{4}(16 + 4 + 0 + 4) = 6$ ✓.',
  },

  'mod-10-ztransform-digital-filters': {
    id: 'prac-mod-10',
    moduleId: 'mod-10-ztransform-digital-filters',
    title: 'Fungsi Alih H(z), Kestabilan Lingkaran Satuan & Respons Impuls Filter IIR',
    contextTag: 'Filter Digital ECU · Slide 12',
    estimatedMinutes: 7,
    problem:
      'Sebuah filter digital IIR pemulus pembacaan sensor suspensi dijalankan pada mikrokontroler dengan persamaan beda $y[n] - 0.5\\,y[n-1] = 0.5\\,x[n]$ (kondisi awal nol). Turunkan fungsi alih $H(z)$, tentukan pole/zero beserta status kestabilan BIBO, serta cari respons impuls $h[n]$ dan gain DC $H(1)$.',
    problemTex: 'y[n] - 0.5\\,y[n-1] = 0.5\\,x[n]',
    hint: 'Gunakan sifat tunda waktu $\\mathcal{Z}\\{y[n-1]\\} = z^{-1}Y(z)$, kalikan pembilang dan penyebut dengan $z$ untuk melihat lokasi pole/zero, lalu cek apakah $|p| < 1$.',
    options: [
      {
        key: 'A',
        text: '$H(z) = \\frac{0.5z}{z + 0.5}$, pole $z=-0.5$ (**Stabil BIBO**), $h[n] = 0.5(-0.5)^n u[n]$, $H(1) = 1/3$',
      },
      {
        key: 'B',
        text: '$H(z) = \\frac{0.5}{z - 0.5}$, tanpa zero, $h[n] = 0.5(0.5)^n u[n]$, $H(1) = 1$',
      },
      {
        key: 'C',
        text: '$H(z) = \\frac{0.5z}{z - 2}$, pole $z=2$ (**Tak stabil**), $h[n] = 0.5(2)^n u[n]$, $H(1) = -0.5$',
      },
      {
        key: 'D',
        text: '$H(z) = \\frac{0.5z}{z - 0.5}$, pole $z=0.5$ (**Stabil BIBO**), $h[n] = (0.5)^{n+1}u[n]$, $H(1) = 1$',
      },
    ],
    correctKey: 'D',
    diketahui: [
      {
        symbolTex: 'y[n]',
        label: 'Persamaan Beda Filter Digital IIR Orde-1',
        valueTex: 'y[n] - 0.5\\,y[n-1] = 0.5\\,x[n]',
        context: 'Filter rekursif (IIR) karena keluaran sekarang bergantung pada keluaran sebelumnya $y[n-1]$ dengan bobot $0.5$.',
      },
      {
        symbolTex: 'y[-1] = 0',
        label: 'Kondisi Awal Nol (Sistem Relaks)',
        valueTex: 'y[-1] = 0',
        context: 'Syarat menurunkan fungsi alih $H(z) = Y(z)/X(z)$ secara murni.',
      },
    ],
    ditanya: [
      'Menurunkan fungsi alih $H(z)$ dalam pangkat negatif $z^{-1}$ maupun pangkat positif $z$.',
      'Menentukan koordinat zero, pole, dan menyimpulkan kestabilan BIBO terhadap lingkaran satuan $|z| = 1$.',
      'Menentukan ekspresi respons impuls $h[n]$ serta nilai penguatan DC $H(z=1)$.',
    ],
    dijawab: [
      {
        stepTitle: 'Transformasi Z Persamaan Beda & Susun H(z)',
        formulaName: 'Sifat Pergeseran Waktu Transformasi Z',
        formulaTex: '\\mathcal{Z}\\{y[n - k]\\} = z^{-k}Y(z), \\qquad H(z) = \\frac{Y(z)}{X(z)}',
        explanation:
          'Ubah $y[n-1]$ menjadi $z^{-1}Y(z)$, faktorkan $Y(z)$, lalu kalikan atas dan bawah dengan $z$ untuk mendapatkan pangkat positif.',
        derivationTex:
          '\\begin{aligned} Y(z) - 0.5z^{-1}Y(z) &= 0.5X(z) \\\\ (1 - 0.5z^{-1})Y(z) &= 0.5X(z) \\\\ H(z) &= \\frac{Y(z)}{X(z)} = \\frac{0.5}{1 - 0.5z^{-1}} = \\frac{0.5}{1 - 0.5z^{-1}}\\cdot\\frac{z}{z} = \\frac{0.5z}{z - 0.5} \\end{aligned}',
      },
      {
        stepTitle: 'Identifikasi Zero, Pole & Uji Kestabilan Bidang-Z',
        formulaName: 'Kriteria Kestabilan BIBO Sistem Diskrit Kausal',
        formulaTex: '\\text{Stabil BIBO} \\iff |p_i| < 1 \\quad (\\text{seluruh pole di dalam lingkaran satuan})',
        explanation:
          'Zero diperoleh dari pembilang $= 0$ ($0.5z = 0$), sedangkan pole diperoleh dari penyebut $= 0$ ($z - 0.5 = 0$).',
        derivationTex:
          '\\begin{aligned} \\text{Zero} &: z = 0 \\\\ \\text{Pole} &: p = 0.5 \\implies |p| = 0.5 < 1 \\quad \\text{(Di dalam lingkaran satuan } |z|=1 \\implies \\text{Stabil BIBO ✓)} \\end{aligned}',
      },
      {
        stepTitle: 'Hitung Respons Impuls h[n] & Penguatan DC H(1)',
        formulaName: 'Pasangan Transformasi Z Eksponensial Diskrit',
        formulaTex: '\\mathcal{Z}^{-1}\\!\\left\\{\\frac{z}{z - a}\\right\\} = a^n u[n] \\;(|z| > |a|), \\qquad H_{\\text{DC}} = H(e^{j0}) = H(1)',
        explanation:
          'Tarik konstanta $0.5$ ke depan untuk mencocokkan bentuk standar $\\frac{z}{z-a}$, lalu evaluasi $H(z)$ pada $z = 1$ (frekuensi $\\Omega = 0$).',
        derivationTex:
          '\\begin{aligned} h[n] &= 0.5\\,\\mathcal{Z}^{-1}\\!\\left\\{\\frac{z}{z - 0.5}\\right\\} = 0.5(0.5)^n u[n] = (0.5)^{n+1}u[n] \\\\[4pt] H(1) &= \\frac{0.5(1)}{1 - 0.5} = \\frac{0.5}{0.5} = 1 \\end{aligned}',
      },
    ],
    kesimpulanTex:
      'H(z) = \\frac{0.5z}{z - 0.5}, \\quad p = 0.5\\;(\\text{Stabil BIBO}), \\quad h[n] = (0.5)^{n+1}u[n], \\quad H(1) = 1',
    verifikasiCepat:
      'Cek jumlah deret geometri respons impuls: $\\sum_{n=0}^{\\infty} h[n] = \\sum_{n=0}^{\\infty} 0.5(0.5)^n = \\frac{0.5}{1 - 0.5} = 1 = H(1)$ ✓ (sinyal konstan lolos tanpa pengurangan!).',
  },
};
