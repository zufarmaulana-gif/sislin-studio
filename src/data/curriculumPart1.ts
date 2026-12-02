import { CurriculumModule } from './types';

export const CURRICULUM_PART_1: CurriculumModule[] = [
  {
    id: 'mod-1-linearity-norms',
    number: 1,
    title: 'Sistem, Linearitas (Superposisi), Ruang Vektor & Norma',
    shortTitle: 'Linearitas & Norma',
    slides: 'Slide 1 & Slide 2',
    track: 'core-uas',
    examWeight: 'Fondasi Wajib (10–15%)',
    summary:
      'Memahami definisi sistem (input → output), dua syarat mutlak linearitas (homogenitas & aditivitas), pemodelan sinyal sebagai vektor dalam ruang vektor, basis/dimensi, serta pengukuran energi & error menggunakan norma L1, L2, dan L∞.',
    intuition:
      'Sistem adalah proses yang mengubah masukan $x(t)$ menjadi keluaran $y(t)$. Sebuah sistem disebut **linear** jika ia patuh pada prinsip **superposisi**: menggandakan input menggandakan output, dan menjumlahkan dua input menghasilkan jumlah kedua output-nya. Agar analisis seragam, sinyal & state kita pandang sebagai **vektor** dalam ruang vektor, lalu ukurannya diukur dengan **norma** (seperti generalisasi teorema Pythagoras).',
    physicalAnalogy:
      'Bayangkan resistor ideal ($V = I R$): tegangan $2\\times$ lipat menghasilkan arus $2\\times$ lipat (Linear). Bandingkan dengan dioda ($I = I_s(e^{V_d/(\\eta V_T)}-1)$): melengkung eksponensial sehingga $f(2V) \\neq 2f(V)$ (Nonlinear). Suspensi mobil sebenarnya nonlinear, namun untuk gundukan kecil dapat diaproksimasi sebagai sistem pegas-peredam linear!',
    keyConcepts: [
      {
        heading: 'Dua Syarat Sistem Linear (Prinsip Superposisi)',
        bullets: [
          '**Homogenitas (Scaling)**: Jika $x(t) \\to y(t)$, maka $a\\,x(t) \\to a\\,y(t)$ untuk sembarang skalar $a$.',
          '**Aditivitas (Superposition)**: Jika $x_1(t) \\to y_1(t)$ dan $x_2(t) \\to y_2(t)$, maka $x_1(t)+x_2(t) \\to y_1(t)+y_2(t)$.',
          'Gabungan keduanya: $T\\{\\alpha x_1 + \\beta x_2\\} = \\alpha T\\{x_1\\} + \\beta T\\{x_2\\}$.',
          '**Syarat cepat gugur (Zero-Input Test)**: Untuk sistem linear murni, input $x=0$ wajib menghasilkan output $y=0$. Contoh: $y = 2x + 3$ **TIDAK linear** karena memiliki offset $+3$ (saat $x=0, y=3 \\neq 0$).',
        ],
      },
      {
        heading: 'Ruang Vektor, Basis & Dimensi (Slide 2)',
        bullets: [
          'Ruang vektor adalah himpunan vektor yang tertutup terhadap penjumlahan vektor dan perkalian skalar, serta memuat **vektor nol** (keadaan null).',
          '**Basis**: Himpunan minimal vektor bebas linear yang dapat dikombinasikan untuk membentuk seluruh vektor di ruang tersebut. Di $\\mathbb{R}^2$, basis standar adalah $\\hat{i} = [1, 0]^T$ dan $\\hat{j} = [0, 1]^T$.',
          '**Dimensi**: Banyaknya vektor dalam sebuah basis (di $\\mathbb{R}^n$, dimensinya adalah $n$).',
        ],
      },
      {
        heading: 'Norma Vektor & Aplikasinya dalam Sistem',
        bullets: [
          '**Norma $L_2$ (Euclidean)**: $\\|x\\|_2 = \\sqrt{x_1^2 + x_2^2 + \\dots + x_n^2}$. Kuadratnya $\\|x\\|_2^2$ menyatakan **Energi Total Sinyal**.',
          '**Norma $L_1$ (Manhattan)**: $\\|x\\|_1 = |x_1| + |x_2| + \\dots + |x_n|$ (jarak blok kota).',
          '**Norma $L_\\infty$ (Max Norm)**: $\\|x\\|_\\infty = \\max(|x_1|, |x_2|, \\dots, |x_n|)$ (amplitudo puncak).',
          'Kegunaan: mengukur **energi sinyal**, **kestabilan (boundedness)** state sistem, serta **error analysis** $\\|y_{\\text{target}} - y_{\\text{aktual}}\\|$.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Prinsip Superposisi',
        tex: 'T\\{\\alpha x_1(t) + \\beta x_2(t)\\} = \\alpha T\\{x_1(t)\\} + \\beta T\\{x_2(t)\\}',
        note: 'Syarat perlu & cukup sistem bersifat linear.',
      },
      {
        label: 'Norma L1, L2, L∞',
        tex: '\\|x\\|_1 = \\sum_{i=1}^n |x_i|, \\quad \\|x\\|_2 = \\sqrt{\\sum_{i=1}^n x_i^2}, \\quad \\|x\\|_\\infty = \\max_i |x_i|',
        note: 'Energi sinyal diskrit: E = ||x||₂².',
      },
      {
        label: 'Model Dioda (Contoh Nonlinear)',
        tex: 'I = I_s\\left(e^{\\frac{V_d}{\\eta V_T}} - 1\\right)',
        note: 'Gagal uji homogenitas & aditivitas karena eksponensial.',
      },
    ],
    caseStudies: [
      {
        id: 'cs-1-1',
        title: 'Uji Formal Linearitas: Hukum Ohm vs Sistem dengan Offset vs Dioda',
        source: 'Slide 1 (Hal. 4–8)',
        difficulty: 'Dasar',
        problem:
          'Uji apakah sistem berikut bersifat linear: (1) $I(V) = \\frac{1}{R}V$, (2) $y(t) = 3x(t) + 5$, dan (3) $I(V_d) = I_s(e^{V_d/(\\eta V_T)} - 1)$.',
        steps: [
          {
            title: 'Uji Sistem (1): Hukum Ohm I = V / R',
            explanation:
              'Periksa Homogenitas dan Aditivitas secara eksplisit dengan konstanta $R$ tetap.',
            tex: 'I(aV) = \\frac{aV}{R} = a\\,I(V) \\quad \\text{(Homogen ✓)} \\\\ I(V_1 + V_2) = \\frac{V_1 + V_2}{R} = \\frac{V_1}{R} + \\frac{V_2}{R} = I_1 + I_2 \\quad \\text{(Aditif ✓)}',
          },
          {
            title: 'Uji Sistem (2): y(t) = 3x(t) + 5 (Afinitas / Offset)',
            explanation:
              'Coba uji homogenitas dengan $a = 2$ (atau langsung uji $x = 0$).',
            tex: 'T\\{2x\\} = 3(2x) + 5 = 6x + 5 \\neq 2\\,T\\{x\\} = 2(3x + 5) = 6x + 10',
          },
          {
            title: 'Uji Sistem (3): Dioda Eksponensial',
            explanation:
              'Karena $e^{a V_d} \\neq a e^{V_d}$ dan $e^{V_1+V_2} = e^{V_1} e^{V_2} \\neq e^{V_1} + e^{V_2}$, keduanya gagal.',
            tex: 'I(V_1 + V_2) = I_s(e^{(V_1+V_2)/(\\eta V_T)} - 1) \\neq I(V_1) + I(V_2)',
          },
        ],
        finalAnswerTex: '\\text{(1) Linear; \\quad (2) Nonlinear (ada offset +5); \\quad (3) Nonlinear (eksponensial)}',
        keyTakeaway:
          'Jangan tertipu oleh grafik garis lurus $y = mx + c$: jika $c \\neq 0$, sistem tersebut **bukan linear** dalam teori sistem (melainkan affine), karena tidak memenuhi superposisi!',
      },
      {
        id: 'cs-1-2',
        title: 'Menghitung Norma L1, L2, L∞ dan Energi Sinyal Error',
        source: 'Slide 2 (Hal. 11–13)',
        difficulty: 'Dasar',
        problem:
          'Diketahui vektor sinyal keluaran aktual $y = [3, -4, 0]^T$ dan sinyal target $y_{\\text{ref}} = [1, 0, -2]^T$. Hitung norma $L_1, L_2, L_\\infty$ dari $y$, energi sinyal $y$, serta error Euclidean $\\|y_{\\text{ref}} - y\\|_2$.',
        steps: [
          {
            title: 'Hitung Norma L1, L2, dan L∞ untuk y = [3, -4, 0]ᵀ',
            explanation: 'Substitusikan komponen vektor ke definisi masing-masing norma.',
            tex: '\\|y\\|_1 = |3| + |-4| + |0| = 7 \\\\ \\|y\\|_2 = \\sqrt{3^2 + (-4)^2 + 0^2} = \\sqrt{25} = 5 \\\\ \\|y\\|_\\infty = \\max(|3|, |-4|, |0|) = 4',
          },
          {
            title: 'Hitung Energi Sinyal y',
            explanation: 'Energi sinyal sama dengan kuadrat norma $L_2$.',
            tex: 'E_y = \\|y\\|_2^2 = 5^2 = 25',
          },
          {
            title: 'Hitung Vektor Error e = y_ref - y dan Norma Euclidean-nya',
            explanation: 'Kurangkan komponen per komponen, lalu cari norma $L_2$.',
            tex: 'e = \\begin{bmatrix}1 - 3 \\\\ 0 - (-4) \\\\ -2 - 0\\end{bmatrix} = \\begin{bmatrix}-2 \\\\ 4 \\\\ -2\\end{bmatrix} \\implies \\|e\\|_2 = \\sqrt{(-2)^2 + 4^2 + (-2)^2} = \\sqrt{24} = 2\\sqrt{6} \\approx 4.90',
          },
        ],
        finalAnswerTex: '\\|y\\|_1 = 7,\\; \\|y\\|_2 = 5,\\; \\|y\\|_\\infty = 4,\\; E_y = 25,\\; \\|e\\|_2 = 2\\sqrt{6}',
        keyTakeaway:
          'Selalu perhatikan urutan nilai norma: untuk vektor mana pun berlaku $\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1$. Cek ini sebagai sanity-check di ujian!',
      },
    ],
    examTraps: [
      'Menyebut $y = mx + b$ ($b \\neq 0$) sebagai sistem linear — salah! Selalu uji $T\\{0\\} = 0$ dulu.',
      'Lupa tanda nilai mutlak pada norma $L_1$ dan $L_\\infty$ saat ada komponen bernilai negatif.',
      'Tertukar antara norma $L_2$ ($\\sqrt{\\sum x_i^2}$) dengan energi sinyal ($\\|x\\|_2^2 = \\sum x_i^2$).',
    ],
    recommendedLab: 'matrix',
    recommendedLabLabel: 'Buka Lab Vektor, Norma & Transformasi 2D',
  },
  {
    id: 'mod-2-matrices-statespace',
    number: 2,
    title: 'Matriks, Transformasi Linier & Pengantar Model State-Space',
    shortTitle: 'Matriks & State-Space',
    slides: 'Slide 3',
    track: 'core-uas',
    examWeight: 'Inti Esai No. 1 (15%)',
    summary:
      'Memahami matriks sebagai transformasi linier (scaling, rotasi, refleksi), sifat matriks (non-komutatif, identitas, invers), serta bagaimana menyusun model ruang keadaan (State-Space) $\\dot{x}=Ax+Bu,\\; y=Cx+Du$ dari persamaan diferensial fisik.',
    intuition:
      'Matriks bukan sekadar tabel angka — matriks adalah **mesin transformasi ruang** yang memetakan vektor masukan $x$ menjadi vektor baru $y = Ax$ sambil mempertahankan garis lurus dan titik asal. Dalam sistem dinamis, matriks $A$ mengatur bagaimana state saat ini menghasilkan laju perubahan $\\dot{x}(t)$!',
    physicalAnalogy:
      'Bayangkan grid karet 2D: matriks scaling menarik karet searah sumbu, matriks rotasi memutar seluruh bidang sebesar sudut $\\theta$, dan matriks refleksi membalik bidang seperti cermin. Pada model state-space, $A$ adalah "hukum alam internal" sistem (massa, pegas, redaman), $B$ adalah tuas masukan (gaya luar), $C$ adalah sensor pengukur output, dan $D$ adalah jalur pintas langsung dari input ke output.',
    keyConcepts: [
      {
        heading: 'Matriks sebagai Transformasi Geometris',
        bullets: [
          '**Scaling**: $\\begin{bmatrix}s_x & 0 \\\\ 0 & s_y\\end{bmatrix}$ meregangkan/menyusutkan sumbu $x$ dan $y$.',
          '**Rotasi** (berlawanan jarum jam sejauh $\\theta$): $R(\\theta) = \\begin{bmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{bmatrix}$.',
          '**Refleksi** terhadap sumbu-$y$: $\\begin{bmatrix}-1 & 0 \\\\ 0 & 1\\end{bmatrix}$.',
          '**Sifat Aljabar**: Perkalian matriks **tidak komutatif** ($AB \\neq BA$ secara umum); matriks identitas $I$ mempertahankan vektor; matriks invers $A^{-1}$ membalik transformasi ($AA^{-1} = A^{-1}A = I$, ada jika $\\det(A) \\neq 0$).',
        ],
      },
      {
        heading: 'Model Ruang Keadaan (State-Space) — 4 Matriks Kunci',
        bullets: [
          'Persamaan keadaan: $\\dot{x}(t) = A x(t) + B u(t)$ dan persamaan keluaran: $y(t) = C x(t) + D u(t)$.',
          '**$A$ (System Matrix, $n\\times n$)**: Mengatur dinamika internal sistem.',
          '**$B$ (Input Matrix, $n\\times m$)**: Memetakan sinyal kontrol $u(t)$ ke laju state.',
          '**$C$ (Output Matrix, $p\\times n$)**: Memetakan vektor state $x(t)$ ke output terukur $y(t)$.',
          '**$D$ (Feedforward Matrix, $p\\times m$)**: Memetakan input langsung ke output (sering kali $D=0$ pada sistem fisik murni).',
        ],
      },
      {
        heading: 'Resep Wajib UAS: Mengubah ODE Orde-n ke State-Space',
        bullets: [
          'Diberikan ODE orde-2: $m\\ddot{y} + b\\dot{y} + ky = u(t)$.',
          'Pilih variabel state: $x_1 = y$ (posisi) dan $x_2 = \\dot{y}$ (kecepatan).',
          'Turunkan masing-masing: $\\dot{x}_1 = x_2$, dan $\\dot{x}_2 = \\ddot{y} = -\\frac{k}{m}x_1 - \\frac{b}{m}x_2 + \\frac{1}{m}u(t)$.',
          'Susun ke dalam matriks $A, B, C, D$!',
        ],
      },
    ],
    formulas: [
      {
        label: 'Model State-Space Kontinu',
        tex: '\\dot{x}(t) = Ax(t) + Bu(t), \\qquad y(t) = Cx(t) + Du(t)',
        note: 'Bentuk standar untuk analisis SISO maupun MIMO.',
      },
      {
        label: 'Invers Matriks 2×2 (Wajib Hafal)',
        tex: 'M = \\begin{bmatrix}a & b \\\\ c & d\\end{bmatrix} \\implies M^{-1} = \\frac{1}{ad-bc}\\begin{bmatrix}d & -b \\\\ -c & a\\end{bmatrix}',
        note: 'Kunci cepat mencari P⁻¹ saat diagonalisasi eᴬᵗ!',
      },
      {
        label: 'Bentuk Kanonik Massa-Pegas-Peredam',
        tex: 'A = \\begin{bmatrix}0 & 1 \\\\ -k/m & -b/m\\end{bmatrix}, \\; B = \\begin{bmatrix}0 \\\\ 1/m\\end{bmatrix}, \\; C = \\begin{bmatrix}1 & 0\\end{bmatrix}, \\; D = [0]',
        note: 'Dengan state x₁ = y (posisi) dan x₂ = ẏ (kecepatan).',
      },
    ],
    caseStudies: [
      {
        id: 'cs-2-1',
        title: 'Mengubah Rangkaian RLC Seri / Sistem Orde-2 Menjadi State-Space',
        source: 'Slide 3 & Slide 4 (Klasik UAS)',
        difficulty: 'Klasik UAS',
        problem:
          'Sebuah sistem mekanik mengikuti persamaan diferensial $2\\ddot{y}(t) + 6\\dot{y}(t) + 4y(t) = 2u(t)$ dengan keluaran yang diukur adalah posisi $y(t)$. Bentuklah representasi State-Space lengkap $(A, B, C, D)$.',
        steps: [
          {
            title: 'Langkah 1: Bagi dengan koefisien turunan tertinggi',
            explanation: 'Isolasi $\\ddot{y}(t)$ di ruas kiri dengan membagi seluruh persamaan oleh $2$.',
            tex: '\\ddot{y}(t) + 3\\dot{y}(t) + 2y(t) = u(t) \\implies \\ddot{y} = -2y - 3\\dot{y} + u(t)',
          },
          {
            title: 'Langkah 2: Definisikan variabel state',
            explanation: 'Karena orde ODE adalah 2, kita membutuhkan 2 variabel state.',
            tex: 'x_1 = y, \\qquad x_2 = \\dot{y}',
          },
          {
            title: 'Langkah 3: Tulis persamaan turunan orde pertama',
            explanation: 'Nyatakan $\\dot{x}_1$ dan $\\dot{x}_2$ hanya dalam $x_1, x_2, u$.',
            tex: '\\dot{x}_1 = x_2 \\\\ \\dot{x}_2 = -2x_1 - 3x_2 + u(t)',
          },
          {
            title: 'Langkah 4: Susun ke dalam bentuk matriks A, B, C, D',
            explanation: 'Karena output $y = x_1 = 1\\cdot x_1 + 0\\cdot x_2 + 0\\cdot u$, diperoleh:',
            tex: '\\dot{x} = \\begin{bmatrix}0 & 1 \\\\ -2 & -3\\end{bmatrix}x + \\begin{bmatrix}0 \\\\ 1\\end{bmatrix}u, \\qquad y = \\begin{bmatrix}1 & 0\\end{bmatrix}x + [0]u',
          },
        ],
        finalAnswerTex: 'A=\\begin{bmatrix}0 & 1 \\\\ -2 & -3\\end{bmatrix},\\; B=\\begin{bmatrix}0 \\\\ 1\\end{bmatrix},\\; C=\\begin{bmatrix}1 & 0\\end{bmatrix},\\; D=0',
        keyTakeaway:
          'Perhatikan! Matriks $A$ hasil konversi ini sama persis dengan MIMO Case Study 2 di Slide 5 — kuasai pola baris bawah $[-a_0, -a_1]$ ini!',
      },
    ],
    examTraps: [
      'Lupa membagi koefisien turunan tertinggi $m$ sebelum mengisi baris bawah matriks $A$ dan $B$.',
      'Salah tanda negatif saat memindahkan $b\\dot{y} + ky$ ke ruas kanan ($\\ddot{y} = -\\frac{k}{m}y - \\frac{b}{m}\\dot{y}$).',
      'Tertukar urutan kolom pada baris kedua: kolom pertama adalah koefisien $x_1 = y$ ($-k/m$), kolom kedua koefisien $x_2 = \\dot{y}$ ($-b/m$).',
    ],
    recommendedLab: 'matrix',
    recommendedLabLabel: 'Buka Lab Transformasi Matriks 2D & State-Space',
  },
  {
    id: 'mod-3-eigenvalues',
    number: 3,
    title: 'Eigenvalue, Eigenvector, Bukti Kontradiksi & Massa-Pegas-Peredam',
    shortTitle: 'Eigenvalue & Modes',
    slides: 'Slide 4',
    track: 'core-uas',
    examWeight: 'Sangat Tinggi — Esai No. 1 (20%)',
    summary:
      'Memahami arah invarian (eigenvector) dan faktor skala (eigenvalue) dari $Ax = \\lambda x$, bukti kontradiksi mengapa $\\det(A-\\lambda I)=0$, cara menghitung eigen manual, serta interpretasi fisis mode alami (overdamped, underdamped, unstable) pada sistem massa-pegas-peredam.',
    intuition:
      'Ketika matriks $A$ memutar dan meregangkan seluruh vektor di ruang, ternyata ada beberapa **arah istimewa** yang tidak berbelok sedikit pun — vektor di arah itu hanya memanjang, memendek, atau berbalik $180^\\circ$. Arah istimewa itulah **Eigenvector** ($v$), dan faktor pengalinya adalah **Eigenvalue** ($\\lambda$). Pada sistem dinamis $\\dot{x}=Ax$, eigenvector adalah **mode getar alami** dan eigenvalue menentukan kecepatan peluruhan ($\\sigma$) dan frekuensi osilasinya ($\\omega$)!',
    physicalAnalogy:
      'Seperti **senar gitar** yang dipetik (Slide 4 Hal. 13): bagaimana pun cara memetiknya, getarannya selalu merupakan gabungan nada-nada alami (harmonik) senar tersebut. **Eigenvector** adalah bentuk mode getarnya, sedangkan **Eigenvalue** menentukan frekuensi nada serta seberapa cepat suaranya meredup.',
    keyConcepts: [
      {
        heading: 'Bukti Kontradiksi Persamaan Karakteristik det(A − λI) = 0 (Sering Keluar!)',
        bullets: [
          'Dari $Ax = \\lambda x$ ($x \\neq 0$), susun ulang menjadi $(A - \\lambda I)x = 0$.',
          '**Asumsi yang dikontradiksikan**: Andaikan $(A - \\lambda I)$ **non-singular** ($\\det \\neq 0$), sehingga memiliki invers $(A - \\lambda I)^{-1}$.',
          '**Langkah Aljabar**: Kalikan kedua ruas dari kiri dengan $(A - \\lambda I)^{-1} \\implies (A - \\lambda I)^{-1}(A - \\lambda I)x = (A - \\lambda I)^{-1}0 \\implies Ix = 0 \\implies x = 0$.',
          '**Kontradiksi**: $x = 0$ bertentangan dengan syarat eigenvector ($x \\neq 0$). Maka $(A - \\lambda I)$ **wajib singular**, sehingga $\\det(A - \\lambda I) = 0$!',
        ],
      },
      {
        heading: 'Klasifikasi Redaman & Kestabilan dari Eigenvalue',
        bullets: [
          '**Real Negatif Berbeda** ($\\lambda_1, \\lambda_2 < 0,\\; \\lambda_1 \\neq \\lambda_2$): **Overdamped** — meluruh ke nol tanpa osilasi (Stabil Asimtotik).',
          '**Real Negatif Kembar** ($\\lambda_1 = \\lambda_2 < 0$): **Critically Damped** — kembali tercepat tanpa overshoot (Stabil Asimtotik).',
          '**Kompleks Konjugat di LHP** ($\\lambda = \\sigma \\pm j\\omega,\\; \\sigma < 0$): **Underdamped** — berosilasi dengan frekuensi $\\omega$ sambil meluruh dengan amplop $e^{\\sigma t}$ (Stabil Asimtotik).',
          '**Imajiner Murni Tunggal** ($\\text{Re}(\\lambda) = 0$, tidak berulang): **Marginally Stable** (osilasi konstan atau konstan tetap). Jika berulang pada sumbu imajiner $\\implies$ **Tidak Stabil**!',
          '**Ada $\\text{Re}(\\lambda) > 0$**: **Tidak Stabil** — tumbuh eksponensial tak terbatas!',
        ],
      },
    ],
    formulas: [
      {
        label: 'Definisi Eigen & Persamaan Karakteristik',
        tex: 'Av = \\lambda v \\;(v \\neq 0) \\iff (A - \\lambda I)v = 0 \\implies \\det(A - \\lambda I) = 0',
        note: 'Untuk matriks 2×2: λ² − tr(A)λ + det(A) = 0.',
      },
      {
        label: 'Trik Cepat Cek Eigenvalue 2×2',
        tex: '\\lambda_1 + \\lambda_2 = \\operatorname{tr}(A) = a_{11} + a_{22}, \\qquad \\lambda_1 \\cdot \\lambda_2 = \\det(A)',
        note: 'Gunakan di UAS untuk memverifikasi hasil dalam 3 detik!',
      },
      {
        label: 'Kombinasi Linear Basis Eigenvector',
        tex: 'v = c_1 v_1 + c_2 v_2 \\implies Av = c_1 \\lambda_1 v_1 + c_2 \\lambda_2 v_2',
        note: 'Aksi matriks A berubah menjadi penskalaan sederhana di tiap mode eigen.',
      },
    ],
    caseStudies: [
      {
        id: 'cs-3-1',
        title: 'Mencari Eigenvalue & Eigenvector Matriks Simetris A = [[2,1],[1,2]]',
        source: 'Slide 4 (Hal. 8–9) & Modul Soal 15',
        difficulty: 'Klasik UAS',
        problem:
          'Tentukan seluruh eigenvalue dan eigenvector dari matriks $A = \\begin{bmatrix}2 & 1 \\\\ 1 & 2\\end{bmatrix}$, lalu simpulkan sifat kestabilannya jika digunakan pada $\\dot{x} = Ax$.',
        steps: [
          {
            title: 'Langkah 1: Susun persamaan karakteristik det(A − λI) = 0',
            explanation: 'Kurangkan $\\lambda$ pada diagonal utama lalu hitung determinannya.',
            tex: '\\det\\begin{bmatrix}2-\\lambda & 1 \\\\ 1 & 2-\\lambda\\end{bmatrix} = (2-\\lambda)^2 - 1 = \\lambda^2 - 4\\lambda + 3 = 0',
          },
          {
            title: 'Langkah 2: Faktorkan untuk mendapatkan eigenvalue',
            explanation: 'Cek cepat: $\\lambda_1+\\lambda_2 = 4 = \\operatorname{tr}(A)$ dan $\\lambda_1\\lambda_2 = 3 = \\det(A)$. Cocok!',
            tex: '(\\lambda - 1)(\\lambda - 3) = 0 \\implies \\lambda_1 = 1, \\quad \\lambda_2 = 3',
          },
          {
            title: 'Langkah 3: Cari Eigenvector untuk λ₁ = 1',
            explanation: 'Substitusi $\\lambda_1 = 1$ ke $(A - \\lambda_1 I)v_1 = 0$.',
            tex: '\\begin{bmatrix}1 & 1 \\\\ 1 & 1\\end{bmatrix}\\begin{bmatrix}x_1 \\\\ x_2\\end{bmatrix} = \\begin{bmatrix}0 \\\\ 0\\end{bmatrix} \\implies x_1 + x_2 = 0 \\implies x_2 = -x_1 \\implies v_1 = \\begin{bmatrix}1 \\\\ -1\\end{bmatrix}',
          },
          {
            title: 'Langkah 4: Cari Eigenvector untuk λ₂ = 3 & Cek Kestabilan',
            explanation: 'Substitusi $\\lambda_2 = 3$ ke $(A - \\lambda_2 I)v_2 = 0$. Karena $\\lambda_1=1>0$ dan $\\lambda_2=3>0$, sistem $\\dot{x}=Ax$ **Tidak Stabil** (tumbuh seperti $e^t$ dan $e^{3t}$).',
            tex: '\\begin{bmatrix}-1 & 1 \\\\ 1 & -1\\end{bmatrix}\\begin{bmatrix}x_1 \\\\ x_2\\end{bmatrix} = \\begin{bmatrix}0 \\\\ 0\\end{bmatrix} \\implies -x_1 + x_2 = 0 \\implies v_2 = \\begin{bmatrix}1 \\\\ 1\\end{bmatrix}',
          },
        ],
        finalAnswerTex: '\\lambda_1 = 1,\\; v_1 = \\begin{bmatrix}1\\\\-1\\end{bmatrix}; \\quad \\lambda_2 = 3,\\; v_2 = \\begin{bmatrix}1\\\\1\\end{bmatrix} \\quad (\\text{Tidak Stabil})',
        keyTakeaway:
          'Selalu uji ulang hasil eigenvector Anda: kalikan $Av_1$! Di sini $\\begin{bmatrix}2&1\\\\1&2\\end{bmatrix}\\begin{bmatrix}1\\\\-1\\end{bmatrix} = \\begin{bmatrix}1\\\\-1\\end{bmatrix} = 1\\cdot v_1$ ✓.',
      },
    ],
    examTraps: [
      'Menulis eigenvector $v = [0, 0]^T$ — salah fatal! Eigenvector harus vektor **tak-nol**.',
      'Salah mengira $\\lambda_1=1, \\lambda_2=3$ stabil karena keduanya real — padahal dalam sistem waktu-kontinu $\\dot{x}=Ax$, stabilitas mensyaratkan $\\text{Re}(\\lambda) < 0$ (negatif!), bukan $|\\lambda|<1$ (itu untuk sistem diskrit/bidang-$z$!).',
      'Saat diminta bukti kontradiksi $\\det(A-\\lambda I)=0$, lupa menyebutkan asumsi awal "andaikan $(A-\\lambda I)$ non-singular sehingga memiliki invers".',
    ],
    recommendedLab: 'matrix',
    recommendedLabLabel: 'Buka Lab Eigenvalue, Phase Portrait & Massa-Pegas',
  },
  {
    id: 'mod-4-solving-statespace',
    number: 4,
    title: 'Solusi Lengkap State-Space: Matriks Eksponensial eᴬᵗ & Variation of Parameters',
    shortTitle: 'Solusi State-Space (eᴬᵗ)',
    slides: 'Slide 5',
    track: 'core-uas',
    examWeight: 'Sangat Tinggi — Esai No. 1 (20%)',
    summary:
      'Menurunkan dan menghitung solusi penuh $\\dot{x}(t)=Ax(t)+Bu(t)$ sebagai superposisi solusi homogen ($e^{At}x(0)$) dan solusi paksa ($\\int_0^t e^{A(t-\\tau)}Bu(\\tau)d\\tau$), termasuk pembuktian diagonalisasi $e^{At}=Pe^{Dt}P^{-1}$ dan 4 studi kasus SISO/MIMO dari Slide 5.',
    intuition:
      'Untuk persamaan skalar $\\dot{x} = ax$, solusinya adalah $x(t) = e^{at}x(0)$. Untuk sistem matriks $\\dot{x} = Ax$, bentuknya persis sama: $x(t) = e^{At}x(0)$! Matriks $e^{At}$ disebut **Matriks Transisi Keadaan** ($\\Phi(t)$). Karena menghitung deret Taylor tak hingga $I + At + \\frac{(At)^2}{2!} + \\dots$ terlalu lama, kita ubah sudut pandang ke basis eigenvector ($A = PDP^{-1}$) sehingga matriksnya menjadi diagonal dan eksponensialnya tinggal $e^{\\lambda_i t}$ pada diagonalnya!',
    physicalAnalogy:
      'Integral konvolusi $\\int_0^t e^{A(t-\\tau)}Bu(\\tau)d\\tau$ ibarat **memori akumulatif** sistem: bayangkan masukan kontinu $u(\\tau)$ sebagai deretan dorongan impuls kecil pada setiap momen masa lalu $\\tau$. Setiap dorongan berkekuatan $Bu(\\tau)$ masih meninggalkan gema yang meluruh sejauh selang waktu $(t-\\tau)$ melalui $e^{A(t-\\tau)}$, dan integral menjumlahkan seluruh gema tersebut hingga saat ini $t$.',
    keyConcepts: [
      {
        heading: 'Bukti Diagonalisasi eᴬᵗ = P eᴰᵗ P⁻¹ (Slide 5 Hal. 7–11)',
        bullets: [
          'Dari $Av_i = \\lambda_i v_i$, gabungkan $v_i$ menjadi kolom matriks $P$ dan $\\lambda_i$ ke matriks diagonal $D$: $AP = PD \\implies A = PDP^{-1}$.',
          'Perpangkatan matriks saling meniadakan di tengah ($P^{-1}P = I$): $A^k = (PDP^{-1})^k = P D^k P^{-1}$.',
          'Substitusi ke deret Taylor: $e^{At} = \\sum_{k=0}^\\infty \\frac{A^k t^k}{k!} = P\\left(\\sum_{k=0}^\\infty \\frac{(Dt)^k}{k!}\\right)P^{-1} = P e^{Dt} P^{-1}$.',
          'Sifat wajib hafal pada $t = 0$: $\\Phi(0) = e^{A\\cdot 0} = I$ (matriks identitas!).',
        ],
      },
      {
        heading: 'Penurunan 4 Langkah Variation of Parameters (Slide 5 Hal. 12–16)',
        bullets: [
          '**Step 1**: Misalkan solusi berbentuk $x(t) = e^{At}z(t)$.',
          '**Step 2**: Turunkan dengan aturan perkalian: $\\dot{x} = Ae^{At}z + e^{At}\\dot{z} = A(e^{At}z) + Bu \\implies e^{At}\\dot{z}(t) = Bu(t)$.',
          '**Step 3**: Kalikan kiri dengan $e^{-At}$ lalu integralkan dari $0$ ke $t$: $z(t) - z(0) = \\int_0^t e^{-A\\tau}Bu(\\tau)d\\tau$.',
          '**Step 4**: Karena $z(0) = x(0)$, kalikan kiri dengan $e^{At}$: $x(t) = e^{At}x(0) + \\int_0^t e^{A(t-\\tau)}Bu(\\tau)d\\tau$.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Solusi Lengkap State-Space (Variation of Parameters)',
        tex: 'x(t) = \\underbrace{e^{At}x(0)}_{\\text{Homogen (Zero-Input)}} + \\underbrace{\\int_0^t e^{A(t-\\tau)} B u(\\tau)\\,d\\tau}_{\\text{Paksa / Konvolusi (Zero-State)}}',
        note: 'Berlaku untuk semua sistem LTI kontinu (SISO maupun MIMO).',
      },
      {
        label: 'Matriks Eksponensial via Diagonalisasi',
        tex: 'A = PDP^{-1} \\implies e^{At} = P e^{Dt} P^{-1}, \\quad e^{Dt} = \\operatorname{diag}\\left(e^{\\lambda_1 t}, \\dots, e^{\\lambda_n t}\\right)',
        note: 'Pastikan selalu cek: e^(A·0) = I dan (d/dt e^(At))|_{t=0} = A!',
      },
      {
        label: 'Integral Kunci Masukan Sinusoida',
        tex: '\\int e^{a\\tau}\\cos(b\\tau)\\,d\\tau = \\frac{e^{a\\tau}}{a^2+b^2}\\left(a\\cos(b\\tau) + b\\sin(b\\tau)\\right) + C',
        note: 'Dipakai langsung pada SISO Case Study 2 di Slide 5.',
      },
    ],
    caseStudies: [
      {
        id: 'cs-4-1',
        title: 'SISO Case Study 1 & 2: Input Konstan dan Input Sinusoida',
        source: 'Slide 5 (Hal. 19–24) & Modul Soal 19',
        difficulty: 'Dasar',
        problem:
          '(a) Selesaikan $\\dot{x}(t) = -2x(t) + 3u(t)$ dengan $u(t)=1,\\; x(0)=5$. (b) Selesaikan $\\dot{x}(t) = -x(t) + u(t)$ dengan $u(t) = 2\\cos(t),\\; x(0)=0$.',
        steps: [
          {
            title: 'Bagian (a): Solusi Homogen & Paksa untuk Input Konstan',
            explanation: 'Dengan $a=-2,\\; b=3,\\; x(0)=5,\\; u(\\tau)=1$:',
            tex: 'x_h(t) = e^{-2t}(5) = 5e^{-2t} \\\\ x_p(t) = \\int_0^t e^{-2(t-\\tau)}(3)\\,d\\tau = 3e^{-2t}\\left[\\frac{e^{2\\tau}}{2}\\right]_0^t = \\frac{3}{2} - \\frac{3}{2}e^{-2t}',
          },
          {
            title: 'Bagian (a): Gabungkan Solusi Total',
            explanation: 'Jumlahkan $x_h + x_p$, lalu cek $x(0) = \\frac{3}{2} + \\frac{7}{2} = 5$ ✓!',
            tex: 'x(t) = 5e^{-2t} + \\frac{3}{2} - \\frac{3}{2}e^{-2t} = \\frac{3}{2} + \\frac{7}{2}e^{-2t}',
          },
          {
            title: 'Bagian (b): Solusi Paksa untuk Input Sinusoida u(t) = 2 cos(t)',
            explanation: 'Karena $x(0)=0$, maka $x_h(t)=0$. Keluarkan $e^{-t}$ dan gunakan rumus integral eksponensial-kosinus ($a=1, b=1$).',
            tex: 'x(t) = 2e^{-t}\\int_0^t e^\\tau\\cos(\\tau)\\,d\\tau = 2e^{-t}\\left[\\frac{e^\\tau}{2}(\\cos\\tau + \\sin\\tau)\\right]_0^t = e^{-t}\\left(e^t(\\cos t + \\sin t) - 1\\right)',
          },
        ],
        finalAnswerTex: '\\text{(a) } x(t) = \\frac{3}{2} + \\frac{7}{2}e^{-2t}; \\qquad \\text{(b) } x(t) = \\cos(t) + \\sin(t) - e^{-t}',
        keyTakeaway:
          'Perhatikan bagian (b): suku $-e^{-t}$ adalah transien yang meluruh ke nol, sedangkan $\\cos(t)+\\sin(t) = \\sqrt{2}\\cos(t - 45^\\circ)$ adalah respons steady-state sinusoida yang persis cocok dengan $H(j1) = \\frac{1}{1+j1}$!',
      },
      {
        id: 'cs-4-2',
        title: 'MIMO Case Study 2 (WAJIB KUASAI!): Matriks Non-Diagonal via Diagonalisasi',
        source: 'Slide 5 (Hal. 28–31) — Favorit Esai UAS!',
        difficulty: 'Klasik UAS',
        problem:
          'Selesaikan sistem state-space $\\dot{x}(t) = \\begin{bmatrix}0 & 1 \\\\ -2 & -3\\end{bmatrix}x(t) + \\begin{bmatrix}0 \\\\ 1\\end{bmatrix}u(t)$ untuk input step $u(t) = 1$ dan kondisi awal $x(0) = \\begin{bmatrix}0 \\\\ 0\\end{bmatrix}$.',
        steps: [
          {
            title: 'Langkah 1: Cari Eigenvalue & Eigenvector matriks A',
            explanation: 'Persamaan karakteristik: $\\det(A-\\lambda I) = \\lambda^2 + 3\\lambda + 2 = (\\lambda+1)(\\lambda+2) = 0$.',
            tex: '\\lambda_1 = -1 \\implies v_1 = \\begin{bmatrix}1 \\\\ -1\\end{bmatrix}; \\qquad \\lambda_2 = -2 \\implies v_2 = \\begin{bmatrix}1 \\\\ -2\\end{bmatrix}',
          },
          {
            title: 'Langkah 2: Bentuk P, D, dan hitung P⁻¹',
            explanation: 'Determinan $\\det(P) = (1)(-2) - (1)(-1) = -1$.',
            tex: 'P = \\begin{bmatrix}1 & 1 \\\\ -1 & -2\\end{bmatrix}, \\quad D = \\begin{bmatrix}-1 & 0 \\\\ 0 & -2\\end{bmatrix}, \\quad P^{-1} = \\frac{1}{-1}\\begin{bmatrix}-2 & -1 \\\\ 1 & 1\\end{bmatrix} = \\begin{bmatrix}2 & 1 \\\\ -1 & -1\\end{bmatrix}',
          },
          {
            title: 'Langkah 3: Hitung eᴬᵗ = P eᴰᵗ P⁻¹',
            explanation: 'Kalikan berurutan dari kiri ke kanan, lalu cek pada $t=0$ apakah hasilnya matriks identitas $I$!',
            tex: 'e^{At} = \\begin{bmatrix}1 & 1 \\\\ -1 & -2\\end{bmatrix}\\begin{bmatrix}e^{-t} & 0 \\\\ 0 & e^{-2t}\\end{bmatrix}\\begin{bmatrix}2 & 1 \\\\ -1 & -1\\end{bmatrix} = \\begin{bmatrix}2e^{-t}-e^{-2t} & e^{-t}-e^{-2t} \\\\ -2e^{-t}+2e^{-2t} & -e^{-t}+2e^{-2t}\\end{bmatrix}',
          },
          {
            title: 'Langkah 4: Hitung Solusi Paksa ∫₀ᵗ eᴬ⁽ᵗ⁻τ⁾ B u(τ) dτ',
            explanation: 'Karena $B=[0, 1]^T$, perkalian $e^{A(t-\\tau)}B$ tinggal mengambil **kolom kedua** dari $e^{A(t-\\tau)}$!',
            tex: 'x(t) = \\int_0^t \\begin{bmatrix}e^{-(t-\\tau)} - e^{-2(t-\\tau)} \\\\ -e^{-(t-\\tau)} + 2e^{-2(t-\\tau)}\\end{bmatrix}d\\tau = \\begin{bmatrix}\\frac{1}{2} - e^{-t} + \\frac{1}{2}e^{-2t} \\\\ e^{-t} - e^{-2t}\\end{bmatrix}',
          },
        ],
        finalAnswerTex: 'x_1(t) = \\frac{1}{2} - e^{-t} + \\frac{1}{2}e^{-2t}, \\qquad x_2(t) = e^{-t} - e^{-2t}',
        keyTakeaway:
          '**Catatan Teliti!** Di Slide 5 hal. 31 terdapat typo faktor $\\frac{1}{2}$ pada integral $e^{-2(t-\\tau)}$ ($\\int_0^t e^{-2u}du = \\frac{1}{2}(1-e^{-2t})$, bukan $1-e^{-2t}$). Selalu cek hasil integral Anda dengan menurunkan kembali: $\\dot{x}_1 = e^{-t}-e^{-2t} = x_2$ ✓ dan $\\dot{x}_2 = -e^{-t}+2e^{-2t} = -2x_1 - 3x_2 + 1$ ✓!',
      },
    ],
    examTraps: [
      'Salah urutan perkalian $P e^{Dt} P^{-1}$ menjadi $P^{-1} e^{Dt} P$ — ingat selalu: $P$ di kiri, $P^{-1}$ di kanan!',
      'Lupa melakukan sanity check $e^{A\\cdot 0} = I$ setelah mengalikan tiga matriks $P e^{Dt} P^{-1}$.',
      'Lupa membagi dengan koefisien eksponen saat mengintegralkan $\\int_0^t e^{-2(t-\\tau)} d\\tau = \\frac{1}{2}(1 - e^{-2t})$.',
    ],
    recommendedLab: 'matrix',
    recommendedLabLabel: 'Buka Lab Kalkulator Otomatis eᴬᵗ & Phase Portrait',
  },
  {
    id: 'mod-5-laplace-transfer',
    number: 5,
    title: 'Transformasi Laplace, Fungsi Alih H(s), Pole-Zero & Solusi ODE',
    shortTitle: 'Laplace & H(s)',
    slides: 'Slide 6',
    track: 'core-uas',
    examWeight: 'Sangat Tinggi — Esai No. 2 (20%)',
    summary:
      'Mengubah persamaan diferensial menjadi aljabar biasa dengan Transformasi Laplace, menyelesaikan ODE lengkap dengan kondisi awal via PFE (akar real berbeda, akar kembar, kompleks konjugat), mendefinisikan Fungsi Alih $H(s)=Y(s)/U(s)$, dan membuktikan Pole $H(s) \\equiv$ Eigenvalue $A$.',
    intuition:
      'Menyelesaikan ODE menggunakan matriks eksponensial menjadi sangat berat untuk orde tinggi. **Transformasi Laplace** adalah "terowongan pintas" dari domain waktu ($t$) ke domain frekuensi kompleks ($s = \\sigma + j\\omega$): operasi turunan $\\frac{d}{dt}$ berubah menjadi perkalian $s$, dan konvolusi berubah menjadi perkalian aljabar $Y(s) = H(s)U(s)$! Setelah disederhanakan dengan Pecahan Parsial (PFE), kita tinggal membacanya balik dari tabel Laplace.',
    physicalAnalogy:
      'Seperti logaritma yang mengubah perkalian rumit menjadi penjumlahan sederhana, Transformasi Laplace mengubah kalkulus persamaan diferensial menjadi aljabar polinomial SMA. **Pole** (akar penyebut) adalah "DNA alami" sistem, sedangkan **Zero** (akar pembilang) adalah frekuensi kompleks yang diblokir total oleh sistem.',
    keyConcepts: [
      {
        heading: 'Sifat Turunan Laplace (Kunci Memasukkan Kondisi Awal!)',
        bullets: [
          'Turunan pertama: $\\mathcal{L}\\{\\dot{y}(t)\\} = sY(s) - y(0)$.',
          'Turunan kedua: $\\mathcal{L}\\{\\ddot{y}(t)\\} = s^2 Y(s) - s\\,y(0) - \\dot{y}(0)$.',
          '**Fungsi Alih $H(s)$**: Didefinisikan sebagai $H(s) = \\left.\\frac{Y(s)}{U(s)}\\right|_{\\text{kondisi awal}=0} = \\frac{N(s)}{D(s)}$.',
          '**Zero**: akar $N(s)=0$; **Pole**: akar $D(s)=0$.',
        ],
      },
      {
        heading: 'Bukti Kesetaraan Pole H(s) = Eigenvalue Matriks A (Slide 6 Hal. 10–12)',
        bullets: [
          'Transformasikan $\\dot{x}=Ax+Bu,\\; y=Cx+Du$ dengan $x(0)=0$: $sX(s) = AX(s) + BU(s) \\implies (sI - A)X(s) = BU(s)$.',
          'Substitusi ke output: $H(s) = \\frac{Y(s)}{U(s)} = C(sI - A)^{-1}B + D = \\frac{C\\,\\operatorname{adj}(sI-A)\\,B}{\\det(sI-A)} + D$.',
          'Penyebut $H(s)$ (yang menentukan pole) adalah $\\det(sI - A) = 0$, identik dengan persamaan karakteristik eigenvalue $\\det(A - \\lambda I) = 0$!',
        ],
      },
      {
        heading: 'Tiga Kasus PFE Invers Laplace Orde-2 (WAJIB KUASAI!)',
        bullets: [
          '**Kasus 1 — Akar Real Berbeda** (Overdamped): $\\frac{s+3}{(s+1)(s+2)} = \\frac{A}{s+1} + \\frac{B}{s+2} \\implies A e^{-t} + B e^{-2t}$.',
          '**Kasus 2 — Akar Real Kembar** (Critically Damped): $\\frac{s+4}{(s+2)^2} = \\frac{A}{s+2} + \\frac{B}{(s+2)^2} \\implies A e^{-2t} + B\\,t\\,e^{-2t}$.',
          '**Kasus 3 — Akar Kompleks Konjugat** (Underdamped): Lengkapi kuadrat penyebut $(s+a)^2 + \\omega^2$, pecah pembilang menjadi bentuk $\\frac{s+a}{(s+a)^2+\\omega^2} \\leftrightarrow e^{-at}\\cos(\\omega t)$ dan $\\frac{\\omega}{(s+a)^2+\\omega^2} \\leftrightarrow e^{-at}\\sin(\\omega t)$!',
        ],
      },
    ],
    formulas: [
      {
        label: 'Definisi Laplace Unilateral',
        tex: 'F(s) = \\mathcal{L}\\{f(t)\\} = \\int_0^\\infty f(t)e^{-st}\\,dt',
        note: 'Mengubah domain waktu t ≥ 0 menjadi domain s = σ + jω.',
      },
      {
        label: 'Pasangan Wajib Hafal',
        tex: '\\delta(t)\\leftrightarrow 1, \\; u(t)\\leftrightarrow \\frac{1}{s}, \\; t\\leftrightarrow \\frac{1}{s^2}, \\; e^{at}\\leftrightarrow \\frac{1}{s-a}, \\; te^{-at}\\leftrightarrow \\frac{1}{(s+a)^2}',
        note: 'Plus: e⁻ᵃᵗ cos(ωt) ↔ (s+a)/[(s+a)²+ω²] dan e⁻ᵃᵗ sin(ωt) ↔ ω/[(s+a)²+ω²].',
      },
      {
        label: 'State-Space ke Fungsi Alih',
        tex: 'H(s) = C(sI - A)^{-1}B + D = \\frac{C\\,\\operatorname{adj}(sI-A)\\,B}{\\det(sI-A)} + D',
        note: 'Membuktikan Pole H(s) ≡ Eigenvalue matriks A.',
      },
    ],
    caseStudies: [
      {
        id: 'cs-5-1',
        title: 'Solusi ODE Orde-1 & Orde-2: Akar Berbeda vs Kembar vs Kompleks Konjugat',
        source: 'Slide 6 (Hal. 14–22) — Semua 3 Kasus Lengkap!',
        difficulty: 'Klasik UAS',
        problem:
          'Selesaikan dengan Transformasi Laplace (kondisi awal $y(0)=1,\\; \\dot{y}(0)=0$): (1) $\\ddot{y}+3\\dot{y}+2y=0$; (2) $\\ddot{y}+4\\dot{y}+4y=0$; (3) $\\ddot{y}+2\\dot{y}+5y=0$.',
        steps: [
          {
            title: 'Kasus 1 (Overdamped — Akar Berbeda): ÿ + 3ẏ + 2y = 0',
            explanation: 'Transformasikan dengan $y(0)=1, \\dot{y}(0)=0$, lalu PFE metode tutup-jari.',
            tex: '(s^2 + 3s + 2)Y(s) = s + 3 \\implies Y(s) = \\frac{s+3}{(s+1)(s+2)} = \\frac{2}{s+1} - \\frac{1}{s+2} \\\\ y(t) = 2e^{-t} - e^{-2t}',
          },
          {
            title: 'Kasus 2 (Critically Damped — Akar Kembar): ÿ + 4ẏ + 4y = 0',
            explanation: 'Penyebut $(s+2)^2$ memerlukan dua pecahan parsial: $\\frac{A}{s+2} + \\frac{B}{(s+2)^2}$.',
            tex: 'Y(s) = \\frac{s+4}{(s+2)^2} = \\frac{(s+2) + 2}{(s+2)^2} = \\frac{1}{s+2} + \\frac{2}{(s+2)^2} \\\\ y(t) = e^{-2t} + 2te^{-2t}',
          },
          {
            title: 'Kasus 3 (Underdamped — Kompleks Konjugat): ÿ + 2ẏ + 5y = 0',
            explanation: 'Lengkapi kuadrat $s^2 + 2s + 5 = (s+1)^2 + 2^2$, lalu sesuaikan pembilang $s+2 = (s+1) + \\frac{1}{2}(2)$.',
            tex: 'Y(s) = \\frac{s+2}{(s+1)^2 + 2^2} = \\frac{s+1}{(s+1)^2 + 2^2} + \\frac{1}{2}\\cdot\\frac{2}{(s+1)^2 + 2^2} \\\\ y(t) = e^{-t}\\cos(2t) + \\frac{1}{2}e^{-t}\\sin(2t)',
          },
        ],
        finalAnswerTex: '(1)\\;2e^{-t}-e^{-2t}; \\quad (2)\\;e^{-2t}+2te^{-2t}; \\quad (3)\\;e^{-t}\\cos(2t)+\\tfrac{1}{2}e^{-t}\\sin(2t)',
        keyTakeaway:
          'Cek cepat setiap hasil di $t=0$: pada kasus 3, $y(0)=1+0=1$ ✓ dan $\\dot{y}(0)=-1\\cdot 1 + \\frac{1}{2}(2) = 0$ ✓! Verifikasi kondisi awal ini menyelamatkan nilai penuh di UAS.',
      },
    ],
    examTraps: [
      'Lupa mengalikan $y(0)$ dengan $s$ pada rumus turunan kedua: $\\mathcal{L}\\{\\ddot{y}\\} = s^2Y(s) - s\\,y(0) - \\dot{y}(0)$.',
      'Pada kasus akar kembar $\\frac{s+4}{(s+2)^2}$, lupa memasukkan suku $\\frac{A}{s+2}$ atau salah menginvers $\\frac{1}{(s+2)^2}$ (harusnya $te^{-2t}$, bukan $e^{-2t}$).',
      'Pada kasus kompleks konjugat $\\frac{1}{(s+1)^2+2^2}$, lupa membagi dengan $\\omega = 2$ di depan $\\sin(2t)$!',
    ],
    recommendedLab: 'laplace3d',
    recommendedLabLabel: 'Buka Lab 3D s-Plane, Pole-Zero & Respons Waktu',
  },
];
