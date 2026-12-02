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
  drawCoordinatePlane,
  drawVector,
  drawFunctionPlot,
  draw3DSurface,
  drawStepList,
} from 'file:///C:/Users/Zufar/.gemini/config/plugins/learning-media-studio/skills/3b1b-math-explainer-video/scripts/lib/primitives.mjs';

export default {
  id: 'modul-04',
  moduleId: 'mod-4-solving-statespace',
  number: 4,
  title: 'Solusi Lengkap State-Space & Matriks Eksponensial',
  subtitle: 'Diagonalisasi eᴬᵗ = P eᴰᵗ P⁻¹, Variation of Parameters, dan superposisi respons homogen + paksa',
  language: 'id',
  formulas: {
    scalarVsVec: {
      tex: '\\dot{x} = ax \\implies x(t) = e^{at}x(0) \\qquad \\Longrightarrow \\qquad \\dot{\\mathbf{x}} = A\\mathbf{x} \\implies \\mathbf{x}(t) = \\textcolor{#F7D046}{e^{At}}\\mathbf{x}(0)',
      fontSize: 27,
    },
    diagFormula: {
      tex: 'A = \\textcolor{#83C167}{P}\\,\\textcolor{#F7D046}{D}\\,\\textcolor{#FC6255}{P^{-1}} \\implies e^{At} = \\textcolor{#83C167}{P}\\begin{bmatrix}\\textcolor{#F7D046}{e^{\\lambda_1 t}} & 0 \\\\ 0 & \\textcolor{#F7D046}{e^{\\lambda_2 t}}\\end{bmatrix}\\textcolor{#FC6255}{P^{-1}}',
      fontSize: 28,
    },
    masterSol: {
      tex: '\\mathbf{x}(t) = \\underbrace{\\textcolor{#58C4DD}{e^{At}\\mathbf{x}(0)}}_{\\text{Homogen (Zero-Input)}} + \\underbrace{\\textcolor{#F472B6}{\\int_0^t e^{A(t-\\tau)} B\\,u(\\tau)\\,d\\tau}}_{\\text{Paksa / Konvolusi (Zero-State)}}',
      fontSize: 30,
    },
    sisoCase: {
      tex: '\\dot{x} = -2x + 4u(t), \\; x(0)=3 \\implies x(t) = \\textcolor{#58C4DD}{3e^{-2t}} + \\textcolor{#F472B6}{2(1 - e^{-2t})} = 2 + e^{-2t}',
      fontSize: 25,
    },
    mimoP: {
      tex: 'A = \\begin{bmatrix}2 & 1\\\\1 & 2\\end{bmatrix} \\implies P = \\begin{bmatrix}1 & 1\\\\1 & -1\\end{bmatrix}, \\; P^{-1} = \\frac{1}{2}\\begin{bmatrix}1 & 1\\\\1 & -1\\end{bmatrix}',
      fontSize: 25,
    },
    mimoExp: {
      tex: 'e^{At} = P\\begin{bmatrix}e^{3t} & 0\\\\0 & e^{t}\\end{bmatrix}P^{-1} = \\frac{1}{2}\\begin{bmatrix}e^{3t}+e^{t} & e^{3t}-e^{t}\\\\e^{3t}-e^{t} & e^{3t}+e^{t}\\end{bmatrix}',
      fontSize: 25,
    },
    mimoCheck: {
      tex: '\\text{Cek } t = 0: \\quad e^{A\\cdot 0} = \\frac{1}{2}\\begin{bmatrix}1+1 & 1-1\\\\1-1 & 1+1\\end{bmatrix} = \\begin{bmatrix}1 & 0\\\\0 & 1\\end{bmatrix} = I',
      fontSize: 25,
      color: '#83C167',
    },
    wrongExp: {
      tex: 'e^{\\begin{bmatrix}2t & t\\\\t & 2t\\end{bmatrix}} \\;\\textcolor{#FC6255}{\\neq}\\; \\begin{bmatrix}e^{2t} & e^{t}\\\\e^{t} & e^{2t}\\end{bmatrix} \\quad \\text{(Bukan elemen per elemen!)}',
      fontSize: 28,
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
      narration: 'Jika matriks A memberitahu kecepatan sesaat, maka matriks eksponensial e pangkat A t memutar film masa depan sistem secara utuh.',
      prePad: 1.4,
      postPad: 1.6,
      draw(ctx, { W, H, p }) {
        drawQuoteCard(ctx, W, H, p, {
          lines: [
            [
              { text: '“Eksponensial matriks adalah jembatan yang mengubah ' },
              { text: 'laju sesaat', color: C.CYAN },
            ],
            [
              { text: 'menjadi ' },
              { text: 'perjalanan lengkap', color: C.YELLOW },
              { text: ' melintasi waktu.”' },
            ],
          ],
          author: 'Dinamika Ruang Keadaan',
        });
      },
    },
    {
      id: 'hook_exp',
      chapter: '01 · Dari Skalar eᵃᵗ ke Matriks eᴬᵗ',
      narration:
        'Di kalkulus dasar, persamaan diferensial paling akrab adalah x dot sama dengan a kali x, yang langsung memiliki solusi elegan x dari t sama dengan e pangkat a t dikali x nol. Nah, di Bab Dua kita sudah menyusun versi vektornya: x dot sama dengan matriks A dikali vektor x. Maka secara alami, solusinya pun berbentuk e pangkat A t dikali vektor awal x nol! Tetapi tunggu… apa sebenarnya arti memangkatkan bilangan Euler e dengan sebuah matriks? Secara definisi, ia adalah deret tak hingga Taylor: identitas tambah A t tambah A kuadrat t kuadrat per dua faktorial, dan seterusnya. Namun menghitung deret tak hingga jelas melelahkan—di sinilah eigenvector dari Bab Tiga datang menyelamatkan kita!',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 64, 78, W - 128, 128, { fill: 'rgba(10,14,23,0.92)', stroke: C.CYAN, radius: 14 });
        drawSprite(ctx, sprites.scalarVsVec, W / 2, 142, { maxWidth: W - 180, reveal: subP(p, 0.05, 0.34) });

        // Left: Taylor series convergence visualization for scalar e^t vs matrix evolution
        drawFunctionPlot(
          ctx,
          { x: 64, y: 238, w: 540, h: 390 },
          [
            { fn: (t) => 1 + 0.6 * t, color: C.MUTED, dashed: true, progress: smooth(subP(p, 0.34, 0.56)), width: 1.8 },
            { fn: (t) => 1 + 0.6 * t + 0.18 * t * t, color: C.CYAN, dashed: true, progress: smooth(subP(p, 0.48, 0.72)), width: 2.2 },
            { fn: (t) => Math.exp(0.6 * t), color: C.YELLOW, progress: smooth(subP(p, 0.16, 0.85)), width: 3.4 },
          ],
          { xRange: [0, 3], yRange: [0, 6.5], title: 'Aproksimasi Deret Taylor: I + At + (At)²/2! + ... → eᴬᵗ' }
        );

        const rx = 634;
        const rw = W - rx - 64;
        drawCard(ctx, rx, 238, rw, 390, { fill: 'rgba(10,14,23,0.92)', stroke: C.YELLOW, radius: 14 });
        drawSerif(ctx, 'Mengapa eᴬᵗ Begitu Sakti?', rx + rw / 2, 286, { size: 24, color: C.YELLOW, weight: 'bold' });
        const pts = [
          ['1. Disebut Matriks Transisi Keadaan Φ(t)', C.CYAN],
          ['2. Memetakan kondisi awal x(0) langsung ke x(t)', C.WHITE],
          ['3. Memenuhi Φ(0) = I  dan  Φ(t₁+t₂) = Φ(t₁)Φ(t₂)', C.GREEN],
          ['4. Via Eigenbasis: pangkat matriks jadi pangkat skalar!', C.YELLOW],
        ];
        pts.forEach(([txt, col], i) => {
          drawSerif(ctx, txt, rx + 26, 356 + i * 62, {
            size: 18,
            color: col,
            align: 'left',
            alpha: smooth(subP(p, 0.35 + i * 0.12, 0.55 + i * 0.12)),
          });
        });
      },
    },
    {
      id: 'diag_detour',
      chapter: '02 · Visualisasi Diagonalisasi P eᴰᵗ P⁻¹',
      narration:
        'Amati keindahan tiga langkah perubahan basis ini. Ketika matriks A tidak diagonal, variabel-variabel keadaan saling terikat rumit. Maka kita lakukan jalan memutar yang jenius! Langkah pertama, kalikan dengan P invers: kita memutar dunia ke sudut pandang eigenvector. Di dunia baru ini, matriks A berubah menjadi matriks diagonal D yang super bersih—semua komponen bergerak sendiri-sendiri tanpa saling mengganggu, sehingga eksponensialnya tinggal menaruh e pangkat lambda satu t dan e pangkat lambda dua t di diagonal! Langkah terakhir, kalikan dengan P untuk mengembalikan vektor ke koordinat asli. Indah sekali bukan?',
      draw(ctx, { W, H, p, sprites }) {
        const cx = W * 0.35;
        const cy = H * 0.54;
        const sc = 56;

        // 3 animated stages: 0..0.33 rotate by -45° (P^-1), 0.33..0.66 stretch along diagonal axes (e^Dt), 0.66..1 rotate back +45° (P)
        const s1 = smoother(subP(p, 0.10, 0.36));
        const s2 = smoother(subP(p, 0.38, 0.68));
        const s3 = smoother(subP(p, 0.70, 0.94));
        const ang = lerp(0, -Math.PI / 4, s1) + lerp(0, Math.PI / 4, s3);
        const sx = lerp(1, 2.2, s2);
        const sy = lerp(1, 1.15, s2);
        // Compose R(ang_back) * Scale(sx,sy) * R(-45) smoothly
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const M = [
          [ca * sx, -sa * sy],
          [sa * sx, ca * sy],
        ];
        drawCoordinatePlane(ctx, cx, cy, sc, { range: 8, M, clipRect: { x: 48, y: 66, w: 660, h: 600 }, originDot: true });
        drawVector(ctx, cx, cy, cx + M[0][0] * sc, cy - M[1][0] * sc, C.GREEN, { width: 3.6, label: 'sumbu-1' });
        drawVector(ctx, cx, cy, cx + M[0][1] * sc, cy - M[1][1] * sc, C.RED, { width: 3.6, label: 'sumbu-2' });

        const stageIdx = p < 0.37 ? 0 : p < 0.69 ? 1 : 2;
        const rx = 738;
        const rw = W - rx - 48;
        drawCard(ctx, rx, 82, rw, 554, { fill: 'rgba(10,14,23,0.92)', stroke: C.BORDER, radius: 14 });
        drawSerif(ctx, 'Jalan Memutar Diagonalisasi', rx + rw / 2, 126, { size: 24, color: C.WHITE, weight: 'bold' });
        drawSprite(ctx, sprites.diagFormula, rx + rw / 2, 232, { maxWidth: rw - 32, reveal: subP(p, 0.08, 0.42) });

        const steps = [
          { t: '1. P⁻¹ → Masuk ke Dunia Eigenvector', col: C.RED },
          { t: '2. eᴰᵗ → Regangkan Tiap Mode Mandiri', col: C.YELLOW },
          { t: '3. P → Kembalikan ke Koordinat Asli', col: C.GREEN },
        ];
        steps.forEach((st, i) => {
          const active = i === stageIdx;
          drawCard(ctx, rx + 24, 336 + i * 86, rw - 48, 68, {
            fill: active ? 'rgba(247,208,70,0.11)' : 'rgba(255,255,255,0.03)',
            stroke: active ? st.col : C.BORDER,
            lineWidth: active ? 2 : 1,
            radius: 10,
          });
          drawSerif(ctx, st.t, rx + 42, 370 + i * 86, { size: 18, color: active ? st.col : C.MUTED, align: 'left', weight: active ? 'bold' : 'normal' });
        });
      },
    },
    {
      id: 'pause_master',
      chapter: '03 · Variation of Parameters (Solusi Lengkap)',
      isPausePonder: true,
      pausePrompt: 'Jeda sejenak: total respons sistem linier selalu = Memori Awal + Jejak Dorongan Input...',
      postPad: 2.3,
      narration:
        'Kini bagaimana jika sistem juga mendapat dorongan gaya luar B u dari t? Berkat prinsip superposisi dari Bab Satu, solusi lengkap x dari t terpecah secara bersih menjadi dua bagian. Suku pertama berwarna biru adalah solusi homogen atau zero-input: bagaimana kondisi awal x nol meluruh sendiri secara alami. Suku kedua berwarna merah muda adalah solusi paksa atau integral konvolusi: akumulasi seluruh dorongan gaya dari waktu nol hingga saat ini, di mana setiap dorongan lama terus dibawa maju oleh e pangkat A dikali t minus tau. Berhenti sejenak dan lihat betapa simetris rumus ini.',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 64, 66, W - 128, 198, { fill: 'rgba(10,14,23,0.94)', stroke: C.YELLOW, lineWidth: 2.2, radius: 14 });
        drawSerif(ctx, 'Solusi Lengkap State-Space (Variation of Parameters)', W / 2, 98, { size: 22, color: C.YELLOW, weight: 'bold' });
        drawSprite(ctx, sprites.masterSol, W / 2, 184, { maxWidth: W - 170, maxHeight: 136, reveal: subP(p, 0.04, 0.36) });

        // Live 3-curve superposition decomposition plot below!
        drawFunctionPlot(
          ctx,
          { x: 84, y: 288, w: W - 168, h: 318 },
          [
            { fn: (t) => 3.0 * Math.exp(-1.2 * t), color: C.CYAN, dashed: true, progress: smooth(subP(p, 0.20, 0.55)), width: 2.5 },
            { fn: (t) => 2.0 * (1 - Math.exp(-1.2 * t)), color: C.PINK, dashed: true, progress: smooth(subP(p, 0.36, 0.72)), width: 2.5 },
            { fn: (t) => 2.0 + Math.exp(-1.2 * t), color: C.YELLOW, progress: smooth(subP(p, 0.54, 0.88)), width: 3.6 },
          ],
          { xRange: [0, 5], yRange: [0, 3.6], title: 'Superposisi Waktu:  Zero-Input [biru]  +  Zero-State [pink]  =  Respons Total [kuning]' }
        );
      },
    },
    {
      id: 'case_siso',
      chapter: '04 · Studi Kasus SISO: Input Konstan vs Sinusoida',
      narration:
        'Mari kita uji dulu pada kasus skalar satu dimensi: x dot sama dengan minus dua x ditambah empat u dari t, dengan kondisi awal x nol sama dengan tiga. Ketika input berupa fungsi tangga konstan satu, respons homogen tiga e pangkat minus dua t perlahan padam, sementara integral paksa naik menuju nilai mantap dua. Hasil totalnya dua ditambah e pangkat minus dua t—kamu bisa cek langsung saat t nol hasilnya tiga, dan saat t menuju tak hingga sistem menetap tenang di angka dua! Lalu saat input berupa gelombang sinusoida, respons transien akan lenyap menyisakan gelombang sinusoida stabil pada frekuensi yang persis sama dengan inputnya.',
      draw(ctx, { W, H, p, sprites }) {
        drawCard(ctx, 56, 72, W - 112, 102, { fill: 'rgba(10,14,23,0.92)', stroke: C.BORDER, radius: 12 });
        drawSprite(ctx, sprites.sisoCase, W / 2, 123, { maxWidth: W - 150, reveal: subP(p, 0.06, 0.36) });

        // Left plot: Step input response settling to 2
        drawFunctionPlot(
          ctx,
          { x: 56, y: 200, w: 560, h: 428 },
          [
            { fn: (t) => 3 * Math.exp(-2 * t), color: C.CYAN, dashed: true, progress: smooth(subP(p, 0.12, 0.48)), width: 2.2 },
            { fn: (t) => 2 * (1 - Math.exp(-2 * t)), color: C.PINK, dashed: true, progress: smooth(subP(p, 0.24, 0.56)), width: 2.2 },
            { fn: (t) => 2 + Math.exp(-2 * t), color: C.YELLOW, progress: smooth(subP(p, 0.34, 0.72)), width: 3.5, dotAtEnd: true },
          ],
          { xRange: [0, 3.5], yRange: [0, 3.5], title: 'Kasus 1: Input Step u(t)=1 → Menetap di y_ss = 2' }
        );

        // Right plot: Sinusoidal input response (transient fades -> steady sinusoid!)
        drawFunctionPlot(
          ctx,
          { x: 644, y: 200, w: 580, h: 428 },
          [
            { fn: (t) => Math.cos(3 * t), color: C.MUTED, dashed: true, progress: smooth(subP(p, 0.52, 0.78)), width: 1.8 },
            {
              fn: (t) => 2.38 * Math.exp(-2 * t) + (4 / 13) * (2 * Math.cos(3 * t) + 3 * Math.sin(3 * t)),
              color: C.GREEN,
              progress: smooth(subP(p, 0.58, 0.96)),
              width: 3.4,
              dotAtEnd: true,
            },
          ],
          { xRange: [0, 5], yRange: [-1.5, 3.4], title: 'Kasus 2: Input Sinus cos(3t) → Transien padam, tersisa osilasi tunak' }
        );
      },
    },
    {
      id: 'case_mimo',
      chapter: '05 · Studi Kasus MIMO: Menghitung eᴬᵗ Non-Diagonal',
      narration:
        'Sekarang studi kasus wajib kuasai untuk ujian: menghitung matriks eksponensial e pangkat A t untuk matriks dua kali dua non-diagonal A sama dengan dua satu, satu dua! Kita sudah tahu dari Bab Tiga bahwa eigenvalue-nya adalah tiga dan satu, dengan matriks eigenvector P berisi kolom satu satu dan satu minus satu. Kita hitung inversnya: setengah dikali satu satu, satu minus satu. Lalu kita apit matriks diagonal e pangkat tiga t dan e pangkat t di antara P dan P invers. Hasil akhirnya adalah setengah dikali matriks simetris e pangkat tiga t tambah e pangkat t di diagonal, dan selisihnya di luar diagonal! Terakhir, lakukan cek emas: masukkan t sama dengan nol—hasilnya persis matriks identitas I!',
      draw(ctx, { W, H, p, sprites }) {
        // Left: Plot of entries of e^(At) growing smoothly from [1, 0; 0, 1] at t=0
        drawFunctionPlot(
          ctx,
          { x: 52, y: 80, w: 510, h: 552 },
          [
            { fn: (t) => 0.5 * (Math.exp(1.5 * t) + Math.exp(0.5 * t)), color: C.YELLOW, progress: smooth(subP(p, 0.45, 0.85)), width: 3.4 },
            { fn: (t) => 0.5 * (Math.exp(1.5 * t) - Math.exp(0.5 * t)), color: C.CYAN, progress: smooth(subP(p, 0.52, 0.90)), width: 3.0, dashed: true },
          ],
          { xRange: [0, 1.8], yRange: [0, 8.5], title: 'Elemen eᴬᵗ: Diagonal mulai dari 1 [kuning], Off-Diag dari 0 [biru]' }
        );

        drawStepList(
          ctx,
          { x: 586, y: 80, w: W - 638, h: 552 },
          [
            { label: '1 · Susun Matriks Eigenvector P & P⁻¹', spriteKey: 'mimoP', color: C.CYAN, scale: 0.78 },
            { label: '2 · Kalikan P · diag(e³ᵗ, eᵗ) · P⁻¹', spriteKey: 'mimoExp', color: C.YELLOW, scale: 0.76 },
            { label: '3 · Verifikasi Wajib pada t = 0 → Harus Identitas I!', spriteKey: 'mimoCheck', color: C.GREEN, scale: 0.78 },
          ],
          p,
          sprites,
          { title: 'Dijawab Runtut: Matriks Eksponensial MIMO' }
        );
      },
    },
    {
      id: 'takeaway',
      chapter: '06 · Jebakan Paling Fatal & Verifikasi Cepat',
      narration:
        'Hati-hati pada satu kesalahan paling fatal di mata kuliah Sistem Linier: jangan pernah memangkatkan elemen matriks satu per satu! Matriks eksponensial bukan e pangkat a i j t—bayangkan saja, jika kamu memasukkan t sama dengan nol ke elemen-elemen itu, hasilnya menjadi matriks penuh angka satu, bukan matriks identitas! Jadi biasakan selalu melakukan tes t sama dengan nol setiap selesai menghitung e pangkat A t. Jika tidak menghasilkan matriks identitas, pasti ada langkah aljabar yang meleset.',
      draw(ctx, { W, H, p, sprites }) {
        drawSerif(ctx, 'Jebakan Paling Fatal pada Matriks Eksponensial', W / 2, 96, { size: 32, color: C.RED, weight: 'bold', alpha: smooth(subP(p, 0, 0.16)) });
        drawCard(ctx, 88, 154, W - 176, 198, { fill: 'rgba(252,98,85,0.09)', stroke: C.RED, lineWidth: 2, radius: 14, alpha: smooth(subP(p, 0.08, 0.28)) });
        drawSprite(ctx, sprites.wrongExp, W / 2, 253, { maxWidth: W - 220, reveal: subP(p, 0.10, 0.42) });

        const a2 = smooth(subP(p, 0.46, 0.74));
        drawCard(ctx, 88, 392, W - 176, 200, { fill: 'rgba(131,193,103,0.08)', stroke: C.GREEN, radius: 14, alpha: a2 });
        drawSerif(ctx, 'Trik Anti-Salah (Cek dalam 5 Detik):', 124, 434, { size: 24, color: C.GREEN, align: 'left', weight: 'bold', alpha: a2 });
        drawSerif(ctx, '• Tes 1: Substitusi t = 0 → hasil WAJIB menjadi Matriks Identitas I.', 124, 486, { size: 21, color: C.WHITE, align: 'left', alpha: a2 });
        drawSerif(ctx, '• Tes 2: Cek turunan d/dt (eᴬᵗ) di t = 0 → hasil WAJIB kembali menjadi matriks A!', 124, 534, { size: 21, color: C.YELLOW, align: 'left', alpha: a2 });
      },
    },
    {
      id: 'outro',
      hideHeader: true,
      musicMood: 'outro',
      narration:
        'Kita sudah menaklukkan domain waktu lewat matriks eksponensial dan integral konvolusi. Namun bagaimana jika persamaan diferensialnya orde tiga atau empat dan integralnya mulai terasa berat? Di Bab Lima, kita akan melompat ke dimensi baru yang mengubah seluruh kalkulus menjadi aljabar biasa: Transformasi Laplace dan Fungsi Alih H dari s. Sampai jumpa di Bab Lima.',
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
            title: 'Bab 05 · Transformasi Laplace, Fungsi Alih H(s) & Pole-Zero',
            subtitle: 'Menjelajahi gunung 3D |H(s)| & membuktikan Pole H(s) ≡ Eigenvalue A',
          },
          (c, box, tp) => {
            draw3DSurface(
              c,
              box,
              (u, v) => {
                const d1 = Math.hypot(u + 0.8, v - 1.5);
                const d2 = Math.hypot(u + 0.8, v + 1.5);
                return Math.min(3.2, 2.2 / Math.max(0.28, d1 * d2));
              },
              { yaw: 0.5 + tp * 1.1, pitch: 0.56, highlightSlice: 'jomega', gridN: 20 }
            );
          }
        );
      },
    },
  ],
};
