import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Terminal } from 'lucide-react';
import { CVData, CYBER_CERTIFICATES } from '../data/cvData';
import { CYBER_LABS, CYBER_QUICK_COMMANDS } from '../data/cyberPortfolioData';

interface TerminalEntry {
  id: string;
  command: string;
  lines: string[];
  accent?: 'green' | 'cyan' | 'red' | 'muted';
}

interface HackerTerminalProps {
  cvData: CVData;
}

function resolveCommandOutput(raw: string, cvData: CVData): TerminalEntry | 'CLEAR' {
  const cmd = raw.trim().toLowerCase();
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  switch (cmd) {
    case 'clear':
    case 'cls':
      return 'CLEAR';
    case 'help':
    case 'ayuda':
    case '?':
      return {
        id,
        command: raw,
        lines: [
          'Comandos disponibles:',
          '  whoami    -> Perfil profesional y enfoque SOC',
          '  skills    -> Herramientas y habilidades defensivas',
          '  labs      -> Rutas prácticas y laboratorios',
          '  certs     -> 6 certificaciones Cisco & LetsDefend',
          '  educacion -> Formación académica actual',
          '  contacto  -> Correo, WhatsApp y portafolio web',
          '  clear     -> Limpiar pantalla de terminal',
        ],
        accent: 'cyan',
      };
    case 'whoami':
    case 'perfil':
      return {
        id,
        command: raw,
        lines: [
          `usuario   : ${cvData.firstName} ${cvData.lastName}`,
          `rol       : ${cvData.roleTitle}`,
          `ubicación : ${cvData.location}`,
          `enfoque   : Ciberseguridad defensiva, monitoreo SIEM, redes y análisis de logs.`,
          `objetivo  : Detectar amenazas temprano y fortalecer sistemas reales.`,
        ],
        accent: 'green',
      };
    case 'skills':
    case 'herramientas':
    case 'ls':
      return {
        id,
        command: raw,
        lines: [
          'Stack y capacidades verificadas:',
          ...cvData.programs.map((p) => `  [+] ${p}`),
          '  ---',
          ...cvData.skills.map((s) => `  [>] ${s.name}`),
        ],
        accent: 'green',
      };
    case 'labs':
    case 'proyectos':
      return {
        id,
        command: raw,
        lines: [
          'Laboratorios y rutas documentadas:',
          ...CYBER_LABS.map((l) => `  ${l.code} · ${l.title} (${l.period})`),
        ],
        accent: 'cyan',
      };
    case 'certs':
    case 'certificados':
      return {
        id,
        command: raw,
        lines: [
          'Certificaciones oficiales (6):',
          ...CYBER_CERTIFICATES.map(
            (c, i) => `  0${i + 1}. ${c.title} — ${c.issuer} (${c.date})`
          ),
        ],
        accent: 'green',
      };
    case 'educacion':
    case 'edu':
      return {
        id,
        command: raw,
        lines: cvData.education.map(
          (e) => `  • ${e.institution} — ${e.degree} (${e.period})`
        ),
        accent: 'cyan',
      };
    case 'contacto':
    case 'contact':
      return {
        id,
        command: raw,
        lines: [
          `correo     : ${cvData.email}`,
          `whatsapp   : ${cvData.phone}`,
          `instagram  : ${cvData.instagram}`,
          `portafolio : ${cvData.portfolioUrl}`,
        ],
        accent: 'green',
      };
    default:
      return {
        id,
        command: raw,
        lines: [
          `[ERROR] Comando no reconocido: "${raw}". Escribe "help" o pulsa un botón arriba.`,
        ],
        accent: 'red',
      };
  }
}

export const HackerTerminal: React.FC<HackerTerminalProps> = ({ cvData }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>(() => [
    resolveCommandOutput('whoami', cvData) as TerminalEntry,
  ]);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const result = resolveCommandOutput(trimmed, cvData);
    if (result === 'CLEAR') {
      setHistory([]);
    } else {
      setHistory((prev) => [...prev.slice(-6), result]);
    }
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <div className="cyber-card overflow-hidden flex flex-col">
      {/* Crisp Terminal Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#17191c] border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff3b5c]" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#00ff88]" />
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 truncate">
            <Terminal className="w-3.5 h-3.5 text-[#00ff88] shrink-0" />
            denny@bluesec:~ (bash)
          </span>
        </div>

        <button
          type="button"
          onClick={() => setHistory([resolveCommandOutput('whoami', cvData) as TerminalEntry])}
          className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
          title="Reiniciar terminal"
        >
          <RotateCcw className="w-3 h-3" />
          <span>reset</span>
        </button>
      </div>

      {/* Quick Command Chips */}
      <div className="px-4 sm:px-5 py-2.5 bg-[#121315] border-b border-white/10 flex flex-wrap items-center gap-1.5">
        {CYBER_QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="font-mono text-[11px] font-medium px-2.5 py-1 rounded bg-white/[0.05] hover:bg-[#00ff88] text-zinc-200 hover:text-[#0b0c0d] border border-white/12 hover:border-[#00ff88] transition-colors cursor-pointer"
          >
            $ {cmd}
          </button>
        ))}
      </div>

      {/* Scrollable Output */}
      <div
        ref={outputRef}
        onClick={() => inputRef.current?.focus()}
        className="p-4 sm:p-5 bg-[#0b0c0d] font-mono text-xs sm:text-[13px] leading-relaxed space-y-4 min-h-[250px] max-h-[340px] overflow-y-auto cursor-text"
      >
        {history.length === 0 ? (
          <p className="text-zinc-500">
            Terminal limpia. Escribe <span className="text-[#00ff88]">help</span> o pulsa un
            comando arriba.
          </p>
        ) : (
          history.map((entry) => (
            <div key={entry.id} className="space-y-1.5 anim-word-swap">
              <div className="flex items-center gap-2 text-white font-semibold">
                <span className="text-[#00ff88]">denny@bluesec:~$</span>
                <span className="text-zinc-200">{entry.command}</span>
              </div>
              <div
                className={`pl-3 border-l space-y-0.5 ${
                  entry.accent === 'cyan'
                    ? 'border-white/25 text-zinc-300'
                    : entry.accent === 'red'
                      ? 'border-[#ff3b5c]/60 text-[#ff8fa3]'
                      : 'border-[#00ff88]/45 text-zinc-200'
                }`}
              >
                {entry.lines.map((line, idx) => (
                  <p key={`${entry.id}-${idx}`} className="whitespace-pre-wrap break-words">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Interactive Command Prompt Input */}
      <form
        onSubmit={handleSubmit}
        className="px-4 sm:px-5 py-3 bg-[#121315] border-t border-white/10 flex items-center gap-2"
      >
        <span className="font-mono text-xs sm:text-[13px] font-bold text-[#00ff88] shrink-0">
          root@lab:~$
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="certs, labs, skills, help..."
          aria-label="Comando de terminal"
          autoComplete="off"
          spellCheck={false}
          className="flex-1 bg-transparent text-white placeholder:text-zinc-500 font-mono text-xs sm:text-[13px] focus:outline-none min-w-0"
        />
        <button
          type="submit"
          className="px-3.5 py-1.5 rounded bg-zinc-100 hover:bg-white text-[#0b0c0d] font-mono text-[11px] font-bold transition-colors cursor-pointer shrink-0"
        >
          Ejecutar
        </button>
      </form>
    </div>
  );
};
