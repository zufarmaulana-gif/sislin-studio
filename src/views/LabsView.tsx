import React from 'react';
import { LabId } from '../data/types';
import { VehicleSuspension3DLab } from '../components/labs/VehicleSuspension3DLab';
import { LaplaceBode3DLab } from '../components/labs/LaplaceBode3DLab';
import { MatrixEigenLab } from '../components/labs/MatrixEigenLab';
import { FourierLab } from '../components/labs/FourierLab';
import { RouthLab } from '../components/labs/RouthLab';
import { ZPlane3DLab } from '../components/labs/ZPlane3DLab';

interface LabsViewProps {
  activeLab: LabId;
  onSelectLab: (lab: LabId) => void;
}

const LAB_TABS: { id: LabId; index: string; title: string; scope: 'core' | 'extended' }[] = [
  { id: 'vehicle3d', index: '01', title: 'Kasus besar 3D: Suspensi mobil', scope: 'core' },
  { id: 'laplace3d', index: '02', title: 'Bidang-s 3D & Plot Bode', scope: 'core' },
  { id: 'matrix', index: '03', title: 'Eigen, eᴬᵗ & massa-pegas', scope: 'core' },
  { id: 'fourier', index: '04', title: 'Helix Fourier 3D & konvolusi', scope: 'core' },
  { id: 'routh', index: '05', title: 'Larik Routh-Hurwitz', scope: 'core' },
  { id: 'zplane3d', index: '06', title: 'Bidang-z 3D & filter digital', scope: 'extended' },
];

export const LabsView: React.FC<LabsViewProps> = ({ activeLab, onSelectLab }) => {
  const hintText =
    activeLab === 'vehicle3d'
      ? 'Seret untuk orbit 3D · Scroll zoom · Atur m, k, b, ω'
      : activeLab === 'matrix'
        ? 'Potret fase 2D · ubah parameter k, b, m'
        : activeLab === 'routh'
          ? 'Larik Routh-Hurwitz · peta pole bidang-s'
          : 'Seret untuk orbit 3D · Scroll untuk zoom';

  return (
    <div className="space-y-6">
      {/* Sticky segmented instrument selector bar — locked below top bar while scrolling */}
      <div className="sticky top-14 z-10 bg-[#141415]/95 backdrop-blur -mx-5 sm:-mx-8 px-5 sm:px-8 pt-3 pb-3 -mt-3 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {LAB_TABS.map((lab) => {
            const active = activeLab === lab.id;
            return (
              <button
                key={lab.id}
                onClick={() => {
                  onSelectLab(lab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-[14px] flex items-center gap-2 cursor-pointer transition-colors duration-150 ${
                  active
                    ? 'nav-active-row text-[#ededed]'
                    : 'border border-transparent text-[#a1a1a6] hover:text-[#ededed] hover:bg-white/[0.04]'
                }`}
              >
                <span className={`font-mono text-[12.5px] ${active ? 'text-[#e5a94c]' : 'text-[#85858b]'}`}>
                  {lab.index}
                </span>
                <span>{lab.title}</span>
              </button>
            );
          })}
        </div>
        <span className="text-[13px] font-mono text-[#85858b]">{hintText}</span>
      </div>

      <div>
        {activeLab === 'vehicle3d' && <VehicleSuspension3DLab />}
        {activeLab === 'laplace3d' && <LaplaceBode3DLab />}
        {activeLab === 'matrix' && <MatrixEigenLab />}
        {activeLab === 'fourier' && <FourierLab />}
        {activeLab === 'routh' && <RouthLab />}
        {activeLab === 'zplane3d' && <ZPlane3DLab />}
      </div>
    </div>
  );
};
