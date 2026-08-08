
import React from 'react';

const CertCard: React.FC<{
  title: string;
  issuer: string;
  year: string;
  id: string;
  description: string;
  image: string;
}> = ({ title, issuer, year, id, description, image }) => (
  <article className="bg-surface border border-border overflow-hidden hover:border-white transition-all group flex flex-col">
    <div className="relative aspect-video overflow-hidden border-b border-border bg-black/20">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60"></div>
      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 text-[9px] font-mono text-white uppercase tracking-widest">
        {year}
      </div>
    </div>

    <div className="p-8 flex flex-col flex-grow">
      <div className="flex items-center gap-2 mb-4">
        <div className="bg-accent/10 border border-accent/20 p-1.5 flex items-center justify-center text-accent">
          <span className="material-symbols-outlined text-sm">verified</span>
        </div>
        <span className="text-[9px] font-bold text-accent uppercase tracking-[0.2em]">{issuer}</span>
      </div>

      <h3 className="text-white text-lg font-bold font-display uppercase tracking-widest mb-4 leading-tight">{title}</h3>
      <p className="text-muted text-xs font-light leading-relaxed mb-8 flex-grow">{description}</p>

      <div className="pt-6 border-t border-border flex items-center justify-between mt-auto">
        <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">ID: {id}</span>
        <button className="text-[9px] font-bold text-white uppercase tracking-widest hover:underline transition-all">
          Verificar
        </button>
      </div>
    </div>
  </article>
);

const Certifications: React.FC = () => {
  const certs = [
    {
      title: "Analista de Seguridad SOC",
      issuer: "LetsDefend",
      year: "2023",
      id: "LD-83921",
      description: "Operaciones de SOC, respuesta ante incidentes y threat hunting avanzado.",
      image: "/IMG/ANALISTA SOC.jpg"
    },
    {
      title: "Analista de Malware",
      issuer: "LetsDefend",
      year: "2023",
      id: "LD-99210",
      description: "Ingeniería inversa básica y análisis de comportamiento de software malicioso.",
      image: "/IMG/ANALISIS MALWARE.png"
    },
    {
      title: "CompTIA Security+",
      issuer: "CompTIA",
      year: "2022",
      id: "COMP-001",
      description: "Habilidades fundamentales para la gestión de riesgos y seguridad corporativa.",
      image: "/IMG/COMPTIA SEGURITY.png"
    },
    {
      title: "CompTIA CySA+",
      issuer: "CompTIA",
      year: "2023",
      id: "COMP-002",
      description: "Certificación enfocada en analítica de seguridad y respuesta defensiva.",
      image: "/IMG/COMPTIA CYSA.jpg"
    },
    {
      title: "Hacking Ético",
      issuer: "Introducción",
      year: "2023",
      id: "HE-003",
      description: "Fundamentos de pruebas de penetración y metodologías de ataque ético.",
      image: "/IMG/HACKING ETICO.jpg"
    },
    {
      title: "Fundamentos Ciberseguridad",
      issuer: "Cisco Academy",
      year: "2021",
      id: "CIS-101",
      description: "Principios básicos de defensa, protección de activos y criptografía.",
      image: "/IMG/CIBERSEGURIDAD INTRO.png"
    },
    {
      title: "Básico en Redes",
      issuer: "Cisco Academy",
      year: "2021",
      id: "CIS-102",
      description: "Fundamentos de networking, enrutamiento y conmutación segura.",
      image: "/IMG/BASICO REDES.png"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-20">
      <div className="flex flex-col mb-12 md:mb-16 gap-4 md:gap-6">
        <div className="flex items-center gap-2 text-white text-[8px] md:text-[10px] font-bold uppercase tracking-[0.4em]">
          <span className="w-4 h-[1px] bg-white"></span>
          Matriz de Credenciales
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white font-display uppercase tracking-tighter">Certificaciones</h2>
        <p className="text-muted text-base md:text-lg font-light max-w-xl">
          Acreditaciones oficiales que validan mis capacidades en la detección y respuesta ante amenazas digitales.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certs.map((cert, idx) => (
          <CertCard key={idx} {...cert} />
        ))}
      </div>
    </div>
  );
};

export default Certifications;
