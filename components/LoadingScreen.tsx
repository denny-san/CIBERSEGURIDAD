import React, { useState, useEffect, useRef } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [accessGranted, setAccessGranted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Boot sequence messages
  const bootLogs = [
    "[INITIALIZING] Kernel SOC v4.9.2-cyber...",
    "[NET_SEC] Connecting to Security Operations Center...",
    "[FIREWALL] Scanning ports & authenticating session...",
    "[DECRYPT] AES-256 Key Handshake established...",
    "[IOC_FEED] Threat Intelligence database loaded.",
    "[STATUS] SYSTEM NOMINAL // ACCESS AUTHORIZED."
  ];

  // Matrix Rain Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const characters = "0101010101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*<>{}[]/\\|";
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#22D3EE'; // Cyan accent code rain
      ctx.font = `${fontSize}px JetBrains Mono, monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Boot sequence timer & progress bar
  useEffect(() => {
    let logIndex = 0;
    const logInterval = setInterval(() => {
      if (logIndex < bootLogs.length) {
        setLogs(prev => [...prev, bootLogs[logIndex]]);
        logIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 400);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setAccessGranted(true);
          // Allow 2 seconds to enjoy the "ACCESO CONCEDIDO" banner before transition
          setTimeout(onComplete, 2200);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 160);

    return () => {
      clearInterval(logInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black text-white font-mono flex flex-col justify-between p-4 md:p-10 overflow-hidden select-none"
      role="status"
      aria-live="polite"
    >
      {/* Matrix Code Rain Background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-30 pointer-events-none" />

      {/* Scanline visual overlay */}
      <div className="scanline"></div>

      {/* Top Header Status */}
      <div className="relative z-10 flex items-center justify-between border-b border-border/80 pb-4 bg-black/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-accent animate-ping"></div>
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-accent font-display">
            SOC SECURITY SYSTEM // INICIALIZANDO
          </span>
        </div>
        <button
          onClick={onComplete}
          className="text-[10px] md:text-xs font-mono uppercase bg-white/10 hover:bg-accent text-white hover:text-black px-3 py-1.5 rounded border border-white/20 transition-all tracking-wider cursor-pointer"
        >
          [ ENTER / ENTRAR DIRECTO ]
        </button>
      </div>

      {/* Center Hacking Terminal Card */}
      <div className="relative z-10 max-w-2xl mx-auto w-full my-auto bg-surface/95 border border-accent/50 rounded shadow-[0_0_60px_rgba(34,211,238,0.25)] p-6 md:p-8 backdrop-blur-xl">
        
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between border-b border-border pb-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
            <span className="text-xs text-muted tracking-widest uppercase ml-2 font-mono">terminal — root@denny-soc-node</span>
          </div>
          <span className="text-[10px] text-accent font-bold uppercase tracking-widest">AES-256 ENCRYPTED</span>
        </div>

        {/* Boot Sequence Output */}
        <div className="space-y-2 h-40 overflow-hidden text-xs md:text-sm font-mono text-gray-200">
          {logs.map((log, index) => (
            <div key={index} className="flex items-center gap-2 animate-in fade-in duration-300">
              <span className="text-accent font-bold">&gt;</span>
              <span>{log}</span>
            </div>
          ))}
          <div className="text-accent terminal-blink font-bold">&gt; _</div>
        </div>

        {/* Big Access Banner */}
        {accessGranted ? (
          <div className="mt-6 pt-6 border-t border-accent/50 text-center animate-in zoom-in duration-300">
            <div className="inline-block bg-accent/20 border-2 border-accent text-accent px-6 py-3 rounded uppercase font-bold text-sm md:text-xl tracking-[0.25em] shadow-[0_0_35px_rgba(34,211,238,0.5)]">
              ✔ ACCESO CONCEDIDO // DENNY SÁNCHEZ SOC
            </div>
            <p className="text-xs text-gray-300 mt-3 font-mono animate-pulse">Iniciando interfaz del portafolio...</p>
          </div>
        ) : (
          /* Progress Bar */
          <div className="mt-6 pt-6 border-t border-border">
            <div className="flex justify-between items-center text-xs font-mono mb-2 text-muted uppercase tracking-widest">
              <span>DESENCRIPTANDO MATRIZ DE SEGURIDAD...</span>
              <span className="text-accent font-bold text-sm">{progress}%</span>
            </div>
            <div className="w-full bg-black h-3 rounded-full overflow-hidden border border-border p-0.5">
              <div
                className="bg-accent h-full rounded-full transition-all duration-150 shadow-[0_0_20px_#22D3EE]"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Footer Info */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-border/80 pt-4 bg-black/50 backdrop-blur-sm text-[10px] text-muted tracking-widest uppercase font-mono">
        <span>© 2026 DENNY SÁNCHEZ // SOC ANALYST DEFENSIVE SYSTEM</span>
        <span className="text-accent font-bold">ESTADO: OPERACIONAL</span>
      </div>
    </div>
  );
};

export default LoadingScreen;
