import React, { useMemo, useState } from 'react';
import { MathTex } from '../MathTex';
import { computeRouthHurwitz } from '../../utils/mathEngine';

interface RouthPreset {
  id: string;
  name: string;
  coeffs: number[];
}

const ROUTH_PRESETS: RouthPreset[] = [
  { id: 'slide7-special', name: 'Slide 7: s³ + 2s² + 4s + 8', coeffs: [1, 2, 4, 8] },
  { id: 'stable-3', name: 'Stabil: s³ + 6s² + 11s + 6', coeffs: [1, 6, 11, 6] },
  { id: 'unstable-4', name: 'Orde-4: s⁴ + 2s³ + 3s² + 4s + 5', coeffs: [1, 2, 3, 4, 5] },
  { id: 'unstable-3', name: 'Tak stabil: s³ + 2s² + s + 10', coeffs: [1, 2, 1, 10] },
  { id: 'param-k', name: 'Parameter K: s³ + 3s² + 2s + K', coeffs: [1, 3, 2, 4] },
];

export const RouthLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('slide7-special');
  const [coeffInput, setCoeffInput] = useState<string>('1, 2, 4, 8');
  const [kParam, setKParam] = useState<number>(4);

  const coeffs = useMemo(() => {
    if (presetId === 'param-k') return [1, 3, 2, kParam];
    const parsed = coeffInput
      .split(/[\s,;]+/)
      .map((s) => parseFloat(s.trim()))
      .filter((v) => !Number.isNaN(v));
    return parsed.length >= 2 ? parsed : [1, 2, 4, 8];
  }, [presetId, coeffInput, kParam]);

  const analysis = useMemo(() => computeRouthHurwitz(coeffs), [coeffs]);

  const polyTex = useMemo(() => {
    const n = coeffs.length - 1;
    const terms: string[] = [];
    coeffs.forEach((c, idx) => {
      const p = n - idx;
      if (Math.abs(c) < 1e-9 && n > 0) return;
      const absC = Number(Math.abs(c).toFixed(2));
      const sign = idx === 0 ? (c < 0 ? '-' : '') : c < 0 ? ' - ' : ' + ';
      const coefPart = p > 0 && absC === 1 ? '' : `${absC}`;
      const varPart = p === 0 ? '' : p === 1 ? 's' : `s^${p}`;
      terms.push(`${sign}${coefPart}${varPart}`);
    });
    return `D(s) = ${terms.join('') || '0'} = 0`;
  }, [coeffs]);

  const handleSelectPreset = (p: RouthPreset) => {
    setPresetId(p.id);
    setCoeffInput(p.coeffs.join(', '));
    if (p.id === 'param-k') setKParam(4);
  };

  const mapW = 360;
  const mapH = 310;
  const maxCoord = Math.max(4, ...analysis.roots.map((r) => Math.max(Math.abs(r.re), Math.abs(r.im)) * 1.3));
  const toSvgX = (re: number) => mapW / 2 + (re / maxCoord) * (mapW / 2 - 28);
  const toSvgY = (im: number) => mapH / 2 - (im / maxCoord) * (mapH / 2 - 28);

  const statusDot =
    analysis.stability === 'Asimtotik Stabil'
      ? '#4cc38a'
      : analysis.stability === 'Stabil Marjinal'
        ? '#e5a94c'
        : '#e5484d';

  return (
    <div className="space-y-5">
      <div className="surface-card rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {ROUTH_PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelectPreset(p)}
              className={`h-8 px-3 rounded-lg text-[12.5px] cursor-pointer transition-colors duration-150 ${
                presetId === p.id
                  ? 'nav-active-row text-[#ededed]'
                  : 'bg-[#141415] border border-white/[0.08] text-[#a1a1a6] hover:text-[#ededed]'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pt-4 border-t border-white/[0.08]">
          <div className="lg:col-span-6">
            {presetId === 'param-k' ? (
              <div className="rounded-lg bg-[#141415] border border-white/[0.08] p-3.5">
                <div className="flex justify-between text-[12px] mb-1.5">
                  <span className="text-[#a1a1a6]">Gain K pada s³ + 3s² + 2s + K = 0</span>
                  <span className="font-mono tabular-nums text-[#e5a94c]">K = {kParam.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={12}
                  step={0.2}
                  value={kParam}
                  onChange={(e) => setKParam(parseFloat(e.target.value))}
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-[#85858b] mt-1.5">
                  <span>K &lt; 0 (RHP)</span>
                  <span className="text-[#4cc38a]">0 &lt; K &lt; 6 (stabil)</span>
                  <span className="text-[#e5a94c]">K = 6 (±j√2)</span>
                  <span className="text-[#e5484d]">K &gt; 6 (RHP)</span>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-[12px] text-[#85858b] mb-1.5">
                  Koefisien polinomial (pangkat tertinggi ke konstanta, pisah koma)
                </label>
                <input
                  type="text"
                  value={coeffInput}
                  onChange={(e) => {
                    setPresetId('custom');
                    setCoeffInput(e.target.value);
                  }}
                  placeholder="1, 2, 4, 8"
                  className="w-full h-9 rounded-lg bg-[#141415] border border-white/[0.1] px-3 text-[13px] font-mono text-[#ededed] focus:border-[#e5a94c] focus:outline-none"
                />
              </div>
            )}
          </div>
          <div className="lg:col-span-6">
            <MathTex tex={polyTex} block className="my-0!" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-7 surface-card rounded-xl p-5 space-y-4">
          <div
            className="rounded-lg bg-[#141415] border border-white/[0.08] border-l-2 p-4 space-y-1"
            style={{ borderLeftColor: statusDot }}
          >
            <div className="flex items-center gap-2 text-[14px] font-medium text-[#ededed]">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: statusDot }} />
              <span>Status: {analysis.stability}</span>
            </div>
            <p className="text-[13px] text-[#a1a1a6] leading-relaxed">{analysis.summary}</p>
          </div>

          <div className="text-[12.5px] text-[#a1a1a6] bg-[#141415] border border-white/[0.06] rounded-lg px-4 py-2.5">
            <span className="text-[#ededed] font-medium">Syarat perlu: </span>
            {analysis.necessaryReason}
          </div>

          <div>
            <div className="text-[13px] font-medium text-[#ededed] mb-2">
              Tabel larik Routh-Hurwitz (uji tanda kolom pertama)
            </div>
            <div className="overflow-x-auto rounded-lg border border-white/[0.08]">
              <table className="w-full text-[13px] font-mono tabular-nums">
                <thead>
                  <tr className="bg-[#141415] text-[#85858b] text-[12px] border-b border-white/[0.08]">
                    <th className="py-2.5 px-3 text-left font-normal">Baris</th>
                    <th className="py-2.5 px-3 text-left font-normal text-[#ededed]">Kolom 1</th>
                    {Array.from({ length: Math.max(0, (analysis.rows[0]?.values.length || 1) - 1) }).map((_, ci) => (
                      <th key={ci} className="py-2.5 px-3 text-left font-normal">
                        Kolom {ci + 2}
                      </th>
                    ))}
                    <th className="py-2.5 px-3 text-left font-normal font-sans">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {analysis.rows.map((row, idx) => {
                    const col1 = row.values[0];
                    const prevCol1 = idx > 0 ? analysis.rows[idx - 1].values[0] : col1;
                    const changed =
                      idx > 0 && Math.sign(col1) !== 0 && Math.sign(prevCol1) !== 0 && Math.sign(col1) !== Math.sign(prevCol1);
                    return (
                      <tr key={row.power} className="bg-[#19191b]">
                        <td className="py-2.5 px-3 text-[#a1a1a6]">
                          s<sup>{row.power}</sup>
                        </td>
                        <td
                          className={`py-2.5 px-3 font-medium ${
                            changed || col1 < 0 ? 'text-[#e5484d] bg-[#e5484d]/10' : 'text-[#e5a94c] bg-[#e5a94c]/[0.06]'
                          }`}
                        >
                          {row.isEpsilonRow ? 'ε → 0⁺' : Number(col1.toFixed(4))}
                          {changed && <span className="ml-2 text-[11px] font-sans text-[#e5484d]">ganti tanda</span>}
                        </td>
                        {row.values.slice(1).map((v, vi) => (
                          <td key={vi} className="py-2.5 px-3 text-[#a1a1a6]">
                            {Number(v.toFixed(4))}
                          </td>
                        ))}
                        <td className="py-2.5 px-3 text-[12px] font-sans text-[#85858b]">
                          {row.note || (idx < 2 ? 'Koefisien polinomial' : 'Determinan silang')}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {analysis.hasZeroRow && analysis.auxiliaryPolyText && (
            <div className="rounded-lg bg-[#141415] border border-white/[0.08] border-l-2 border-l-[#e5a94c] p-4 text-[13px] text-[#a1a1a6] space-y-1.5">
              <div className="font-medium text-[#ededed]">Kasus khusus baris nol terdeteksi</div>
              <div className="flex items-center gap-2 flex-wrap">
                <span>Polinomial pembantu:</span>
                <MathTex tex={analysis.auxiliaryPolyText} />
              </div>
              {analysis.auxiliaryRoots && (
                <div className="font-mono text-[12px] text-[#ededed]">
                  Akar simetris:{' '}
                  {analysis.auxiliaryRoots
                    .map((r) => `${r.re.toFixed(2)} ${r.im >= 0 ? '+' : '−'} j${Math.abs(r.im).toFixed(2)}`)
                    .join(', ')}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="xl:col-span-5 surface-card rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-[14px] font-medium text-[#ededed] mb-1">Verifikasi peta pole bidang-s</h3>
            <p className="text-[12px] text-[#85858b] mb-3">
              Akar numerik polinomial dibandingkan langsung dengan kesimpulan Routh-Hurwitz
            </p>
            <svg viewBox={`0 0 ${mapW} ${mapH}`} className="w-full h-auto rounded-lg bg-[#111113] border border-white/[0.06]">
              <rect x={0} y={0} width={mapW / 2} height={mapH} fill="#4cc38a" fillOpacity={0.04} />
              <rect x={mapW / 2} y={0} width={mapW / 2} height={mapH} fill="#e5484d" fillOpacity={0.05} />
              <line x1={0} y1={mapH / 2} x2={mapW} y2={mapH / 2} stroke="rgba(237,237,237,0.16)" strokeWidth={1} />
              <line x1={mapW / 2} y1={0} x2={mapW / 2} y2={mapH} stroke="rgba(229,169,76,0.45)" strokeWidth={1.2} strokeDasharray="4 3" />
              <text x={12} y={18} className="fill-[#4cc38a] text-[10px] font-mono">LHP (σ &lt; 0)</text>
              <text x={mapW - 12} y={18} textAnchor="end" className="fill-[#e5484d] text-[10px] font-mono">RHP (σ &gt; 0)</text>
              <text x={mapW - 10} y={mapH / 2 - 6} textAnchor="end" className="fill-[#85858b] text-[10px] font-mono">σ</text>
              <text x={mapW / 2 + 6} y={15} className="fill-[#e5a94c] text-[10px] font-mono">jω</text>

              {analysis.roots.map((r, i) => {
                const x = toSvgX(r.re);
                const y = toSvgY(r.im);
                const col = r.re > 1e-4 ? '#e5484d' : Math.abs(r.re) <= 1e-4 ? '#e5a94c' : '#4cc38a';
                return (
                  <g key={i}>
                    <line x1={x - 5.5} y1={y - 5.5} x2={x + 5.5} y2={y + 5.5} stroke={col} strokeWidth={2.2} strokeLinecap="round" />
                    <line x1={x + 5.5} y1={y - 5.5} x2={x - 5.5} y2={y + 5.5} stroke={col} strokeWidth={2.2} strokeLinecap="round" />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="rounded-lg bg-[#141415] border border-white/[0.06] p-3.5">
            <div className="text-[12px] text-[#85858b] mb-2">Akar eksak ({analysis.roots.length} pole)</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[12px] tabular-nums">
              {analysis.roots.map((r, i) => {
                const zone = r.re > 1e-4 ? 'RHP' : Math.abs(r.re) <= 1e-4 ? 'jω' : 'LHP';
                const col = zone === 'RHP' ? 'text-[#e5484d]' : zone === 'jω' ? 'text-[#e5a94c]' : 'text-[#4cc38a]';
                return (
                  <div key={i} className="flex items-center justify-between bg-[#19191b] rounded px-2.5 py-1.5 border border-white/[0.06]">
                    <span className="text-[#ededed]">
                      s<sub>{i + 1}</sub> = {r.re.toFixed(2)}
                      {Math.abs(r.im) > 1e-3 ? ` ${r.im > 0 ? '+' : '−'} j${Math.abs(r.im).toFixed(2)}` : ''}
                    </span>
                    <span className={`text-[11px] ${col}`}>{zone}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
