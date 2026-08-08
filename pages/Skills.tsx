
import React from 'react';
import { Link } from 'react-router-dom';

const SkillCard: React.FC<{
  title: string;
  subtitle: string;
  proficiency: number;
  icon: string;
}> = ({ title, subtitle, proficiency, icon }) => (
  <div className="group bg-surface border border-border p-6 rounded-sm transition-all hover:border-white relative overflow-hidden">
    <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-white mb-6 border border-white/10 group-hover:border-white/40 transition-colors">
      <span className="material-symbols-outlined text-sm">{icon}</span>
    </div>

    <div className="mb-8">
      <h3 className="text-white text-md font-bold font-display uppercase tracking-widest mb-2 group-hover:text-white">
        {title}
      </h3>
      <p className="text-muted text-[11px] font-light uppercase tracking-tighter">{subtitle}</p>
    </div>

    <div className="mt-auto">
      <div className="flex justify-between items-end mb-2">
        <span className="text-[9px] font-mono text-muted uppercase tracking-[0.2em]">Competencia</span>
        <span className="text-[9px] font-mono text-white font-bold">{proficiency}%</span>
      </div>
      <div className="w-full bg-black h-1 rounded-full overflow-hidden">
        <div
          className="bg-white h-full transition-all duration-1000 ease-out opacity-80"
          style={{ width: `${proficiency}%` }}
        ></div>
      </div>
    </div>
  </div>
);

const Skills: React.FC = () => {
  const skills = [
    { title: "Análisis de Logs", subtitle: "Eventos Windows & Linux", proficiency: 95, icon: "analytics" },
    { title: "Operaciones SIEM", subtitle: "Splunk, Wazuh & Sentinel", proficiency: 90, icon: "hub" },
    { title: "Defensa de Red", subtitle: "Firewalls & IPS/IDS", proficiency: 85, icon: "security" },
    { title: "Forense de Red", subtitle: "Análisis con Wireshark", proficiency: 88, icon: "lan" },
    { title: "Escaneo de Vulnerabilidades", subtitle: "Nmap & Nessus Audits", proficiency: 92, icon: "radar" },
    { title: "Respuesta a Incidentes", subtitle: "Mitigación y Recuperación", proficiency: 80, icon: "emergency" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-20">
      <div className="flex flex-col gap-4 mb-12 md:mb-16 max-w-2xl">
        <div className="flex items-center gap-3">
          <div className="h-[1px] w-8 bg-white"></div>
          <span className="text-white font-mono text-[8px] md:text-[10px] tracking-[0.4em] uppercase font-bold">Capacidades Técnicas</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-bold font-display tracking-tighter text-white uppercase">
          Habilidades <span className="text-muted">SOC</span>
        </h2>
        <p className="text-muted text-base md:text-lg font-light">
          Enfocado en la detección proactiva y el endurecimiento de infraestructuras críticas contra ciberamenazas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, idx) => (
          <SkillCard key={idx} {...skill} />
        ))}

        <div className="group bg-surface border border-border p-8 rounded-sm md:col-span-2 lg:col-span-3 flex flex-col md:flex-row gap-8 items-center hover:border-white transition-colors">
          <div className="flex-shrink-0">
            <div className="w-16 h-16 bg-white/5 flex items-center justify-center text-white border border-white/10">
              <span className="material-symbols-outlined text-2xl">terminal</span>
            </div>
          </div>
          <div className="flex-grow">
            <h3 className="text-white text-xl font-bold font-display uppercase tracking-widest mb-2">Entornos de Kali Linux y Auditoría</h3>
            <p className="text-muted text-sm font-light leading-relaxed max-w-3xl mb-4">
              Experiencia avanzada en laboratorios controlados para pruebas de penetración y análisis forense, validando la integridad de sistemas bajo ataque.
            </p>
            <div className="w-full max-w-md">
              <div className="flex justify-between items-end mb-2">
                <span className="text-[9px] font-mono text-muted uppercase">Experiencia en Terminal</span>
                <span className="text-[9px] font-mono text-white font-bold">88%</span>
              </div>
              <div className="w-full bg-black h-1 rounded-full overflow-hidden">
                <div className="bg-white h-full w-[88%] opacity-70"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
