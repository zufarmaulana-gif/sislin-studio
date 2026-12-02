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
  drawNextPreviewCard,
  drawSPlane,
  draw3DSurface,
  drawFunctionPlot,
  drawStepList,
} from 'file:///C:/Users/Zufar/.gemini/config/plugins/learning-media-studio/skills/3b1b-math-explainer-video/scripts/lib/primitives.mjs';

export default {
  id: 'modul-05',
  moduleId: 'mod-5-laplace-transfer',
  number: 5,
  title: 'Transformasi Laplace, Fungsi Alih H(s) & Pole-Zero',
  subtitle: 'Mengubah diferensial menjadi aljabar, gunung 3D |H(s)|, dan identitas Pole ≡ Eigenvalue',
  language: 'id',
  formulas: {
    laplaceDef: {
      tex: 'F(s) = \\mathcal{L}\\{f(t)\\} = \\int_0^\\infty f(t)\\,\\textcolor{#F7D046}{e^{-st}}\\,dt, \\qquad s = \\textcolor{#83C167}{\\sigma} + j\\textcolor{#58C4DD}{\\omega}',
      fontSize: 32,
    },
    diffProp: {
      tex: '\\mathcal{L}\\{\\dot{y}(t)\\} = \\textcolor{#58C4DD}{s}Y(s) - y(0), \\qquad \\mathcal{L}\\{\\ddot{y}(t)\\} = \\textcolor{#58C4DD}{s^2}Y(s) - sy(0) - \\dot{y}(0)',
      fontSize: 27,
    },
    bridgeSS: {
      tex: 'H(s) = \\frac{Y(s)}{U(s)} = C(sI - A)^{-1}B + D = \\frac{C\\,\\operatorname{adj}(sI - A)\\,B}{\\textcolor{#FC6255}{\\det(sI - A)}} + D',
      fontSize: 28,
    },
    pairsTable: {
      tex: '\\delta(t)\\leftrightarrow 1, \\quad u(t)\\leftrightarrow \\frac{1}{s}, \\quad e^{-at}\\leftrightarrow \\frac{1}{s+a}, \\quad te^{-at}\\leftrightarrow \\frac{1}{(s+a)^2}',
      fontSize: 27,
    },
    odeStart: {
      tex: '\\ddot{y} + 3\\dot{y} + 2y = u(t), \\quad y(0)=0, \\; \\dot{y}(0)=0',
      fontSize: 27,
    },
    odeAlg: {
      tex: '(s^2 + 3s + 2)Y(s) = \\frac{1}{s} \\implies Y(s) = \\frac{1}{s(s+1)(s+2)}',
      fontSize: 27,
    },
    odePfe: {
      tex: 'Y(s) = \\frac{\\textcolor{#F7D046}{1/2}}{s} + \\frac{\\textcolor{#FC6255}{-1}}{s+1} + \\frac{\\textcolor{#58C4DD}{1/2}}{s+2} \\quad \\text{(Heaviside Cover-Up!)}',
      fontSize: 27,
    },
    odeInv: {
      tex: 'y(t) = \\left(\\textcolor{#F7D046}{\\frac{1}{2}} - \\textcolor{#FC6255}{e^{-t}} + \\textcolor{#58C4DD}{\\frac{1}{2}e^{-2t}}\\right)u(t)',
      fontSize: 29,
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
      narration: 'Terkadang cara paling cerdas memecahkan persoalan sulit bukanlah memaksa maju, melainkan memindahnya ke dunia di mana ia berubah menjadi sederhana.',
      prePad: 1.4,
      postPad: 1.6,
      draw(ctx, { W, H, p }) {
        drawQuoteCard(ctx, W, H, p, {
          lines: [
            [
              { text: '“Transformasi Laplace mengubah ' },
              { text: 'kalkulus diferensial', color: C.RED },
            ],
            [
              { text: 'menjadi ' },
              { text: 'aljabar biasa', color: C.CYAN },
              { text: ' yang jernih dan tenang.”' },
            ],
          ],
          author: 'Jembatan Domain Waktu ke Bidang-s',
        });
      },
    },
    {
      id: 'laplace_intuition',
      chapter: '01 · Memahami Variabel Kompleks s = σ + jω',
      narration:
        'Di Bab Empat, menyelesaikan persamaan diferensial di domain waktu membutuhkan integral konvolusi yang panjang. Kini Pierre-Simon Laplace menawarkan kacamata ajaib! Alih-alih melihat sinyal hanya di sumbu waktu t, kita memindai sinyal dengan eksponensial kompleks e pangkat minus s t, di mana s memiliki dua bagian: sigma berwarna hijau yang menguji laju peluruhan eksponensial, dan j omega berwarna biru yang menguji frekuensi osilasi! Keajaiban terbesarnya: operasi turunan yang menakutkan langsung berubah menjadi perkalian sederhana dengan huruf s!',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 64, 72, W - 128, 126, { fill: 'rgba(10,14,23,0.92)', stroke: C.YELLOW, radius: 14 });
        drawSprite(ctx, sprites.laplaceDef, W / 2, 135, { maxWidth: W - 180, reveal: subP(p, 0.05, 0.34) });

        // Left: Damped probing spiral e^(-sigma t) * cos(omega t)
        drawFunctionPlot(
          ctx,
          { x: 64, y: 224, w: 540, h: 396 },
          [
            { fn: (t) => Math.exp(-0.45 * t), color: C.GREEN, dashed: true, progress: smooth(subP(p, 0.22, 0.56)), width: 2 },
            { fn: (t) => -Math.exp(-0.45 * t), color: C.GREEN, dashed: true, progress: smooth(subP(p, 0.22, 0.56)), width: 2 },
            { fn: (t) => Math.exp(-0.45 * t) * Math.cos(3.8 * t), color: C.CYAN, progress: smooth(subP(p, 0.28, 0.80)), width: 3.2, dotAtEnd: true },
          ],
          { xRange: [0, 6], yRange: [-1.2, 1.2], title: 'Gelombang Pemindai e⁻ˢᵗ = e⁻ᵟᵗ [peluruhan] · e⁻ʲʷᵗ [osilasi]' }
        );

        // Right: Derivative -> Multiplication with s!
        const rx = 634;
        const rw = W - rx - 64;
        drawCard(ctx, rx, 224, rw, 396, { fill: 'rgba(10,14,23,0.92)', stroke: C.CYAN, radius: 14 });
        drawSerif(ctx, 'Keajaiban Sifat Turunan', rx + rw / 2, 270, { size: 25, color: C.CYAN, weight: 'bold' });
        drawSprite(ctx, sprites.diffProp, rx + rw / 2, 368, { maxWidth: rw - 36, reveal: subP(p, 0.50, 0.80) });
        drawSerif(ctx, 'd/dt  →  kali s     ·     ∫ dt  →  bagi s', rx + rw / 2, 474, {
          size: 24,
          color: C.YELLOW,
          weight: 'bold',
          alpha: smooth(subP(p, 0.68, 0.88)),
        });
        drawSerif(ctx, 'Persamaan diferensial orde tinggi berubah jadi polinomial!', rx + rw / 2, 542, {
          size: 18,
          color: C.MUTED,
          italic: true,
          alpha: smooth(subP(p, 0.72, 0.92)),
        });
      },
    },
    {
      id: 'laplace_3d_mountain',
      chapter: '02 · Gunung 3D |H(s)| & Pole ≡ Eigenvalue',
      narration:
        'Sekarang lihatlah bentuk visual paling memukau di seluruh Sistem Linier: permukaan tiga dimensi magnitudo Fungsi Alih H dari s di atas bidang kompleks! Titik-titik di mana penyebut H dari s bernilai nol disebut Pole—dan di atas setiap pole, permukaan melonjak membentuk puncak gunung setinggi tak hingga! Sedangkan titik di mana pembilangnya nol disebut Zero, yang menarik permukaan jatuh menyentuh tanah. Dan perhatikan rumus jembatan di kanan: penyebut Fungsi Alih persis sama dengan determinan s I minus A! Artinya, Pole dari Fungsi Alih adalah makhluk yang seratus persen identik dengan Eigenvalue matriks A!',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Live rotating 3D |H(s)| mountain surface with twin poles at -0.7 ± j1.8 and glowing jω slice!
        draw3DSurface(
          ctx,
          { x: 42, y: 74, w: 660, h: 558 },
          (u, v) => {
            const d1 = Math.hypot(u + 0.75, v - 1.7);
            const d2 = Math.hypot(u + 0.75, v + 1.7);
            return Math.min(3.1, 2.5 / Math.max(0.26, d1 * d2));
          },
          {
            yaw: 0.45 + p * 1.45,
            pitch: 0.54,
            highlightSlice: p > 0.45 ? 'jomega' : null,
            gridN: 26,
            title: 'Permukaan 3D |H(s)|  (Irisan Emas di σ=0 = Respons Frekuensi!)',
          }
        );

        const rx = 718;
        const rw = W - rx - 48;
        drawCard(ctx, rx, 78, rw, 554, { fill: 'rgba(10,14,23,0.92)', stroke: C.RED, radius: 14 });
        drawSerif(ctx, 'Teorema Pemersatu Besar', rx + rw / 2, 126, { size: 25, color: C.YELLOW, weight: 'bold' });
        drawSprite(ctx, sprites.bridgeSS, rx + rw / 2, 232, { maxWidth: rw - 28, reveal: subP(p, 0.35, 0.68) });

        drawCard(ctx, rx + 24, 332, rw - 48, 86, { fill: 'rgba(252,98,85,0.12)', stroke: C.RED, radius: 10, alpha: smooth(subP(p, 0.62, 0.84)) });
        drawSerif(ctx, 'Pole H(s)  ≡  Eigenvalue matriks A !', rx + rw / 2, 375, {
          size: 22,
          color: C.RED,
          weight: 'bold',
          alpha: smooth(subP(p, 0.62, 0.84)),
        });

        const bullets = [
          ['• Pole (×): puncak tak hingga → menentukan kestabilan', C.RED],
          ['• Zero (○): lembah nol → meredam frekuensi tertentu', C.CYAN],
          ['• Irisan σ = 0 (sumbu jω) melahirkan Plot Bode!', C.YELLOW],
        ];
        bullets.forEach(([txt, col], i) => {
          drawSerif(ctx, txt, rx + 24, 464 + i * 48, { size: 17, color: col, align: 'left', alpha: smooth(subP(p, 0.25 + i * 0.2, 0.45 + i * 0.2)) });
        });
      },
    },
    {
      id: 'pause_pairs',
      chapter: '03 · Pasangan Wajib Hafal & Peta Pole',
      isPausePonder: true,
      pausePrompt: 'Jeda sejenak: lihat bagaimana tiap letak pole di bidang-s membentuk kurva waktu yang khas...',
      postPad: 2.3,
      narration:
        'Agar kamu melesat cepat mengerjakan Laplace, cukup hafalkan empat pasangan dasar di atas: impuls menjadi satu, tangga satuan menjadi satu per s, eksponensial meluruh menjadi satu per s tambah a, dan pole kembar memunculkan faktor pengali t di depan eksponensialnya. Setiap pole di kiri sumbu imajiner menghasilkan peluruhan tenang; pole kompleks menghasilkan osilasi meredam. Berhenti sejenak dan ikat pola bentuk ini dalam ingatanmu.',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 64, 72, W - 128, 128, { fill: 'rgba(10,14,23,0.94)', stroke: C.YELLOW, lineWidth: 2, radius: 14 });
        drawSprite(ctx, sprites.pairsTable, W / 2, 136, { maxWidth: W - 180, reveal: subP(p, 0.04, 0.36) });

        // Left: s-Plane with distinct real, repeated, and complex conjugate poles
        drawSPlane(ctx, 320, 424, 52, {
          range: 3.6,
          poles: [
            { re: -1, im: 0, label: '−1' },
            { re: -2, im: 0, label: '−2' },
            { re: -0.7, im: 2.2, color: C.CYAN, label: '−0.7+j2.2' },
            { re: -0.7, im: -2.2, color: C.CYAN },
          ],
          highlightJOmega: true,
        });

        // Right: Three characteristic response curves
        drawFunctionPlot(
          ctx,
          { x: 610, y: 230, w: 606, h: 382 },
          [
            { fn: (t) => Math.exp(-t), color: C.GREEN, progress: smooth(subP(p, 0.22, 0.56)), width: 3 },
            { fn: (t) => 1.5 * t * Math.exp(-1.5 * t), color: C.YELLOW, progress: smooth(subP(p, 0.36, 0.70)), width: 3 },
            { fn: (t) => Math.exp(-0.5 * t) * Math.cos(3.2 * t), color: C.CYAN, progress: smooth(subP(p, 0.50, 0.84)), width: 3 },
          ],
          { xRange: [0, 5.5], yRange: [-1, 1.2], title: 'Sidik Jari Pole:  Real [hijau]  ·  Kembar t·e⁻ᵃᵗ [kuning]  ·  Kompleks [biru]' }
        );
      },
    },
    {
      id: 'case_ode',
      chapter: '04 · Studi Kasus: Solusi ODE via Cover-Up Heaviside',
      narration:
        'Mari kita selesaikan kembali sistem massa-pegas-peredam dari Bab Dua—y double dot tambah tiga y dot tambah dua y sama dengan input tangga u dari t—kali ini memakai Transformasi Laplace dalam empat langkah bersih! Pertama, ubah tiap turunan menjadi pangkat s sehingga kita dapat Y dari s sama dengan satu dibagi s dikali s tambah satu dikali s tambah dua. Kedua, pecah menjadi pecahan parsial dengan trik tutup jari atau Heaviside Cover-Up: untuk konstanta di atas s, tutup faktor s lalu masukkan s sama dengan nol, dapat setengah! Untuk s tambah satu, tutup s tambah satu lalu masukkan minus satu, dapat minus satu! Untuk s tambah dua, masukkan minus dua, dapat setengah! Langkah terakhir, balikkan tiap suku memakai tabel dasar: kita langsung mendapat y dari t sama dengan setengah minus e pangkat minus t tambah setengah e pangkat minus dua t—identik seratus persen dengan solusi State-Space!',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Animated exact step response y(t) = 0.5 - e^-t + 0.5 e^-2t matching the PFE terms!
        drawFunctionPlot(
          ctx,
          { x: 52, y: 80, w: 518, h: 552 },
          [
            { fn: () => 0.5, color: C.YELLOW, dashed: true, progress: smooth(subP(p, 0.44, 0.68)), width: 2 },
            { fn: (t) => -Math.exp(-t), color: C.RED, dashed: true, progress: smooth(subP(p, 0.54, 0.78)), width: 1.8 },
            { fn: (t) => 0.5 - Math.exp(-t) + 0.5 * Math.exp(-2 * t), color: C.GREEN, progress: smooth(subP(p, 0.68, 0.96)), width: 3.8, dotAtEnd: true },
          ],
          { xRange: [0, 6], yRange: [-1.1, 0.8], title: 'Rekonstruksi Waktu: 1/2 [kuning] − e⁻ᵗ [merah] + ½e⁻²ᵗ = y(t) [hijau]' }
        );

        drawStepList(
          ctx,
          { x: 594, y: 80, w: W - 646, h: 552 },
          [
            { label: '1 · Persamaan ODE & Kondisi Awal Nol', spriteKey: 'odeStart', color: C.WHITE, scale: 0.76 },
            { label: '2 · Transformasi ke Aljabar Bidang-s', spriteKey: 'odeAlg', color: C.CYAN, scale: 0.76 },
            { label: '3 · Pecahan Parsial (Trik Cover-Up)', spriteKey: 'odePfe', color: C.YELLOW, scale: 0.74 },
            { label: '4 · Invers Laplace → Solusi Waktu y(t)', spriteKey: 'odeInv', color: C.GREEN, scale: 0.80 },
          ],
          p,
          sprites,
          { title: 'Dijawab Runtut: ODE Orde-2 via Laplace' }
        );
      },
    },
    {
      id: 'takeaway',
      chapter: '05 · Jebakan Klasik Laplace & Fungsi Alih',
      narration:
        'Catat dua jebakan ujian yang sangat sering mengecoh mahasiswa pada bab ini. Pertama, Fungsi Alih H dari s selalu didefinisikan dengan syarat seluruh kondisi awal bernilai nol! Namun saat kamu diminta menyelesaikan persamaan diferensial lengkap dengan kondisi awal tidak nol, jangan lupa memasukkan suku minus s y nol minus y dot nol. Kedua, ketika menemukan pole kembar seperti s tambah a kuadrat, kamu wajib menulis dua suku sekaligus di pecahan parsial: satu per s tambah a, DAN satu per s tambah a kuadrat!',
      draw(ctx, { W, H, p }) {
        drawSerif(ctx, 'Checklist Anti-Jebakan Bab 05', W / 2, 92, { size: 34, color: C.WHITE, alpha: smooth(subP(p, 0, 0.14)) });

        const a1 = smooth(subP(p, 0.10, 0.36));
        drawCard(ctx, 88, 152, W - 176, 198, { fill: 'rgba(252,98,85,0.08)', stroke: C.RED, radius: 14, alpha: a1 });
        drawSerif(ctx, 'Jebakan 1: Fungsi Alih H(s) vs Solusi ODE Lengkap', 124, 196, { size: 24, color: C.RED, align: 'left', weight: 'bold', alpha: a1 });
        drawSerif(ctx, '• Mencari H(s) = Y(s)/U(s) → Asumsikan semua kondisi awal = 0.', 124, 246, { size: 20, color: C.WHITE, align: 'left', alpha: a1 });
        drawSerif(ctx, '• Menyelesaikan ODE dengan y(0) ≠ 0 → Wajib sertakan suku s·y(0) dan ẏ(0)!', 124, 290, { size: 20, color: C.YELLOW, align: 'left', alpha: a1 });

        const a2 = smooth(subP(p, 0.48, 0.74));
        drawCard(ctx, 88, 384, W - 176, 206, { fill: 'rgba(88,196,221,0.08)', stroke: C.CYAN, radius: 14, alpha: a2 });
        drawSerif(ctx, 'Jebakan 2: Pole Kembar pada Pecahan Parsial (PFE)', 124, 428, { size: 24, color: C.CYAN, align: 'left', weight: 'bold', alpha: a2 });
        drawSerif(ctx, '• Faktor (s + a)² membutuhkan DUA suku:  A/(s+a)  +  B/(s+a)².', 124, 480, { size: 21, color: C.WHITE, align: 'left', alpha: a2 });
        drawSerif(ctx, '• Invers dari 1/(s+a)² menghasilkan mode resonansi lokal t·e⁻ᵃᵗ.', 124, 526, { size: 20, color: C.GREEN, align: 'left', alpha: a2 });
      },
    },
    {
      id: 'outro',
      hideHeader: true,
      musicMood: 'outro',
      narration:
        'Sekarang kita tahu bahwa nasib kestabilan sistem sepenuhnya ditentukan oleh apakah seluruh pole berada di sisi kiri bidang-s. Namun, bagaimana kalau polinomial penyebutnya berderajat empat atau lima sehingga terlalu sulit mencari akarnya? Di Bab Enam, kita akan mempelajari alat aljabar super cerdas yang bisa mendeteksi pole berbahaya tanpa perlu mencari satu akar pun: Kriteria Routh-Hurwitz! Sampai jumpa di Bab Enam.',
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
            title: 'Bab 06 · Kestabilan Bidang-s & Kriteria Routh-Hurwitz',
            subtitle: 'Menghitung pole RHP tanpa mencari akar & kasus khusus Baris Nol',
          },
          (c, box, tp) => {
            drawSPlane(c, box.x + box.w / 2, box.y + box.h / 2, 46, {
              range: 3.2,
              poles: [
                { re: lerp(-1.8, 0.9, smooth(tp)), im: 1.4, color: C.RED },
                { re: lerp(-1.8, 0.9, smooth(tp)), im: -1.4, color: C.RED },
                { re: -1.2, im: 0, color: C.GREEN },
              ],
            });
          }
        );
      },
    },
  ],
};
