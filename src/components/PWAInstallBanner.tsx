import React, {useState} from 'react';
import {Download, Share, Smartphone, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{compact?: boolean}> = ({compact = false}) => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={
          compact
            ? 'inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1A1A1A] shadow-sm hover:bg-white transition-colors whitespace-nowrap shrink-0'
            : 'w-full flex items-center justify-center gap-2 rounded-2xl bg-[#FFF3EB] border border-[#F96316]/20 px-4 py-3 text-sm font-semibold text-[#F96316] hover:bg-[#FFE6D5] transition-colors'
        }
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Instalar App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={
            compact
              ? 'inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1A1A1A] shadow-sm hover:bg-white transition-colors whitespace-nowrap shrink-0'
              : 'w-full flex items-center justify-center gap-2 rounded-2xl bg-[#F7F8FA] border border-[#E4E4E7] px-4 py-3 text-sm font-semibold text-[#1A1A1A] hover:bg-[#F1F2F4] transition-colors'
          }
        >
          <Smartphone className="w-4 h-4 shrink-0 text-[#F96316]" />
          <span>Instalar en iPhone</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4">
            <div className="w-full max-w-[430px] rounded-t-3xl sm:rounded-3xl bg-white p-6 shadow-2xl animate-sheet-up">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#1A1A1A]">Instalar en iPhone / iPad</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Cerrar guía"
                  className="w-9 h-9 rounded-full bg-[#F4F4F5] flex items-center justify-center text-[#1A1A1A] hover:bg-[#E4E4E7]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="space-y-3 text-sm text-[#52525B]">
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#FFF3EB] text-[#F96316] font-bold text-xs flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span>
                    Toca el botón <strong className="text-[#1A1A1A]">Compartir</strong>{' '}
                    <Share className="inline w-4 h-4 text-[#F96316]" /> en la barra inferior de Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#FFF3EB] text-[#F96316] font-bold text-xs flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span>
                    Desliza hacia abajo y selecciona{' '}
                    <strong className="text-[#1A1A1A]">Agregar a inicio</strong>.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-full bg-[#F96316] py-3 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
