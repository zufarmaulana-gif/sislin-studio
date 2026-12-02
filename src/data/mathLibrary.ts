import { MathPrereqTopic } from './types';

export const MATH_PREREQ_TOPICS: MathPrereqTopic[] = [
  {
    id: 'prereq-matrix-algebra',
    index: '01',
    title: 'Aljabar Vektor, Determinan & Invers Matriks',
    levelBadge: 'Bekal SMA → Modul 01–04',
    smaAnchor:
      'Di SMA kamu sudah mengenal matriks $2\\times 2$, penjumlahan matriks, perkalian baris-kali-kolom, serta determinan $ad - bc$.',
    whyNeededHere:
      'Di Sistem Linier, seluruh variabel fisik (posisi & kecepatan mobil, arus & tegangan rangkaian) dikumpulkan menjadi vektor $\\mathbf{x}$, dan hukum fisikanya ditulis sebagai matriks $A$. Menghitung eigenvalue $\\det(A-\\lambda I)=0$ serta diagonalisasi $P e^{Dt} P^{-1}$ sepenuhnya bertumpu pada kelancaran operasi matriks dasar ini.',
    usedInModules: [
      { id: 'mod-1-linearity-norms', label: 'Modul 01 · Linearitas & Norma' },
      { id: 'mod-2-matrices-statespace', label: 'Modul 02 · State-Space' },
      { id: 'mod-3-eigenvalues', label: 'Modul 03 · Eigenvalue' },
      { id: 'mod-4-solving-statespace', label: 'Modul 04 · Matriks eᴬᵗ' },
    ],
    rules: [
      {
        label: 'Perkalian matriks (baris × kolom)',
        tex: '\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix}\\begin{bmatrix}x_1\\\\ x_2\\end{bmatrix} = \\begin{bmatrix}ax_1 + bx_2\\\\ cx_1 + dx_2\\end{bmatrix}',
        explanation: 'Syaratnya: jumlah kolom matriks kiri harus sama dengan jumlah baris matriks kanan. Ingat: $AB \\neq BA$.',
      },
      {
        label: 'Determinan & Invers 2×2',
        tex: '\\det(A) = ad - bc, \\qquad A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix} \\quad (ad - bc \\neq 0)',
        explanation: 'Tukar diagonal utama ($a \\leftrightarrow d$), balik tanda diagonal samping ($-b, -c$), lalu bagi determinannya.',
      },
      {
        label: 'Mengapa det(M) = 0 penting di Eigenvalue',
        tex: 'M\\mathbf{v} = \\mathbf{0} \\text{ punya solusi } \\mathbf{v} \\neq \\mathbf{0} \\iff \\det(M) = 0',
        explanation: 'Jika $\\det(M) \\neq 0$, maka $M^{-1}$ ada sehingga $\\mathbf{v} = M^{-1}\\mathbf{0} = \\mathbf{0}$ (solusi nol yang tidak berguna).',
      },
    ],
    workedMiniExample: {
      prompt: 'Cari invers matriks $P = \\begin{bmatrix}1 & 1\\\\ 1 & -1\\end{bmatrix}$ yang sering muncul di soal diagonalisasi.',
      steps: [
        { note: 'Hitung determinan $ad - bc$', tex: '\\det(P) = (1)(-1) - (1)(1) = -2' },
        {
          note: 'Tukar diagonal utama, balik tanda diagonal samping, lalu bagi $-2$',
          tex: 'P^{-1} = \\frac{1}{-2}\\begin{bmatrix}-1 & -1\\\\ -1 & 1\\end{bmatrix} = \\frac{1}{2}\\begin{bmatrix}1 & 1\\\\ 1 & -1\\end{bmatrix}',
        },
      ],
    },
    beginnerPitfall:
      'Sering lupa membalik tanda pada diagonal samping ($-b, -c$) atau lupa mengecek hasil $P P^{-1} = I$ (padahal cek ini hanya makan 10 detik).',
  },

  {
    id: 'prereq-ode-derivatives',
    index: '02',
    title: 'Turunan & Cara Membaca Persamaan Diferensial (ODE)',
    levelBadge: 'Bekal SMA → Modul 02, 04, 05',
    smaAnchor:
      'Di SMA kamu sudah belajar bahwa turunan posisi terhadap waktu adalah kecepatan ($v = ds/dt$), dan turunan kecepatan adalah percepatan ($a = dv/dt = d^2s/dt^2$).',
    whyNeededHere:
      'Persamaan Diferensial Biasa (ODE) sebenarnya hanyalah kalimat fisika yang menghubungkan posisi $y$, kecepatan $\\dot{y}$, dan percepatan $\\ddot{y}$. Titik di atas huruf (*notasi Newton*) dipakai di buku teknik sebagai singkatan rapi dari turunan terhadap waktu $t$.',
    usedInModules: [
      { id: 'mod-2-matrices-statespace', label: 'Modul 02 · State-Space' },
      { id: 'mod-4-solving-statespace', label: 'Modul 04 · Solusi State-Space' },
      { id: 'mod-5-laplace-transfer', label: 'Modul 05 · Transformasi Laplace' },
    ],
    rules: [
      {
        label: 'Notasi titik (Newton) vs notasi d/dt (Leibniz)',
        tex: '\\dot{y} \\equiv \\frac{dy}{dt} \\;(\\text{kecepatan}), \\qquad \\ddot{y} \\equiv \\frac{d^2 y}{dt^2} \\;(\\text{percepatan})',
        explanation: 'Jangan kaget melihat simbol $\\dot{x}$ atau $\\ddot{y}$: satu titik artinya turunan pertama terhadap waktu, dua titik artinya turunan kedua.',
      },
      {
        label: 'Turunan fungsi eksponensial (kunci seluruh Sistem Linier)',
        tex: '\\frac{d}{dt}\\left(e^{\\lambda t}\\right) = \\lambda\\, e^{\\lambda t}, \\qquad \\frac{d^2}{dt^2}\\left(e^{\\lambda t}\\right) = \\lambda^2\\, e^{\\lambda t}',
        explanation: 'Fungsi eksponensial adalah satu-satunya fungsi yang bentuknya tidak berubah ketika diturunkan—hanya muncul faktor pengali $\\lambda$. Inilah alasan seluruh solusi ODE linear berbentuk $e^{\\lambda t}$.',
      },
      {
        label: 'Membaca ODE Hukum Newton pada Suspensi Mobil',
        tex: '\\underbrace{m\\ddot{y}}_{\\text{inersia}} + \\underbrace{b\\dot{y}}_{\\text{gaya peredam}} + \\underbrace{k y}_{\\text{gaya pegas}} = \\underbrace{k u(t)}_{\\text{dorongan jalan}}',
        explanation: 'Setiap suku adalah gaya dalam Newton: gaya total menggerakkan massa $m$ sambil ditahan oleh damper $b$ dan pegas $k$.',
      },
    ],
    workedMiniExample: {
      prompt: 'Ubah persamaan orde-2 $\\ddot{y} + 2\\dot{y} + 25y = 25u(t)$ menjadi dua persamaan orde-1 (State-Space).',
      steps: [
        { note: 'Definisikan $x_1 = y$ (posisi) dan $x_2 = \\dot{y}$ (kecepatan), sehingga $\\dot{x}_1 = x_2$', tex: '\\dot{x}_1 = x_2' },
        { note: 'Pindahkan semua suku selain $\\ddot{y}$ ke ruas kanan; ingat $\\dot{x}_2 = \\ddot{y}$', tex: '\\dot{x}_2 = -25x_1 - 2x_2 + 25u(t)' },
      ],
    },
    beginnerPitfall:
      'Mengira $\\dot{y}$ berarti perkalian atau lupa bahwa untuk mengubah ODE ke State-Space, koefisien turunan tertinggi ($m$ pada $m\\ddot{y}$) harus dibagi habis terlebih dahulu.',
  },

  {
    id: 'prereq-integrals',
    index: '03',
    title: 'Integral Lanjutan: Dari Integral Awal SMA ke Laplace & Fourier',
    levelBadge: 'Jembatan Integral SMA → Modul 04, 05, 07',
    smaAnchor:
      'Di SMA kamu baru sampai integral polinomial dasar $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$, integral $\\sin/\\cos$, dan integral tentu $\\int_a^b f(x)\\,dx = F(b) - F(a)$.',
    whyNeededHere:
      'Di Sistem Linier muncul tiga pengembangan integral yang belum sempat didalami di SMA: (1) integral fungsi eksponensial $e^{at}$, (2) **integral parsial** untuk perkalian dua fungsi seperti $t\\,e^{-st}$, dan (3) **integral tak wajar** berbatas $\\infty$ yang menjadi definisi resmi Transformasi Laplace dan Fourier. Kabar baiknya: polanya sangat berulang!',
    usedInModules: [
      { id: 'mod-4-solving-statespace', label: 'Modul 04 · Variation of Parameters' },
      { id: 'mod-5-laplace-transfer', label: 'Modul 05 · Definisi Laplace' },
      { id: 'mod-7-fourier-bode', label: 'Modul 07 · Deret & CTFT Fourier' },
    ],
    rules: [
      {
        label: '1. Integral fungsi eksponensial (paling sering dipakai)',
        tex: '\\int e^{a t}\\,dt = \\frac{1}{a}e^{a t} + C \\qquad (a \\neq 0)',
        explanation: 'Sama persis seperti turunan namun dibalik: cukup bagi dengan koefisien $a$ di pangkatnya (berlaku juga jika $a = -s$ atau $a = -j\\omega$).',
      },
      {
        label: '2. Integral tak wajar batas tak hingga (jantung Laplace)',
        tex: '\\int_0^{\\infty} e^{-s t}\\,dt = \\left[\\frac{e^{-s t}}{-s}\\right]_0^{\\infty} = 0 - \\left(-\\frac{1}{s}\\right) = \\frac{1}{s} \\quad (\\operatorname{Re}(s) > 0)',
        explanation: 'Saat $t \\to \\infty$, nilai $e^{-st} \\to 0$ (asalkan bagian real $s$ positif). Saat $t = 0$, nilai $e^0 = 1$. Sesederhana itu asal rumus $\\mathcal{L}\\{1\\} = 1/s$!',
      },
      {
        label: '3. Integral parsial (Integration by Parts)',
        tex: '\\int u\\,dv = u\\,v - \\int v\\,du',
        explanation: 'Dipakai jika ada perkalian dua jenis fungsi (misal $t\\cdot e^{-st}$ atau $t\\cdot \\sin(\\omega t)$). Pilih $u$ yang makin sederhana jika diturunkan (urutan prioritas **LIATE**: Log, Invers, Aljabar $t^n$, Trig, Eksponensial).',
      },
      {
        label: '4. Ortogonalitas sinus & kosinus (kunci Deret Fourier)',
        tex: '\\int_0^T \\cos(n\\omega_0 t)\\,dt = 0, \\quad \\int_0^T \\sin(n\\omega_0 t)\\,dt = 0 \\quad (n \\ge 1)',
        explanation: 'Luas bukit positif dan lembah negatif dalam satu periode penuh $T$ saling meniadakan sehingga rata-ratanya tepat nol.',
      },
    ],
    workedMiniExample: {
      prompt: 'Buktikan pasangan Laplace $\\mathcal{L}\\{t\\} = \\int_0^{\\infty} t\\,e^{-st}\\,dt = \\frac{1}{s^2}$ menggunakan integral parsial.',
      steps: [
        { note: 'Pilih $u = t$ (sehingga $du = dt$) dan $dv = e^{-st}\\,dt$ (sehingga $v = -\\frac{1}{s}e^{-st}$)', tex: 'u = t,\\; du = dt,\\qquad dv = e^{-st}dt,\\; v = -\\frac{1}{s}e^{-st}' },
        { note: 'Masukkan ke rumus $uv - \\int v\\,du$ dari $0$ sampai $\\infty$', tex: '\\left[-\\frac{t}{s}e^{-st}\\right]_0^{\\infty} + \\frac{1}{s}\\int_0^{\\infty} e^{-st}\\,dt = (0 - 0) + \\frac{1}{s}\\left(\\frac{1}{s}\\right) = \\frac{1}{s^2}' },
      ],
    },
    beginnerPitfall:
      'Jangan lupa tanda minus saat memasukkan batas bawah $t = 0$: $\\int_0^\\infty = F(\\infty) - F(0)$. Di ujian UAS, setelah paham prosesnya, hafalkan tabel pasangan Laplace agar tidak perlu mengulang integral parsial dari awal.',
  },

  {
    id: 'prereq-complex-euler',
    index: '04',
    title: 'Bilangan Kompleks, Imajiner j & Rumus Euler',
    levelBadge: 'Baru di Kuliah → Modul 03, 06, 07, 09, 10',
    smaAnchor:
      'Di SMA kamu sering berhenti saat diskriminan $b^2 - 4ac < 0$ dengan tulisan "tidak punya akar real". Di teknik, akar negatif justru menyimpan informasi **osilasi** (getaran)!',
    whyNeededHere:
      'Setiap gelombang sinus punya dua informasi sekaligus: seberapa besar amplitudonya ($r$) dan seberapa tergeser fasanya ($\\theta$). Bilangan kompleks $z = a + jb = r\\angle\\theta$ membungkus dua informasi itu menjadi satu angka tunggal sehingga perhitungan respons frekuensi $H(j\\omega)$ dan FFT jadi super ringkas.',
    usedInModules: [
      { id: 'mod-3-eigenvalues', label: 'Modul 03 · Eigenvalue Kompleks' },
      { id: 'mod-6-stability-routh', label: 'Modul 06 · Peta Bidang-s' },
      { id: 'mod-7-fourier-bode', label: 'Modul 07 · Evaluasi Polar H(jω)' },
      { id: 'mod-9-sampling-dft-fft', label: 'Modul 09 · Twiddle Factor FFT' },
    ],
    rules: [
      {
        label: 'Satuan imajiner j (di teknik memakai j agar tidak tertukar dengan arus i)',
        tex: 'j = \\sqrt{-1}, \\qquad j^2 = -1, \\qquad \\frac{1}{j} = -j',
        explanation: 'Mengalikan bilangan kompleks dengan $j$ secara geometris berarti memutarnya $90^\\circ$ berlawanan jarum jam.',
      },
      {
        label: 'Bentuk Kartesius vs Polar (wajib untuk soal UAS No. 3)',
        tex: 'z = a + jb = r\\angle\\theta, \\qquad r = |z| = \\sqrt{a^2 + b^2}, \\qquad \\theta = \\operatorname{atan2}(b, a)',
        explanation: 'Untuk penjumlahan gunakan kartesius; untuk perkalian/pembagian ubah ke polar karena **magnitudo dikali/dibagi, sudut dijumlah/dikurang**.',
      },
      {
        label: 'Aturan cepat pembagian bentuk polar (dipakai di H(jω))',
        tex: '\\frac{r_1 \\angle \\theta_1}{r_2 \\angle \\theta_2} = \\frac{r_1}{r_2} \\angle (\\theta_1 - \\theta_2)',
        explanation: 'Inilah rumus persis di balik $|H| = |N|/|D|$ dan $\\angle H = \\angle N - \\angle D$.',
      },
      {
        label: 'Rumus Euler (jembatan eksponensial ↔ gelombang sinus)',
        tex: 'e^{j\\theta} = \\cos\\theta + j\\sin\\theta, \\qquad e^{(\\sigma + j\\omega)t} = e^{\\sigma t}(\\cos\\omega t + j\\sin\\omega t)',
        explanation: 'Terlihat jelas mengapa bagian real $\\sigma$ mengatur peluruhan ($e^{\\sigma t}$) sementara bagian imajiner $\\omega$ mengatur kecepatan osilasi ($\\cos\\omega t$).',
      },
    ],
    workedMiniExample: {
      prompt: 'Ubah $z_1 = 10 + j1$ dan $z_2 = -3 + j4$ ke bentuk polar $r\\angle\\theta$.',
      steps: [
        { note: '$z_1 = 10 + j1$ berada di Kuadran I ($a>0, b>0$)', tex: 'r_1 = \\sqrt{10^2 + 1^2} = \\sqrt{101} \\approx 10.05, \\quad \\theta_1 = \\arctan(1/10) \\approx +5.71^\\circ' },
        { note: '$z_2 = -3 + j4$ berada di Kuadran II ($a<0, b>0$), sehingga wajib ditambah $180^\\circ$', tex: 'r_2 = \\sqrt{(-3)^2 + 4^2} = 5, \\quad \\theta_2 = 180^\\circ + \\arctan(4/-3) \\approx 180^\\circ - 53.13^\\circ = +126.87^\\circ' },
      ],
    },
    beginnerPitfall:
      'Kalkulator hanya memberi $\\arctan(b/a)$ di rentang $(-90^\\circ, +90^\\circ)$. Jika bagian real $a < 0$ (Kuadran II atau III), selalu tambahkan/kurangkan $180^\\circ$ sambil menggambar sketsa titik $(a, b)$.',
  },

  {
    id: 'prereq-partial-fractions',
    index: '05',
    title: 'Pecahan Parsial (Trik Cover-Up Heaviside)',
    levelBadge: 'Aljabar Kunci → Modul 05 & 10',
    smaAnchor:
      'Di SMA kamu sering menyamakan penyebut dua pecahan: $\\frac{1}{s+1} + \\frac{2}{s+3} = \\frac{3s+5}{(s+1)(s+3)}$. Pecahan parsial adalah kebalikannya: memecah satu pecahan rumit kembali menjadi jumlah pecahan sederhana.',
    whyNeededHere:
      'Tabel invers Laplace hanya berisi pecahan sederhana seperti $\\frac{1}{s+a} \\leftrightarrow e^{-at}$. Tanpa memecah $Y(s)$ menjadi pecahan parsial terlebih dahulu, kamu tidak bisa menerjemahkan jawaban dari domain-$s$ kembali ke domain waktu $y(t)$.',
    usedInModules: [
      { id: 'mod-5-laplace-transfer', label: 'Modul 05 · Invers Laplace ODE' },
      { id: 'mod-10-ztransform-digital-filters', label: 'Modul 10 · Invers Transformasi Z' },
    ],
    rules: [
      {
        label: 'Kasus 1: Akar real berbeda (metode tutup-jari / Cover-Up)',
        tex: '\\frac{N(s)}{(s+a)(s+b)} = \\frac{A}{s+a} + \\frac{B}{s+b}, \\qquad A = \\left.\\frac{N(s)}{s+b}\\right|_{s=-a}',
        explanation: 'Untuk mencari $A$, tutup faktor $(s+a)$ di penyebut lalu substitusi $s = -a$ ke sisa pecahan. Hitungan selesai dalam 5 detik!',
      },
      {
        label: 'Kasus 2: Akar real berulang (kembar)',
        tex: '\\frac{N(s)}{(s+a)^2} = \\frac{A_1}{s+a} + \\frac{A_2}{(s+a)^2} \\xrightarrow{\\mathcal{L}^{-1}} (A_1 + A_2 t)e^{-at}',
        explanation: 'Wajib menuliskan pangkat $1$ hingga pangkat tertingginya ($s+a$ dan $(s+a)^2$), jangan hanya $(s+a)^2$ saja.',
      },
      {
        label: 'Kasus 3: Akar kompleks konjugat (melengkapi kuadrat sempurna)',
        tex: 's^2 + 2\\alpha s + (\\alpha^2 + \\omega_d^2) = (s + \\alpha)^2 + \\omega_d^2',
        explanation: 'Jangan difaktorkan ke bilangan kompleks jika tidak perlu; lengkapi kuadrat agar langsung cocok dengan pasangan $e^{-\\alpha t}\\cos(\\omega_d t)$ dan $e^{-\\alpha t}\\sin(\\omega_d t)$.',
      },
    ],
    workedMiniExample: {
      prompt: 'Pecah $Y(s) = \\frac{5s + 7}{(s+1)(s+3)}$ lalu cari invers Laplace $y(t)$.',
      steps: [
        { note: 'Cari $A$ dengan menutup $(s+1)$ dan isi $s = -1$', tex: 'A = \\frac{5(-1) + 7}{-1 + 3} = \\frac{2}{2} = 1' },
        { note: 'Cari $B$ dengan menutup $(s+3)$ dan isi $s = -3$', tex: 'B = \\frac{5(-3) + 7}{-3 + 1} = \\frac{-8}{-2} = 4' },
        { note: 'Tulis ulang dan baca langsung dari tabel Laplace', tex: 'Y(s) = \\frac{1}{s+1} + \\frac{4}{s+3} \\implies y(t) = (e^{-t} + 4e^{-3t})u(t)' },
      ],
    },
    beginnerPitfall:
      'Jika derajat pembilang $\\ge$ derajat penyebut (misal $\\frac{s^2+1}{s^2+3s+2}$), lakukan pembagian polinomial bersusun dulu sebelum memecah pecahan parsial.',
  },

  {
    id: 'prereq-log-db',
    index: '06',
    title: 'Logaritma Basis-10, Dekade & Skala Desibel (dB)',
    levelBadge: 'Bekal SMA → Modul 07 & 08',
    smaAnchor:
      'Di SMA kamu sudah mempelajari sifat logaritma: $\\log(a \\cdot b) = \\log a + \\log b$, $\\log(a/b) = \\log a - \\log b$, dan $\\log_{10}(10^n) = n$.',
    whyNeededHere:
      'Rentang frekuensi sistem nyata sangat lebar (dari $0.1\\text{ Hz}$ hingga $100\\text{ kHz}$) dan penguatan bisa berubah ribuan kali lipat. Skala **Desibel (dB)** dan sumbu **logaritma (dekade)** pada Plot Bode mengubah perkalian fungsi alih kaskade menjadi **penjumlahan grafik garis lurus** yang mudah digambar di kertas ujian!',
    usedInModules: [
      { id: 'mod-7-fourier-bode', label: 'Modul 07 · Plot Bode' },
      { id: 'mod-8-analog-filters', label: 'Modul 08 · Filter Analog' },
    ],
    rules: [
      {
        label: 'Definisi desibel untuk amplitudo/tegangan/gain sistem',
        tex: '|H|_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|',
        explanation: 'Mengapa dikali $20$ (bukan $10$)? Karena daya berbanding kuadrat amplitudo ($P \\propto |H|^2$), dan $10\\log_{10}(|H|^2) = 20\\log_{10}|H|$.',
      },
      {
        label: 'Konversi perkalian fungsi alih menjadi penjumlahan dB',
        tex: '20\\log_{10}|H_1 \\cdot H_2| = 20\\log_{10}|H_1| + 20\\log_{10}|H_2|',
        explanation: 'Inilah sebabnya pada Band-Pass Filter kaskade ($H_{\\text{HPF}}\\cdot H_{\\text{LPF}}$), kurva Bode total cukup menjumlahkan kurva masing-masing blok.',
      },
      {
        label: 'Tabel angka keramat dB yang wajib hafal di UAS',
        tex: '|H|=1 \\leftrightarrow 0\\text{ dB}, \\quad \\frac{1}{\\sqrt{2}} \\leftrightarrow -3.01\\text{ dB}, \\quad 2 \\leftrightarrow +6\\text{ dB}, \\quad 10 \\leftrightarrow +20\\text{ dB}, \\quad 0.1 \\leftrightarrow -20\\text{ dB}',
        explanation: 'Satu **dekade** berarti frekuensi naik $10\\times$ lipat (misal dari $10$ ke $100\\text{ rad/s}$). Setiap satu pole menyumbang kemiringan $-20\\text{ dB/dekade}$.',
      },
    ],
    workedMiniExample: {
      prompt: 'Jika gain sistem terukur $|H(j\\omega)| = 0.05$, berapa nilainya dalam dB tanpa kalkulator?',
      steps: [
        { note: 'Pecah $0.05 = \\frac{1}{20} = \\frac{1}{2} \\times \\frac{1}{10}$', tex: '20\\log_{10}(0.05) = 20\\log_{10}(0.5) + 20\\log_{10}(0.1)' },
        { note: 'Substitusikan nilai hafalan ($0.5 \\to -6\\text{ dB}$ dan $0.1 \\to -20\\text{ dB}$)', tex: '\\approx -6.02\\text{ dB} + (-20\\text{ dB}) = -26.02\\text{ dB}' },
      ],
    },
    beginnerPitfall:
      'Sering salah memakai $10\\log_{10}|H|$ alih-alih $20\\log_{10}|H|$, atau lupa bahwa $0\\text{ dB}$ bukan berarti output nol, melainkan output sama besar dengan input ($|H| = 1$).',
  },
];

