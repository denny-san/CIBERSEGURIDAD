import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, TerminalSquare } from 'lucide-react';
import { DEFENSIVE_SCENARIOS } from '../data/cyberPortfolioData';

export const SocLabInspector: React.FC = () => {
  const [scenarioId, setScenarioId] = useState(DEFENSIVE_SCENARIOS[0].id);
  const scenario =
    DEFENSIVE_SCENARIOS.find((s) => s.id === scenarioId) ?? DEFENSIVE_SCENARIOS[0];
  const [selectedLineId, setSelectedLineId] = useState(scenario.lines[0].id);

  const activeLine =
    scenario.lines.find((l) => l.id === selectedLineId) ?? scenario.lines[0];

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    const next = DEFENSIVE_SCENARIOS.find((s) => s.id === id);
    if (next && next.lines.length > 0) {
      setSelectedLineId(next.lines[0].id);
    }
  };

  return (
    <div className="cyber-card overflow-hidden">
      <div className="px-5 sm:px-7 py-4 bg-[#17191c] border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <TerminalSquare className="w-5 h-5 text-zinc-200" />
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-white leading-tight">
              Inspector interactivo de logs y tráfico
            </h3>
            <p className="font-mono text-[11px] text-zinc-400">
              Práctica educativa · Haz clic en cualquier línea de salida
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DEFENSIVE_SCENARIOS.map((sc) => {
            const active = sc.id === scenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={`px-3 py-1.5 rounded-md font-mono text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-zinc-100 text-[#0b0c0d] border-zinc-100'
                    : 'bg-[#121315] text-zinc-300 border-white/15 hover:border-white/35'
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Interactive Code/Log Lines */}
        <div className="lg:col-span-7 bg-[#0b0c0d] p-5 sm:p-6 space-y-3 border-b lg:border-b-0 lg:border-r border-white/10">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
            <span className="font-mono text-xs text-[#00ff88] font-bold">
              $ {scenario.tool}
            </span>
            <span className="font-mono text-[10px] text-zinc-500">
              Entorno aislado
            </span>
          </div>

          <p className="text-xs text-zinc-400">{scenario.context}</p>

          <div className="space-y-2 pt-1">
            {scenario.lines.map((line) => {
              const selected = line.id === activeLine.id;
              return (
                <button
                  key={line.id}
                  type="button"
                  onClick={() => setSelectedLineId(line.id)}
                  className={`w-full text-left px-3.5 py-3 rounded-lg font-mono text-xs sm:text-[12.5px] leading-relaxed border transition-all cursor-pointer ${
                    selected
                      ? line.severity === 'warn'
                        ? 'bg-[#ff3b5c]/16 text-white border-[#ff3b5c] font-semibold'
                        : 'bg-[#00ff88]/12 text-white border-[#00ff88] font-semibold'
                      : 'bg-white/[0.03] hover:bg-white/[0.07] text-zinc-300 border-white/10'
                  }`}
                >
                  <span className="break-all">{line.text}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Analyst Interpretation Card */}
        <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5 bg-[#121315]">
          <div key={activeLine.id} className="space-y-4 anim-word-swap">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-md border text-xs font-mono font-semibold ${
                activeLine.severity === 'warn'
                  ? 'bg-[#ff3b5c]/12 border-[#ff3b5c]/45 text-[#ff8fa3]'
                  : activeLine.severity === 'focus'
                    ? 'bg-white/[0.07] border-white/25 text-zinc-100'
                    : 'bg-[#00ff88]/12 border-[#00ff88]/45 text-[#00ff88]'
              }`}
            >
              {activeLine.severity === 'warn' ? (
                <ShieldAlert className="w-3.5 h-3.5" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5" />
              )}
              <span>
                {activeLine.severity === 'warn'
                  ? 'Hallazgo a revisar'
                  : activeLine.severity === 'focus'
                    ? 'Requiere verificación'
                    : 'Evento informativo'}
              </span>
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Interpretación del analista
              </p>
              <p className="text-sm sm:text-base text-white font-medium leading-relaxed">
                {activeLine.explanation}
              </p>
            </div>

            <div className="rounded-lg bg-[#0b0c0d] border border-white/12 p-4 space-y-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#00ff88]">
                Acción recomendada
              </p>
              <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                {activeLine.action}
              </p>
            </div>
          </div>

          <p className="font-mono text-[11px] text-zinc-500 pt-2 border-t border-white/10">
            Salidas simuladas con fines educativos de análisis SOC.
          </p>
        </div>
      </div>
    </div>
  );
};
