import {
  C,
  lerp,
  smooth,
  smoother,
  subP,
  drawSerif,
  drawCard,
  drawSprite,
  drawSislinIrisIntro,
  drawQuoteCard,
  drawNextPreviewCard,
  drawSPlane,
  drawRouthTable,
  drawFunctionPlot,
  drawBodePlot,
  drawStepList,
} from 'file:///C:/Users/Zufar/.gemini/config/plugins/learning-media-studio/skills/3b1b-math-explainer-video/scripts/lib/primitives.mjs';

export default {
  id: 'modul-06',
  moduleId: 'mod-6-stability-routh',
  number: 6,
  title: 'Kestabilan Bidang-s & Kriteria Routh-Hurwitz',
  subtitle: 'Membaca stabilitas dari peta pole, larik Routh-Hurwitz, kasus baris nol & rentang penguatan K',
  language: 'id',
  formulas: {
    routhRule: {
      tex: 'b_1 = \\frac{\\textcolor{#58C4DD}{a_{n-1}} a_{n-2} - a_n a_{n-3}}{\\textcolor{#58C4DD}{a_{n-1}}}, \\qquad \\text{Jumlah Pole RHP} = \\text{Perubahan Tanda Kolom-1}',
      fontSize: 27,
    },
    cubicFast: {
      tex: 'a_3 s^3 + a_2 s^2 + a_1 s + a_0 = 0 \\text{ Stabil} \\iff a_i > 0 \\;\\land\\; \\textcolor{#83C167}{a_2 a_1 > a_3 a_0}',
      fontSize: 28,
    },
    auxPoly: {
      tex: 'A(s) = 0 \\implies \\text{Pole simetris } (\\pm j\\omega), \\qquad \\text{Baris Pengganti} = \\textcolor{#F7D046}{\\frac{dA(s)}{ds}}',
      fontSize: 28,
    },
    caseD: {
      tex: 'D(s) = s^3 + 2s^2 + 4s + 8 = 0',
      fontSize: 30,
    },
    caseAux: {
      tex: 'A(s) = 2s^2 + 8 = 0 \\implies s = \\textcolor{#F7D046}{\\pm j2}, \\qquad \\frac{dA}{ds} = \\textcolor{#58C4DD}{4s}',
      fontSize: 27,
    },
    caseVerdict: {
      tex: '\\text{Kolom-1: } [1, 2, 4, 8] \\;(\\text{0 ganti tanda}) \\implies \\textcolor{#F7D046}{\\text{Stabil Marjinal }} (\\cos 2t)',
      fontSize: 25,
    },
    gainRange: {
      tex: 's^3 + 3s^2 + 2s + K = 0 \\implies K > 0 \\;\\land\\; (3)(2) > (1)(K) \\implies \\textcolor{#83C167}{0 < K < 6}',
      fontSize: 26,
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
      narration: 'Kestabilan adalah syarat pertama dalam rekayasa: seindah apa pun rancangan sistem, semuanya gugur bila satu pole saja menyeberang ke sisi kanan.',
      prePad: 1.4,
      postPad: 1.6,
      draw(ctx, { W, H, p }) {
        drawQuoteCard(ctx, W, H, p, {
          lines: [
            [
              { text: '“Kestabilan adalah garis tipis antara ' },
              { text: 'kendali yang tenang', color: C.GREEN },
            ],
            [
              { text: 'dan ' },
              { text: 'resonansi yang meruntuhkan', color: C.RED },
              { text: '.”' },
            ],
          ],
          author: 'Prinsip Dasar Kestabilan Sistem',
        });
      },
    },
    {
      id: 'splane_journey',
      chapter: '01 · Perjalanan Pole Melintasi Bidang-s',
      narration:
        'Amati pasangan pole merah yang perlahan bergerak dari kiri ke kanan di bidang-s, sambil melihat bentuk gelombang responsnya di sisi kanan! Selama kedua pole berada di sisi kiri atau Left-Half Plane di mana sigma kurang dari nol, respons sistem meluruh lembut kembali ke nol—inilah kondisi Asimtotik Stabil. Tepat ketika pole menyentuh garis vertikal j omega, peluruhannya berhenti dan gelombang berosilasi abadi dengan amplitudo tetap—disebut Stabil Marjinal. Begitu pole melangkah satu milimeter saja ke sisi kanan atau Right-Half Plane, amplitudo langsung meledak tak terkendali!',
      draw(ctx, { W, H, p }) {
        // Pole real part sigma smoothly sweeps from -1.6 (LHP) -> 0 (jω axis) -> +0.75 (RHP)
        const sigma = lerp(-1.6, 0.75, smoother(subP(p, 0.08, 0.90)));
        const omega = 2.2;

        drawSPlane(ctx, 320, 368, 72, {
          range: 3.4,
          poles: [
            { re: sigma, im: omega, label: `${sigma.toFixed(2)}+j2.2` },
            { re: sigma, im: -omega },
          ],
          highlightJOmega: Math.abs(sigma) < 0.16,
        });

        const status =
          sigma < -0.1
            ? { label: 'ASIMTOTIK STABIL (LHP: σ < 0)', col: C.GREEN }
            : sigma <= 0.1
              ? { label: 'STABIL MARJINAL (Sumbu jω: σ = 0)', col: C.YELLOW }
              : { label: 'TIDAK STABIL! (RHP: σ > 0)', col: C.RED };

        drawCard(ctx, 640, 82, 580, 74, { fill: 'rgba(10,14,23,0.92)', stroke: status.col, lineWidth: 2, radius: 12 });
        drawSerif(ctx, status.label, 930, 119, { size: 22, color: status.col, weight: 'bold' });

        drawFunctionPlot(
          ctx,
          { x: 640, y: 180, w: 580, h: 432 },
          [
            {
              fn: (t) => Math.exp(sigma * t) * Math.cos(omega * 1.4 * t),
              color: status.col,
              width: 3.3,
              progress: 1,
            },
            { fn: (t) => Math.exp(sigma * t), color: C.MUTED, dashed: true, width: 1.6 },
            { fn: (t) => -Math.exp(sigma * t), color: C.MUTED, dashed: true, width: 1.6 },
          ],
          { xRange: [0, 5], yRange: [-2.8, 2.8], title: `Respons Impuls h(t) = e^(${sigma.toFixed(2)}t) · cos(ωt)` }
        );
      },
    },
    {
      id: 'routh_mechanism',
      chapter: '02 · Cara Kerja Larik Routh-Hurwitz',
      narration:
        'Nah, masalah praktisnya jelas: mencari akar polinomial orde dua itu mudah, tetapi bagaimana bila polinomial karakteristik sistemmu berderajat empat, lima, atau enam? Edward Routh dan Adolf Hurwitz menemukan sebuah tabel aljabar jenius! Kita cukup menyusun koefisien polinomial zig-zag di dua baris pertama, lalu menghitung baris-baris di bawahnya memakai determinan silang sederhana. Keajaibannya: kita tidak perlu tahu letak persis akar-akarnya! Cukup hitung berapa kali tanda positif-negatif berubah di sepanjang kolom pertama—jumlah perubahan tanda itu persis sama dengan jumlah pole berbahaya di sisi kanan!',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 56, 72, W - 112, 110, { fill: 'rgba(10,14,23,0.92)', stroke: C.CYAN, radius: 12 });
        drawSprite(ctx, sprites.routhRule, W / 2, 127, { maxWidth: W - 160, reveal: subP(p, 0.06, 0.36) });

        // Left: Example unstable Routh array showing 2 sign changes (+1 -> +1 -> -3 -> +4)
        drawRouthTable(
          ctx,
          { x: 56, y: 206, w: 540, h: 312 },
          [
            { power: 's³', vals: ['1', '2', '0'] },
            { power: 's²', vals: ['1', '5', '0'] },
            { power: 's¹', vals: ['-3', '0', '0'], highlightColor: C.RED },
            { power: 's⁰', vals: ['5', '0', '0'] },
          ],
          smooth(subP(p, 0.22, 0.78)),
          { signChanges: [1, 2] }
        );
        drawSerif(ctx, 'Contoh: +1 → +1 → −3 → +5  (2 ganti tanda = 2 Pole RHP!)', 326, 554, {
          size: 18,
          color: C.RED,
          weight: 'bold',
          alpha: smooth(subP(p, 0.65, 0.85)),
        });

        // Right: 3rd-order quick shortcut card
        const rx = 626;
        const rw = W - rx - 56;
        drawCard(ctx, rx, 206, rw, 368, { fill: 'rgba(10,14,23,0.92)', stroke: C.GREEN, radius: 14 });
        drawSerif(ctx, 'Aturan Emas Orde-3 (Wajib Hafal!)', rx + rw / 2, 250, { size: 23, color: C.GREEN, weight: 'bold' });
        drawSprite(ctx, sprites.cubicFast, rx + rw / 2, 336, { maxWidth: rw - 34, reveal: subP(p, 0.45, 0.78) });
        drawSerif(ctx, 'Syarat Perlu Awal (Cek 2 Detik):', rx + 26, 424, { size: 19, color: C.YELLOW, align: 'left', weight: 'bold' });
        drawSerif(ctx, '1. Semua koefisien harus hadir (tidak ada pangkat hilang).', rx + 26, 468, { size: 18, color: C.WHITE, align: 'left' });
        drawSerif(ctx, '2. Semua koefisien harus bertanda sama (semua positif).', rx + 26, 506, { size: 18, color: C.WHITE, align: 'left' });
        drawSerif(ctx, 'Jika satu saja negatif atau nol → langsung TIDAK STABIL!', rx + 26, 546, { size: 18, color: C.RED, align: 'left', italic: true });
      },
    },
    {
      id: 'pause_zero_row',
      chapter: '03 · Kasus Khusus: Baris Nol & Polinomial Pembantu',
      isPausePonder: true,
      pausePrompt: 'Jeda sejenak: baris seluruhnya nol berarti ada pasangan pole simetris tepat di ±jω...',
      postPad: 2.3,
      narration:
        'Tetapi tunggu… apa yang terjadi bila saat menyusun tabel Routh, tiba-tiba seluruh satu baris berubah menjadi angka nol? Jangan panik! Dalam teori kendali, baris nol adalah sinyal petunjuk yang sangat indah: artinya ada pasangan akar simetris terhadap titik asal—paling sering tepat berada di sumbu imajiner plus minus j omega! Cara mengatasinya elegan sekali: ambil baris tepat di atas baris nol tersebut untuk membentuk Polinomial Pembantu A dari s, cari turunannya terhadap s, lalu masukkan koefisien hasil turunan itu untuk menggantikan baris nol tadi. Berhenti sejenak dan bayangkan trik ini.',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 78, 86, W - 156, 174, { fill: 'rgba(10,14,23,0.94)', stroke: C.YELLOW, lineWidth: 2.2, radius: 14 });
        drawSerif(ctx, 'Prosedur Kasus Khusus Baris Nol (Row of Zeros)', W / 2, 124, { size: 24, color: C.YELLOW, weight: 'bold' });
        drawSprite(ctx, sprites.auxPoly, W / 2, 198, { maxWidth: W - 210, reveal: subP(p, 0.06, 0.40) });

        // Visual symmetric pole pairs on s-plane
        drawSPlane(ctx, W / 2, 466, 58, {
          range: 3.0,
          poles: [
            { re: 0, im: 2, color: C.YELLOW, label: '+jω₀ (Simetris!)' },
            { re: 0, im: -2, color: C.YELLOW, label: '−jω₀' },
            { re: -2, im: 0, color: C.GREEN, label: '−2' },
          ],
          highlightJOmega: true,
        });
      },
    },
    {
      id: 'case_routh_zero',
      chapter: '04 · Studi Kasus: Baris Nol pada s³ + 2s² + 4s + 8',
      narration:
        'Mari kita kerjakan langsung soal klasik UAS: uji kestabilan D dari s sama dengan s pangkat tiga tambah dua s kuadrat tambah empat s tambah delapan. Susun baris s pangkat tiga berisi satu dan empat, lalu baris s kuadrat berisi dua dan delapan. Saat menghitung baris s pangkat satu, dua kali empat minus satu kali delapan dibagi dua menghasilkan nol! Seluruh baris s pangkat satu menjadi nol! Kita langsung ambil baris di atasnya sebagai Polinomial Pembantu A dari s sama dengan dua s kuadrat tambah delapan. Akarnya langsung ketemu: s sama dengan plus minus j dua! Lalu turunkan A dari s menjadi empat s, gantikan baris nol tadi dengan angka empat, dan lanjutkan baris s pangkat nol mendapat delapan. Kolom pertama menjadi satu, dua, empat, delapan—nol perubahan tanda! Artinya tidak ada pole di sisi kanan, dan dua pole tunggal duduk manis di plus minus j dua: sistem ini Stabil Marjinal dengan osilasi kosinus dua t!',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Live Routh table transforming row s^1 from [0, 0] -> [4, 0] via dA/ds!
        const replaced = p > 0.56;
        drawRouthTable(
          ctx,
          { x: 52, y: 80, w: 510, h: 274 },
          [
            { power: 's³', vals: ['1', '4'] },
            { power: 's²', vals: ['2', '8'] },
            {
              power: 's¹',
              vals: [replaced ? '4' : '0', '0'],
              highlightColor: replaced ? C.CYAN : C.YELLOW,
            },
            { power: 's⁰', vals: [replaced ? '8' : '?', '0'] },
          ],
          smooth(subP(p, 0.08, 0.85))
        );

        // Bottom-left: Resulting sustained marginal oscillation cos(2t)
        drawFunctionPlot(
          ctx,
          { x: 52, y: 378, w: 510, h: 254 },
          [{ fn: (t) => Math.cos(2 * t), color: C.YELLOW, progress: smooth(subP(p, 0.68, 0.96)), width: 3.2 }],
          { xRange: [0, 8], yRange: [-1.4, 1.4], title: 'Respons Alami: Osilasi Abadi cos(2t) (Pole ±j2)' }
        );

        drawStepList(
          ctx,
          { x: 586, y: 80, w: W - 638, h: 552 },
          [
            { label: 'DIKETAHUI · Polinomial Karakteristik', spriteKey: 'caseD', color: C.WHITE, scale: 0.82 },
            { label: '1 · Baris s¹ = [0, 0] → Bentuk A(s) & dA/ds', spriteKey: 'caseAux', color: C.YELLOW, scale: 0.78 },
            { label: '2 · Ganti Baris Nol dengan 4 → Lanjutkan Tabel', text: 'Kolom-1 baru: [1, 2, 4, 8] → semuanya positif (0 RHP).', color: C.CYAN },
            { label: '3 · KESIMPULAN AKHIR', spriteKey: 'caseVerdict', color: C.GREEN, scale: 0.78 },
          ],
          p,
          sprites,
          { title: 'Dijawab Runtut: Kasus Khusus Baris Nol' }
        );
      },
    },
    {
      id: 'case_gain_k',
      chapter: '05 · Rentang Penguatan K & Jebakan Pole Berulang',
      narration:
        'Selain menguji sistem statis, Routh-Hurwitz juga dipakai desainer kendali untuk menentukan batas aman penguatan K. Contohnya pada s pangkat tiga tambah tiga s kuadrat tambah dua s tambah K sama dengan nol: memakai syarat orde tiga, K harus positif dan tiga kali dua harus lebih besar dari satu kali K, sehingga sistem dijamin stabil selama K berada di antara nol dan enam! Dan waspadai satu jebakan paling terkenal di ujian: pole TUNGGAL di sumbu imajiner memang Stabil Marjinal, tetapi pole BERULANG di sumbu imajiner seperti satu per s kuadrat tambah omega kuadrat dikuadratkan menghasilkan t dikali sinus—amplitudonya terus membesar seiring waktu, jadi ia mutlak TIDAK STABIL!',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 64, 78, W - 128, 128, { fill: 'rgba(10,14,23,0.92)', stroke: C.GREEN, radius: 14 });
        drawSerif(ctx, 'Desain Batas Aman Penguatan K dengan Routh-Hurwitz', W / 2, 110, { size: 20, color: C.GREEN, weight: 'bold' });
        drawSprite(ctx, sprites.gainRange, W / 2, 162, { maxWidth: W - 180, reveal: subP(p, 0.05, 0.36) });

        // Left: Single jω pole -> bounded cos(2t)
        drawFunctionPlot(
          ctx,
          { x: 64, y: 234, w: 560, h: 386 },
          [{ fn: (t) => Math.cos(3 * t), color: C.YELLOW, progress: smooth(subP(p, 0.38, 0.74)), width: 3.0 }],
          { xRange: [0, 6], yRange: [-3.5, 3.5], title: 'Pole Tunggal di ±jω → STABIL MARJINAL (Terbatas)' }
        );

        // Right: Repeated jω pole -> growing t*sin(ωt) UNSTABLE!
        drawFunctionPlot(
          ctx,
          { x: 656, y: 234, w: 560, h: 386 },
          [{ fn: (t) => 0.55 * t * Math.sin(3 * t), color: C.RED, progress: smooth(subP(p, 0.52, 0.94)), width: 3.2 }],
          { xRange: [0, 6], yRange: [-3.5, 3.5], title: 'JEBAKAN: Pole BERULANG di ±jω → t·sin(ωt) TIDAK STABIL!' }
        );
      },
    },
    {
      id: 'outro',
      hideHeader: true,
      musicMood: 'outro',
      narration:
        'Begitu sistem terbukti stabil dengan seluruh pole di sisi kiri, artinya kita bebas menyalakan gelombang sinusoida pada frekuensi berapa pun dan mengamati respons tunaknya tanpa takut sistem meledak! Di Bab Tujuh, kita akan mengiris gunung Laplace tepat di sumbu j omega untuk memasuki dunia Deret Fourier, Transformasi Fourier, dan Plot Bode. Sampai jumpa di Bab Tujuh.',
      prePad: 0.5,
      postPad: 3.4,
      draw(ctx, { W, H, p }) {
        drawNextPreviewCard(
          ctx,
          W,
          H,
          p,
          {
            heading: 'Materi Berikutnya:',
            title: 'Bab 07 · Konvolusi, Fourier, Respons Frekuensi & Plot Bode',
            subtitle: 'Menyaksikan simfoni harmonik, titik cutoff −3 dB, dan evaluasi polar H(jω)',
          },
          (c, box, tp) => {
            drawBodePlot(
              c,
              { x: box.x + 16, y: box.y + 14, w: box.w - 32, h: box.h - 28 },
              (w) => -10 * Math.log10(1 + w * w),
              (w) => (-Math.atan(w) * 180) / Math.PI,
              { progress: smooth(tp), cutoffW: 1, sweepW: Math.pow(10, lerp(-1, 2, smooth(tp))) }
            );
          }
        );
      },
    },
  ],
};
