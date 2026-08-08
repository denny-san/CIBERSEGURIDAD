
import React from 'react';

const Contact: React.FC = () => {
  const contacts = [
    { title: "Enlace de Correo", value: "dennyanalisis@gmail.com", icon: "mail", label: "Encriptado" },
    { title: "Canal de Voz", value: "829-978-2579", icon: "call", label: "Línea Segura" },
    { title: "Portfolio Digital", value: "bento.me/dennybluesec", icon: "captive_portal", label: "Vínculo Externo" },
    { title: "LinkedIn", value: "linkedin.com/in/denny-sanchez-6910b537b/", icon: "share", label: "Red Profesional" },
    { title: "Ubicación Base", value: "República Dominicana", icon: "location_on", label: "Coordenadas" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-10 md:py-20">
      <div className="flex flex-col gap-4 mb-10 md:mb-16 border-b border-border pb-8 md:pb-10">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 bg-accent animate-pulse"></span>
          <span className="text-accent text-[8px] md:text-[10px] font-mono tracking-widest uppercase font-bold">Enlace Activo</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold font-display uppercase tracking-tighter text-white">Establecer Conexión</h1>
      </div>

      <div className="flex flex-col gap-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {contacts.map((c, idx) => (
            <div key={idx} className="group border border-border bg-surface p-5 transition-all hover:border-white sm:p-8 md:p-10">
              <div className="flex justify-between items-center mb-8">
                <span className="material-symbols-outlined text-white text-3xl opacity-40 group-hover:opacity-100 transition-opacity">{c.icon}</span>
                <span className="text-[9px] font-mono font-bold text-muted uppercase tracking-[0.2em]">{c.label}</span>
              </div>
              <h3 className="text-white text-lg font-bold font-display uppercase tracking-widest mb-2">{c.title}</h3>
              <p className="text-gray-400 text-sm font-mono break-all">{c.value}</p>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="flex justify-between items-end border-b border-border pb-4">
            <h4 className="text-[10px] font-mono font-bold text-muted uppercase tracking-[0.4em]">Geolocalización de Base</h4>
            <span className="text-[9px] font-mono text-accent font-bold">SINCRO: OK</span>
          </div>
          <div className="relative h-64 w-full overflow-hidden border border-border bg-surface grayscale sm:h-80 md:h-96">
            <div
              className="absolute inset-0 opacity-20 bg-center bg-cover"
              style={{ backgroundImage: 'url("https://picsum.photos/id/100/1200/800")' }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
              <div className="w-12 h-12 border border-white/40 flex items-center justify-center animate-spin-slow">
                <div className="w-2 h-2 bg-white"></div>
              </div>
              <div className="bg-black/90 px-4 py-2 border border-border">
                <span className="text-white text-[10px] font-mono font-bold uppercase tracking-[0.3em]">Sector: Santo Domingo</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-8">
          <button className="border border-white px-8 py-5 text-center text-xs font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-white hover:text-black sm:px-16 sm:tracking-[0.3em]">
            Iniciar Comunicación
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
