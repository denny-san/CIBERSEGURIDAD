
import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-20">
      <div className="mb-8 md:mb-12 border-l-2 border-white pl-4 md:pl-6">
        <h3 className="text-muted text-[8px] md:text-[10px] font-mono tracking-[0.4em] uppercase font-bold">// PERFIL DEL SISTEMA</h3>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white font-display uppercase">Sobre Mí</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="relative group grayscale max-w-sm mx-auto lg:max-w-none w-full">
            <div className="absolute -top-2 -left-2 w-8 h-8 border-t border-l border-white/40"></div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b border-r border-white/40"></div>

            <div className="relative aspect-[3/4] overflow-hidden border border-border bg-surface">
              <img
                src="/IMG/IMG DENNY.jpeg"
                alt="Denny Sanchez SOC"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
              />
              <div className="scanline"></div>
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                <span className="text-[9px] font-mono text-accent uppercase font-bold tracking-[0.2em]">Analista Verificado</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto lg:max-w-none w-full">
            <div className="p-4 md:p-6 bg-surface border border-border text-center">
              <p className="text-2xl md:text-3xl font-bold text-white font-display uppercase">3+</p>
              <p className="text-[8px] md:text-[9px] text-muted font-mono uppercase tracking-widest mt-1">Años de Trayectoria</p>
            </div>
            <div className="p-4 md:p-6 bg-surface border border-border text-center">
              <p className="text-2xl md:text-3xl font-bold text-white font-display uppercase">12</p>
              <p className="text-[8px] md:text-[9px] text-muted font-mono uppercase tracking-widest mt-1">Certificaciones</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-1 lg:col-span-7 flex flex-col justify-center">
          <div className="bg-surface p-6 md:p-8 border border-border relative">
            <div className="flex flex-col gap-6 relative z-10">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white font-display uppercase tracking-tight">Especialista SOC</h2>
                <p className="text-muted font-mono text-[10px] tracking-[0.2em] mt-1 uppercase font-bold">// Ciberseguridad Defensiva</p>
              </div>

              <p className="text-gray-400 text-base md:text-lg leading-relaxed font-light">
                Analista de Seguridad Informática con formación sólida en defensa de infraestructuras críticas, redes y hacking ético. Especializado en la detección temprana de amenazas, análisis de tráfico de red y respuesta ante incidentes para mitigar riesgos en entornos corporativos.
              </p>

              <div className="space-y-4 pt-4">
                <h4 className="text-[10px] font-bold text-muted uppercase tracking-[0.3em] font-mono">Áreas de Dominio</h4>
                <div className="flex flex-wrap gap-2">
                  {["Análisis de Logs", "Seguridad Cloud", "Hacking Ético", "Redes Seguras"].map((item) => (
                    <span key={item} className="px-3 py-1.5 border border-border text-[10px] font-bold uppercase text-white hover:bg-white hover:text-black transition-all cursor-default">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/cv"
                  className="flex-1 bg-white text-black h-12 text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition-all flex items-center justify-center"
                >
                  Descargar CV
                </Link>
                <Link to="/certifications" className="flex-1 border border-border hover:bg-white/5 h-12 text-xs font-bold uppercase tracking-widest text-white flex items-center justify-center gap-2">
                  Credenciales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
