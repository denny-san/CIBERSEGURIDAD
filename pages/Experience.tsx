
import React from 'react';

const ExperienceItem: React.FC<{
  title: string;
  company: string;
  period: string;
  icon: string;
  tasks: string[];
}> = ({ title, company, period, icon, tasks }) => (
  <div className="relative pl-12 pb-12 group last:pb-0">
    <div className="absolute left-[19px] top-0 bottom-0 w-[1px] bg-border group-last:bg-gradient-to-b group-last:from-border group-last:to-transparent"></div>
    <div className="absolute left-0 top-0 w-10 h-10 bg-surface border border-border flex items-center justify-center z-10 group-hover:border-white transition-all">
      <span className="material-symbols-outlined text-white text-[18px]">{icon}</span>
    </div>

    <div className="bg-surface border border-border p-8 rounded-sm hover:bg-surface-light transition-colors">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-white text-xl font-bold font-display uppercase tracking-widest">{title}</h3>
          <p className="text-muted font-mono text-[10px] tracking-widest mt-1 uppercase font-bold">{company}</p>
        </div>
        <div className="bg-black px-3 py-1 border border-border text-[9px] font-mono text-gray-400 uppercase tracking-widest h-fit">
          {period}
        </div>
      </div>

      <ul className="space-y-4">
        {tasks.map((task, idx) => (
          <li key={idx} className="flex gap-4 text-gray-400 text-sm font-light leading-relaxed">
            <span className="text-white text-[10px] mt-1.5 material-symbols-outlined">radio_button_checked</span>
            {task}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "Asistente de Soporte Técnico",
      company: "Centro de Formación Tecnológica",
      period: "2024 – 2025",
      icon: "router",
      tasks: [
        "Configuración de firewalls y segmentación de redes críticas.",
        "Monitoreo proactivo de tráfico anómalo en entornos corporativos.",
        "Gestión de auditorías de red para validación de parches de seguridad."
      ]
    },
    {
      title: "Auditoría de Redes Simulada",
      company: "Proyecto Académico Especializado",
      period: "2024",
      icon: "security",
      tasks: [
        "Escaneo integral con Nmap para detección de servicios vulnerables.",
        "Documentación técnica de riesgos basada en estándares CVSS.",
        "Hardening de servidores Windows y Linux contra exploits conocidos."
      ]
    },
    {
      title: "Prácticas de Seguridad Informática",
      company: "Simulación Corporativa",
      period: "2023",
      icon: "lan",
      tasks: [
        "Análisis diario de logs SIEM para detección de intrusos.",
        "Despliegue de soluciones EDR y antivirus centralizado.",
        "Capacitación de personal en protocolos de defensa activa."
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-10 md:py-20">
      <div className="mb-12 md:mb-20">
        <h2 className="text-4xl md:text-5xl font-bold font-display uppercase tracking-tighter text-white mb-6">
          Trayectoria <span className="text-muted">Profesional</span>
        </h2>
        <div className="h-[2px] w-12 md:w-16 bg-white mb-6 md:mb-8"></div>
        <p className="text-muted text-base md:text-lg font-light max-w-xl">
          Evolución profesional en el ámbito de la ciberseguridad defensiva y operaciones críticas.
        </p>
      </div>

      <div className="flex flex-col">
        {experiences.map((exp, idx) => (
          <ExperienceItem key={idx} {...exp} />
        ))}
      </div>
    </div>
  );
};

export default Experience;
