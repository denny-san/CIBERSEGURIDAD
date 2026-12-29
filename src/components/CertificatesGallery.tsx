import React, { useEffect, useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { CertificateItem } from '../data/cvData';

interface CertificatesGalleryProps {
  certificates: CertificateItem[];
  subtitle: string;
  onSelect: (cert: CertificateItem) => void;
}

export const CertificatesGallery: React.FC<CertificatesGalleryProps> = ({
  certificates,
  subtitle,
  onSelect,
}) => {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(certificates.map((c) => c.category)));
    return ['Todos', ...unique];
  }, [certificates]);

  const [filter, setFilter] = useState<string>('Todos');

  useEffect(() => {
    setFilter('Todos');
  }, [certificates]);

  const filtered =
    filter === 'Todos'
      ? certificates
      : certificates.filter((c) => c.category === filter);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-zinc-300">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#18191b] text-balance">
            Certificaciones oficiales
          </h1>
          <p className="mt-2 text-sm sm:text-base text-zinc-600 max-w-2xl">
            {subtitle} Haz clic en cualquier certificado para ampliarlo.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-zinc-200/80 rounded-lg overflow-x-auto max-w-full">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === category
                  ? 'bg-white text-[#18191b] shadow-sm'
                  : 'text-zinc-600 hover:text-[#18191b]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((cert) => {
          const isLight = cert.surface === 'light';
          return (
            <button
              key={cert.id}
              type="button"
              onClick={() => onSelect(cert)}
              className="group text-left bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:border-[#18191b] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18191b]"
            >
              <div
                className={`relative aspect-[16/11] overflow-hidden border-b border-zinc-200 flex items-center justify-center p-2 ${
                  isLight ? 'bg-white' : 'bg-[#071326]'
                }`}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-200"
                />
                <span className="absolute right-3 bottom-3 w-9 h-9 rounded-full bg-black/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>

              <div className="p-5">
                <h2 className="font-display text-base font-bold text-[#18191b] leading-snug">
                  {cert.title}
                </h2>
                <p className="mt-2 font-mono text-xs text-zinc-600 tabular-nums">
                  {cert.issuer} · {cert.date}
                </p>
                <p className="mt-1 font-mono text-[11px] text-zinc-500 tabular-nums">
                  {cert.category}
                  {cert.duration ? ` · Duración: ${cert.duration}` : ''}
                  {cert.expiry ? ` · Vigente hasta ${cert.expiry}` : ''}
                  {cert.certificateId ? ` · ID ${cert.certificateId}` : ''}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
