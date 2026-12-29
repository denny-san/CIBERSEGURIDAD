import React from 'react';
import {
  ACCENT_THEMES,
  CertificateItem,
  CVData,
  formatPortfolioLabel,
  normalizePortfolioHref,
} from '../data/cvData';
import { PixelBadge, PixelPushpin } from './PixelIcons';

interface CVCertificatesPageProps {
  data: CVData;
  certificates: CertificateItem[];
  subtitle?: string;
  pageNumber?: number;
  totalPages?: number;
  onOpenCertificate?: (cert: CertificateItem) => void;
}

export const CVCertificatesPage: React.FC<CVCertificatesPageProps> = ({
  data,
  certificates,
  subtitle = 'Credenciales Verificadas',
  pageNumber = 3,
  totalPages = 3,
  onOpenCertificate,
}) => {
  const theme = ACCENT_THEMES[data.accentTheme];

  return (
    <article
      className="cv-sheet bg-[#d8d8d6] px-[38px] pt-[42px] pb-[34px] flex flex-col select-text"
      aria-label={`Certificaciones Oficiales de ${data.firstName} ${data.lastName} — Página ${pageNumber}`}
    >
      <div className="relative h-[1047px] bg-white rounded-[26px] border-[1.75px] border-[#18191b] flex flex-col justify-between p-[28px] pt-[24px] pb-[20px] overflow-visible">
        <PixelPushpin className="absolute -top-[26px] -right-[14px] w-[58px] h-[58px] z-20 pointer-events-none" />

        <div className="flex flex-col flex-1 min-h-0">
          {/* Header */}
          <header className="flex items-end justify-between gap-[16px] pb-[12px] border-b-[1.5px] border-[#18191b] shrink-0">
            <div className="flex items-center gap-[10px]">
              <PixelBadge
                className="w-[34px] h-[38px] shrink-0"
                accent={theme.accent}
                accentSoft={theme.accentSoft}
              />
              <div>
                <p className="font-mono text-[9.8px] uppercase tracking-[0.08em] text-[#52525b]">
                  {data.firstName} {data.lastName} · {subtitle}
                </p>
                <h2 className="font-display text-[25px] font-extrabold uppercase tracking-[-0.02em] text-[#18191b] leading-none mt-[2px]">
                  CERTIFICACIONES OFICIALES
                </h2>
              </div>
            </div>

            <div
              className="rounded-full bg-[#1e2022] px-[14px] py-[6px] shrink-0"
              style={{ color: theme.bannerText }}
            >
              <span className="font-display text-[10.5px] font-extrabold uppercase tracking-[0.05em]">
                Página {pageNumber} de {totalPages}
              </span>
            </div>
          </header>

          {/* 2 x 3 Large Certificate Grid */}
          <div className="mt-[14px] flex-1 min-h-0 grid grid-cols-2 grid-rows-3 gap-[14px]">
            {certificates.map((cert) => {
              const isLightCert = cert.surface === 'light';
              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => onOpenCertificate?.(cert)}
                  className="group text-left rounded-[14px] border-[1.5px] border-[#18191b] overflow-hidden bg-white flex flex-col min-h-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18191b]"
                >
                  <div
                    className={`flex-1 min-h-0 w-full flex items-center justify-center p-[4px] border-b-[1.5px] border-[#18191b] ${
                      isLightCert ? 'bg-white' : 'bg-[#071326]'
                    }`}
                  >
                    <img
                      src={cert.image}
                      alt={`Certificado: ${cert.title}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  </div>
                  <div className="px-[10px] py-[8px] shrink-0 bg-white">
                    <h3 className="font-display text-[11.5px] font-bold text-[#18191b] leading-tight truncate">
                      {cert.title}
                    </h3>
                    <p className="mt-[2px] font-mono text-[9.5px] text-[#52525b] tabular-nums leading-tight truncate">
                      {cert.issuer} · {cert.date}
                      {cert.duration ? ` · ${cert.duration}` : ''}
                      {cert.expiry ? ` · Vig. ${cert.expiry}` : ''}
                      {cert.certificateId ? ` · ID ${cert.certificateId}` : ''}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-[12px] pt-[8px] border-t border-zinc-200 flex items-center justify-between text-[10px] text-[#52525b] shrink-0">
          <span>
            {data.email} · {data.phone} · {data.location}
          </span>
          <a
            href={normalizePortfolioHref(data.portfolioUrl)}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[#18191b] hover:underline"
          >
            {formatPortfolioLabel(data.portfolioUrl)}
          </a>
        </footer>
      </div>
    </article>
  );
};
