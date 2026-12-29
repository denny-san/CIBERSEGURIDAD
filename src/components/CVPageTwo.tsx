import React from 'react';
import { Globe, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import {
  ACCENT_THEMES,
  CVData,
  formatPortfolioLabel,
  normalizePortfolioHref,
} from '../data/cvData';
import { PixelBolt, PixelCursor, PixelFolder, PixelPushpin, PixelStar } from './PixelIcons';

interface CVPageTwoProps {
  data: CVData;
  eyebrow?: string;
  sectionHeading?: string;
  pageNumber?: number;
  totalPages?: number;
}

export const CVPageTwo: React.FC<CVPageTwoProps> = ({
  data,
  eyebrow = 'Portafolio & Trayectoria',
  sectionHeading = 'PROYECTOS DESTACADOS',
  pageNumber = 2,
  totalPages = 3,
}) => {
  const theme = ACCENT_THEMES[data.accentTheme];

  return (
    <article
      className="cv-sheet bg-[#d8d8d6] px-[38px] pt-[42px] pb-[34px] flex flex-col select-text"
      aria-label={`Proyectos Destacados y Perfil de ${data.firstName} ${data.lastName} — Página ${pageNumber}`}
    >
      <div className="relative h-[1047px] bg-white rounded-[26px] border-[1.75px] border-[#18191b] flex flex-col justify-between p-[34px] pt-[28px] pb-[22px] overflow-visible">
        <PixelPushpin className="absolute -top-[26px] -right-[14px] w-[58px] h-[58px] z-20 pointer-events-none" />

        <div>
          {/* Page 2 Header */}
          <header className="flex items-end justify-between gap-[16px] pb-[14px] border-b-[1.75px] border-[#18191b]">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525b]">
                {eyebrow}
              </p>
              <h2 className="font-display text-[30px] font-extrabold uppercase tracking-[-0.02em] text-[#18191b] leading-none mt-[3px]">
                {data.firstName} {data.lastName}
              </h2>
            </div>

            <div
              className="rounded-full bg-[#1e2022] px-[16px] py-[7px] shrink-0"
              style={{ color: theme.bannerText }}
            >
              <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.05em]">
                Página {pageNumber} de {totalPages}
              </span>
            </div>
          </header>

          {/* Proyectos Destacados */}
          <section className="mt-[22px]">
            <div className="flex items-center gap-[10px]">
              <PixelBolt
                className="w-[26px] h-[30px] shrink-0"
                accent={theme.accent}
                accentSoft={theme.accentSoft}
              />
              <h3 className="font-display text-[19px] font-extrabold uppercase tracking-[0.01em] text-[#18191b] leading-none">
                {sectionHeading}
              </h3>
            </div>

            <div className="mt-[14px] grid grid-cols-1 gap-[12px]">
              {data.projects.map((project, index) => (
                <div
                  key={project.id}
                  className="rounded-[18px] border-[1.6px] border-[#18191b] px-[18px] py-[13px] bg-white flex items-start gap-[14px]"
                >
                  <div
                    className="w-[34px] h-[34px] rounded-full border-[1.5px] border-[#18191b] shrink-0 flex items-center justify-center font-mono text-[12px] font-bold"
                    style={{ backgroundColor: theme.accent, color: theme.inkOnAccent }}
                  >
                    0{index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-[10px]">
                      <h4 className="font-display text-[15px] font-bold text-[#18191b] leading-snug">
                        {project.title}
                      </h4>
                      {project.highlight && (
                        <span className="font-mono text-[10px] text-[#52525b] shrink-0">
                          {project.highlight}
                        </span>
                      )}
                    </div>
                    <p className="font-mono text-[10px] text-[#3f3f46] mt-[1px]">
                      {project.category}
                    </p>
                    <p className="mt-[5px] text-[12.2px] leading-[1.48] text-[#27272a]">
                      {project.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Fortalezas & Idiomas */}
          <section className="mt-[20px] grid grid-cols-12 gap-[14px]">
            <div className="col-span-7 rounded-[18px] border-[1.6px] border-[#18191b] p-[18px] bg-[#f8f8f6] relative">
              <div className="flex items-center gap-[8px] mb-[10px]">
                <PixelFolder
                  className="w-[26px] h-[22px]"
                  accent={theme.accent}
                  accentSoft={theme.accentSoft}
                />
                <h3 className="font-display text-[15px] font-extrabold uppercase tracking-[0.02em] text-[#18191b]">
                  FORTALEZAS
                </h3>
              </div>
              <div className="flex flex-wrap gap-[7px]">
                {data.strengths.map((str, idx) => (
                  <span
                    key={`${str}-${idx}`}
                    className="inline-block rounded-full border-[1.5px] border-[#18191b] px-[11px] py-[3.5px] text-[11px] font-bold"
                    style={{
                      backgroundColor: theme.accent,
                      color: theme.inkOnAccent,
                    }}
                  >
                    {str}
                  </span>
                ))}
              </div>
              <PixelCursor className="absolute -bottom-[18px] -right-[10px] w-[40px] h-[50px] pointer-events-none" />
            </div>

            <div className="col-span-5 rounded-[18px] bg-[#1e2022] p-[18px] text-white flex flex-col justify-center">
              <div className="flex items-center gap-[8px] mb-[8px]">
                <PixelStar
                  className="w-[22px] h-[22px]"
                  accent={theme.accent}
                  accentSoft={theme.accentSoft}
                />
                <h3
                  className="font-display text-[14px] font-extrabold uppercase tracking-[0.03em]"
                  style={{ color: theme.bannerText }}
                >
                  IDIOMAS
                </h3>
              </div>
              <ul className="space-y-[7px]">
                {data.languages.map((lang, idx) => (
                  <li
                    key={`${lang.name}-${idx}`}
                    className="flex items-baseline justify-between text-[13px] border-b border-white/10 pb-[5px] last:border-b-0 last:pb-0"
                  >
                    <span className="font-bold">{lang.name}</span>
                    <span className="font-mono text-[11px] text-zinc-300">
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Direct Contact Card */}
          <section className="mt-[20px] rounded-[18px] border-[1.6px] border-[#18191b] px-[18px] py-[14px] bg-white grid grid-cols-2 gap-x-[18px] gap-y-[9px] text-[11.8px] text-[#27272a]">
            <div className="flex items-center gap-[8px]">
              <Mail className="w-[14px] h-[14px] text-[#18191b] shrink-0" />
              <span className="font-medium truncate">{data.email}</span>
            </div>
            <div className="flex items-center gap-[8px]">
              <Phone className="w-[14px] h-[14px] text-[#18191b] shrink-0" />
              <span className="font-medium tabular-nums">{data.phone}</span>
            </div>
            <div className="flex items-center gap-[8px]">
              <MapPin className="w-[14px] h-[14px] text-[#18191b] shrink-0" />
              <span className="font-medium">{data.location}</span>
            </div>
            <div className="flex items-center gap-[8px]">
              <Instagram className="w-[14px] h-[14px] text-[#18191b] shrink-0" />
              <span className="font-medium">{data.instagram}</span>
            </div>
            <div className="col-span-2 flex items-center gap-[8px] pt-[6px] border-t border-zinc-200">
              <Globe className="w-[14px] h-[14px] text-[#18191b] shrink-0" />
              <a
                href={normalizePortfolioHref(data.portfolioUrl)}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#18191b] hover:underline"
              >
                Portafolio y enlaces: {formatPortfolioLabel(data.portfolioUrl)}
              </a>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-[14px] pt-[10px] border-t border-zinc-200 flex items-center justify-between text-[10.5px] text-[#52525b]">
          <span>
            {data.firstName} {data.lastName} · {data.roleTitle}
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
