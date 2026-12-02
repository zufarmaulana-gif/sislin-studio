import { ModulePedagogyContext } from './types';

/**
 * Konteks pedagogis lengkap untuk setiap modul (01–10):
 * - Alasan praktis mempelajari dari sudut pandang engineer
 * - Benang merah dari materi sebelumnya ke materi berikutnya
 * - Pemetaan ke Satu Kasus Besar 3D: Suspensi Kendaraan Listrik (Quarter-Car)
 * - Definisi variabel kunci beserta bentuk awalnya
 * - Tautan ke bab Pustaka Dasar (jembatan dari level SMA)
 */
export const MODULE_PEDAGOGY_CONTEXT: Record<string, ModulePedagogyContext> = {
  'mod-1-linearity-norms': {
    whyLearn:
      'Sebelum kita berani memakai matriks, Laplace, atau Fourier untuk merekayasa sistem nyata, kita wajib memastikan aturan mainnya sah. Tanpa sifat linearitas (superposisi), kita tidak bisa memecah gangguan kompleks (seperti kontur jalan kasar) menjadi potongan sederhana lalu menjumlahkan responnya kembali. Sementara itu, norma memberi alat ukur angka tunggal untuk menjawab pertanyaan engineer: seberapa besar energi guncangan dan seberapa jauh output meleset dari target.',
    bridgeFromPrevious:
      'Titik berangkat dari matematika SMA (fungsi $y = f(x)$, vektor 2D/3D, dan jarak Pythagoras). Di kuliah ini, konsep fungsi diperluas menjadi operator sistem $T\\{\\cdot\\}$ dan jarak Pythagoras diperluas menjadi norma sinyal.',
    bridgeToNext:
      'Setelah sinyal dan keadaan sistem sah diperlakukan sebagai vektor di ruang vektor linear, Modul 02 langsung menerjemahkan aturan sistem linear tersebut ke dalam perkalian matriks dan model State-Space.',
    masterCaseSpotlight:
      'Pada kasus Suspensi Kendaraan 3D, jalan aspal memiliki gundukan tinggi dan getaran kecil sekaligus. Karena pegas-peredam bekerja secara linear di sekitar titik keseimbangan, respons terhadap dua gundukan cukup dijumlahkan. Norma $L_\\infty$ mengukur puncak hentakan kabin, sedangkan kuadrat norma $L_2$ mengukur total energi getaran yang dirasakan penumpang.',
    prerequisiteTopicIds: ['prereq-matrix-algebra'],
    variables: [
      {
        symbolTex: 'u(t)',
        name: 'Sinyal masukan (input)',
        initialForm: 'u(t) = 0.45 m (polisi tidur) atau 0.45 sin(ωt)',
        meaning: 'Gangguan atau perintah dari luar yang masuk ke dalam sistem seiring waktu $t$.',
        masterCaseRole: 'Tinggi kontur permukaan jalan di bawah roda kendaraan pada detik ke-$t$.',
      },
      {
        symbolTex: 'y(t)',
        name: 'Sinyal keluaran (output)',
        initialForm: 'y(0) = 0 m (kabin diam rata)',
        meaning: 'Respons sistem yang kita amati atau ingin kita kendalikan.',
        masterCaseRole: 'Posisi simpangan vertikal bodi/kabin kendaraan yang dirasakan penumpang.',
      },
      {
        symbolTex: 'T\\{\\cdot\\}',
        name: 'Operator sistem',
        initialForm: 'T{αu₁ + βu₂} = αT{u₁} + βT{u₂}',
        meaning: 'Aturan matematis yang memetakan sinyal masukan menjadi sinyal keluaran.',
        masterCaseRole: 'Keseluruhan mekanisme pegas koil + shock absorber yang mengubah guncangan jalan menjadi gerak kabin.',
      },
      {
        symbolTex: '\\|e\\|_2,\\; \\|y\\|_\\infty',
        name: 'Norma L2 (energi) & norma L∞ (puncak)',
        initialForm: 'e = y_target − y_aktual',
        meaning: 'Skalar non-negatif untuk mengukur besar total energi sinyal ($E=\\|y\\|_2^2$) atau nilai puncak maksimumnya.',
        masterCaseRole: 'Metrik kenyamanan berkendara: $\\|y\\|_\\infty$ menilai apakah suspensi mentok, sedangkan $\\|y\\|_2^2$ menilai total kelelahan penumpang.',
      },
    ],
  },

  'mod-2-matrices-statespace': {
    whyLearn:
      'Sistem nyata di teknik komputer, robotika, dan otomotif jarang hanya punya satu variabel—bahkan satu sudut suspensi mobil saja sudah memiliki posisi dan kecepatan yang saling memengaruhi. State-Space merangkum persamaan diferensial orde tinggi yang berantakan menjadi satu persamaan matriks orde-1 yang seragam, mudah disimulasikan di komputer (seperti pada simulator 3D kita), dan siap menangani banyak input-output (MIMO) sekaligus.',
    bridgeFromPrevious:
      'Di Modul 01 kita baru menyatakan bahwa sinyal dan kondisi sistem adalah vektor di ruang linear. Modul 02 mengambil vektor tersebut dan menunjukkan bagaimana transformasi linearnya ditulis persis sebagai matriks $(A, B, C, D)$.',
    bridgeToNext:
      'Setelah sistem berhasil dibungkus menjadi $\\dot{\\mathbf{x}} = A\\mathbf{x} + Bu$, pertanyaan berikutnya muncul: bagaimana cara membaca watak alami sistem (memantul, tenang, atau meledak) hanya dari matriks $A$? Jawabannya ada di Modul 03 (Eigenvalue).',
    masterCaseSpotlight:
      'Persamaan Newton suspensi $m\\ddot{y} + b\\dot{y} + ky = k u(t)$ adalah persamaan orde-2. Dengan memilih $x_1 = y$ (posisi kabin) dan $x_2 = \\dot{y}$ (kecepatan vertikal kabin), seluruh dinamika mobil 3D berubah menjadi dua persamaan orde-1 dalam bentuk matriks $A$ ukuran $2\\times 2$ yang langsung dijalankan oleh mesin fisika 3D.',
    prerequisiteTopicIds: ['prereq-matrix-algebra', 'prereq-ode-derivatives'],
    variables: [
      {
        symbolTex: '\\mathbf{x}(t)',
        name: 'Vektor keadaan (state vector)',
        initialForm: 'x(0) = [y(0), ẏ(0)]ᵀ = [0, 0]ᵀ',
        meaning: 'Kumpulan variabel internal minimal yang merangkum seluruh memori energi sistem saat ini.',
        masterCaseRole: 'Menyimpan tinggi kabin $x_1 = y$ (energi potensial pegas) dan kecepatan naik-turun $x_2 = \\dot{y}$ (energi kinetik bodi).',
      },
      {
        symbolTex: 'A',
        name: 'Matriks dinamika sistem',
        initialForm: 'A = [[0, 1], [-k/m, -b/m]] = [[0, 1], [-25, -2]]',
        meaning: 'Matriks bujur sangkar yang menentukan bagaimana state internal berubah sendiri tanpa dorongan luar.',
        masterCaseRole: 'Mengkodekan sifat fisik asli suspensi (rasio kekakuan $k/m$ dan rasio redaman $b/m$).',
      },
      {
        symbolTex: 'B',
        name: 'Matriks masukan (input matrix)',
        initialForm: 'B = [0, k/m]ᵀ = [0, 25]ᵀ',
        meaning: 'Menentukan bagaimana sinyal luar $u(t)$ menyuntikkan percepatan/energi ke masing-masing state.',
        masterCaseRole: 'Menyalurkan gaya dorong dari permukaan jalan $u(t)$ ke percepatan vertikal bodi mobil.',
      },
      {
        symbolTex: 'C,\\; D',
        name: 'Matriks keluaran & umpan langsung',
        initialForm: 'C = [1, 0], D = 0',
        meaning: '$C$ memilih state mana yang dibaca sensor sebagai output $y$; $D$ menyatakan jalur langsung dari input ke output.',
        masterCaseRole: 'Sensor ketinggian kabin hanya membaca $x_1 = y$ (sehingga $C=[1,0]$) dan tidak menyentuh jalan langsung ($D=0$).',
      },
    ],
  },

  'mod-3-eigenvalues': {
    whyLearn:
      'Seorang engineer tidak cukup hanya menulis model State-Space; ia harus tahu kepribadian alami sistemnya sebelum merakit perangkat keras. Eigenvalue ($\\lambda$) adalah DNA dari matriks $A$: hanya dengan melihat angka $\\lambda$, kamu langsung tahu apakah mobil akan memantul liar, berosilasi pelan, atau langsung stabil—bahkan sebelum menghitung solusi lengkapnya terhadap waktu.',
    bridgeFromPrevious:
      'Modul 02 melahirkan matriks dinamika $A$ berukuran $n\\times n$ yang elemen-elemennya saling terikat (posisi mengubah kecepatan, kecepatan mengubah posisi). Modul 03 membedah matriks $A$ itu untuk mencari arah gerak murni (*eigenvector*) dan laju peluruhannya (*eigenvalue*).',
    bridgeToNext:
      'Setelah menemukan eigenvalue ($D$) dan eigenvector ($P$), Modul 04 langsung memakainya untuk mendiagonalisasi $A = PDP^{-1}$ sehingga kita bisa menghitung rumus waktu eksplisit $e^{At}$ dan memprediksi posisi sistem di detik mana pun.',
    masterCaseSpotlight:
      'Pada suspensi kendaraan 3D dengan bentuk awal $m=1, k=25, b=2$, persamaan karakteristiknya menghasilkan $\\lambda_{1,2} = -1 \\pm j\\sqrt{24} \\approx -1 \\pm j4.90$. Bagian real $-1 < 0$ menjamin pantulan kabin lama-lama berhenti, sedangkan bagian imajiner $\\pm 4.90$ menjelaskan mengapa mobil memantul naik-turun sekitar $0.78$ kali per detik.',
    prerequisiteTopicIds: ['prereq-matrix-algebra', 'prereq-complex-euler'],
    variables: [
      {
        symbolTex: 'm',
        name: 'Massa bodi kendaraan',
        initialForm: 'm = 1.0 kg (skala lab; setara ~300 kg seperempat mobil)',
        meaning: 'Inersia sistem yang menahan perubahan kecepatan.',
        masterCaseRole: 'Menentukan seberapa berat bodi kabin; memperbesar $m$ memperlambat frekuensi ayunan $\\omega_n = \\sqrt{k/m}$.',
      },
      {
        symbolTex: 'k',
        name: 'Konstanta kekakuan pegas',
        initialForm: 'k = 25 N/m',
        meaning: 'Gaya pemulih pegas per satuan panjang regangan/kompresi (Hukum Hooke).',
        masterCaseRole: 'Pegas koil 3D berwarna terang; memperbesar $k$ membuat suspensi lebih keras dan ayunan lebih cepat.',
      },
      {
        symbolTex: 'b',
        name: 'Koefisien redaman (damper)',
        initialForm: 'b = 2.0 N·s/m',
        meaning: 'Gaya gesek fluida yang melawan kecepatan gerak sehingga membuang energi getaran menjadi panas.',
        masterCaseRole: 'Piston hidrolik shock absorber di dalam pegas; $b=10$ (critically damped) membuat mobil tenang tanpa pantulan, sedangkan $b<0$ membuat sistem tak stabil.',
      },
      {
        symbolTex: '\\lambda,\\; \\mathbf{v}',
        name: 'Eigenvalue & eigenvector',
        initialForm: 'λ₁,₂ = −1.0 ± j4.90 rad/s (pada kondisi awal)',
        meaning: 'Skalar $\\lambda$ menyatakan laju peluruhan/frekuensi mode alami; vektor $\\mathbf{v} \\neq \\mathbf{0}$ menyatakan arah mode alami yang tidak berputar oleh $A$.',
        masterCaseRole: 'Bagian real $\\text{Re}(\\lambda) = -b/(2m)$ menentukan kecepatan redaman pantulan; bagian imajiner $\\text{Im}(\\lambda)$ menentukan frekuensi goyang kabin.',
      },
    ],
  },

  'mod-4-solving-statespace': {
    whyLearn:
      'Mengetahui sifat umum dari eigenvalue saja belum cukup jika kita ingin menghitung posisi pasti sistem pada detik ke-$t$ tertentu di bawah dorongan input yang berubah-ubah. Matriks eksponensial $e^{At}$ dan rumus *Variation of Parameters* memberi solusi eksak tertutup yang memisahkan dua sumber gerak: sisa kondisi awal (respons homogen) dan dorongan sinyal input (respons paksa).',
    bridgeFromPrevious:
      'Modul 03 memberi bahan bakunya: matriks eigenvector $P$ dan matriks diagonal eigenvalue $D$. Modul 04 merakit bahan baku itu menjadi mesin pembuat solusi $e^{At} = Pe^{Dt}P^{-1}$ dan mengintegralkan kontribusi input $u(t)$.',
    bridgeToNext:
      'Menghitung integral matriks $\\int_0^t e^{A(t-\\tau)}Bu(\\tau)\\,d\\tau$ secara manual mulai terasa berat untuk sistem berorde tinggi atau input rumit. Karena itu, Modul 05 memperkenalkan **Transformasi Laplace** yang menyulap kalkulus diferensial & integral menjadi aljabar pecahan biasa.',
    masterCaseSpotlight:
      'Coba pilih mode jalan **"Respon bebas $y(0)$"** pada Simulator 3D: saat jalan rata ($u=0$) namun kabin dilepas dari ketinggian $y(0) = 0.6\\text{ m}$, gerak yang kamu lihat murni berasal dari suku homogen $e^{At}\\mathbf{x}(0)$. Saat polisi tidur ditambahkan, suku integral paksa $\\int_0^t e^{A(t-\\tau)}Bu(\\tau)\\,d\\tau$ ikut bekerja bersama respons homogen.',
    prerequisiteTopicIds: ['prereq-matrix-algebra', 'prereq-integrals', 'prereq-ode-derivatives'],
    variables: [
      {
        symbolTex: 'e^{At}',
        name: 'Matriks transisi keadaan (matriks eksponensial)',
        initialForm: 'e^(A·0) = I (matriks identitas saat t = 0)',
        meaning: 'Operator yang memindahkan vektor state awal $\\mathbf{x}(0)$ ke posisi barunya $\\mathbf{x}(t)$ setelah waktu $t$.',
        masterCaseRole: 'Memprediksi tinggi & kecepatan kabin mobil pada detik ke-$t$ akibat simpangan awal tanpa ada polisi tidur.',
      },
      {
        symbolTex: 'P,\\; D',
        name: 'Matriks eigenvector & matriks diagonal eigenvalue',
        initialForm: 'A = P D P⁻¹',
        meaning: 'Transformasi koordinat ke basis alami ($P$) agar perhitungan eksponensial cukup dilakukan pada diagonal ($e^{Dt}$).',
        masterCaseRole: 'Memisahkan gerak posisi dan kecepatan kabin yang saling terikat menjadi dua mode peluruhan independen.',
      },
      {
        symbolTex: '\\mathbf{x}(0)',
        name: 'Kondisi awal (initial state)',
        initialForm: 'x(0) = [0, 0]ᵀ (atau [0.6, 0]ᵀ di mode respon bebas)',
        meaning: 'Nilai pasti seluruh variabel state pada detik mulai $t = 0$.',
        masterCaseRole: 'Ketinggian awal bodi mobil (misal baru turun dari dongkrak) dan kecepatan awalnya sebelum melaju.',
      },
      {
        symbolTex: '\\tau',
        name: 'Variabel waktu dummy integral konvolusi',
        initialForm: '0 ≤ τ ≤ t',
        meaning: 'Penanda setiap momen masa lalu $\\tau$ saat dorongan input $u(\\tau)$ masuk dan efeknya masih tersisa hingga waktu sekarang $t$.',
        masterCaseRole: 'Menjumlahkan seluruh sisa guncangan roda dari detik $0$ sampai detik $t$ yang masih memengaruhi posisi kabin sekarang.',
      },
    ],
  },

  'mod-5-laplace-transfer': {
    whyLearn:
      'Di dunia rekayasa nyata, menyelesaikan persamaan diferensial dan konvolusi matriks secara manual memakan waktu lama dan rawan salah tanda. Transformasi Laplace memindahkan seluruh masalah ke domain-$s$ sehingga turunan berubah menjadi perkalian dengan $s$, integral menjadi pembagian dengan $s$, dan seluruh perilaku input-ke-output sistem dapat diringkas menjadi satu rasio polinomial tunggal: **Fungsi Alih $H(s)$**.',
    bridgeFromPrevious:
      'Di Modul 04, kita melihat betapa panjangnya menghitung $e^{At}$ dan integral paksa di domain waktu. Modul 05 menawarkan jalan pintas aljabar: ternyata penyebut $\\det(sI - A)$ pada Fungsi Alih $H(s) = C(sI-A)^{-1}B + D$ menghasilkan pole yang **identik 100%** dengan eigenvalue matriks $A$!',
    bridgeToNext:
      'Setelah sistem diringkas menjadi fungsi alih $H(s) = N(s)/D(s)$, pertanyaan paling kritis sebelum sistem boleh dioperasikan adalah: apakah sistem ini aman dan stabil? Modul 06 menggunakan penyebut $D(s)$ ini langsung pada peta bidang-$s$ dan kriteria Routh-Hurwitz.',
    masterCaseSpotlight:
      'Model suspensi kendaraan 3D di domain waktu $m\\ddot{y} + b\\dot{y} + ky = ku(t)$ langsung diringkas oleh Laplace menjadi satu blok ringkas $H(s) = \\frac{k/m}{s^2 + (b/m)s + k/m}$. Dengan $m=1, k=25, b=2$, fungsi alihnya adalah $H(s) = \\frac{25}{s^2 + 2s + 25}$—satu pecahan ini memuat seluruh dinamika mobil 3D.',
    prerequisiteTopicIds: ['prereq-integrals', 'prereq-ode-derivatives', 'prereq-partial-fractions'],
    variables: [
      {
        symbolTex: 's = \\sigma + j\\omega',
        name: 'Variabel frekuensi kompleks Laplace',
        initialForm: 'σ (laju peluruhan, 1/s), ω (frekuensi sudut, rad/s)',
        meaning: 'Generalisasi frekuensi yang menggabungkan peluruhan eksponensial ($\\sigma$) dan osilasi sinusoidal ($j\\omega$).',
        masterCaseRole: 'Koordinat pada peta bidang-$s$ 3D yang menunjukkan di mana pole suspensi mobil berada.',
      },
      {
        symbolTex: 'H(s)',
        name: 'Fungsi alih (transfer function)',
        initialForm: 'H(s) = 25 / (s² + 2s + 25) pada bentuk awal',
        meaning: 'Rasio $Y(s)/U(s)$ dengan semua kondisi awal nol; merupakan identitas lengkap sistem LTI.',
        masterCaseRole: 'Resep lengkap bagaimana suspensi mengubah setiap bentuk profil jalan menjadi gerak bodi mobil.',
      },
      {
        symbolTex: 'p_i,\\; z_i',
        name: 'Pole (akar penyebut) & zero (akar pembilang)',
        initialForm: 'Pole p₁,₂ = −1 ± j4.90; Zero = tidak ada',
        meaning: 'Pole menentukan mode alami dan kestabilan; zero memengaruhi amplitudo dan frekuensi yang diredam total.',
        masterCaseRole: 'Posisi pole menentukan apakah mobil empuk, kaku, atau liar; pada bidang-$s$ 3D, pole tampak sebagai puncak menjulang tak terhingga.',
      },
      {
        symbolTex: 'y(0),\\; \\dot{y}(0)',
        name: 'Kondisi awal pada sifat turunan Laplace',
        initialForm: 'y(0) = 0, ẏ(0) = 0 (saat menurunkan H(s))',
        meaning: 'Suku batas yang muncul saat mentransformasi $\\mathcal{L}\\{\\dot{y}\\} = sY(s)-y(0)$.',
        masterCaseRole: 'Tetap nol saat mencari spesifikasi fungsi alih $H(s)$, tetapi dimasukkan jika kita menghitung respons saat mobil sudah miring/bergerak di $t=0$.',
      },
    ],
  },

  'mod-6-stability-routh': {
    whyLearn:
      'Dalam rekayasa kendali (seperti suspensi aktif mobil, drone, atau catu daya), ketidakstabilan bukan sekadar angka jelek di kertas—ia berarti perangkat fisik rusak, bergetar tak terkendali, atau membahayakan pengguna. Untuk polinomial orde 3, 4, atau lebih yang sulit difaktorkan manual, **Kriteria Routh-Hurwitz** memungkinkan engineer memastikan kestabilan dan menentukan rentang aman gain kontrol $K$ hanya lewat hitungan tabel aritmetika sederhana.',
    bridgeFromPrevious:
      'Modul 05 memberi kita fungsi alih $H(s) = N(s)/D(s)$ dan menunjukkan bahwa setiap pole $s = \\sigma + j\\omega$ menentukan bentuk respons waktu. Modul 06 memfokuskan analisis pada penyebut $D(s) = 0$ untuk menguji apakah ada pole yang bocor ke kanan sumbu imajiner (RHP, $\\sigma > 0$).',
    bridgeToNext:
      'Syarat mutlak agar sistem punya **Respons Frekuensi $H(j\\omega)$** yang bermakna (tidak meledak) adalah sistem tersebut harus stabil terlebih dahulu. Setelah kestabilan dijamin di Modul 06, Modul 07 bebas mengevaluasi $s = j\\omega$ untuk analisis Fourier dan Plot Bode.',
    masterCaseSpotlight:
      'Pada Simulator 3D, coba pilih preset **"Kontrol rusak (Tak stabil RHP)"** dengan $b = -0.6$ (mensimulasikan sensor/aktuator suspensi aktif yang terbalik fasenya). Di tabel Routh, tanda koefisien $s^1$ menjadi negatif sehingga pole melompat ke kanan ($\\sigma = +0.3 > 0$), dan bodi mobil 3D langsung berosilasi makin besar tak terkendali!',
    prerequisiteTopicIds: ['prereq-complex-euler', 'prereq-matrix-algebra'],
    variables: [
      {
        symbolTex: 'D(s)',
        name: 'Polinomial karakteristik (penyebut H(s))',
        initialForm: 'D(s) = s² + 2s + 25 = 0 (orde-2 pada bentuk awal)',
        meaning: 'Persamaan aljabar yang akar-akarnya adalah seluruh pole sistem.',
        masterCaseRole: 'Koefisiennya $[m, b, k]$ langsung diuji untuk menentukan apakah suspensi aman dioperasikan.',
      },
      {
        symbolTex: '\\sigma = \\operatorname{Re}(s)',
        name: 'Bagian real pole (saklar kestabilan)',
        initialForm: 'σ = −b / (2m) = −1.0 < 0 (Stabil Asimtotik)',
        meaning: 'Menentukan amplop eksponensial $e^{\\sigma t}$: negatif meluruh ke 0, nol bertahan, positif meledak ke $\\infty$.',
        masterCaseRole: 'Semakin negatif $\\sigma$, semakin cepat guncangan kabin mobil mereda setelah melewati polisi tidur.',
      },
      {
        symbolTex: 'K',
        name: 'Parameter penguatan (gain) kontrol',
        initialForm: 'Rentang aman K > 0 dan batas atas dari baris Routh > 0',
        meaning: 'Pengali kendali umpan balik yang dapat diatur oleh engineer.',
        masterCaseRole: 'Mengatur kekuatan aktuator suspensi aktif; terlalu besar dapat memindahkan pole melewati sumbu imajiner ke RHP.',
      },
      {
        symbolTex: 'A(s)',
        name: 'Polinomial pembantu (kasus baris nol)',
        initialForm: 'Dibentuk dari baris genap di atas baris nol, lalu diturunkan dA/ds',
        meaning: 'Mengungkap keberadaan pole simetris, terutama pasangan pole pada sumbu imajiner $\\pm j\\omega$.',
        masterCaseRole: 'Menandai tepat di frekuensi berapa sistem mulai berosilasi abadi (*stabil marjinal*, seperti damper $b=0$).',
      },
    ],
  },

  'mod-7-fourier-bode': {
    whyLearn:
      'Pada **Transformasi Fourier**, kita baru berada di tahap *memodelkan*: memecah sinyal nyata menjadi bahan baku gelombang sinus dan melihat bagaimana konvolusi berubah menjadi perkalian $Y(j\\omega) = X(j\\omega)H(j\\omega)$. Namun sebagai seorang engineer, kita perlu **Plot Bode** supaya bisa *merekayasa* sistem secara visual—membaca di frekuensi mana sinyal dikuatkan atau diredam (dB), mengecek pergeseran fasa, dan menentukan frekuensi cutoff $-3\\text{ dB}$ untuk rancangan nyata.',
    bridgeFromPrevious:
      'Modul 06 memastikan seluruh pole sistem aman di LHP ($\\sigma < 0$). Karena stabil, kita sah mengiris bidang-$s$ tepat sepanjang sumbu imajiner $s = j\\omega$: di sanalah Transformasi Laplace bertemu dengan Respons Frekuensi Fourier $H(j\\omega)$ dan proyeksinya membentuk Plot Bode.',
    bridgeToNext:
      'Begitu kamu mahir membaca gain dB, kemiringan $\\pm 20N\\text{ dB/dekade}$, dan fasa pada Plot Bode, Modul 08 mengajakmu naik kelas dari pembaca menjadi perancang: merakit filter analog LPF, HPF, BPF, Notch, dan Butterworth sesuai spesifikasi frekuensi.',
    masterCaseSpotlight:
      'Pada Simulator 3D, ganti profil jalan ke **"Jalan bergelombang (Sinus $\\omega$)"**. Geser frekuensi jalan $\\omega$ perlahan mendekati frekuensi alami suspensi $\\omega_n = 5\\text{ rad/s}$: lihat titik penanda frekuensi $\\omega$ pada Plot Bode melonjak ke puncak resonansi sementara mobil 3D berguncang hebat! Lalu naikkan $\\omega$ ke $15\\text{ rad/s}$: kurva Bode turun jauh di bawah $0\\text{ dB}$ dan kabin 3D justru tetap tenang—itulah bukti fisik suspensi adalah filter lolos-rendah.',
    prerequisiteTopicIds: ['prereq-integrals', 'prereq-complex-euler', 'prereq-log-db'],
    variables: [
      {
        symbolTex: '\\omega,\\; f',
        name: 'Frekuensi sudut (rad/s) & frekuensi siklik (Hz)',
        initialForm: 'ω = 3.0 rad/s (default jalan sinus); ω = 2πf',
        meaning: 'Kecepatan pengulangan gelombang sinus; $1\\text{ Hz} = 2\\pi\\text{ rad/s}$.',
        masterCaseRole: 'Seberapa cepat roda menghantam puncak gelombang jalan beruntun (dipengaruhi kecepatan mobil dan jarak gelombang aspal).',
      },
      {
        symbolTex: '|H(j\\omega)|_{\\text{dB}}',
        name: 'Magnitudo respons frekuensi dalam desibel (dB)',
        initialForm: '20 log₁₀|H(jω)|; pada ω = 0 bernilai 0 dB (rasio 1:1)',
        meaning: 'Rasio amplitudo output dibanding input dalam skala logaritmik; nilai positif berarti menguatkan (resonansi), negatif berarti meredam.',
        masterCaseRole: 'Menunjukkan apakah guncangan jalan justru diperbesar oleh kabin ($>0\\text{ dB}$) atau berhasil diredam suspensi ($<0\\text{ dB}$).',
      },
      {
        symbolTex: '\\angle H(j\\omega)',
        name: 'Sudut fasa respons frekuensi (derajat)',
        initialForm: '0° di frekuensi sangat rendah → −90° di ωₙ → −180° di ω tinggi',
        meaning: 'Keterlambatan (lag, negatif) atau pendahuluan (lead, positif) gelombang output relatif terhadap gelombang input.',
        masterCaseRole: 'Menjelaskan mengapa kabin mobil masih bergerak naik saat roda sudah turun melewati puncak gelombang jalan.',
      },
      {
        symbolTex: '\\omega_c,\\; f_c',
        name: 'Frekuensi cutoff (−3 dB)',
        initialForm: 'ωc = ωn = 5 rad/s (pada Butterworth Q = 0.707)',
        meaning: 'Batas antara daerah lolos (*passband*) dan daerah redam (*stopband*) saat daya sinyal turun setengah ($1/\\sqrt{2} \\approx -3.01\\text{ dB}$).',
        masterCaseRole: 'Batas frekuensi getaran aspal mulai efektif diisolasi oleh suspensi agar tidak terasa ke kabin.',
      },
    ],
  },

  'mod-8-analog-filters': {
    whyLearn:
      'Inilah puncak aplikasi rekayasa sistem waktu kontinu: bukan lagi sekadar menganalisis sistem yang sudah ada, melainkan **mendesain fungsi alih $H(s)$ dari nol** untuk memecahkan masalah nyata—membuang dengung listrik $60\\text{ Hz}$ dengan Notch Filter, memisahkan nada bass/treble dengan LPF/HPF/BPF, atau menyetel faktor kualitas $Q = 1/\\sqrt{2}$ (Butterworth) agar respons datar tanpa puncak resonansi.',
    bridgeFromPrevious:
      'Di Modul 07 kamu belajar membaca bahasa Plot Bode (dB, cutoff $-3\\text{ dB}$, dan *roll-off*). Modul 08 membalik arahnya: berangkat dari target kurva Bode yang diinginkan, kamu menempatkan pole dan zero di bidang-$s$ untuk mewujudkan filter analognya.',
    bridgeToNext:
      'Filter analog bekerja pada rangkaian fisik (resistor, kapasitor, op-amp atau pegas-damper). Untuk menjalankan pemrosesan sinyal yang fleksibel di mikrokontroler dan komputer modern, Modul 09 menjembatani dunia kontinu ke dunia digital lewat sampling Nyquist dan FFT.',
    masterCaseSpotlight:
      'Pada Simulator 3D, klik preset **"Butterworth LPF ($Q=0.707$)"** ($m=1, k=25, b=7.07$). Bandingkan kurva Bode-nya dengan bentuk awal ($b=2$): puncak resonansi yang bikin penumpang mual langsung hilang (daerah datar *maximally flat*), namun redaman getaran frekuensi tinggi tetap curam $-40\\text{ dB/dekade}$!',
    prerequisiteTopicIds: ['prereq-log-db', 'prereq-complex-euler'],
    variables: [
      {
        symbolTex: '\\omega_n',
        name: 'Frekuensi alami / tengah (natural frequency)',
        initialForm: 'ωn = √(k/m) = √(25/1) = 5.0 rad/s',
        meaning: 'Frekuensi osilasi alami sistem tanpa redaman atau titik tengah filter orde-2.',
        masterCaseRole: 'Frekuensi kritis tempat suspensi beresonansi hebat jika damper lemah.',
      },
      {
        symbolTex: '\\zeta,\\; Q',
        name: 'Rasio redaman (ζ) & faktor kualitas (Q)',
        initialForm: 'ζ = b/(2√(km)) = 0.20; Q = 1/(2ζ) = 2.50 (Butterworth: ζ = Q = 0.707)',
        meaning: 'Mengatur ketajaman puncak resonansi: $Q$ besar ($\\zeta$ kecil) menghasilkan puncak tajam; $Q = 1/\\sqrt{2}$ menghasilkan Butterworth datar maksimal.',
        masterCaseRole: 'Saklar rasa berkendara: $Q$ terlalu tinggi membuat mobil memantul seperti perahu; $Q = 0.707$ menyeimbangkan kenyamanan dan respons cepat.',
      },
      {
        symbolTex: 'N',
        name: 'Orde filter',
        initialForm: 'N = 2 (jumlah pole dominan, kemiringan −40 dB/dekade)',
        meaning: 'Jumlah elemen penyimpan energi (atau jumlah pole), menentukan kecuraman pemotongan $-20N\\text{ dB/dekade}$.',
        masterCaseRole: 'Suspensi memiliki 2 penyimpan energi (massa & pegas), sehingga ia alami bekerja sebagai filter orde-2.',
      },
      {
        symbolTex: '\\omega_{\\text{notch}}',
        name: 'Frekuensi takik (notch frequency)',
        initialForm: 'Zero di s = ±jωn → gain tepat 0 (−∞ dB)',
        meaning: 'Frekuensi tunggal yang dimatikan total oleh sepasang zero di sumbu imajiner.',
        masterCaseRole: 'Dalam sistem sensor kendaraan, dipakai untuk menghapus satu frekuensi gangguan spesifik (misal getaran mesin atau dengung listrik 50/60 Hz).',
      },
    ],
  },

  'mod-9-sampling-dft-fft': {
    whyLearn:
      'Komputer dan mikrokontroler tidak bisa menyimpan sinyal analog kontinu yang titiknya tak berhingga—ia harus mengambil cuplikan (*sampling*) dan menghitung spektrum secara diskrit. Memahami teorema Nyquist menyelamatkan sistem dari cacat *aliasing*, sementara algoritma **FFT** memangkas beban hitung dari $O(N^2)$ menjadi $O(N\\log_2 N)$ sehingga analisis spektrum *real-time* (audio, radar, sensor kendaraan) menjadi mungkin.',
    bridgeFromPrevious:
      'Modul 07–08 bekerja di domain frekuensi kontinu ($H(j\\omega)$ dan filter analog). Modul 09 (Pengayaan Diskrit) membawa analisis spektrum tersebut ke dalam prosesor digital melalui sampling $f_s$, DFT, dan percepatan FFT.',
    bridgeToNext:
      'Setelah sinyal berhasil dicuplik menjadi barisan angka $x[n]$ dan spektrumnya dihitung lewat FFT, Modul 10 memperkenalkan **Transformasi Z**—padanan Laplace di dunia diskrit—untuk merancang filter digital FIR dan IIR langsung dalam bentuk kode.',
    masterCaseSpotlight:
      'Jika ECU mobil listrik membaca sensor akselerometer kabin untuk memantau getaran hingga $f_{\\max} = 20\\text{ Hz}$, teorema Nyquist mewajibkan laju sampling $f_s > 40\\text{ Hz}$ (praktiknya $200\\text{ Hz}$+) agar getaran jalan tidak menyamar (*aliasing*) menjadi guncangan palsu. Algoritma FFT di ECU lalu mendeteksi frekuensi resonansi secara langsung.',
    prerequisiteTopicIds: ['prereq-complex-euler', 'prereq-matrix-algebra'],
    variables: [
      {
        symbolTex: 'f_s,\\; T_s',
        name: 'Frekuensi & periode sampling',
        initialForm: 'fs > 2·fmax (syarat Nyquist), Ts = 1/fs',
        meaning: 'Banyaknya cuplikan digital yang diambil sensor setiap detik.',
        masterCaseRole: 'Kecepatan pembacaan ADC sensor ketinggian dan akselerometer suspensi pada mikrokontroler kendaraan.',
      },
      {
        symbolTex: 'N',
        name: 'Jumlah titik sampel DFT/FFT',
        initialForm: 'N = 4, 8, 64, 1024 (pangkat 2 untuk Radix-2 FFT)',
        meaning: 'Panjang blok data diskrit yang diubah sekaligus ke domain frekuensi.',
        masterCaseRole: 'Ukuran jendela sampel getaran yang dianalisis ECU untuk menghasilkan spektrum frekuensi.',
      },
      {
        symbolTex: 'W_N',
        name: 'Faktor putar (twiddle factor)',
        initialForm: 'W_N = e^(−j2π/N)',
        meaning: 'Akar satuan kompleks yang sifat simetrinya ($W_N^{k+N/2} = -W_N^k$) memungkinkan penghematan komputasi FFT.',
        masterCaseRole: 'Pengali sudut putar kompleks pada tahap *butterfly* saat ECU menghitung spektrum getaran.',
      },
      {
        symbolTex: 'X[k]',
        name: 'Koefisien spektrum diskrit bin ke-k',
        initialForm: 'k = 0, 1, ..., N−1',
        meaning: 'Amplitudo dan fase komponen frekuensi ke-$k$ dari sinyal diskrit $x[n]$.',
        masterCaseRole: 'Menunjukkan komponen frekuensi jalan mana yang paling dominan mengguncang roda.',
      },
    ],
  },

  'mod-10-ztransform-digital-filters': {
    whyLearn:
      'Semua teori filter analog pada akhirnya sering diimplementasikan sebagai baris kode persamaan beda (*difference equation*) di dalam mikrokontroler, DSP, atau FPGA. Transformasi Z memberi peta kestabilan digital (lingkaran satuan $|z| < 1$) dan **Transformasi Bilinear** menyediakan jembatan sistematis untuk mengubah fungsi alih analog $H_a(s)$ menjadi filter digital FIR/IIR siap program.',
    bridgeFromPrevious:
      'Modul 09 menjelaskan cara mencuplik sinyal menjadi $x[n]$ dan melihat spektrumnya dengan FFT. Modul 10 melengkapi rantai rekayasa digital: cara merancang, memverifikasi kestabilan, dan mengimplementasikan sistem filter diskrit $H(z)$ secara efisien.',
    bridgeToNext:
      'Inilah penutup rantai Sistem Linier: dari hukum fisika dasar hingga sistem kendali dan pemrosesan sinyal digital penuh—bekal langsung untuk mata kuliah Sistem Kendali, Pengolahan Sinyal Digital (DSP), dan Sistem Tertanam.',
    masterCaseSpotlight:
      'Desain filter Butterworth suspensi aktif $H_a(s)$ dari Modul 08 dapat dikonversi lewat substitusi Bilinear $s = \\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}$ menjadi persamaan beda $y[n] = b_0 x[n] + \\dots - a_1 y[n-1]$ yang dieksekusi ECU setiap $T_s$ milidetik, dengan syarat seluruh pole berada di dalam lingkaran satuan $|z| < 1$.',
    prerequisiteTopicIds: ['prereq-complex-euler', 'prereq-partial-fractions'],
    variables: [
      {
        symbolTex: 'z = e^{sT}',
        name: 'Variabel kompleks domain-Z',
        initialForm: 'Batas kestabilan: lingkaran satuan |z| = 1 (LHP s → dalam lingkaran |z| < 1)',
        meaning: 'Pemetaan bidang-$s$ ke bidang-$z$; operator $z^{-1}$ berarti tunda 1 langkah cuplikan (*unit delay*).',
        masterCaseRole: 'Menyimpan pembacaan sensor suspensi pada iterasi sebelumnya ($x[n-1], y[n-1]$) di memori mikrokontroler.',
      },
      {
        symbolTex: 'H(z)',
        name: 'Fungsi alih diskrit (digital)',
        initialForm: 'H(z) = Y(z) / X(z)',
        meaning: 'Rasio transformasi Z keluaran terhadap masukan; polinomial $z^{-1}$ langsung terbaca sebagai algoritma kode.',
        masterCaseRole: 'Algoritma pemulus sensor getaran atau pengatur arus katup peredam aktif di dalam ECU.',
      },
      {
        symbolTex: 'b_k,\\; a_k',
        name: 'Koefisien feedforward (FIR) & feedback (IIR)',
        initialForm: 'FIR: semua a_k = 0 (selalu stabil); IIR: ada a_k ≠ 0 (cek |pole| < 1)',
        meaning: 'Bobot pengali sampel masukan masa lalu ($b_k$) dan keluaran masa lalu ($a_k$).',
        masterCaseRole: 'Konstanta numerik yang disimpan di firmware ECU untuk membentuk respon filter digital.',
      },
      {
        symbolTex: 'T',
        name: 'Periode cuplikan (sampling period)',
        initialForm: 'T = 1 / fs (misal T = 0.01 s untuk fs = 100 Hz)',
        meaning: 'Jarak waktu antar dua iterasi eksekusi filter digital.',
        masterCaseRole: 'Interval timer interrupt mikrokontroler saat memperbarui perintah suspensi aktif.',
      },
    ],
  },
};
