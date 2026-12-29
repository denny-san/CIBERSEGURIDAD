import React, { useEffect, useState } from 'react';
import { ShieldCheck, Terminal } from 'lucide-react';

interface CyberBootLoaderProps {
  onComplete: () => void;
}

const BOOT_STEPS = [
  { delay: 80, text: '[BOOT] Inicializando núcleo Denny Bluesec...' },
  { delay: 360, text: '[LOAD] Módulos activos: SIEM · Nmap · Wireshark · Kali Linux' },
  { delay: 720, text: '[SCAN] Verificando 6 certificaciones Cisco & LetsDefend...' },
  { delay: 1120, text: '[LABS] Cargando consola interactiva y sandbox de malware...' },
  { delay: 1480, text: '[OK] Acceso concedido -> Portafolio de Ciberseguridad listo.' },
];

export const CyberBootLoader: React.FC<CyberBootLoaderProps> = ({ onComplete }) => {
  const [visibleCount, setVisibleCount] = useState(1);
  const [progress, setProgress] = useState(12);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const timers: number[] = [];

    BOOT_STEPS.forEach((step, idx) => {
      timers.push(
        window.setTimeout(() => {
          setVisibleCount(idx + 1);
          setProgress(Math.round(((idx + 1) / BOOT_STEPS.length) * 100));
        }, step.delay)
      );
    });

    timers.push(
      window.setTimeout(() => {
        setExiting(true);
      }, 1780)
    );

    timers.push(
      window.setTimeout(() => {
        onComplete();
      }, 2120)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 180);
  };

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#0b0c0d] cyber-scanlines flex items-center justify-center p-4 transition-opacity duration-300 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="dialog"
      aria-label="Cargando portafolio de ciberseguridad"
    >
      <div className="w-full max-w-xl rounded-xl border border-white/15 bg-[#121315]/95 shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#18191c] border-b border-white/10">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-200 font-semibold">
            <Terminal className="w-4 h-4 text-[#00ff88]" />
            <span>bluesec_boot.sh</span>
          </div>
          <button
            type="button"
            onClick={handleSkip}
            className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded border border-white/20 text-zinc-200 hover:bg-zinc-100 hover:text-[#0b0c0d] transition-colors cursor-pointer"
          >
            Saltar
          </button>
        </div>

        {/* Boot Lines */}
        <div className="p-5 sm:p-6 space-y-5 font-mono">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                // Secuencia de inicio
              </p>
              <p className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight mt-0.5">
                DENNY <span className="text-zinc-400 font-semibold">BLUESEC</span>
              </p>
            </div>
            <ShieldCheck className="w-9 h-9 text-[#00ff88] shrink-0" />
          </div>

          <div className="space-y-1.5 text-xs sm:text-[13px] min-h-[126px]">
            {BOOT_STEPS.slice(0, visibleCount).map((step, idx) => (
              <p
                key={step.text}
                className={`anim-word-swap ${
                  idx === BOOT_STEPS.length - 1
                    ? 'text-[#00ff88] font-bold'
                    : idx === 2
                      ? 'text-white'
                      : 'text-zinc-400'
                }`}
              >
                {step.text}
              </p>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-zinc-400 tabular-nums">
              <span>Progreso de carga</span>
              <span className="text-[#00ff88] font-bold">{progress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#0b0c0d] border border-white/12 overflow-hidden p-[1px]">
              <div
                className="h-full rounded-full bg-[#00ff88] transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
