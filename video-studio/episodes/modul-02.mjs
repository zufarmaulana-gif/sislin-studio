import {
  C,
  lerp,
  smooth,
  smoother,
  subP,
  thereAndBack,
  drawSerif,
  drawCard,
  drawSprite,
  drawSislinIrisIntro,
  drawQuoteCard,
  drawNextPreviewCard,
  drawCoordinatePlane,
  drawVector,
  drawUnitSquareTransform,
  drawSpringMassSystem,
  drawFunctionPlot,
  drawStepList,
} from 'file:///C:/Users/Zufar/.gemini/config/plugins/learning-media-studio/skills/3b1b-math-explainer-video/scripts/lib/primitives.mjs';

export default {
  id: 'modul-02',
  moduleId: 'mod-2-matrices-statespace',
  number: 2,
  title: 'Matriks, Transformasi Linier & Model State-Space',
  subtitle: 'Melihat kolom matriks menggerakkan ruang koordinat & merakit model ruang keadaan ẋ = Ax + Bu',
  language: 'id',
  formulas: {
    matCols: {
      tex: 'A = \\begin{bmatrix} \\textcolor{#83C167}{a} & \\textcolor{#FC6255}{b} \\\\ \\textcolor{#83C167}{c} & \\textcolor{#FC6255}{d} \\end{bmatrix} = \\begin{bmatrix} \\textcolor{#83C167}{\\uparrow} & \\textcolor{#FC6255}{\\uparrow} \\\\ \\textcolor{#83C167}{T(\\hat{\\imath})} & \\textcolor{#FC6255}{T(\\hat{\\jmath})} \\\\ \\textcolor{#83C167}{\\downarrow} & \\textcolor{#FC6255}{\\downarrow} \\end{bmatrix}',
      fontSize: 34,
    },
    matVecMul: {
      tex: '\\begin{bmatrix} \\textcolor{#83C167}{2} & \\textcolor{#FC6255}{1} \\\\ \\textcolor{#83C167}{1} & \\textcolor{#FC6255}{2} \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\end{bmatrix} = x\\begin{bmatrix}\\textcolor{#83C167}{2}\\\\\\textcolor{#83C167}{1}\\end{bmatrix} + y\\begin{bmatrix}\\textcolor{#FC6255}{1}\\\\\\textcolor{#FC6255}{2}\\end{bmatrix}',
      fontSize: 30,
    },
    detInv: {
      tex: 'M^{-1} = \\frac{1}{\\textcolor{#F7D046}{ad - bc}} \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}, \\qquad \\textcolor{#F7D046}{\\det(M) = ad - bc}',
      fontSize: 30,
    },
    stateSpaceMaster: {
      tex: '\\underbrace{\\dot{\\mathbf{x}}(t)}_{\\text{Laju keadaan}} = \\underbrace{\\textcolor{#58C4DD}{A}\\,\\mathbf{x}(t)}_{\\text{Dinamika internal}} + \\underbrace{\\textcolor{#F472B6}{B}\\,u(t)}_{\\text{Pengaruh input}}, \\qquad y(t) = \\textcolor{#83C167}{C}\\,\\mathbf{x}(t) + \\textcolor{#F7D046}{D}\\,u(t)',
      fontSize: 28,
    },
    odePhys: {
      tex: 'm\\ddot{y} + b\\dot{y} + k y = u(t) \\quad \\xrightarrow{m=1,\\; b=3,\\; k=2} \\quad \\ddot{y} + 3\\dot{y} + 2y = u(t)',
      fontSize: 27,
    },
    stateDef: {
      tex: 'x_1 = y \\;(\\text{posisi}), \\qquad x_2 = \\dot{y} \\;(\\text{kecepatan}) \\implies \\dot{x}_1 = x_2',
      fontSize: 27,
    },
    stateAccel: {
      tex: '\\dot{x}_2 = \\ddot{y} = -\\textcolor{#FC6255}{2}x_1 - \\textcolor{#83C167}{3}x_2 + u(t)',
      fontSize: 29,
    },
    stateFinal: {
      tex: '\\begin{bmatrix}\\dot{x}_1 \\\\ \\dot{x}_2\\end{bmatrix} = \\begin{bmatrix} 0 & 1 \\\\ \\textcolor{#FC6255}{-2} & \\textcolor{#83C167}{-3} \\end{bmatrix} \\begin{bmatrix}x_1 \\\\ x_2\\end{bmatrix} + \\begin{bmatrix}0 \\\\ 1\\end{bmatrix} u(t), \\quad y = \\begin{bmatrix}1 & 0\\end{bmatrix}\\mathbf{x}',
      fontSize: 25,
    },
    nonComm: {
      tex: 'A B \\neq B A \\quad \\text{(Urutan transformasi menentukan hasil akhir!)}',
      fontSize: 28,
      color: '#FC6255',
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
      narration: 'Matriks bukanlah sekadar tabel angka yang kaku. Ia adalah bahasa paling ringkas untuk menggambarkan bagaimana seluruh ruang bergerak.',
      prePad: 1.4,
      postPad: 1.6,
      draw(ctx, { W, H, p }) {
        drawQuoteCard(ctx, W, H, p, {
          lines: [
            [
              { text: '“Sebuah matriks bukanlah sekadar ' },
              { text: 'kotak angka', color: C.MUTED },
              { text: ';' },
            ],
            [
              { text: 'ia adalah ' },
              { text: 'transformasi ruang', color: C.CYAN },
              { text: ' yang dibekukan.”' },
            ],
          ],
          author: 'Intuisi Geometri Aljabar Linier',
        });
      },
    },
    {
      id: 'hook',
      chapter: '01 · Kolom Matriks adalah Arah Basis',
      narration:
        'Di bab sebelumnya, kita melihat bahwa setiap vektor dibangun dari kombinasi linier dua basis sederhana: i topi berwarna hijau dan j topi berwarna merah. Nah, karena transformasi linier selalu menjaga garis grid tetap lurus dan sejajar, muncul sebuah keajaiban besar! Untuk mengetahui ke mana seluruh jutaan titik di bidang akan berpindah, kamu cukup mencatat ke mana perginya dua vektor saja: ke mana mendaratnya i topi, dan ke mana mendaratnya j topi. Koordinat tujuan keduanya itulah yang kita tulis berdiri sebagai dua kolom matriks!',
      draw(ctx, { W, H, p, sprites }) {
        const cx = W * 0.36;
        const cy = H * 0.54;
        const sc = 56;
        const tM = smoother(subP(p, 0.25, 0.72));
        const M = [
          [lerp(1, 2, tM), lerp(0, 1, tM)],
          [lerp(0, 1, tM), lerp(1, 2, tM)],
        ];
        drawCoordinatePlane(ctx, cx, cy, sc, { range: 8, M, clipRect: { x: 48, y: 66, w: 680, h: 600 }, originDot: true });
        const toS = (x, y) => [cx + x * sc, cy - y * sc];
        const [ox, oy] = toS(0, 0);

        // Basis vectors moving continuously
        drawVector(ctx, ox, oy, ...toS(M[0][0], M[1][0]), C.GREEN, { width: 3.8, label: 'T(î)', labelOffset: [12, 14] });
        drawVector(ctx, ox, oy, ...toS(M[0][1], M[1][1]), C.RED, { width: 3.8, label: 'T(ĵ)', labelOffset: [-26, -12] });
        // Test vector v = [1, 1] -> [3, 3]
        const vx = M[0][0] * 1 + M[0][1] * 1;
        const vy = M[1][0] * 1 + M[1][1] * 1;
        drawVector(ctx, ox, oy, ...toS(vx, vy), C.YELLOW, { width: 3.4, alpha: smooth(subP(p, 0.14, 0.28)), label: 'Av', labelOffset: [12, -10] });

        // Right panel: color-matched matrix columns
        const rx = 758;
        const rw = W - rx - 48;
        drawCard(ctx, rx, 86, rw, 550, { fill: 'rgba(10,14,23,0.92)', stroke: C.BORDER, radius: 14 });
        drawSerif(ctx, 'Cara Membaca Matriks', rx + rw / 2, 130, { size: 25, color: C.WHITE, weight: 'bold' });
        drawSprite(ctx, sprites.matCols, rx + rw / 2, 260, { maxWidth: rw - 36, reveal: subP(p, 0.30, 0.56) });
        drawSprite(ctx, sprites.matVecMul, rx + rw / 2, 434, { maxWidth: rw - 36, reveal: subP(p, 0.62, 0.86) });
        drawSerif(ctx, 'Kolom 1 = posisi baru î  ·  Kolom 2 = posisi baru ĵ', rx + rw / 2, 560, {
          size: 16,
          color: C.YELLOW,
          italic: true,
          alpha: smooth(subP(p, 0.72, 0.90)),
        });
      },
    },
    {
      id: 'determinant_inverse',
      chapter: '02 · Determinan, Luas & Invers',
      narration:
        'Sekarang lihat persegi satuan berwarna kuning yang diapit oleh i topi dan j topi. Luas awalnya tepat satu. Saat matriks A melenturkan ruang, persegi ini berubah menjadi jajargenjang, dan faktor pengali luasnya persis sama dengan determinan matriks A! Jika determinannya tiga, seluruh luas bidang membesar tiga kali lipat. Namun, apa yang terjadi bila determinannya nol? Perhatikan: kedua vektor basis roboh ke satu garis yang sama! Seluruh ruang dua dimensi tergepeng menjadi satu garis saja. Karena informasi dimensi sudah hilang, kita tidak mungkin lagi membalikkan transformasinya—itulah alasan geometris mengapa invers matriks hanya ada bila determinannya tidak nol.',
      draw(ctx, { W, H, p, sprites }) {
        const cx = W * 0.36;
        const cy = H * 0.54;
        const sc = 58;

        // First half: det = 3 ([2,1;1,2]), second half: squish to det = 0 ([2,1;1,0.5])!
        const pExpand = smoother(subP(p, 0.08, 0.38));
        const pSquish = smoother(subP(p, 0.50, 0.82));
        const a = lerp(lerp(1, 2, pExpand), 2, pSquish);
        const b = lerp(lerp(0, 1, pExpand), 1, pSquish);
        const c = lerp(lerp(0, 1, pExpand), 1, pSquish);
        const d = lerp(lerp(1, 2, pExpand), 0.5, pSquish);
        const M = [[a, b], [c, d]];
        const det = a * d - b * c;

        drawCoordinatePlane(ctx, cx, cy, sc, { range: 8, M, clipRect: { x: 48, y: 66, w: 680, h: 600 }, originDot: true });
        drawUnitSquareTransform(ctx, cx, cy, sc, M, { alpha: 0.95, showDetLabel: true });
        drawVector(ctx, cx, cy, cx + a * sc, cy - c * sc, C.GREEN, { width: 3.6 });
        drawVector(ctx, cx, cy, cx + b * sc, cy - d * sc, C.RED, { width: 3.6 });

        const rx = 758;
        const rw = W - rx - 48;
        drawCard(ctx, rx, 86, rw, 550, { fill: 'rgba(10,14,23,0.92)', stroke: det < 0.2 ? C.RED : C.YELLOW, radius: 14 });
        drawSerif(ctx, det < 0.2 ? 'Ruang Tergepeng: det(A) = 0!' : 'Determinan = Faktor Skala Luas', rx + rw / 2, 132, {
          size: 24,
          color: det < 0.2 ? C.RED : C.YELLOW,
          weight: 'bold',
        });

        drawSerif(ctx, `det(A) saat ini = ${det.toFixed(2)}`, rx + rw / 2, 200, {
          size: 32,
          color: det < 0.2 ? C.RED : C.CYAN,
          weight: 'bold',
        });

        drawSprite(ctx, sprites.detInv, rx + rw / 2, 336, {
          maxWidth: rw - 36,
          reveal: subP(p, 0.22, 0.45),
        });

        const msg =
          det < 0.2
            ? ['• Luas persegi menyusut jadi 0', '• Semua titik jatuh di 1 garis (singular)', '• Invers A⁻¹ mustahil (bagi nol!)']
            : ['• Persegi satuan → jajargenjang', '• det > 0: orientasi ruang terjaga', '• det ≠ 0: transformasi bisa dibalik'];
        msg.forEach((m, i) => {
          drawSerif(ctx, m, rx + 28, 444 + i * 44, {
            size: 19,
            color: det < 0.2 ? C.RED : C.WHITE,
            align: 'left',
          });
        });
      },
    },
    {
      id: 'pause_statespace',
      chapter: '03 · Dari Matriks ke Model State-Space',
      isPausePonder: true,
      pausePrompt: 'Jeda sejenak: lihat bagaimana A, B, C, D menyatukan hukum fisika menjadi aljabar matriks...',
      postPad: 2.3,
      narration:
        'Nah, di sinilah aljabar matriks bertemu dengan teknik elektro dan kendali modern. Sebuah sistem fisik seperti suspensi mobil, motor DC, atau rangkaian RLC biasanya memiliki persamaan diferensial orde tinggi yang berantakan. Dengan mendefinisikan vektor keadaan x yang berisi posisi, kecepatan, arus, atau tegangan kapasitor, seluruh dinamika sistem diringkas menjadi sepasang persamaan ruang keadaan atau State-Space: x dot sama dengan A x tambah B u, dan keluaran y sama dengan C x tambah D u. Matriks A menyimpan seluruh sifat internal sistem, B meneruskan gaya masukan, dan C memilih variabel apa yang dibaca sensor. Berhenti sejenak dan nikmati betapa rapi bentuk ini.',
      draw(ctx, { W, H, p, sprites }) {
        // Master boxed State-Space equation at top
        drawCard(ctx, 64, 72, W - 128, 178, { fill: 'rgba(10,14,23,0.94)', stroke: C.CYAN, lineWidth: 2.2, radius: 14 });
        drawSerif(ctx, 'Model Ruang Keadaan (State-Space Kontinu)', W / 2, 108, { size: 22, color: C.CYAN, weight: 'bold' });
        drawSprite(ctx, sprites.stateSpaceMaster, W / 2, 184, {
          maxWidth: W - 170,
          reveal: subP(p, 0.05, 0.34),
          box: { color: C.YELLOW, progress: subP(p, 0.65, 0.85) },
        });

        // Visual State-Space block diagram below
        const yMid = 442;
        const blocks = [
          { x: 110, w: 120, label: 'u(t)', sub: 'Masukan', col: C.PINK },
          { x: 290, w: 110, label: 'B', sub: 'Input Gain', col: C.PINK },
          { x: 470, w: 150, label: '∫ dt', sub: 'Integrator x(t)', col: C.CYAN },
          { x: 700, w: 110, label: 'C', sub: 'Sensor', col: C.GREEN },
          { x: 890, w: 130, label: 'y(t)', sub: 'Keluaran', col: C.YELLOW },
        ];
        const bp = smooth(subP(p, 0.30, 0.72));
        blocks.forEach((b, i) => {
          const lp = smooth(subP(bp, i * 0.14, i * 0.14 + 0.36));
          drawCard(ctx, b.x, yMid - 42, b.w, 84, { fill: 'rgba(10,14,23,0.9)', stroke: b.col, radius: 10, lineWidth: 2, alpha: lp });
          drawSerif(ctx, b.label, b.x + b.w / 2, yMid - 8, { size: 26, color: b.col, weight: 'bold', alpha: lp });
          drawSerif(ctx, b.sub, b.x + b.w / 2, yMid + 22, { size: 14, color: C.MUTED, alpha: lp });
          if (i < blocks.length - 1) {
            drawVector(ctx, b.x + b.w + 6, yMid, blocks[i + 1].x - 8, yMid, C.WHITE, { width: 2.2, headLen: 10, progress: lp, glow: false });
          }
        });

        // Feedback loop through Matrix A underneath!
        const fbP = smooth(subP(p, 0.45, 0.78));
        if (fbP > 0.02) {
          const ax = 490, ay = 556, aw = 110, ah = 66;
          drawCard(ctx, ax, ay, aw, ah, { fill: 'rgba(88,196,221,0.14)', stroke: C.CYAN, radius: 10, lineWidth: 2.2, alpha: fbP });
          drawSerif(ctx, 'A', ax + aw / 2, ay + 24, { size: 26, color: C.CYAN, weight: 'bold', alpha: fbP });
          drawSerif(ctx, 'Umpan Balik', ax + aw / 2, ay + 48, { size: 13, color: C.MUTED, alpha: fbP });
          ctx.save();
          ctx.globalAlpha = fbP;
          ctx.strokeStyle = C.CYAN;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(656, yMid);
          ctx.lineTo(656, ay + ah / 2);
          ctx.lineTo(ax + aw, ay + ah / 2);
          ctx.moveTo(ax, ay + ah / 2);
          ctx.lineTo(436, ay + ah / 2);
          ctx.lineTo(436, yMid + 8);
          ctx.stroke();
          ctx.restore();
        }
      },
    },
    {
      id: 'case_setup',
      chapter: '04 · Studi Kasus: Sistem Massa-Pegas-Peredam',
      narration:
        'Mari kita praktikkan langsung pada sistem mekanik orde-dua klasik: sebuah benda bermassa satu kilogram yang terhubung ke pegas dengan kekakuan k sama dengan dua dan peredam b sama dengan tiga, lalu didorong oleh gaya luar u dari t. Secara hukum Newton, kita punya persamaan diferensial orde-dua: y double dot tambah tiga y dot tambah dua y sama dengan u dari t. Perhatikan gerakan balok kuning di kiri: pada setiap momen, keadaannya ditentukan persis oleh dua besaran—posisinya dan kecepatannya.',
      draw(ctx, { W, H, p, sprites }) {
        // Real damped step response of m=1, b=3, k=2 (eigenvalues -1 and -2): y(t) = 0.5 - e^-t + 0.5 e^-2t
        const simT = lerp(0, 6.5, p);
        const yPos = 0.5 - Math.exp(-simT) + 0.5 * Math.exp(-2 * simT);
        const yVel = Math.exp(-simT) - Math.exp(-2 * simT);

        drawSpringMassSystem(ctx, { x: 56, y: 76, w: 560, h: 256 }, (yPos - 0.25) * 2.2, {
          force: 1.0,
          label: 'm = 1',
          springLabel: 'k = 2',
          damperLabel: 'b = 3',
        });

        drawFunctionPlot(
          ctx,
          { x: 56, y: 356, w: 560, h: 276 },
          [
            { fn: (t) => 0.5 - Math.exp(-t) + 0.5 * Math.exp(-2 * t), color: C.YELLOW, progress: p, width: 3, dotAtEnd: true },
            { fn: (t) => Math.exp(-t) - Math.exp(-2 * t), color: C.CYAN, progress: p, width: 2.4, dashed: true },
          ],
          { xRange: [0, 6.5], yRange: [-0.1, 0.7], title: 'Keadaan:  x₁(t)=posisi [kuning]  &  x₂(t)=kecepatan [biru]' }
        );

        // Right explanation card
        const rx = 646;
        const rw = W - rx - 52;
        drawCard(ctx, rx, 76, rw, 556, { fill: 'rgba(10,14,23,0.92)', stroke: C.BORDER, radius: 14 });
        drawSerif(ctx, 'Mengubah ODE Orde-2 → State-Space', rx + rw / 2, 118, { size: 24, color: C.YELLOW, weight: 'bold' });
        drawSprite(ctx, sprites.odePhys, rx + rw / 2, 206, { maxWidth: rw - 36, reveal: subP(p, 0.14, 0.40) });
        drawSerif(ctx, 'Pilih 2 Variabel Keadaan (Order = 2):', rx + 28, 306, { size: 19, color: C.CYAN, align: 'left', weight: 'bold', alpha: smooth(subP(p, 0.42, 0.58)) });
        drawSprite(ctx, sprites.stateDef, rx + rw / 2, 384, { maxWidth: rw - 36, reveal: subP(p, 0.48, 0.76) });

        // Live numeric readout synced with animation
        drawCard(ctx, rx + 26, 476, rw - 52, 120, { fill: 'rgba(247,208,70,0.06)', stroke: C.BORDER, radius: 10 });
        drawSerif(ctx, `t = ${simT.toFixed(2)} s`, rx + rw / 2, 504, { size: 18, color: C.MUTED });
        drawSerif(ctx, `x₁ (posisi) = ${yPos.toFixed(3)} m    ·    x₂ (kecepatan) = ${yVel.toFixed(3)} m/s`, rx + rw / 2, 552, {
          size: 19,
          color: C.YELLOW,
          weight: 'bold',
        });
      },
    },
    {
      id: 'case_solve',
      chapter: '05 · Dijawab: Konstruksi Matriks A, B, C, D',
      narration:
        'Sekarang kita susun turunan pertama dari tiap variabel keadaan. Karena x satu adalah posisi dan x dua adalah kecepatan, maka x satu dot otomatis sama dengan x dua—ini langsung memberi baris pertama matriks A, yaitu nol dan satu. Untuk baris kedua, pindahkan suku pegas dan peredam ke ruas kanan: x dua dot sama dengan minus dua x satu dikurangi tiga x dua ditambah u dari t. Perhatikan tanda minusnya! Minus dua berasal dari gaya pegas yang selalu menarik kembali, dan minus tiga dari peredam yang selalu melawan arah kecepatan. Selesai! Kita mendapatkan bentuk kanonik matriks A, B, C, dan D yang siap dianalisis lebih lanjut.',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Phase portrait of the constructed state-space system (x1 vs x2 spiraling/settling to equilibrium)
        const cx = 320;
        const cy = 370;
        const sc = 180;
        drawCard(ctx, 52, 76, 536, 558, { fill: 'rgba(10,14,23,0.9)', stroke: C.BORDER, radius: 12 });
        drawSerif(ctx, 'Potret Fasa Ruang Keadaan (x₁ vs x₂)', cx, 110, { size: 21, color: C.CYAN, weight: 'bold' });

        // Axes inside phase portrait
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(86, cy); ctx.lineTo(554, cy);
        ctx.moveTo(cx, 146); ctx.lineTo(cx, 600);
        ctx.stroke();
        drawSerif(ctx, 'x₁ (posisi)', 544, cy + 20, { size: 15, color: C.MUTED, align: 'right' });
        drawSerif(ctx, 'x₂ (kecepatan)', cx + 10, 154, { size: 15, color: C.MUTED, align: 'left' });

        // Vector field arrows for xdot = [[0,1],[-2,-3]] x
        const fieldA = smooth(subP(p, 0.12, 0.45));
        for (let gx = -1; gx <= 1; gx += 0.5) {
          for (let gy = -1; gy <= 1; gy += 0.5) {
            if (Math.abs(gx) < 0.05 && Math.abs(gy) < 0.05) continue;
            const dx = gy;
            const dy = -2 * gx - 3 * gy;
            const mag = Math.hypot(dx, dy) || 1;
            const len = 24;
            const px = cx + gx * sc;
            const py = cy - gy * sc;
            drawVector(ctx, px, py, px + (dx / mag) * len, py - (dy / mag) * len, C.CYAN, {
              width: 1.5,
              headLen: 6,
              alpha: fieldA * 0.42,
              glow: false,
            });
          }
        }

        // Animated trajectory from x(0) = [1, 0] settling to [0, 0]
        const trajP = smooth(subP(p, 0.25, 0.92));
        ctx.strokeStyle = C.YELLOW;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        const steps = 120;
        const maxT = 5.0 * trajP;
        let lastPx = cx + sc, lastPy = cy;
        for (let i = 0; i <= steps; i++) {
          const tt = (i / steps) * maxT;
          // Exact homogeneous solution for x(0)=[1,0]: x1 = 2e^-t - e^-2t, x2 = -2e^-t + 2e^-2t
          const x1 = 2 * Math.exp(-tt) - Math.exp(-2 * tt);
          const x2 = -2 * Math.exp(-tt) + 2 * Math.exp(-2 * tt);
          const px = cx + x1 * sc;
          const py = cy - x2 * sc;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          lastPx = px; lastPy = py;
        }
        ctx.stroke();
        ctx.fillStyle = C.YELLOW;
        ctx.beginPath(); ctx.arc(lastPx, lastPy, 6, 0, Math.PI * 2); ctx.fill();

        // Right: Worked derivation steps
        drawStepList(
          ctx,
          { x: 612, y: 76, w: W - 664, h: 558 },
          [
            { label: '1 · Persamaan Diferensial Fisik', spriteKey: 'odePhys', color: C.WHITE, scale: 0.72 },
            { label: '2 · Definisi Vektor Keadaan (Baris 1)', spriteKey: 'stateDef', color: C.CYAN, scale: 0.74 },
            { label: '3 · Pindahkan ke Ruas Kanan (Baris 2)', spriteKey: 'stateAccel', color: C.RED, scale: 0.80 },
            { label: '4 · Bentuk Matriks State-Space Lengkap', spriteKey: 'stateFinal', color: C.YELLOW, scale: 0.76 },
          ],
          p,
          sprites,
          { title: 'Dijawab Runtut: Bentuk Kanonik A, B, C, D' }
        );
      },
    },
    {
      id: 'takeaway',
      chapter: '06 · Jebakan Klasik Matriks & State-Space',
      narration:
        'Sebelum melangkah ke bab berikutnya, ingat dua jebakan yang paling sering muncul. Pertama, perkalian matriks tidak bersifat komutatif: A kali B tidak sama dengan B kali A, karena melakukan rotasi dulu baru geseran menghasilkan ruang berbeda dibanding geseran dulu baru rotasi. Kedua, saat membentuk baris terbawah matriks A dari persamaan diferensial, selalu teliti membalik tanda menjadi minus k per m dan minus b per m—satu tanda plus yang salah saja akan mengubah sistem stabil menjadi meledak!',
      draw(ctx, { W, H, p, sprites }) {
        drawSerif(ctx, 'Dua Aturan Emas Bab 02', W / 2, 92, { size: 34, color: C.WHITE, alpha: smooth(subP(p, 0, 0.14)) });

        const a1 = smooth(subP(p, 0.08, 0.34));
        drawCard(ctx, 88, 152, W - 176, 198, { fill: 'rgba(252,98,85,0.08)', stroke: C.RED, radius: 14, alpha: a1 });
        drawSprite(ctx, sprites.nonComm, W / 2, 224, { maxWidth: W - 260, reveal: subP(p, 0.12, 0.38) });
        drawSerif(ctx, 'Perkalian matriks dibaca dari KANAN ke KIRI seperti komposisi fungsi: (AB)v = A(Bv).', W / 2, 304, {
          size: 20,
          color: C.WHITE,
          italic: true,
          alpha: a1,
        });

        const a2 = smooth(subP(p, 0.48, 0.74));
        drawCard(ctx, 88, 384, W - 176, 210, { fill: 'rgba(131,193,103,0.08)', stroke: C.GREEN, radius: 14, alpha: a2 });
        drawSerif(ctx, 'Checklist Cepat State-Space (Orde-2)', 124, 428, { size: 24, color: C.GREEN, align: 'left', weight: 'bold', alpha: a2 });
        drawSerif(ctx, '• Dimensi matriks A = n × n (jumlah elemen penyimpan energi: pegas/massa/L/C)', 124, 478, { size: 20, color: C.WHITE, align: 'left', alpha: a2 });
        drawSerif(ctx, '• Baris terakhir selalu memindahkan suku posisi & kecepatan ke kanan → tanda MINUS', 124, 520, { size: 20, color: C.YELLOW, align: 'left', alpha: a2 });
        drawSerif(ctx, '• Cek determinan A: jika det(A) = 0, ada arah keadaan yang hilang/terkunci', 124, 562, { size: 20, color: C.CYAN, align: 'left', alpha: a2 });
      },
    },
    {
      id: 'outro',
      hideHeader: true,
      musicMood: 'outro',
      narration:
        'Sekarang kita sudah punya matriks A yang memotret dinamika sistem. Pertanyaan besar berikutnya: bagaimana cara membaca nasib sistem—apakah ia tenang, berosilasi, atau meledak—langsung dari matriks A? Jawabannya tersembunyi pada arah-arah rahasia yang menolak berbelok: Eigenvector dan Eigenvalue. Sampai jumpa di Bab Tiga.',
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
            title: 'Bab 03 · Eigenvalue, Eigenvector & Mode Alami',
            subtitle: 'Menemukan garis invarian yang hanya meregang & bukti mengapa det(A − λI) = 0',
          },
          (c, box, tp) => {
            const mP = smoother(subP(tp, 0.12, 0.82));
            const M = [
              [lerp(1, 2, mP), lerp(0, 1, mP)],
              [lerp(0, 1, mP), lerp(1, 2, mP)],
            ];
            const cx = box.x + box.w / 2;
            const cy = box.y + box.h / 2;
            const sc = 42;
            drawCoordinatePlane(c, cx, cy, sc, { range: 8, M, showTicks: false, clipRect: box });
            // Invariant eigenvector line y = x
            c.strokeStyle = 'rgba(247, 208, 70, 0.45)';
            c.lineWidth = 2;
            c.setLineDash([6, 4]);
            c.beginPath(); c.moveTo(cx - 220, cy + 220); c.lineTo(cx + 220, cy - 220); c.stroke();
            c.setLineDash([]);
            const s1 = lerp(1, 3, mP);
            drawVector(c, cx, cy, cx + s1 * sc, cy - s1 * sc, C.YELLOW, { width: 3.6 });
          }
        );
      },
    },
  ],
};
