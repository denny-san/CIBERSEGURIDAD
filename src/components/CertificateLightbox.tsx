import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CertificateItem } from '../data/cvData';

interface CertificateLightboxProps {
  certificates: CertificateItem[];
  activeCertificate: CertificateItem | null;
  onClose: () => void;
  onSelect: (cert: CertificateItem) => void;
}

export const CertificateLightbox: React.FC<CertificateLightboxProps> = ({
  certificates,
  activeCertificate,
  onClose,
  onSelect,
}) => {
  useEffect(() => {
    if (!activeCertificate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      const idx = certificates.findIndex((c) => c.id === activeCertificate.id);
      if (event.key === 'ArrowRight') {
        onSelect(certificates[(idx + 1) % certificates.length]);
      } else if (event.key === 'ArrowLeft') {
        onSelect(certificates[(idx - 1 + certificates.length) % certificates.length]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCertificate, certificates, onClose, onSelect]);

  if (!activeCertificate) return null;

  const currentIndex = certificates.findIndex((c) => c.id === activeCertificate.id);
  const goPrev = () =>
    onSelect(certificates[(currentIndex - 1 + certificates.length) % certificates.length]);
  const goNext = () =>
    onSelect(certificates[(currentIndex + 1) % certificates.length]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-8 print-hide"
      role="dialog"
      aria-modal="true"
      aria-label={activeCertificate.title}
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-[#18191b] rounded-2xl overflow-hidden shadow-2xl border border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
          <div className="min-w-0">
            <h3 className="font-display text-base sm:text-lg font-bold text-white truncate">
              {activeCertificate.title}
            </h3>
            <p className="font-mono text-xs text-zinc-400 mt-0.5 tabular-nums">
              {activeCertificate.issuer} · {activeCertificate.date}
              {activeCertificate.expiry ? ` · Vigencia: ${activeCertificate.expiry}` : ''}
              {activeCertificate.duration ? ` · ${activeCertificate.duration}` : ''}
              {activeCertificate.certificateId
                ? ` · ID ${activeCertificate.certificateId}`
                : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista ampliada"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-[#0c0d0e] flex items-center justify-center p-4 sm:p-6">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Certificado anterior"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/65 hover:bg-black text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <img
            src={activeCertificate.image}
            alt={activeCertificate.title}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto object-contain rounded-lg"
          />

          <button
            type="button"
            onClick={goNext}
            aria-label="Siguiente certificado"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/65 hover:bg-black text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 bg-[#18191b] border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
          <span>
            Certificado {currentIndex + 1} de {certificates.length}
          </span>
          <span>Usa las flechas o ESC para cerrar</span>
        </div>
      </div>
    </div>
  );
};