export interface GlobalVariableEntry {
  symbolTex: string;
  name: string;
  initialForm: string;
  meaning: string;
  vehicleRole: string;
  moduleId: string;
  moduleLabel: string;
}

export const GLOBAL_VARIABLE_GLOSSARY: GlobalVariableEntry[] = [
  {
    symbolTex: 't',
    name: 'Waktu kontinu',
    initialForm: 't ≥ 0 detik (mulai saat t = 0)',
    meaning: 'Variabel bebas evolusi sinyal dan dinamika sistem fisis.',
    vehicleRole: 'Waktu perjalanan kendaraan melintasi jalan bergelombang.',
    moduleId: 'mod-1-linearity-norms',
    moduleLabel: 'Modul 01',
  },
  {
    symbolTex: 'u(t)',
    name: 'Sinyal masukan (input)',
    initialForm: 'Step 0.45 m atau 0.45 sin(ωt)',
    meaning: 'Gangguan atau perintah eksternal yang mendorong sistem.',
    vehicleRole: 'Profil ketinggian permukaan jalan (polisi tidur / aspal gelombang).',
    moduleId: 'mod-1-linearity-norms',
    moduleLabel: 'Modul 01',
  },
  {
    symbolTex: 'y(t)',
    name: 'Sinyal keluaran (output)',
    initialForm: 'y(0) = 0 m',
    meaning: 'Besaran respons sistem yang diamati dan dikendalikan.',
    vehicleRole: 'Simpangan vertikal bodi/kabin kendaraan yang dirasakan penumpang.',
    moduleId: 'mod-1-linearity-norms',
    moduleLabel: 'Modul 01',
  },
  {
    symbolTex: '\\dot{y},\\; \\ddot{y}',
    name: 'Kecepatan & percepatan keluaran',
    initialForm: 'ẏ(0) = 0 m/s',
    meaning: 'Turunan pertama ($dy/dt$) dan kedua ($d^2y/dt^2$) terhadap waktu.',
    vehicleRole: 'Kecepatan naik-turun dan hentakan percepatan kabin mobil.',
    moduleId: 'mod-2-matrices-statespace',
    moduleLabel: 'Modul 02',
  },
  {
    symbolTex: '\\|x\\|_2,\\; \\|x\\|_\\infty',
    name: 'Norma Euclidean & norma maksimum',
    initialForm: 'E = ||x||₂² ≥ 0',
    meaning: 'Ukuran panjang/energi total vektor sinyal dan amplitudo puncaknya.',
    vehicleRole: 'Energi total guncangan dan simpangan puncak maksimum kabin.',
    moduleId: 'mod-1-linearity-norms',
    moduleLabel: 'Modul 01',
  },
  {
    symbolTex: 'm',
    name: 'Massa inersia',
    initialForm: 'm = 1.0 kg (skala lab)',
    meaning: 'Ukuran kelembaman massa yang menahan perubahan kecepatan.',
    vehicleRole: 'Massa bodi seperempat kendaraan di atas pegas suspensi.',
    moduleId: 'mod-3-eigenvalues',
    moduleLabel: 'Modul 03',
  },
  {
    symbolTex: 'k',
    name: 'Konstanta kekakuan pegas',
    initialForm: 'k = 25 N/m',
    meaning: 'Gaya pemulih proporsional terhadap simpangan ($F = -ky$).',
    vehicleRole: 'Kekerasan pegas koil suspensi; menaikkan $k$ mempercepat ayunan.',
    moduleId: 'mod-3-eigenvalues',
    moduleLabel: 'Modul 03',
  },
  {
    symbolTex: 'b',
    name: 'Koefisien redaman (damper)',
    initialForm: 'b = 2.0 N·s/m',
    meaning: 'Gaya gesek viskos proporsional terhadap kecepatan ($F = -b\\dot{y}$).',
    vehicleRole: 'Kekuatan shock absorber hidrolik; mengendalikan pantulan & kestabilan.',
    moduleId: 'mod-3-eigenvalues',
    moduleLabel: 'Modul 03',
  },
  {
    symbolTex: '\\mathbf{x}(t)',
    name: 'Vektor keadaan (state vector)',
    initialForm: 'x(t) = [y(t), ẏ(t)]ᵀ',
    meaning: 'Kumpulan variabel minimal yang merangkum memori energi sistem.',
    vehicleRole: 'Pasangan tinggi kabin dan kecepatan vertikalnya pada setiap saat.',
    moduleId: 'mod-2-matrices-statespace',
    moduleLabel: 'Modul 02',
  },
  {
    symbolTex: 'A, B, C, D',
    name: 'Kuartet matriks State-Space',
    initialForm: 'A=[[0,1],[-25,-2]], B=[0,25]ᵀ, C=[1,0], D=0',
    meaning: 'Matriks dinamika, input, output, dan umpan langsung sistem LTI.',
    vehicleRole: 'Model kompak yang dieksekusi langsung oleh mesin simulasi 3D.',
    moduleId: 'mod-2-matrices-statespace',
    moduleLabel: 'Modul 02',
  },
  {
    symbolTex: '\\lambda,\\; \\mathbf{v}',
    name: 'Eigenvalue & eigenvector',
    initialForm: 'λ₁,₂ = −1.0 ± j4.90 rad/s',
    meaning: 'Laju peluruhan/frekuensi alami dan arah gerak murni matriks $A$.',
    vehicleRole: 'Menentukan apakah kabin memantul, tenang cepat, atau tak stabil.',
    moduleId: 'mod-3-eigenvalues',
    moduleLabel: 'Modul 03',
  },
  {
    symbolTex: 'e^{At}',
    name: 'Matriks eksponensial',
    initialForm: 'e^(A·0) = I',
    meaning: 'Matriks transisi keadaan $Pe^{Dt}P^{-1}$ untuk evolusi respons bebas.',
    vehicleRole: 'Memprediksi gerakan bodi mobil setelah dilepas dari ketinggian awal.',
    moduleId: 'mod-4-solving-statespace',
    moduleLabel: 'Modul 04',
  },
  {
    symbolTex: 's = \\sigma + j\\omega',
    name: 'Variabel kompleks Laplace',
    initialForm: 'σ = Re(s), ω = Im(s)',
    meaning: 'Koordinat bidang-$s$ yang menggabungkan laju redaman $\\sigma$ dan frekuensi $\\omega$.',
    vehicleRole: 'Peta lokasi pole suspensi untuk menguji batas kestabilan dan resonansi.',
    moduleId: 'mod-5-laplace-transfer',
    moduleLabel: 'Modul 05',
  },
  {
    symbolTex: 'H(s)',
    name: 'Fungsi alih (transfer function)',
    initialForm: 'H(s) = 25 / (s² + 2s + 25)',
    meaning: 'Rasio $Y(s)/U(s)$ dengan kondisi awal nol di domain Laplace.',
    vehicleRole: 'Representasi pecahan tunggal seluruh mekanisme suspensi mobil.',
    moduleId: 'mod-5-laplace-transfer',
    moduleLabel: 'Modul 05',
  },
  {
    symbolTex: '\\omega_n',
    name: 'Frekuensi alami (natural frequency)',
    initialForm: 'ωn = √(k/m) = 5.0 rad/s',
    meaning: 'Frekuensi osilasi bawaan sistem orde-2 tanpa redaman.',
    vehicleRole: 'Frekuensi jalan tempat suspensi mengalami puncak resonansi paling kuat.',
    moduleId: 'mod-8-analog-filters',
    moduleLabel: 'Modul 08',
  },
  {
    symbolTex: '\\zeta,\\; Q',
    name: 'Rasio redaman & faktor kualitas',
    initialForm: 'ζ = 0.20, Q = 2.50 (Butterworth: ζ = Q = 0.707)',
    meaning: 'Parameter tak berdimensi penentu puncak resonansi dan *overshoot*.',
    vehicleRole: 'Menyetel karakter suspensi dari empuk memantul hingga datar Butterworth.',
    moduleId: 'mod-8-analog-filters',
    moduleLabel: 'Modul 08',
  },
  {
    symbolTex: 'H(j\\omega)',
    name: 'Respons frekuensi (Fourier)',
    initialForm: 'H(s) dievaluasi di s = jω',
    meaning: 'Penguatan magnitudo $|H(j\\omega)|$ dan pergeseran fasa $\\angle H(j\\omega)$ terhadap gelombang sinus.',
    vehicleRole: 'Perbandingan tinggi ayunan kabin terhadap tinggi gelombang jalan di frekuensi $\\omega$.',
    moduleId: 'mod-7-fourier-bode',
    moduleLabel: 'Modul 07',
  },
  {
    symbolTex: '\\omega_c,\\; f_c',
    name: 'Frekuensi cutoff (−3 dB)',
    initialForm: 'ωc = 2πfc (gain turun ke 1/√2 ≈ −3.01 dB)',
    meaning: 'Batas antara pita lolos (*passband*) dan pita redam (*stopband*) filter.',
    vehicleRole: 'Batas frekuensi getaran aspal mulai efektif disaring oleh suspensi.',
    moduleId: 'mod-7-fourier-bode',
    moduleLabel: 'Modul 07',
  },
  {
    symbolTex: 'f_s,\\; W_N',
    name: 'Laju sampling & twiddle factor FFT',
    initialForm: 'fs > 2·fmax, W_N = e^(−j2π/N)',
    meaning: 'Kecepatan cuplikan ADC dan faktor putar kompleks pada perhitungan FFT.',
    vehicleRole: 'Kecepatan ECU membaca sensor akselerometer getaran kabin tanpa aliasing.',
    moduleId: 'mod-9-sampling-dft-fft',
    moduleLabel: 'Modul 09',
  },
  {
    symbolTex: 'z,\\; H(z)',
    name: 'Variabel domain-Z & fungsi alih digital',
    initialForm: 'z = e^(sT), stabil jika semua |pole| < 1',
    meaning: 'Operator tunda sampel ($z^{-1}$) dan model filter digital FIR/IIR.',
    vehicleRole: 'Implementasi persamaan beda filter suspensi aktif di dalam firmware ECU.',
    moduleId: 'mod-10-ztransform-digital-filters',
    moduleLabel: 'Modul 10',
  },
];
