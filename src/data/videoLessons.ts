import { VideoLesson } from './types';

/**
 * Generated directly from rendered 3Blue1Brown-style SISLIN Studio explainer videos (Modules 01–10).
 * Videos are hosted on GitHub Releases (tag: videos-v1) for fast HTTP Range streaming & lightweight repo.
 */
export const VIDEO_LESSONS: VideoLesson[] = [
  {
    "id": "modul-01",
    "moduleId": "mod-1-linearity-norms",
    "number": 1,
    "title": "Sistem, Linearitas, Ruang Vektor & Norma",
    "subtitle": "Mengapa prinsip superposisi dan geometri ruang vektor menjadi fondasi seluruh Sistem Linier",
    "durationSec": 272,
    "sizeMB": 12.95,
    "videoUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-01.mp4",
    "localFallbackUrl": "./videos/modul-01.mp4",
    "downloadUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-01.mp4",
    "chapters": [
      {
        "label": "01 · Mengapa Linearitas?",
        "startSec": 14.7
      },
      {
        "label": "02 · Intuisi Superposisi",
        "startSec": 46
      },
      {
        "label": "03 · Ruang Vektor & Basis",
        "startSec": 77.4
      },
      {
        "label": "04 · Teorema Utama & Norma",
        "startSec": 110
      },
      {
        "label": "05 · Studi Kasus 1: Uji Linearitas",
        "startSec": 142.5
      },
      {
        "label": "06 · Studi Kasus 2: Norma Galat Sinyal",
        "startSec": 185.8
      },
      {
        "label": "07 · Makna Fisis & Jebakan Ujian",
        "startSec": 223.4
      }
    ],
    "transcript": [
      {
        "chapter": "quote",
        "startSec": 5,
        "text": "Matematika bukan sekadar tentang menghitung angka, melainkan seni melihat pola yang tersembunyi di balik perubahan."
      },
      {
        "chapter": "01 · Mengapa Linearitas?",
        "startSec": 15,
        "text": "Pernahkah kamu bertanya, mengapa hampir seluruh teknologi modern—dari audio di ponselmu, suspensi kendaraan, hingga radar—selalu dimulai dengan satu kata ajaib: sistem linier? Di permukaan, sistem hanyalah kotak yang menerima sinyal masukan, lalu mengeluarkan sinyal keluaran. Tetapi, apa yang membuat sebuah sistem pantas disebut linier? Bukan sekadar garis lurus di kertas grafik, melainkan sebuah janji geometris yang sangat elegan."
      },
      {
        "chapter": "02 · Intuisi Superposisi",
        "startSec": 46,
        "text": "Janji sistem linier hanya terdiri dari dua syarat mutlak. Pertama, homogenitas: jika kita memperbesar amplitudo masukan dua kali lipat, keluarannya juga ikut membesar tepat dua kali lipat. Kedua, aditivitas: jika dua sinyal masuk bersamaan, keluarannya adalah penjumlahan murni dari masing-masing keluaran secara terpisah. Perhatikan bagaimana kedua gelombang kuning dan merah muda di kiri bergabung, dan sistem memprosesnya tanpa menciptakan distorsi silang sedikit pun."
      },
      {
        "chapter": "03 · Ruang Vektor & Basis",
        "startSec": 77,
        "text": "Sekarang bayangkan secara geometris. Dalam sudut pandang ruang vektor, setiap sinyal atau titik data adalah sebuah vektor yang dibangun dari kombinasi linier vektor-vektor basis: i topi berwarna hijau dan j topi berwarna merah. Ketika sistem bersifat linier, seluruh garis grid koordinat tetap lurus, sejajar, dan titik nol tetap diam di tempatnya. Bandingkan ketika muncul komponen nonlinear—seperti geseran konstan atau pangkat kuadrat: grid langsung melengkung dan titik nol ikut bergeser!"
      },
      {
        "chapter": "04 · Teorema Utama & Norma",
        "startSec": 110,
        "text": "Gabungkan kedua aksioma tadi, dan kita memperoleh Persamaan Master Superposisi. Inilah tulang punggung seluruh kuliah Sistem Linier. Dan begitu sinyal hidup di dalam ruang vektor, kita juga butuh penggaris untuk mengukur besar energi atau error-nya—itulah norma vektor: L1 menjumlahkan nilai mutlak, L2 adalah jarak Euclidean dan akar energi, sementara L tak hingga langsung menunjuk satu lonjakan galat terburuk. Berhenti sejenak dan resapi perbedaan ketiganya."
      },
      {
        "chapter": "05 · Studi Kasus 1: Uji Linearitas",
        "startSec": 142,
        "text": "Mari kita uji intuisi ini pada studi kasus klasik ujian: bandingkan tiga sistem nyata. Pertama, resistor ideal Hukum Ohm: y sama dengan lima kali x. Kurvanya lurus tepat melewati titik nol, lulus penuh uji superposisi—maka ia linier. Kedua, sensor dengan offset: y sama dengan dua x ditambah tiga. Hati-hati! Meski grafiknya terlihat seperti garis lurus di SMA, saat masukan nol keluarannya justru tiga! Syarat T nol sama dengan nol langsung dilanggar, jadi sistem ini nonlinear. Ketiga, kurva eksponensial dioda yang jelas melengkung—juga nonlinear."
      },
      {
        "chapter": "06 · Studi Kasus 2: Norma Galat Sinyal",
        "startSec": 186,
        "text": "Sekarang mari kita hitung langsung sebuah vektor galat sinyal tiga sampel: e sama dengan tiga, minus empat, dan satu. Untuk norma L1, kita jumlahkan seluruh nilai mutlaknya: tiga tambah empat tambah satu menghasilkan delapan. Untuk norma L2, kita kuadratkan tiap elemen lalu diakarkan: akar dari sembilan tambah enam belas tambah satu, yaitu akar dua puluh enam, sekitar lima koma satu nol—kuadratnya, dua puluh enam, tepat menyatakan total energi galat. Sedangkan norma L tak hingga langsung mengambil lonjakan terbesar mutlaknya, yaitu empat."
      },
      {
        "chapter": "07 · Makna Fisis & Jebakan Ujian",
        "startSec": 223,
        "text": "Jadi ingat selalu dua hal emas dari bab pertama ini. Pertama, jangan pernah tertipu oleh persamaan yang sekadar berbentuk garis lurus seperti y sama dengan m x tambah c—selalu jalankan uji cepat T nol sama dengan nol. Kedua, ketika nanti kamu mendesain kontroler atau filter, pilihan norma menentukan prioritas rekayasamu: L2 menjaga total energi tetap hemat, sedangkan L tak hingga melindungi komponen agar tidak pernah melewati batas aman tegangan puncak."
      },
      {
        "chapter": "outro",
        "startSec": 253,
        "text": "Di video berikutnya, kita akan melihat bagaimana seluruh transformasi linier ruang ini diringkas ke dalam satu benda ajaib: matriks, dan bagaimana ia melahirkan model ruang keadaan atau State-Space dari sistem mekanik dan listrik. Sampai jumpa di Bab Dua."
      }
    ]
  },
  {
    "id": "modul-02",
    "moduleId": "mod-2-matrices-statespace",
    "number": 2,
    "title": "Matriks, Transformasi Linier & Model State-Space",
    "subtitle": "Melihat kolom matriks menggerakkan ruang koordinat & merakit model ruang keadaan ẋ = Ax + Bu",
    "durationSec": 273,
    "sizeMB": 18.29,
    "videoUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-02.mp4",
    "localFallbackUrl": "./videos/modul-02.mp4",
    "downloadUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-02.mp4",
    "chapters": [
      {
        "label": "01 · Kolom Matriks adalah Arah Basis",
        "startSec": 16.4
      },
      {
        "label": "02 · Determinan, Luas & Invers",
        "startSec": 51
      },
      {
        "label": "03 · Dari Matriks ke Model State-Space",
        "startSec": 96.8
      },
      {
        "label": "04 · Studi Kasus: Sistem Massa-Pegas-Peredam",
        "startSec": 142.4
      },
      {
        "label": "05 · Dijawab: Konstruksi Matriks A, B, C, D",
        "startSec": 172.5
      },
      {
        "label": "06 · Jebakan Klasik Matriks & State-Space",
        "startSec": 215.5
      }
    ],
    "transcript": [
      {
        "chapter": "quote",
        "startSec": 5,
        "text": "Matriks bukanlah sekadar tabel angka yang kaku. Ia adalah bahasa paling ringkas untuk menggambarkan bagaimana seluruh ruang bergerak."
      },
      {
        "chapter": "01 · Kolom Matriks adalah Arah Basis",
        "startSec": 16,
        "text": "Di bab sebelumnya, kita melihat bahwa setiap vektor dibangun dari kombinasi linier dua basis sederhana: i topi berwarna hijau dan j topi berwarna merah. Nah, karena transformasi linier selalu menjaga garis grid tetap lurus dan sejajar, muncul sebuah keajaiban besar! Untuk mengetahui ke mana seluruh jutaan titik di bidang akan berpindah, kamu cukup mencatat ke mana perginya dua vektor saja: ke mana mendaratnya i topi, dan ke mana mendaratnya j topi. Koordinat tujuan keduanya itulah yang kita tulis berdiri sebagai dua kolom matriks!"
      },
      {
        "chapter": "02 · Determinan, Luas & Invers",
        "startSec": 51,
        "text": "Sekarang lihat persegi satuan berwarna kuning yang diapit oleh i topi dan j topi. Luas awalnya tepat satu. Saat matriks A melenturkan ruang, persegi ini berubah menjadi jajargenjang, dan faktor pengali luasnya persis sama dengan determinan matriks A! Jika determinannya tiga, seluruh luas bidang membesar tiga kali lipat. Namun, apa yang terjadi bila determinannya nol? Perhatikan: kedua vektor basis roboh ke satu garis yang sama! Seluruh ruang dua dimensi tergepeng menjadi satu garis saja. Karena informasi dimensi sudah hilang, kita tidak mungkin lagi membalikkan transformasinya—itulah alasan geometris mengapa invers matriks hanya ada bila determinannya tidak nol."
      },
      {
        "chapter": "03 · Dari Matriks ke Model State-Space",
        "startSec": 97,
        "text": "Nah, di sinilah aljabar matriks bertemu dengan teknik elektro dan kendali modern. Sebuah sistem fisik seperti suspensi mobil, motor DC, atau rangkaian RLC biasanya memiliki persamaan diferensial orde tinggi yang berantakan. Dengan mendefinisikan vektor keadaan x yang berisi posisi, kecepatan, arus, atau tegangan kapasitor, seluruh dinamika sistem diringkas menjadi sepasang persamaan ruang keadaan atau State-Space: x dot sama dengan A x tambah B u, dan keluaran y sama dengan C x tambah D u. Matriks A menyimpan seluruh sifat internal sistem, B meneruskan gaya masukan, dan C memilih variabel apa yang dibaca sensor. Berhenti sejenak dan nikmati betapa rapi bentuk ini."
      },
      {
        "chapter": "04 · Studi Kasus: Sistem Massa-Pegas-Peredam",
        "startSec": 142,
        "text": "Mari kita praktikkan langsung pada sistem mekanik orde-dua klasik: sebuah benda bermassa satu kilogram yang terhubung ke pegas dengan kekakuan k sama dengan dua dan peredam b sama dengan tiga, lalu didorong oleh gaya luar u dari t. Secara hukum Newton, kita punya persamaan diferensial orde-dua: y double dot tambah tiga y dot tambah dua y sama dengan u dari t. Perhatikan gerakan balok kuning di kiri: pada setiap momen, keadaannya ditentukan persis oleh dua besaran—posisinya dan kecepatannya."
      },
      {
        "chapter": "05 · Dijawab: Konstruksi Matriks A, B, C, D",
        "startSec": 173,
        "text": "Sekarang kita susun turunan pertama dari tiap variabel keadaan. Karena x satu adalah posisi dan x dua adalah kecepatan, maka x satu dot otomatis sama dengan x dua—ini langsung memberi baris pertama matriks A, yaitu nol dan satu. Untuk baris kedua, pindahkan suku pegas dan peredam ke ruas kanan: x dua dot sama dengan minus dua x satu dikurangi tiga x dua ditambah u dari t. Perhatikan tanda minusnya! Minus dua berasal dari gaya pegas yang selalu menarik kembali, dan minus tiga dari peredam yang selalu melawan arah kecepatan. Selesai! Kita mendapatkan bentuk kanonik matriks A, B, C, dan D yang siap dianalisis lebih lanjut."
      },
      {
        "chapter": "06 · Jebakan Klasik Matriks & State-Space",
        "startSec": 216,
        "text": "Sebelum melangkah ke bab berikutnya, ingat dua jebakan yang paling sering muncul. Pertama, perkalian matriks tidak bersifat komutatif: A kali B tidak sama dengan B kali A, karena melakukan rotasi dulu baru geseran menghasilkan ruang berbeda dibanding geseran dulu baru rotasi. Kedua, saat membentuk baris terbawah matriks A dari persamaan diferensial, selalu teliti membalik tanda menjadi minus k per m dan minus b per m—satu tanda plus yang salah saja akan mengubah sistem stabil menjadi meledak!"
      },
      {
        "chapter": "outro",
        "startSec": 246,
        "text": "Sekarang kita sudah punya matriks A yang memotret dinamika sistem. Pertanyaan besar berikutnya: bagaimana cara membaca nasib sistem—apakah ia tenang, berosilasi, atau meledak—langsung dari matriks A? Jawabannya tersembunyi pada arah-arah rahasia yang menolak berbelok: Eigenvector dan Eigenvalue. Sampai jumpa di Bab Tiga."
      }
    ]
  },
  {
    "id": "modul-03",
    "moduleId": "mod-3-eigenvalues",
    "number": 3,
    "title": "Eigenvalue, Eigenvector & Mode Alami Sistem",
    "subtitle": "Arah invarian Av = λv, bukti kontradiksi det(A − λI) = 0, dan mode getaran fisik",
    "durationSec": 243,
    "sizeMB": 16.68,
    "videoUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-03.mp4",
    "localFallbackUrl": "./videos/modul-03.mp4",
    "downloadUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-03.mp4",
    "chapters": [
      {
        "label": "01 · Arah Istimewa yang Tidak Berbelok",
        "startSec": 14.5
      },
      {
        "label": "02 · Bukti Geometris det(A − λI) = 0",
        "startSec": 56.5
      },
      {
        "label": "03 · Trik Cepat Trace & Determinan",
        "startSec": 99.6
      },
      {
        "label": "04 · Studi Kasus: Eigen Matriks A = [[2,1],[1,2]]",
        "startSec": 129.6
      },
      {
        "label": "05 · Makna Fisis: 3 Mode Getaran Sistem",
        "startSec": 178
      }
    ],
    "transcript": [
      {
        "chapter": "quote",
        "startSec": 5,
        "text": "Di tengah transformasi ruang yang rumit, selalu ada arah-arah istimewa yang tetap teguh pada garisnya sendiri."
      },
      {
        "chapter": "01 · Arah Istimewa yang Tidak Berbelok",
        "startSec": 14,
        "text": "Di Bab Dua, kita menyaksikan bagaimana matriks A memutar dan melenturkan seluruh grid koordinat. Kebanyakan vektor—seperti panah biru yang kamu lihat sekarang—terlempar keluar dari garis rentang awalnya. Tetapi tunggu… coba amati dua vektor khusus: panah kuning di sepanjang garis diagonal positif, dan panah merah muda di diagonal negatif. Saat matriks A bekerja, keduanya sama sekali tidak berputar! Panah kuning hanya memanjang tepat tiga kali lipat, dan panah merah muda tetap sepanjang satu kali lipat. Vektor yang bertahan di garis rentangnya sendiri inilah yang disebut eigenvector, dan faktor regangannya adalah eigenvalue."
      },
      {
        "chapter": "02 · Bukti Geometris det(A − λI) = 0",
        "startSec": 56,
        "text": "Pertanyaan terpentingnya: dari mana muncul rumus terkenal determinan A minus lambda I sama dengan nol? Jangan pernah sekadar menghafalnya! Pindahkan lambda v ke ruas kiri sehingga kita mendapat matriks baru A minus lambda I dikali v sama dengan nol. Karena kita mencari eigenvector yang tidak nol, artinya matriks baru ini harus memetakan sebuah vektor hidup tepat ke titik nol! Secara geometris, satu-satunya cara matriks mampu mengempiskan vektor tak-nol menjadi nol adalah ketika seluruh ruang dua dimensi digepengkan menjadi satu garis—yaitu saat luas jajargenjangnya nol! Andai determinannya tidak nol, matriks itu bisa diinvers dan memaksa v sama dengan nol—sebuah kontradiksi!"
      },
      {
        "chapter": "03 · Trik Cepat Trace & Determinan",
        "startSec": 100,
        "text": "Sebelum menghitung studi kasus, ada satu rahasia indah yang selalu menyelamatkanmu saat ujian. Untuk matriks dua kali dua, jumlah seluruh eigenvalue selalu persis sama dengan trace atau jumlah elemen diagonal utama, sedangkan hasil perkalian seluruh eigenvalue selalu sama dengan determinan matriksnya. Dengan dua sifat ini, kamu bisa mengecek jawaban eigen dalam tiga detik tanpa ragu. Berhenti sejenak dan ingat pasangan sifat ini."
      },
      {
        "chapter": "04 · Studi Kasus: Eigen Matriks A = [[2,1],[1,2]]",
        "startSec": 130,
        "text": "Mari kita selesaikan secara runtut matriks simetris A dengan baris pertama dua satu dan baris kedua satu dua. Langkah pertama, kurangkan lambda pada diagonal utamanya lalu hitung determinannya: dua minus lambda kuadrat dikurangi satu menghasilkan polinomial karakteristik lambda kuadrat minus empat lambda tambah tiga sama dengan nol. Kita faktorkan menjadi lambda minus tiga dikali lambda minus satu, sehingga diperoleh lambda satu sama dengan tiga dan lambda dua sama dengan satu. Cek cepat dengan trik tadi: tiga tambah satu sama dengan empat, cocok dengan trace! Tiga kali satu sama dengan tiga, cocok dengan determinan! Terakhir, substitusikan tiap lambda kembali ke persamaan A minus lambda I kali v sama dengan nol untuk memperoleh vektor eigen satu satu dan satu minus satu."
      },
      {
        "chapter": "05 · Makna Fisis: 3 Mode Getaran Sistem",
        "startSec": 178,
        "text": "Nah, mengapa insinyur begitu tergila-gila pada eigenvalue? Karena pada sistem dinamis seperti suspensi kendaraan atau rangkaian RLC, eigenvalue dari matriks A menentukan nasib alami sistem dari waktu ke waktu! Jika semua eigenvalue bernilai real negatif, sistem meluruh halus tanpa memantul—disebut overdamped. Jika eigenvalue berupa bilangan kompleks konjugat dengan bagian real negatif, sistem bergetar meredam indah—disebut underdamped. Namun waspada: begitu ada satu saja eigenvalue dengan bagian real positif, getaran akan tumbuh eksponensial tak terkendali hingga sistem rusak atau tidak stabil!"
      },
      {
        "chapter": "outro",
        "startSec": 219,
        "text": "Sekarang kita tahu mode alami sistem ditentukan langsung oleh eigenvalue dan eigenvector. Di Bab Empat, kita akan memakai eigenvector tersebut untuk memecah matriks eksponensial e pangkat A t menjadi sebaris eksponensial sederhana, sehingga kita mampu menghitung solusi lengkap sistem kapan pun waktunya. Sampai jumpa di Bab Empat."
      }
    ]
  },
  {
    "id": "modul-04",
    "moduleId": "mod-4-solving-statespace",
    "number": 4,
    "title": "Solusi Lengkap State-Space & Matriks Eksponensial",
    "subtitle": "Diagonalisasi eᴬᵗ = P eᴰᵗ P⁻¹, Variation of Parameters, dan superposisi respons homogen + paksa",
    "durationSec": 291,
    "sizeMB": 16.54,
    "videoUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-04.mp4",
    "localFallbackUrl": "./videos/modul-04.mp4",
    "downloadUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-04.mp4",
    "chapters": [
      {
        "label": "01 · Dari Skalar eᵃᵗ ke Matriks eᴬᵗ",
        "startSec": 16
      },
      {
        "label": "02 · Visualisasi Diagonalisasi P eᴰᵗ P⁻¹",
        "startSec": 62.5
      },
      {
        "label": "03 · Variation of Parameters (Solusi Lengkap)",
        "startSec": 104.6
      },
      {
        "label": "04 · Studi Kasus SISO: Input Konstan vs Sinusoida",
        "startSec": 144.2
      },
      {
        "label": "05 · Studi Kasus MIMO: Menghitung eᴬᵗ Non-Diagonal",
        "startSec": 183.7
      },
      {
        "label": "06 · Jebakan Paling Fatal & Verifikasi Cepat",
        "startSec": 231.2
      }
    ],
    "transcript": [
      {
        "chapter": "quote",
        "startSec": 5,
        "text": "Jika matriks A memberitahu kecepatan sesaat, maka matriks eksponensial e pangkat A t memutar film masa depan sistem secara utuh."
      },
      {
        "chapter": "01 · Dari Skalar eᵃᵗ ke Matriks eᴬᵗ",
        "startSec": 16,
        "text": "Di kalkulus dasar, persamaan diferensial paling akrab adalah x dot sama dengan a kali x, yang langsung memiliki solusi elegan x dari t sama dengan e pangkat a t dikali x nol. Nah, di Bab Dua kita sudah menyusun versi vektornya: x dot sama dengan matriks A dikali vektor x. Maka secara alami, solusinya pun berbentuk e pangkat A t dikali vektor awal x nol! Tetapi tunggu… apa sebenarnya arti memangkatkan bilangan Euler e dengan sebuah matriks? Secara definisi, ia adalah deret tak hingga Taylor: identitas tambah A t tambah A kuadrat t kuadrat per dua faktorial, dan seterusnya. Namun menghitung deret tak hingga jelas melelahkan—di sinilah eigenvector dari Bab Tiga datang menyelamatkan kita!"
      },
      {
        "chapter": "02 · Visualisasi Diagonalisasi P eᴰᵗ P⁻¹",
        "startSec": 63,
        "text": "Amati keindahan tiga langkah perubahan basis ini. Ketika matriks A tidak diagonal, variabel-variabel keadaan saling terikat rumit. Maka kita lakukan jalan memutar yang jenius! Langkah pertama, kalikan dengan P invers: kita memutar dunia ke sudut pandang eigenvector. Di dunia baru ini, matriks A berubah menjadi matriks diagonal D yang super bersih—semua komponen bergerak sendiri-sendiri tanpa saling mengganggu, sehingga eksponensialnya tinggal menaruh e pangkat lambda satu t dan e pangkat lambda dua t di diagonal! Langkah terakhir, kalikan dengan P untuk mengembalikan vektor ke koordinat asli. Indah sekali bukan?"
      },
      {
        "chapter": "03 · Variation of Parameters (Solusi Lengkap)",
        "startSec": 105,
        "text": "Kini bagaimana jika sistem juga mendapat dorongan gaya luar B u dari t? Berkat prinsip superposisi dari Bab Satu, solusi lengkap x dari t terpecah secara bersih menjadi dua bagian. Suku pertama berwarna biru adalah solusi homogen atau zero-input: bagaimana kondisi awal x nol meluruh sendiri secara alami. Suku kedua berwarna merah muda adalah solusi paksa atau integral konvolusi: akumulasi seluruh dorongan gaya dari waktu nol hingga saat ini, di mana setiap dorongan lama terus dibawa maju oleh e pangkat A dikali t minus tau. Berhenti sejenak dan lihat betapa simetris rumus ini."
      },
      {
        "chapter": "04 · Studi Kasus SISO: Input Konstan vs Sinusoida",
        "startSec": 144,
        "text": "Mari kita uji dulu pada kasus skalar satu dimensi: x dot sama dengan minus dua x ditambah empat u dari t, dengan kondisi awal x nol sama dengan tiga. Ketika input berupa fungsi tangga konstan satu, respons homogen tiga e pangkat minus dua t perlahan padam, sementara integral paksa naik menuju nilai mantap dua. Hasil totalnya dua ditambah e pangkat minus dua t—kamu bisa cek langsung saat t nol hasilnya tiga, dan saat t menuju tak hingga sistem menetap tenang di angka dua! Lalu saat input berupa gelombang sinusoida, respons transien akan lenyap menyisakan gelombang sinusoida stabil pada frekuensi yang persis sama dengan inputnya."
      },
      {
        "chapter": "05 · Studi Kasus MIMO: Menghitung eᴬᵗ Non-Diagonal",
        "startSec": 184,
        "text": "Sekarang studi kasus wajib kuasai untuk ujian: menghitung matriks eksponensial e pangkat A t untuk matriks dua kali dua non-diagonal A sama dengan dua satu, satu dua! Kita sudah tahu dari Bab Tiga bahwa eigenvalue-nya adalah tiga dan satu, dengan matriks eigenvector P berisi kolom satu satu dan satu minus satu. Kita hitung inversnya: setengah dikali satu satu, satu minus satu. Lalu kita apit matriks diagonal e pangkat tiga t dan e pangkat t di antara P dan P invers. Hasil akhirnya adalah setengah dikali matriks simetris e pangkat tiga t tambah e pangkat t di diagonal, dan selisihnya di luar diagonal! Terakhir, lakukan cek emas: masukkan t sama dengan nol—hasilnya persis matriks identitas I!"
      },
      {
        "chapter": "06 · Jebakan Paling Fatal & Verifikasi Cepat",
        "startSec": 231,
        "text": "Hati-hati pada satu kesalahan paling fatal di mata kuliah Sistem Linier: jangan pernah memangkatkan elemen matriks satu per satu! Matriks eksponensial bukan e pangkat a i j t—bayangkan saja, jika kamu memasukkan t sama dengan nol ke elemen-elemen itu, hasilnya menjadi matriks penuh angka satu, bukan matriks identitas! Jadi biasakan selalu melakukan tes t sama dengan nol setiap selesai menghitung e pangkat A t. Jika tidak menghasilkan matriks identitas, pasti ada langkah aljabar yang meleset."
      },
      {
        "chapter": "outro",
        "startSec": 264,
        "text": "Kita sudah menaklukkan domain waktu lewat matriks eksponensial dan integral konvolusi. Namun bagaimana jika persamaan diferensialnya orde tiga atau empat dan integralnya mulai terasa berat? Di Bab Lima, kita akan melompat ke dimensi baru yang mengubah seluruh kalkulus menjadi aljabar biasa: Transformasi Laplace dan Fungsi Alih H dari s. Sampai jumpa di Bab Lima."
      }
    ]
  },
  {
    "id": "modul-05",
    "moduleId": "mod-5-laplace-transfer",
    "number": 5,
    "title": "Transformasi Laplace, Fungsi Alih H(s) & Pole-Zero",
    "subtitle": "Mengubah diferensial menjadi aljabar, gunung 3D |H(s)|, dan identitas Pole ≡ Eigenvalue",
    "durationSec": 240,
    "sizeMB": 11.74,
    "videoUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-05.mp4",
    "localFallbackUrl": "./videos/modul-05.mp4",
    "downloadUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-05.mp4",
    "chapters": [
      {
        "label": "01 · Memahami Variabel Kompleks s = σ + jω",
        "startSec": 16.5
      },
      {
        "label": "02 · Gunung 3D |H(s)| & Pole ≡ Eigenvalue",
        "startSec": 51.8
      },
      {
        "label": "03 · Pasangan Wajib Hafal & Peta Pole",
        "startSec": 90.3
      },
      {
        "label": "04 · Studi Kasus: Solusi ODE via Cover-Up Heaviside",
        "startSec": 120.1
      },
      {
        "label": "05 · Jebakan Klasik Laplace & Fungsi Alih",
        "startSec": 177
      }
    ],
    "transcript": [
      {
        "chapter": "quote",
        "startSec": 5,
        "text": "Terkadang cara paling cerdas memecahkan persoalan sulit bukanlah memaksa maju, melainkan memindahnya ke dunia di mana ia berubah menjadi sederhana."
      },
      {
        "chapter": "01 · Memahami Variabel Kompleks s = σ + jω",
        "startSec": 16,
        "text": "Di Bab Empat, menyelesaikan persamaan diferensial di domain waktu membutuhkan integral konvolusi yang panjang. Kini Pierre-Simon Laplace menawarkan kacamata ajaib! Alih-alih melihat sinyal hanya di sumbu waktu t, kita memindai sinyal dengan eksponensial kompleks e pangkat minus s t, di mana s memiliki dua bagian: sigma berwarna hijau yang menguji laju peluruhan eksponensial, dan j omega berwarna biru yang menguji frekuensi osilasi! Keajaiban terbesarnya: operasi turunan yang menakutkan langsung berubah menjadi perkalian sederhana dengan huruf s!"
      },
      {
        "chapter": "02 · Gunung 3D |H(s)| & Pole ≡ Eigenvalue",
        "startSec": 52,
        "text": "Sekarang lihatlah bentuk visual paling memukau di seluruh Sistem Linier: permukaan tiga dimensi magnitudo Fungsi Alih H dari s di atas bidang kompleks! Titik-titik di mana penyebut H dari s bernilai nol disebut Pole—dan di atas setiap pole, permukaan melonjak membentuk puncak gunung setinggi tak hingga! Sedangkan titik di mana pembilangnya nol disebut Zero, yang menarik permukaan jatuh menyentuh tanah. Dan perhatikan rumus jembatan di kanan: penyebut Fungsi Alih persis sama dengan determinan s I minus A! Artinya, Pole dari Fungsi Alih adalah makhluk yang seratus persen identik dengan Eigenvalue matriks A!"
      },
      {
        "chapter": "03 · Pasangan Wajib Hafal & Peta Pole",
        "startSec": 90,
        "text": "Agar kamu melesat cepat mengerjakan Laplace, cukup hafalkan empat pasangan dasar di atas: impuls menjadi satu, tangga satuan menjadi satu per s, eksponensial meluruh menjadi satu per s tambah a, dan pole kembar memunculkan faktor pengali t di depan eksponensialnya. Setiap pole di kiri sumbu imajiner menghasilkan peluruhan tenang; pole kompleks menghasilkan osilasi meredam. Berhenti sejenak dan ikat pola bentuk ini dalam ingatanmu."
      },
      {
        "chapter": "04 · Studi Kasus: Solusi ODE via Cover-Up Heaviside",
        "startSec": 120,
        "text": "Mari kita selesaikan kembali sistem massa-pegas-peredam dari Bab Dua—y double dot tambah tiga y dot tambah dua y sama dengan input tangga u dari t—kali ini memakai Transformasi Laplace dalam empat langkah bersih! Pertama, ubah tiap turunan menjadi pangkat s sehingga kita dapat Y dari s sama dengan satu dibagi s dikali s tambah satu dikali s tambah dua. Kedua, pecah menjadi pecahan parsial dengan trik tutup jari atau Heaviside Cover-Up: untuk konstanta di atas s, tutup faktor s lalu masukkan s sama dengan nol, dapat setengah! Untuk s tambah satu, tutup s tambah satu lalu masukkan minus satu, dapat minus satu! Untuk s tambah dua, masukkan minus dua, dapat setengah! Langkah terakhir, balikkan tiap suku memakai tabel dasar: kita langsung mendapat y dari t sama dengan setengah minus e pangkat minus t tambah setengah e pangkat minus dua t—identik seratus persen dengan solusi State-Space!"
      },
      {
        "chapter": "05 · Jebakan Klasik Laplace & Fungsi Alih",
        "startSec": 177,
        "text": "Catat dua jebakan ujian yang sangat sering mengecoh mahasiswa pada bab ini. Pertama, Fungsi Alih H dari s selalu didefinisikan dengan syarat seluruh kondisi awal bernilai nol! Namun saat kamu diminta menyelesaikan persamaan diferensial lengkap dengan kondisi awal tidak nol, jangan lupa memasukkan suku minus s y nol minus y dot nol. Kedua, ketika menemukan pole kembar seperti s tambah a kuadrat, kamu wajib menulis dua suku sekaligus di pecahan parsial: satu per s tambah a, DAN satu per s tambah a kuadrat!"
      },
      {
        "chapter": "outro",
        "startSec": 210,
        "text": "Sekarang kita tahu bahwa nasib kestabilan sistem sepenuhnya ditentukan oleh apakah seluruh pole berada di sisi kiri bidang-s. Namun, bagaimana kalau polinomial penyebutnya berderajat empat atau lima sehingga terlalu sulit mencari akarnya? Di Bab Enam, kita akan mempelajari alat aljabar super cerdas yang bisa mendeteksi pole berbahaya tanpa perlu mencari satu akar pun: Kriteria Routh-Hurwitz! Sampai jumpa di Bab Enam."
      }
    ]
  },
  {
    "id": "modul-06",
    "moduleId": "mod-6-stability-routh",
    "number": 6,
    "title": "Kestabilan Bidang-s & Kriteria Routh-Hurwitz",
    "subtitle": "Membaca stabilitas dari peta pole, larik Routh-Hurwitz, kasus baris nol & rentang penguatan K",
    "durationSec": 261,
    "sizeMB": 8.96,
    "videoUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-06.mp4",
    "localFallbackUrl": "./videos/modul-06.mp4",
    "downloadUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-06.mp4",
    "chapters": [
      {
        "label": "01 · Perjalanan Pole Melintasi Bidang-s",
        "startSec": 16.7
      },
      {
        "label": "02 · Cara Kerja Larik Routh-Hurwitz",
        "startSec": 52.1
      },
      {
        "label": "03 · Kasus Khusus: Baris Nol & Polinomial Pembantu",
        "startSec": 91.6
      },
      {
        "label": "04 · Studi Kasus: Baris Nol pada s³ + 2s² + 4s + 8",
        "startSec": 131.5
      },
      {
        "label": "05 · Rentang Penguatan K & Jebakan Pole Berulang",
        "startSec": 193.3
      }
    ],
    "transcript": [
      {
        "chapter": "quote",
        "startSec": 5,
        "text": "Kestabilan adalah syarat pertama dalam rekayasa: seindah apa pun rancangan sistem, semuanya gugur bila satu pole saja menyeberang ke sisi kanan."
      },
      {
        "chapter": "01 · Perjalanan Pole Melintasi Bidang-s",
        "startSec": 17,
        "text": "Amati pasangan pole merah yang perlahan bergerak dari kiri ke kanan di bidang-s, sambil melihat bentuk gelombang responsnya di sisi kanan! Selama kedua pole berada di sisi kiri atau Left-Half Plane di mana sigma kurang dari nol, respons sistem meluruh lembut kembali ke nol—inilah kondisi Asimtotik Stabil. Tepat ketika pole menyentuh garis vertikal j omega, peluruhannya berhenti dan gelombang berosilasi abadi dengan amplitudo tetap—disebut Stabil Marjinal. Begitu pole melangkah satu milimeter saja ke sisi kanan atau Right-Half Plane, amplitudo langsung meledak tak terkendali!"
      },
      {
        "chapter": "02 · Cara Kerja Larik Routh-Hurwitz",
        "startSec": 52,
        "text": "Nah, masalah praktisnya jelas: mencari akar polinomial orde dua itu mudah, tetapi bagaimana bila polinomial karakteristik sistemmu berderajat empat, lima, atau enam? Edward Routh dan Adolf Hurwitz menemukan sebuah tabel aljabar jenius! Kita cukup menyusun koefisien polinomial zig-zag di dua baris pertama, lalu menghitung baris-baris di bawahnya memakai determinan silang sederhana. Keajaibannya: kita tidak perlu tahu letak persis akar-akarnya! Cukup hitung berapa kali tanda positif-negatif berubah di sepanjang kolom pertama—jumlah perubahan tanda itu persis sama dengan jumlah pole berbahaya di sisi kanan!"
      },
      {
        "chapter": "03 · Kasus Khusus: Baris Nol & Polinomial Pembantu",
        "startSec": 92,
        "text": "Tetapi tunggu… apa yang terjadi bila saat menyusun tabel Routh, tiba-tiba seluruh satu baris berubah menjadi angka nol? Jangan panik! Dalam teori kendali, baris nol adalah sinyal petunjuk yang sangat indah: artinya ada pasangan akar simetris terhadap titik asal—paling sering tepat berada di sumbu imajiner plus minus j omega! Cara mengatasinya elegan sekali: ambil baris tepat di atas baris nol tersebut untuk membentuk Polinomial Pembantu A dari s, cari turunannya terhadap s, lalu masukkan koefisien hasil turunan itu untuk menggantikan baris nol tadi. Berhenti sejenak dan bayangkan trik ini."
      },
      {
        "chapter": "04 · Studi Kasus: Baris Nol pada s³ + 2s² + 4s + 8",
        "startSec": 131,
        "text": "Mari kita kerjakan langsung soal klasik UAS: uji kestabilan D dari s sama dengan s pangkat tiga tambah dua s kuadrat tambah empat s tambah delapan. Susun baris s pangkat tiga berisi satu dan empat, lalu baris s kuadrat berisi dua dan delapan. Saat menghitung baris s pangkat satu, dua kali empat minus satu kali delapan dibagi dua menghasilkan nol! Seluruh baris s pangkat satu menjadi nol! Kita langsung ambil baris di atasnya sebagai Polinomial Pembantu A dari s sama dengan dua s kuadrat tambah delapan. Akarnya langsung ketemu: s sama dengan plus minus j dua! Lalu turunkan A dari s menjadi empat s, gantikan baris nol tadi dengan angka empat, dan lanjutkan baris s pangkat nol mendapat delapan. Kolom pertama menjadi satu, dua, empat, delapan—nol perubahan tanda! Artinya tidak ada pole di sisi kanan, dan dua pole tunggal duduk manis di plus minus j dua: sistem ini Stabil Marjinal dengan osilasi kosinus dua t!"
      },
      {
        "chapter": "05 · Rentang Penguatan K & Jebakan Pole Berulang",
        "startSec": 193,
        "text": "Selain menguji sistem statis, Routh-Hurwitz juga dipakai desainer kendali untuk menentukan batas aman penguatan K. Contohnya pada s pangkat tiga tambah tiga s kuadrat tambah dua s tambah K sama dengan nol: memakai syarat orde tiga, K harus positif dan tiga kali dua harus lebih besar dari satu kali K, sehingga sistem dijamin stabil selama K berada di antara nol dan enam! Dan waspadai satu jebakan paling terkenal di ujian: pole TUNGGAL di sumbu imajiner memang Stabil Marjinal, tetapi pole BERULANG di sumbu imajiner seperti satu per s kuadrat tambah omega kuadrat dikuadratkan menghasilkan t dikali sinus—amplitudonya terus membesar seiring waktu, jadi ia mutlak TIDAK STABIL!"
      },
      {
        "chapter": "outro",
        "startSec": 234,
        "text": "Begitu sistem terbukti stabil dengan seluruh pole di sisi kiri, artinya kita bebas menyalakan gelombang sinusoida pada frekuensi berapa pun dan mengamati respons tunaknya tanpa takut sistem meledak! Di Bab Tujuh, kita akan mengiris gunung Laplace tepat di sumbu j omega untuk memasuki dunia Deret Fourier, Transformasi Fourier, dan Plot Bode. Sampai jumpa di Bab Tujuh."
      }
    ]
  },
  {
    "id": "modul-07",
    "moduleId": "mod-7-fourier-bode",
    "number": 7,
    "title": "Konvolusi, Fourier, Respons Frekuensi & Plot Bode",
    "subtitle": "Jembatan Fourier, simfoni harmonik, skala desibel −3 dB, dan evaluasi polar H(jω)",
    "durationSec": 264,
    "sizeMB": 9.57,
    "videoUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-07.mp4",
    "localFallbackUrl": "./videos/modul-07.mp4",
    "downloadUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-07.mp4",
    "chapters": [
      {
        "label": "01 · Simfoni Harmonik & Jembatan Fourier",
        "startSec": 16.5
      },
      {
        "label": "02 · Membaca Plot Bode & Titik Cutoff −3 dB",
        "startSec": 56.7
      },
      {
        "label": "03 · Teorema Respons Tunak Sinusoida",
        "startSec": 105.2
      },
      {
        "label": "04 · Studi Kasus Klasik UAS: Evaluasi Polar H(jω)",
        "startSec": 138.8
      },
      {
        "label": "05 · 3 Jebakan Ujian pada Fourier & Bode",
        "startSec": 202.1
      }
    ],
    "transcript": [
      {
        "chapter": "quote",
        "startSec": 5,
        "text": "Seperti sebuah prisma memisahkan cahaya putih menjadi pelangi, Transformasi Fourier memisahkan gelombang rumit menjadi frekuensi-frekuensi murni."
      },
      {
        "chapter": "01 · Simfoni Harmonik & Jembatan Fourier",
        "startSec": 17,
        "text": "Di domain waktu, mencari respons sistem terhadap sinyal bebas mengharuskan kita menghitung integral konvolusi x bintang h yang melelahkan. Tetapi Jean-Baptiste Joseph Fourier membuktikan fakta luar biasa: setiap sinyal periodik—bahkan gelombang kotak bersudut tajam sekalipun—bisa dirakit dari penjumlahan harmonik sinus dan kosinus! Perhatikan animasi di kiri: semakin banyak harmonik ganjil yang kita jumlahkan, kurva halus perlahan menjelma menjadi gelombang kotak sempurna! Dan di dunia frekuensi ini, operasi konvolusi yang rumit berubah menjadi perkalian biasa: Y dari j omega sama dengan H dari j omega dikali X dari j omega!"
      },
      {
        "chapter": "02 · Membaca Plot Bode & Titik Cutoff −3 dB",
        "startSec": 57,
        "text": "Nah, bagaimana kita memvisualisasikan perilaku sebuah sistem pada seluruh spektrum frekuensi sekaligus—dari frekuensi super rendah nol koma satu hingga seratus radian per detik? Kita menggambar Plot Bode pada sumbu frekuensi logaritmik! Grafik atas menunjukkan penguatan dalam satuan desibel: dua puluh kali log sepuluh dari magnitudo H. Perhatikan titik kuning yang sedang menyapu kurva Low-Pass Filter orde satu: di frekuensi rendah, sinyal lolos mulus di nol desibel. Tepat di frekuensi cutoff omega c, amplitudo turun menjadi satu per akar dua—alias minus tiga koma nol satu desibel—di mana daya sinyal berkurang tepat separuhnya, sementara fasenya tertinggal empat puluh lima derajat! Lewat dari situ, kurva meluncur turun konstan minus dua puluh desibel tiap satu dekade."
      },
      {
        "chapter": "03 · Teorema Respons Tunak Sinusoida",
        "startSec": 105,
        "text": "Inilah alasan mengapa insinyur sangat mencintai gelombang sinusoida. Gelombang sinus adalah eigenfunction alami dari setiap sistem linier! Artinya, jika masukanmu adalah A kosinus omega nol t, maka setelah transien padam, keluarannya pasti tetap kosinus pada frekuensi yang persis sama—hanya amplitudonya dikali magnitudo H dari j omega nol, dan sudutnya digeser oleh fase H dari j omega nol! Berhenti sejenak dan nikmati kesederhanaan rumus desibel serta keluaran tunak ini."
      },
      {
        "chapter": "04 · Studi Kasus Klasik UAS: Evaluasi Polar H(jω)",
        "startSec": 139,
        "text": "Mari kita selesaikan soal klasik yang paling sering keluar di UAS: hitung magnitudo, fase, dan keluaran tunak dari fungsi alih orde-tiga H dari j omega sama dengan sepuluh dikali j omega tambah dua, dibagi j omega tambah satu dikali j omega tambah tiga kuadrat, pada frekuensi omega sama dengan satu radian per detik! Ingat trik polar: magnitudo hasil bagi adalah hasil bagi magnitudo tiap faktor! Pembilangnya sepuluh dikali akar satu kuadrat tambah dua kuadrat, yaitu sepuluh akar lima. Penyebutnya akar dua dikali akar sepuluh kuadrat, yaitu sepuluh akar dua. Sepuluh saling mencoret, tersisa akar dua koma lima, sekitar satu koma lima delapan satu atau plus tiga koma sembilan delapan desibel! Untuk fasenya, sudut pembilang dikurangi seluruh sudut penyebut—jangan lupa faktor kuadrat mengalikan sudutnya dengan dua! Hasilnya minus lima puluh lima koma tiga derajat. Maka untuk input empat kosinus t, keluarannya enam koma tiga dua kosinus t minus lima puluh lima koma tiga derajat!"
      },
      {
        "chapter": "05 · 3 Jebakan Ujian pada Fourier & Bode",
        "startSec": 202,
        "text": "Sebelum menutup Bab Tujuh, hindari tiga kesalahan klasik yang paling sering memotong nilai. Pertama, ketika faktor di penyebut berpangkat k seperti j omega tambah tiga kuadrat, pangkat k harus ikut memangkatkan magnitudonya DAN mengalikan sudut fasenya dengan k! Kedua, untuk magnitudo tegangan atau fungsi alih, selalu pakai dua puluh log sepuluh—bukan sepuluh log sepuluh. Ketiga, bila soal memberi frekuensi dalam Hertz seperti f c sama dengan seratus lima puluh sembilan Hertz, segera kalikan dua pi terlebih dahulu menjadi radian per detik!"
      },
      {
        "chapter": "outro",
        "startSec": 237,
        "text": "Sekarang kamu sudah mahir membaca Plot Bode dan menghitung respons frekuensi. Di Bab Delapan, kita akan balik perannya: bukan lagi sekadar menganalisis sistem yang ada, melainkan MERANCANG sendiri keempat filter analog utama—Low-Pass, High-Pass, Band-Pass, Notch, serta rahasia kerataan maksimal Butterworth! Sampai jumpa di Bab Delapan."
      }
    ]
  },
  {
    "id": "modul-08",
    "moduleId": "mod-8-analog-filters",
    "number": 8,
    "title": "Perancangan Filter Analog & Butterworth",
    "subtitle": "4 arketipe filter (LPF, HPF, BPF, Notch), aturan roll-off −20N dB/dekade, dan Q = 1/√2",
    "durationSec": 262,
    "sizeMB": 9.52,
    "videoUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-08.mp4",
    "localFallbackUrl": "./videos/modul-08.mp4",
    "downloadUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-08.mp4",
    "chapters": [
      {
        "label": "01 · Empat Arketipe Filter Analog",
        "startSec": 15.9
      },
      {
        "label": "02 · Rahasia Butterworth (Q = 1/√2) & Roll-Off",
        "startSec": 54.9
      },
      {
        "label": "03 · Geometri Pole-Zero Notch Filter",
        "startSec": 100.7
      },
      {
        "label": "04 · Studi Kasus: Filter Notch Dengung Listrik 60 Hz",
        "startSec": 151.4
      },
      {
        "label": "05 · Desain Band-Pass & Jebakan Klasik Filter",
        "startSec": 200
      }
    ],
    "transcript": [
      {
        "chapter": "quote",
        "startSec": 5,
        "text": "Filter analog adalah pemahat tak kasat mata: ia mempertahankan informasi berharga dan melenyapkan kebisingan sebelum merusak sinyal."
      },
      {
        "chapter": "01 · Empat Arketipe Filter Analog",
        "startSec": 16,
        "text": "Seluruh dunia pengolahan sinyal analog berdiri di atas empat bentuk filter utama. Pertama, Low-Pass Filter meloloskan frekuensi rendah dan membuang derau tajam berfrekuensi tinggi. Kedua, High-Pass Filter justru memblokir komponen DC lambat dan meloloskan perubahan cepat. Ketiga, Band-Pass Filter adalah kaskade High-Pass dan Low-Pass yang membuka jendela khusus untuk satu pita frekuensi saja—seperti pemilih stasiun radio! Dan keempat, Notch Filter atau Band-Stop adalah kebalikannya: meloloskan hampir seluruh spektrum, kecuali satu frekuensi pengganggu spesifik yang langsung dibabat habis hingga nol."
      },
      {
        "chapter": "02 · Rahasia Butterworth (Q = 1/√2) & Roll-Off",
        "startSec": 55,
        "text": "Kini perhatikan efek Faktor Kualitas Q pada Low-Pass Filter orde-dua di sebelah kiri! Semakin tinggi orde N suatu filter, lereng penurunannya semakin curam tepat minus dua puluh dikali N desibel per dekade. Namun pada orde dua, kurva sangat sensitif terhadap Q: jika Q terlalu besar, muncul benjolan resonansi tinggi yang merusak suara! Jika Q terlalu kecil, transisinya melandai lesu. Stephen Butterworth menurunkan satu titik ajaib paling rata secara matematis—Maximally Flat—tepat ketika Q sama dengan satu per akar dua, atau sekitar nol koma tujuh nol tujuh! Amati bagaimana kurva kuning duduk rata sempurna di nol desibel lalu menekuk mulus tepat di minus tiga desibel tanpa benjolan sedikit pun."
      },
      {
        "chapter": "03 · Geometri Pole-Zero Notch Filter",
        "startSec": 101,
        "text": "Sekarang lihat salah satu trik pole-zero paling cerdik dalam teknik elektro: Analog Notch Filter! Untuk melenyapkan dengung listrik enam puluh Hertz secara total, kita menanam sepasang Zero berwarna biru tepat di atas sumbu imajiner plus minus j omega n. Zero ini menarik magnitudo jatuh tepat ke nol! Tetapi bila hanya ada zero, frekuensi lain ikut tertarik turun. Maka kita menanam sepasang Pole berwarna merah tepat di belakang zero di sisi kiri! Di semua frekuensi jauh, pole dan zero saling meniadakan sehingga penguatan kembali datar satu; namun tepat di omega n, kita jatuh ke jurang sedalam minus tak hingga desibel! Semakin besar Q, semakin dekat pole ke zero, semakin tajam jarum pemotongnya. Berhenti sejenak dan bayangkan tarian pole dan zero ini."
      },
      {
        "chapter": "04 · Studi Kasus: Filter Notch Dengung Listrik 60 Hz",
        "startSec": 151,
        "text": "Mari kita hitung studi kasus klasik rekaman EKG medis atau audio yang terganggu dengung listrik jala-jala enam puluh Hertz! Pertama, konversikan frekuensi ke radian per detik: omega n sama dengan dua pi kali enam puluh, sekitar tiga ratus tujuh puluh tujuh radian per detik. Sekarang bandingkan dua pilihan faktor kualitas Q! Jika kita memilih Q sama dengan satu, bandwidth jurangnya menjadi enam puluh dibagi satu sama dengan enam puluh Hertz—terlalu lebar hingga ikut memotong sinyal detak jantung yang sehat! Sebaliknya, jika kita tingkatkan Q menjadi sepuluh, bandwidth menyempit tajam menjadi hanya enam Hertz saja! Dan terbukti saat j omega n disubstitusikan ke pembilang, minus omega n kuadrat tambah omega n kuadrat langsung bernilai tepat nol—dengung enam puluh Hertz lenyap seratus persen!"
      },
      {
        "chapter": "05 · Desain Band-Pass & Jebakan Klasik Filter",
        "startSec": 200,
        "text": "Sebagai penutup Bab Delapan, ingat dua catatan tajam untuk ujian. Pertama, saat merancang Band-Pass Filter dengan menggabungkan High-Pass di omega satu dan Low-Pass di omega dua, syarat mutlaknya omega satu HARUS lebih kecil daripada omega dua! Bila terbalik, keduanya saling menutup sehingga tidak ada satu frekuensi pun yang bisa lewat. Kedua, jangan tertukar hubungan Q dan rasio redaman zeta: Q sama dengan satu dibagi dua zeta, jadi Q besar berarti redaman kecil dan resonansi semakin tajam!"
      },
      {
        "chapter": "outro",
        "startSec": 233,
        "text": "Kita sudah menuntaskan seluruh dunia sinyal analog kontinu! Namun komputer, mikrokontroler, dan ponsel pintar tidak mengerti fungsi kontinu—mereka hanya mengerti barisan angka diskrit! Di Bab Sembilan, kita akan melompat ke dunia digital melalui Teorema Sampling Nyquist, bahaya Aliasing, dan keajaiban algoritma Fast Fourier Transform atau FFT! Sampai jumpa di Bab Sembilan."
      }
    ]
  },
  {
    "id": "modul-09",
    "moduleId": "mod-9-sampling-dft-fft",
    "number": 9,
    "title": "Sampling Nyquist, DFT & Algoritma FFT",
    "subtitle": "Mencegah ilusi Aliasing, faktor twiddle W_N, dan akselerasi kupu-kupu O(N²) → O(N log₂ N)",
    "durationSec": 247,
    "sizeMB": 8.93,
    "videoUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-09.mp4",
    "localFallbackUrl": "./videos/modul-09.mp4",
    "downloadUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-09.mp4",
    "chapters": [
      {
        "label": "01 · Teorema Sampling Nyquist & Ilusi Aliasing",
        "startSec": 16.8
      },
      {
        "label": "02 · Discrete Fourier Transform & Faktor Twiddle",
        "startSec": 60.1
      },
      {
        "label": "03 · Keajaiban Simetri FFT: O(N²) → O(N log₂ N)",
        "startSec": 103.7
      },
      {
        "label": "04 · Studi Kasus: 4-Point DIT-FFT untuk x = [2, 1, 0, 1]ᵀ",
        "startSec": 139.7
      },
      {
        "label": "05 · Jebakan Klasik Sampling & FFT",
        "startSec": 196.6
      }
    ],
    "transcript": [
      {
        "chapter": "quote",
        "startSec": 5,
        "text": "Untuk membawa sinyal dunia nyata ke dalam komputer, kita memotretnya dengan kecepatan yang cukup—lalu membedah spektrumnya lewat keajaiban simetri."
      },
      {
        "chapter": "01 · Teorema Sampling Nyquist & Ilusi Aliasing",
        "startSec": 17,
        "text": "Komputer tidak bisa menyimpan gelombang kontinu yang punya tak hingga titik; ia hanya memotret cuplikan diskrit tiap T detik dengan laju sampling f s. Tetapi perhatikan bahaya besar di layar kiri! Gelombang biru berfrekuensi tinggi dipotret terlalu lambat oleh titik-titik kuning. Ketika komputer menghubungkan titik-titik kuning itu, muncul gelombang palsu berwarna merah berfrekuensi jauh lebih rendah—inilah ilusi Aliasing, persis seperti roda mobil di film yang tampak berputar mundur! Harry Nyquist dan Claude Shannon membuktikan syarat mutlaknya: laju sampling f s WAJIB lebih besar daripada dua kali frekuensi tertinggi sinyal! Dan filter Anti-Aliasing Low-Pass harus dipasang SEBELUM sinyal masuk ke konverter analog-ke-digital."
      },
      {
        "chapter": "02 · Discrete Fourier Transform & Faktor Twiddle",
        "startSec": 60,
        "text": "Begitu kita memiliki N buah sampel diskrit x dari nol hingga x dari N minus satu, bagaimana komputer menghitung spektrum frekuensinya? Dengan Discrete Fourier Transform atau DFT! Di dalam rumusnya berputar sebuah vektor kompleks satuan bernama Faktor Twiddle, W N sama dengan e pangkat minus j dua pi per N. Bayangkan seperti jarum jam kompleks di kiri: untuk N sama dengan empat, jarum jam melompat sembilan puluh derajat searah jarum jam—dari satu, ke minus j, ke minus satu, lalu ke plus j! Namun jika kita menghitung DFT secara langsung memakai perkalian matriks penuh, komputer butuh N kuadrat operasi—untuk seribu sampel saja, itu sudah lebih dari satu juta perkalian!"
      },
      {
        "chapter": "03 · Keajaiban Simetri FFT: O(N²) → O(N log₂ N)",
        "startSec": 104,
        "text": "James Cooley dan John Tukey menyadari bahwa faktor twiddle di seberang lingkaran tepat bernilai negatif dari pasangannya! Dengan membelah barisan menjadi indeks genap dan ganjil secara rekursif—algoritma Decimation-in-Time FFT—kompleksitas anjlok drastis dari N kuadrat menjadi N log dua N! Untuk seribu dua puluh empat sampel, pekerjaan komputer merosot lebih dari seratus kali lipat! Berhenti sejenak dan bayangkan bagaimana tanpa simetri sederhana ini, streaming musik, Wi-Fi, dan gambar MRI tidak akan pernah berjalan secara real-time."
      },
      {
        "chapter": "04 · Studi Kasus: 4-Point DIT-FFT untuk x = [2, 1, 0, 1]ᵀ",
        "startSec": 140,
        "text": "Mari kita hitung langsung empat titik DIT-FFT untuk sinyal x sama dengan dua, satu, nol, satu! Langkah pertama wajib: urutkan ulang masukan secara Bit-Reversal sehingga indeks genap berkumpul di atas—x nol dan x dua, yaitu dua dan nol—sedangkan indeks ganjil di bawah—x satu dan x tiga, yaitu satu dan satu. Langkah kedua, jalankan dua kupu-kupu tahap pertama F dua: pasangan atas menghasilkan dua tambah nol sama dengan dua dan dua kurang nol sama dengan dua; pasangan bawah menghasilkan satu tambah satu sama dengan dua dan satu kurang satu sama dengan nol. Langkah ketiga, gabungkan di kupu-kupu tahap kedua dengan faktor twiddle W empat pangkat nol sama dengan satu dan W empat pangkat satu sama dengan minus j! Hasil akhirnya tepat: X sama dengan empat, dua, nol, dua—sama persis dengan perkalian matriks DFT penuh, namun jauh lebih cepat!"
      },
      {
        "chapter": "05 · Jebakan Klasik Sampling & FFT",
        "startSec": 197,
        "text": "Ingat dua hukum besi Bab Sembilan. Pertama, sekali sinyal analog terlanjur mengalami Aliasing saat dicuplik terlalu lambat, TIDAK ADA algoritma digital secerdas apa pun yang sanggup memisahkan kembali sinyal asli dan sinyal palsunya—jadi filter Anti-Aliasing analog mutlak dipasang sebelum ADC! Kedua, pada algoritma DIT-FFT, selalu periksa urutan masukan Bit-Reversal terlebih dahulu sebelum menarik sayap kupu-kupunya."
      },
      {
        "chapter": "outro",
        "startSec": 224,
        "text": "Kita sudah berhasil mencuplik sinyal menjadi angka diskrit dan membedah spektrumnya dengan FFT. Sekarang tinggal satu bab pamungkas untuk menutup seluruh perjalanan Sistem Linier kita: bagaimana merancang sistem dan filter murni di dalam komputer menggunakan Transformasi Z dan Lingkaran Satuan! Sampai jumpa di Bab Sepuluh."
      }
    ]
  },
  {
    "id": "modul-10",
    "moduleId": "mod-10-ztransform-digital-filters",
    "number": 10,
    "title": "Transformasi Z, Lingkaran Satuan & Filter Digital",
    "subtitle": "Pemetaan z = eˢᵀ, stabilitas |z| < 1, FIR vs IIR, Transformasi Bilinear & Direct Form II",
    "durationSec": 271,
    "sizeMB": 13.15,
    "videoUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-10.mp4",
    "localFallbackUrl": "./videos/modul-10.mp4",
    "downloadUrl": "https://github.com/zufarmaulana-gif/sislin-studio/releases/download/videos-v1/modul-10.mp4",
    "chapters": [
      {
        "label": "01 · Pemetaan Eksponensial s → z = eˢᵀ",
        "startSec": 15.9
      },
      {
        "label": "02 · Permukaan 3D |H(z)| & Filter FIR vs IIR",
        "startSec": 62.6
      },
      {
        "label": "03 · Transformasi Bilinear & Efisiensi Direct Form II",
        "startSec": 111.5
      },
      {
        "label": "04 · Studi Kasus: Transformasi Bilinear HPF Orde-1",
        "startSec": 147.7
      },
      {
        "label": "05 · Benang Merah Utuh 10 Bab Sistem Linier",
        "startSec": 200.2
      }
    ],
    "transcript": [
      {
        "chapter": "quote",
        "startSec": 5,
        "text": "Seluruh teori analog yang kita bangun dari Bab Satu kini dilipat anggun ke dalam satu lingkaran satuan tempat semua filter digital modern hidup."
      },
      {
        "chapter": "01 · Pemetaan Eksponensial s → z = eˢᵀ",
        "startSec": 16,
        "text": "Transformasi Z adalah saudara kembar diskrit dari Transformasi Laplace! Hubungan antara keduanya sangat indah: z sama dengan e pangkat s kali T. Mari kita saksikan keajaiban geometris pemetaan ini di layar! Di kiri adalah bidang-s analog dari Bab Lima dan Enam; di kanan adalah bidang-z digital. Seluruh separuh kiri hijau di mana sigma kurang dari nol otomatis terlipat rapi ke DALAM Lingkaran Satuan berjari-jari satu! Sumbu vertikal j omega melingkar persis di kulit Lingkaran Satuan—tempat respons frekuensi DTFT berada! Jadi aturan stabilitas digital sangat mudah diingat: sistem kausal diskrit stabil jika dan hanya jika seluruh pole berada di DALAM lingkaran satuan, magnitudo z kurang dari satu!"
      },
      {
        "chapter": "02 · Permukaan 3D |H(z)| & Filter FIR vs IIR",
        "startSec": 63,
        "text": "Lihatlah permukaan tiga dimensi magnitudo H dari z di kiri, beserta dinding emas yang berdiri tepat di atas Lingkaran Satuan—ketinggian dinding emas itulah respons frekuensi filter digital kita! Dalam praktiknya, filter digital terbagi menjadi dua keluarga besar. Pertama, filter FIR atau Finite Impulse Response: ia hanya menjumlahkan sampel masukan sekarang dan masa lalu tanpa umpan balik. Seluruh pole-nya duduk aman di titik nol, sehingga FIR DIJAMIN seratus persen stabil dan mudah dibuat berfase linier tanpa distorsi! Kedua, filter IIR atau Infinite Impulse Response: ia menambahkan umpan balik dari keluaran masa lalu sehingga bisa memotong frekuensi jauh lebih tajam dengan komputasi super ringan, namun kita wajib memastikan seluruh pole-nya tetap aman di dalam lingkaran satuan."
      },
      {
        "chapter": "03 · Transformasi Bilinear & Efisiensi Direct Form II",
        "startSec": 112,
        "text": "Untuk mengubah filter analog Butterworth atau Notch dari Bab Delapan menjadi kode filter digital IIR tanpa merusak kestabilan dan tanpa aliasing, kita memakai Transformasi Bilinear: cukup ganti setiap huruf s dengan dua per T dikali satu minus z pangkat minus satu dibagi satu tambah z pangkat minus satu! Lalu saat menerapkannya ke dalam perangkat keras DSP, struktur Direct Form Dua menyatukan jalur tunda masukan dan keluaran sehingga memangkas jumlah blok memori dari N tambah M menjadi cukup nilai maksimum antara N dan M saja! Berhenti sejenak dan apresiasi efisiensi rekayasa ini."
      },
      {
        "chapter": "04 · Studi Kasus: Transformasi Bilinear HPF Orde-1",
        "startSec": 148,
        "text": "Mari kita kerjakan langsung studi kasus desain filter digital: ubah High-Pass Filter analog H a dari s sama dengan s per s tambah satu menjadi persamaan beda digital dengan periode sampling T sama dengan dua detik! Karena dua per T sama dengan satu, kita tinggal mengganti setiap huruf s dengan pecahan satu minus z invers dibagi satu tambah z invers. Kalikan pembilang dan penyebut dengan satu tambah z invers—di penyebut, minus z invers dan plus z invers saling meniadakan menyisakan angka dua yang super bersih! Kita peroleh H dari z sama dengan nol koma lima minus nol koma lima z invers. Artinya dalam kode mikrokontroler, persamaan bedanya hanyalah: y ke-n sama dengan setengah x ke-n dikurangi setengah x ke-n minus satu! Lihat buktinya di grafik kiri: sinyal DC konstan langsung jadi nol, sedangkan perubahan cepat langsung lolos!"
      },
      {
        "chapter": "05 · Benang Merah Utuh 10 Bab Sistem Linier",
        "startSec": 200,
        "text": "Selamat! Sekarang mundurlah selangkah dan saksikan seluruh peta agung sepuluh bab yang baru saja kita taklukkan bersama. Semuanya berawal dari janji Superposisi di Bab Satu, diringkas ke dalam Matriks dan State-Space di Bab Dua, dibaca jiwanya melalui Eigenvalue di Bab Tiga, lalu dijalankan melintasi waktu dengan e pangkat A t di Bab Empat. Kemudian kita terbang ke Bidang-s lewat Transformasi Laplace di Bab Lima, menjaga kestabilan lewat Routh-Hurwitz di Bab Enam, mengirisnya menjadi Fourier dan Plot Bode di Bab Tujuh, memahat Filter Analog di Bab Delapan, mencupliknya ke dunia digital lewat Nyquist dan FFT di Bab Sembilan, hingga melipatnya ke Lingkaran Satuan Transformasi Z di Bab Sepuluh! Semua sepuluh bab ini sesungguhnya adalah SATU cerita matematis yang utuh."
      },
      {
        "chapter": "outro",
        "startSec": 248,
        "text": "Kini saatnya mengubah pemahaman visual ini menjadi penguasaan sejati. Eksplorasi langsung Laboratorium tiga dimensi, uji ketajamanmu di latihan soal tiap modul, dan tantang dirimu di Simulasi Ujian Esai enam puluh menit di SISLIN Studio. Teruslah bertanya mengapa, dan selamat belajar!"
      }
    ]
  }
];

export function getVideoByModuleId(moduleId: string): VideoLesson | undefined {
  return VIDEO_LESSONS.find((v) => v.moduleId === moduleId);
}
