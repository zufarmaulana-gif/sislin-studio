import {
  C,
  lerp,
  smooth,
  subP,
  drawSerif,
  drawCard,
  drawSprite,
  drawSislinIrisIntro,
  drawQuoteCard,
  drawSPlane,
  drawZPlane,
  draw3DSurface,
  drawFunctionPlot,
  drawStepList,
} from 'file:///C:/Users/Zufar/.gemini/config/plugins/learning-media-studio/skills/3b1b-math-explainer-video/scripts/lib/primitives.mjs';

export default {
  id: 'modul-10',
  moduleId: 'mod-10-ztransform-digital-filters',
  number: 10,
  title: 'Transformasi Z, Lingkaran Satuan & Filter Digital',
  subtitle: 'Pemetaan z = eˢᵀ, stabilitas |z| < 1, FIR vs IIR, Transformasi Bilinear & Direct Form II',
  language: 'id',
  formulas: {
    sToZ: {
      tex: 'z = e^{sT} = e^{\\textcolor{#83C167}{\\sigma} T}\\,e^{j\\textcolor{#58C4DD}{\\omega} T} \\implies \\textcolor{#83C167}{|z| < 1} \\iff \\textcolor{#83C167}{\\sigma < 0}',
      fontSize: 32,
    },
    bilinear: {
      tex: 's = \\frac{2}{T}\\left(\\frac{1 - z^{-1}}{1 + z^{-1}}\\right) \\qquad (\\text{LHP Stabil} \\longleftrightarrow |z| < 1)',
      fontSize: 30,
    },
    diffEq: {
      tex: 'y[n] = \\sum_{k=0}^{M} b_k\\,x[n-k] - \\sum_{k=1}^{N} a_k\\,y[n-k], \\quad \\text{DF-I: } N+M, \\; \\text{DF-II: } \\textcolor{#F7D046}{\\max(N,M)}',
      fontSize: 25,
    },
    caseHa: {
      tex: 'H_a(s) = \\frac{s}{s + 1} \\;(\\text{HPF Analog Orde-1}), \\quad T = 2\\text{ s} \\implies \\frac{2}{T} = 1',
      fontSize: 26,
    },
    caseSub: {
      tex: 'H(z) = \\frac{\\frac{1 - z^{-1}}{1 + z^{-1}}}{\\frac{1 - z^{-1}}{1 + z^{-1}} + 1} = \\frac{1 - z^{-1}}{(1 - z^{-1}) + (1 + z^{-1})}',
      fontSize: 26,
    },
    caseHz: {
      tex: 'H(z) = \\frac{1 - z^{-1}}{2} = \\textcolor{#58C4DD}{0.5 - 0.5\\,z^{-1}} \\quad (\\text{Zero di } z=1, \\; \\text{Pole di } z=0)',
      fontSize: 26,
    },
    caseDiff: {
      tex: '\\textcolor{#F7D046}{y[n] = 0.5\\,x[n] - 0.5\\,x[n-1]} \\quad (\\text{Stabil Mutlak! DC diblokir})',
      fontSize: 27,
    },
  },
  scenes: [
    {
      id: 'intro',
      hideHeader: true,
      minDuration: 4.8,
      musicMood: 'swell',
      draw(ctx, { W, H, p, episode }) {
        drawSislinIrisIntro(ctx, W, H, p, episode.number, episode.title);
      },
    },
    {
      id: 'quote',
      hideHeader: true,
      minDuration: 9.2,
      musicMood: 'swell',
      narration: 'Seluruh teori analog yang kita bangun dari Bab Satu kini dilipat anggun ke dalam satu lingkaran satuan tempat semua filter digital modern hidup.',
      prePad: 1.4,
      postPad: 1.6,
      draw(ctx, { W, H, p }) {
        drawQuoteCard(ctx, W, H, p, {
          lines: [
            [
              { text: '“Transformasi Z melipat ' },
              { text: 'seluruh bidang-s tak hingga', color: C.GREEN },
            ],
            [
              { text: 'ke dalam ' },
              { text: 'satu lingkaran satuan', color: C.CYAN },
              { text: ' yang anggun.”' },
            ],
          ],
          author: 'Penyatuan Sistem Kontinu & Diskrit',
        });
      },
    },
    {
      id: 's_to_z_map',
      chapter: '01 · Pemetaan Eksponensial s → z = eˢᵀ',
      narration:
        'Transformasi Z adalah saudara kembar diskrit dari Transformasi Laplace! Hubungan antara keduanya sangat indah: z sama dengan e pangkat s kali T. Mari kita saksikan keajaiban geometris pemetaan ini di layar! Di kiri adalah bidang-s analog dari Bab Lima dan Enam; di kanan adalah bidang-z digital. Seluruh separuh kiri hijau di mana sigma kurang dari nol otomatis terlipat rapi ke DALAM Lingkaran Satuan berjari-jari satu! Sumbu vertikal j omega melingkar persis di kulit Lingkaran Satuan—tempat respons frekuensi DTFT berada! Jadi aturan stabilitas digital sangat mudah diingat: sistem kausal diskrit stabil jika dan hanya jika seluruh pole berada di DALAM lingkaran satuan, magnitudo z kurang dari satu!',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 56, 70, W - 112, 98, { fill: 'rgba(10,14,23,0.92)', stroke: C.GREEN, radius: 12 });
        drawSprite(ctx, sprites.sToZ, W / 2, 119, { maxWidth: W - 160, reveal: subP(p, 0.04, 0.36) });

        // Left: s-Plane with moving stable pole in LHP
        const sig = lerp(-1.8, -0.35, smooth(subP(p, 0.25, 0.85)));
        const om = lerp(0.8, 2.2, smooth(subP(p, 0.25, 0.85)));
        drawSPlane(ctx, 310, 412, 62, {
          range: 3.1,
          poles: [
            { re: sig, im: om, label: 's = σ+jω' },
            { re: sig, im: -om },
          ],
          highlightJOmega: true,
        });

        // Curved mapping arrow between s-plane and z-plane
        drawSerif(ctx, 'z = eˢᵀ', W / 2, 376, { size: 24, color: C.YELLOW, weight: 'bold' });
        drawSerif(ctx, '────────▶', W / 2, 410, { size: 26, color: C.YELLOW });
        drawSerif(ctx, 'LHP → |z| < 1', W / 2, 444, { size: 17, color: C.GREEN, italic: true });

        // Right: z-Plane showing exact mapped pole r = exp(sig*0.5), theta = om*0.5 inside unit circle!
        const r = Math.exp(sig * 0.55);
        const th = om * 0.7;
        drawZPlane(ctx, 964, 412, 134, {
          poles: [
            { re: r * Math.cos(th), im: r * Math.sin(th) },
            { re: r * Math.cos(th), im: -r * Math.sin(th) },
          ],
          zeros: [{ re: -1, im: 0 }],
          omegaDot: lerp(0, Math.PI * 2, p),
        });
      },
    },
    {
      id: 'zplane_3d_fir_iir',
      chapter: '02 · Permukaan 3D |H(z)| & Filter FIR vs IIR',
      narration:
        'Lihatlah permukaan tiga dimensi magnitudo H dari z di kiri, beserta dinding emas yang berdiri tepat di atas Lingkaran Satuan—ketinggian dinding emas itulah respons frekuensi filter digital kita! Dalam praktiknya, filter digital terbagi menjadi dua keluarga besar. Pertama, filter FIR atau Finite Impulse Response: ia hanya menjumlahkan sampel masukan sekarang dan masa lalu tanpa umpan balik. Seluruh pole-nya duduk aman di titik nol, sehingga FIR DIJAMIN seratus persen stabil dan mudah dibuat berfase linier tanpa distorsi! Kedua, filter IIR atau Infinite Impulse Response: ia menambahkan umpan balik dari keluaran masa lalu sehingga bisa memotong frekuensi jauh lebih tajam dengan komputasi super ringan, namun kita wajib memastikan seluruh pole-nya tetap aman di dalam lingkaran satuan.',
      draw(ctx, { W, H, p }) {
        // Left: 3D |H(z)| surface with glowing golden unit-circle ridge!
        draw3DSurface(
          ctx,
          { x: 42, y: 74, w: 636, h: 556 },
          (u, v) => {
            const d1 = Math.hypot(u - 0.62, v - 0.48);
            const d2 = Math.hypot(u - 0.62, v + 0.48);
            const zDist = Math.hypot(u + 1.0, v);
            return Math.min(3.0, (0.85 * zDist) / Math.max(0.24, d1 * d2));
          },
          {
            uRange: [-1.5, 1.5],
            vRange: [-1.5, 1.5],
            yaw: 0.4 + p * 1.4,
            pitch: 0.56,
            highlightSlice: 'unitcircle',
            gridN: 24,
            title: 'Gunung 3D |H(z)|  (Dinding Emas di |z|=1 = Respons Frekuensi DTFT!)',
          }
        );

        const rx = 696;
        const rw = W - rx - 48;
        const a1 = smooth(subP(p, 0.24, 0.46));
        const a2 = smooth(subP(p, 0.54, 0.78));

        drawCard(ctx, rx, 82, rw, 256, { fill: 'rgba(131,193,103,0.08)', stroke: C.GREEN, radius: 14, alpha: a1 });
        drawSerif(ctx, 'Filter FIR (Tanpa Umpan Balik)', rx + rw / 2, 122, { size: 23, color: C.GREEN, weight: 'bold', alpha: a1 });
        drawSerif(ctx, '• Semua pole di pusat z = 0 (selalu STABIL!)', rx + 24, 174, { size: 18, color: C.WHITE, align: 'left', alpha: a1 });
        drawSerif(ctx, '• Fase linier murni → bentuk gelombang awet', rx + 24, 218, { size: 18, color: C.WHITE, align: 'left', alpha: a1 });
        drawSerif(ctx, '• Butuh orde (jumlah tap) lebih panjang', rx + 24, 262, { size: 18, color: C.MUTED, align: 'left', alpha: a1 });
        drawSerif(ctx, 'y[n] = b₀x[n] + b₁x[n−1] + ...', rx + 24, 304, { size: 17, color: C.YELLOW, align: 'left', italic: true, alpha: a1 });

        drawCard(ctx, rx, 366, rw, 264, { fill: 'rgba(88,196,221,0.08)', stroke: C.CYAN, radius: 14, alpha: a2 });
        drawSerif(ctx, 'Filter IIR (Dengan Umpan Balik)', rx + rw / 2, 406, { size: 23, color: C.CYAN, weight: 'bold', alpha: a2 });
        drawSerif(ctx, '• Memakai keluaran lama y[n−k] → super tajam', rx + 24, 458, { size: 18, color: C.WHITE, align: 'left', alpha: a2 });
        drawSerif(ctx, '• Orde rendah & hemat CPU (mirip filter analog)', rx + 24, 502, { size: 18, color: C.WHITE, align: 'left', alpha: a2 });
        drawSerif(ctx, '• Wajib cek kestabilan semua pole: |pᵢ| < 1!', rx + 24, 546, { size: 18, color: C.RED, align: 'left', alpha: a2 });
        drawSerif(ctx, 'Dirancang dari filter analog via Transformasi Bilinear', rx + 24, 592, { size: 17, color: C.YELLOW, align: 'left', italic: true, alpha: a2 });
      },
    },
    {
      id: 'pause_bilinear_df2',
      chapter: '03 · Transformasi Bilinear & Efisiensi Direct Form II',
      isPausePonder: true,
      pausePrompt: 'Jeda sejenak: Bilinear menerjemahkan filter analog ke digital, Direct Form II memangkas setengah memorinya...',
      postPad: 2.3,
      narration:
        'Untuk mengubah filter analog Butterworth atau Notch dari Bab Delapan menjadi kode filter digital IIR tanpa merusak kestabilan dan tanpa aliasing, kita memakai Transformasi Bilinear: cukup ganti setiap huruf s dengan dua per T dikali satu minus z pangkat minus satu dibagi satu tambah z pangkat minus satu! Lalu saat menerapkannya ke dalam perangkat keras DSP, struktur Direct Form Dua menyatukan jalur tunda masukan dan keluaran sehingga memangkas jumlah blok memori dari N tambah M menjadi cukup nilai maksimum antara N dan M saja! Berhenti sejenak dan apresiasi efisiensi rekayasa ini.',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 72, 86, W - 144, 186, { fill: 'rgba(10,14,23,0.94)', stroke: C.CYAN, lineWidth: 2, radius: 14 });
        drawSerif(ctx, 'Transformasi Bilinear (Analog Hₐ(s) → Digital IIR H(z))', W / 2, 126, { size: 23, color: C.CYAN, weight: 'bold' });
        drawSprite(ctx, sprites.bilinear, W / 2, 206, { maxWidth: W - 190, reveal: subP(p, 0.05, 0.42) });

        drawCard(ctx, 72, 310, W - 144, 214, { fill: 'rgba(10,14,23,0.94)', stroke: C.YELLOW, lineWidth: 2, radius: 14 });
        drawSerif(ctx, 'Persamaan Beda & Efisiensi Memori Direct Form II (Kanonik)', W / 2, 350, { size: 23, color: C.YELLOW, weight: 'bold' });
        drawSprite(ctx, sprites.diffEq, W / 2, 424, { maxWidth: W - 180, reveal: subP(p, 0.36, 0.72) });
        drawSerif(ctx, 'Contoh Orde-2 (N=2, M=2):  Direct Form I butuh 4 register z⁻¹  →  Direct Form II cukup 2 register z⁻¹!', W / 2, 488, {
          size: 18,
          color: C.GREEN,
          italic: true,
          alpha: smooth(subP(p, 0.56, 0.80)),
        });
      },
    },
    {
      id: 'case_bilinear',
      chapter: '04 · Studi Kasus: Transformasi Bilinear HPF Orde-1',
      narration:
        'Mari kita kerjakan langsung studi kasus desain filter digital: ubah High-Pass Filter analog H a dari s sama dengan s per s tambah satu menjadi persamaan beda digital dengan periode sampling T sama dengan dua detik! Karena dua per T sama dengan satu, kita tinggal mengganti setiap huruf s dengan pecahan satu minus z invers dibagi satu tambah z invers. Kalikan pembilang dan penyebut dengan satu tambah z invers—di penyebut, minus z invers dan plus z invers saling meniadakan menyisakan angka dua yang super bersih! Kita peroleh H dari z sama dengan nol koma lima minus nol koma lima z invers. Artinya dalam kode mikrokontroler, persamaan bedanya hanyalah: y ke-n sama dengan setengah x ke-n dikurangi setengah x ke-n minus satu! Lihat buktinya di grafik kiri: sinyal DC konstan langsung jadi nol, sedangkan perubahan cepat langsung lolos!',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Discrete High-Pass filter action on DC (constant 1 -> 0!) vs alternating Nyquist signal (+1,-1,+1,-1 -> passes!)
        const inStems = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => [n, n < 4 ? 1.0 : n % 2 === 0 ? 1.0 : -1.0]);
        const outStems = inStems.map(([n, val], i) => [n, 0.5 * val - 0.5 * (i > 0 ? inStems[i - 1][1] : 0)]);

        drawFunctionPlot(
          ctx,
          { x: 52, y: 80, w: 516, h: 256 },
          [{ stems: inStems, color: C.CYAN, progress: smooth(subP(p, 0.10, 0.45)) }],
          { xRange: [-0.5, 7.5], yRange: [-1.4, 1.4], xLabel: 'n', yLabel: 'x[n]', title: 'Masukan x[n]: DC konstan (n=0..3) lalu Frekuensi Tinggi (n=4..7)' }
        );
        drawFunctionPlot(
          ctx,
          { x: 52, y: 360, w: 516, h: 272 },
          [{ stems: outStems, color: C.YELLOW, progress: smooth(subP(p, 0.56, 0.94)) }],
          { xRange: [-0.5, 7.5], yRange: [-1.4, 1.4], xLabel: 'n', yLabel: 'y[n]', title: 'Keluaran HPF Digital: DC terblokir (0), sinyal cepat lolos penuh!' }
        );

        drawStepList(
          ctx,
          { x: 592, y: 80, w: W - 644, h: 552 },
          [
            { label: 'DIKETAHUI · HPF Analog & Periode Sampling', spriteKey: 'caseHa', color: C.WHITE, scale: 0.74 },
            { label: '1 · Substitusi Bilinear s = (1−z⁻¹)/(1+z⁻¹)', spriteKey: 'caseSub', color: C.CYAN, scale: 0.74 },
            { label: '2 · Sederhanakan Fungsi Alih H(z)', spriteKey: 'caseHz', color: C.GREEN, scale: 0.74 },
            { label: '3 · Persamaan Beda Siap Coding DSP!', spriteKey: 'caseDiff', color: C.YELLOW, scale: 0.76 },
          ],
          p,
          sprites,
          { title: 'Dijawab Runtut: Transformasi Bilinear HPF' }
        );
      },
    },
    {
      id: 'grand_synthesis',
      chapter: '05 · Benang Merah Utuh 10 Bab Sistem Linier',
      narration:
        'Selamat! Sekarang mundurlah selangkah dan saksikan seluruh peta agung sepuluh bab yang baru saja kita taklukkan bersama. Semuanya berawal dari janji Superposisi di Bab Satu, diringkas ke dalam Matriks dan State-Space di Bab Dua, dibaca jiwanya melalui Eigenvalue di Bab Tiga, lalu dijalankan melintasi waktu dengan e pangkat A t di Bab Empat. Kemudian kita terbang ke Bidang-s lewat Transformasi Laplace di Bab Lima, menjaga kestabilan lewat Routh-Hurwitz di Bab Enam, mengirisnya menjadi Fourier dan Plot Bode di Bab Tujuh, memahat Filter Analog di Bab Delapan, mencupliknya ke dunia digital lewat Nyquist dan FFT di Bab Sembilan, hingga melipatnya ke Lingkaran Satuan Transformasi Z di Bab Sepuluh! Semua sepuluh bab ini sesungguhnya adalah SATU cerita matematis yang utuh.',
      draw(ctx, { W, H, p }) {
        drawSerif(ctx, 'Benang Merah Utuh: 10 Bab Sistem Linier', W / 2, 86, { size: 34, color: C.YELLOW, weight: 'bold' });

        const nodes = [
          { n: '01', t: 'Superposisi', col: C.CYAN },
          { n: '02', t: 'State-Space', col: C.CYAN },
          { n: '03', t: 'Eigenvalue', col: C.GREEN },
          { n: '04', t: 'eᴬᵗ Waktu', col: C.GREEN },
          { n: '05', t: 'Laplace H(s)', col: C.YELLOW },
          { n: '06', t: 'Routh Stabil', col: C.RED },
          { n: '07', t: 'Fourier & Bode', col: C.PINK },
          { n: '08', t: 'Filter Analog', col: C.PINK },
          { n: '09', t: 'Nyquist & FFT', col: C.PURPLE },
          { n: '10', t: 'Z & Digital', col: C.YELLOW },
        ];

        const row1Y = 238;
        const row2Y = 448;
        const colSpacing = 224;
        const startX = 192;

        // Connecting golden ribbon path across all 10 nodes
        const ribbonP = smooth(subP(p, 0.06, 0.88));
        ctx.save();
        ctx.strokeStyle = 'rgba(247, 208, 70, 0.45)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const x = startX + i * colSpacing;
          if (i === 0) ctx.moveTo(x, row1Y); else ctx.lineTo(x, row1Y);
        }
        ctx.lineTo(startX + 4 * colSpacing, row2Y);
        for (let i = 4; i >= 0; i--) {
          ctx.lineTo(startX + i * colSpacing, row2Y);
        }
        ctx.stroke();
        ctx.restore();

        nodes.forEach((nd, idx) => {
          const isTop = idx < 5;
          const colIdx = isTop ? idx : 9 - idx; // snake flow 01->05 then 06->10 underneath!
          const cx = startX + colIdx * colSpacing;
          const cy = isTop ? row1Y : row2Y;
          const a = smooth(subP(ribbonP, idx * 0.08, idx * 0.08 + 0.16));

          drawCard(ctx, cx - 86, cy - 48, 172, 96, {
            fill: 'rgba(10,14,23,0.95)',
            stroke: nd.col,
            lineWidth: 2,
            radius: 12,
            alpha: a,
          });
          drawSerif(ctx, `BAB ${nd.n}`, cx, cy - 18, { size: 16, color: nd.col, weight: 'bold', alpha: a });
          drawSerif(ctx, nd.t, cx, cy + 16, { size: 20, color: C.WHITE, alpha: a });
        });

        const endA = smooth(subP(p, 0.78, 0.96));
        drawSerif(ctx, 'Domain Waktu (01–04)  →  Domain s & Frekuensi (05–08)  →  Domain Digital (09–10)', W / 2, 588, {
          size: 21,
          color: C.CYAN,
          italic: true,
          alpha: endA,
        });
      },
    },
    {
      id: 'outro',
      hideHeader: true,
      musicMood: 'outro',
      narration:
        'Kini saatnya mengubah pemahaman visual ini menjadi penguasaan sejati. Eksplorasi langsung Laboratorium tiga dimensi, uji ketajamanmu di latihan soal tiap modul, dan tantang dirimu di Simulasi Ujian Esai enam puluh menit di SISLIN Studio. Teruslah bertanya mengapa, dan selamat belajar!',
      prePad: 0.5,
      postPad: 3.8,
      draw(ctx, { W, H, p }) {
        ctx.fillStyle = C.BLACK;
        ctx.fillRect(0, 0, W, H);
        const a = smooth(subP(p, 0.0, 0.22)) * (1 - smooth(subP(p, 0.90, 1.0)));

        // Centered glowing SISLIN damped wave + closing invitation
        drawSislinIrisIntro(ctx, W, H, Math.min(0.75, 0.25 + p * 0.6), 10, 'Seluruh Seri Selesai · Siap Menaklukkan Sistem Linier!');
        drawSerif(ctx, 'Lanjutkan ke Laboratorium 2D/3D, Latihan Modul & Simulasi UAS di SISLIN Studio', W / 2, H - 72, {
          size: 20,
          color: C.MUTED,
          italic: true,
          alpha: a,
        });
      },
    },
  ],
};
