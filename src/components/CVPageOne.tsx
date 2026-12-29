import React from 'react';
import { Mail, MapPin, Phone, Globe, Instagram } from 'lucide-react';
import {
  ACCENT_THEMES,
  CVData,
  formatPortfolioLabel,
  normalizePortfolioHref,
} from '../data/cvData';
import {
  PixelClipboardSearch,
  PixelCursor,
  PixelFolder,
  PixelPushpin,
  PixelStar,
} from './PixelIcons';

interface CVPageOneProps {
  data: CVData;
}

const PHOTO_FILTER_CLASSES: Record<CVData['photoFilter'], string> = {
  original: 'contrast-[1.03] saturate-[1.02]',
  bw: 'grayscale contrast-[1.12] brightness-[1.02]',
  muted: 'saturate-[0.65] contrast-[1.08]',
};

export const CVPageOne: React.FC<CVPageOneProps> = ({ data }) => {
  const theme = ACCENT_THEMES[data.accentTheme];

  return (
    <article
      className="cv-sheet bg-[#d8d8d6] px-[38px] pt-[42px] pb-[34px] flex flex-col select-text"
      aria-label={`Currículum Vitae de ${data.firstName} ${data.lastName} — Página 1`}
    >
      {/* Main rounded white sheet */}
      <div className="relative h-[1047px] bg-white rounded-[26px] border-[1.75px] border-[#18191b] flex overflow-visible">
        {/* Top-right retro pixel pushpin */}
        <PixelPushpin className="absolute -top-[26px] -right-[14px] w-[58px] h-[58px] z-20 pointer-events-none" />

        {/* Left Column */}
        <div className="w-[304px] shrink-0 flex flex-col pb-[26px] relative z-10 min-h-0">
          {/* Tilted Portrait Frame */}
          <div className="relative -mt-[22px] -ml-[20px] w-[300px] h-[346px] shrink-0 -rotate-[2.6deg] rounded-[20px] bg-white p-[5px] shadow-[0_14px_26px_rgba(0,0,0,0.22)]">
            <div className="w-full h-full rounded-[15px] overflow-hidden bg-[#2c2e33] relative">
              <img
                src={data.photoUrl}
                alt={`Retrato profesional de ${data.firstName} ${data.lastName}`}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover object-top ${PHOTO_FILTER_CLASSES[data.photoFilter]}`}
              />
            </div>
          </div>

          {/* 3 Dark Pill Contact Bars */}
          <div className="mt-[22px] pl-[16px] pr-[6px] flex flex-col gap-[10px] shrink-0">
            <a
              href={`mailto:${data.email}`}
              className="flex items-center gap-[10px] bg-[#1e2022] rounded-full px-[6px] py-[5px] pr-[14px] min-h-[44px] shadow-[0_5px_12px_rgba(0,0,0,0.18)]"
            >
              <span
                className="w-[32px] h-[32px] rounded-full shrink-0 flex items-center justify-center"
                style={{ backgroundColor: theme.accent, color: theme.inkOnAccent }}
              >
                <Mail className="w-[16px] h-[16px]" strokeWidth={2.4} />
              </span>
              <span className="text-[11.2px] font-medium text-white leading-tight break-all">
                {data.email}
              </span>
            </a>

            <div className="flex items-center gap-[10px] bg-[#1e2022] rounded-full px-[6px] py-[5px] pr-[14px] min-h-[44px] shadow-[0_5px_12px_rgba(0,0,0,0.18)]">
              <span
                className="w-[32px] h-[32px] rounded-full shrink-0 flex items-center justify-center"
                style={{ backgroundColor: theme.accent, color: theme.inkOnAccent }}
              >
                <MapPin className="w-[16px] h-[16px]" strokeWidth={2.4} />
              </span>
              <span className="text-[11.8px] font-medium text-white leading-tight">
                {data.location}
              </span>
            </div>

            <a
              href={`tel:${data.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-[10px] bg-[#1e2022] rounded-full px-[6px] py-[5px] pr-[14px] min-h-[44px] shadow-[0_5px_12px_rgba(0,0,0,0.18)]"
            >
              <span
                className="w-[32px] h-[32px] rounded-full shrink-0 flex items-center justify-center"
                style={{ backgroundColor: theme.accent, color: theme.inkOnAccent }}
              >
                <Phone className="w-[15px] h-[15px]" strokeWidth={2.4} />
              </span>
              <span className="text-[12.2px] font-medium text-white leading-tight tabular-nums">
                {data.phone}
              </span>
            </a>
          </div>

          {/* Bordered Profile & Programs Card */}
          <div className="mt-[18px] ml-[16px] mr-[6px] flex-1 min-h-0 rounded-[24px] border-[1.75px] border-[#18191b] bg-white px-[18px] pt-[16px] pb-[18px] relative flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-[10px]">
                <h2 className="font-display text-[18px] font-extrabold tracking-[0.01em] text-[#18191b] uppercase leading-none">
                  PERFIL
                </h2>
                <PixelFolder
                  className="w-[34px] h-[28px] -mt-[3px]"
                  accent={theme.accent}
                  accentSoft={theme.accentSoft}
                />
              </div>

              <p className="mt-[9px] text-[11.8px] leading-[1.5] text-[#27272a]">
                {data.profileText}
              </p>

              {/* Compact verified social links */}
              <div className="mt-[11px] pt-[9px] border-t border-zinc-200 flex flex-col gap-[4px] text-[10.8px] text-[#3f3f46]">
                {data.instagram && (
                  <div className="flex items-center gap-[6px]">
                    <Instagram className="w-[11.5px] h-[11.5px] shrink-0 text-[#18191b]" />
                    <span className="font-medium">{data.instagram}</span>
                  </div>
                )}
                {data.portfolioUrl && (
                  <a
                    href={normalizePortfolioHref(data.portfolioUrl)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-[6px] hover:underline"
                  >
                    <Globe className="w-[11.5px] h-[11.5px] shrink-0 text-[#18191b]" />
                    <span className="font-medium truncate">
                      {formatPortfolioLabel(data.portfolioUrl)}
                    </span>
                  </a>
                )}
              </div>
            </div>

            <div className="mt-[12px]">
              <h3 className="font-display text-[15px] font-extrabold tracking-[0.01em] text-[#18191b] uppercase mb-[9px]">
                PROGRAMAS
              </h3>

              <div className="flex flex-wrap gap-[6px] pr-[24px]">
                {data.programs.map((program, idx) => (
                  <span
                    key={`${program}-${idx}`}
                    className="inline-block rounded-full border-[1.5px] border-[#18191b] px-[11px] py-[3.5px] text-[10.8px] font-bold leading-snug"
                    style={{
                      backgroundColor: theme.accent,
                      color: theme.inkOnAccent,
                    }}
                  >
                    {program}
                  </span>
                ))}
              </div>
            </div>

            {/* Pixel-art arrow cursor overlapping bottom-right corner safely inside sheet */}
            <PixelCursor className="absolute -bottom-[20px] -right-[14px] w-[50px] h-[62px] z-20 pointer-events-none" />
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 pt-[42px] pl-[26px] pr-[34px] pb-[24px] flex flex-col min-h-0">
          {/* Giant Stacked Name */}
          <h1 className="font-display text-[52px] font-extrabold uppercase leading-[0.94] tracking-[-0.025em] text-[#1d1e20]">
            <span className="block">{data.firstName}</span>
            <span className="block">{data.lastName}</span>
          </h1>

          {/* Dark Capsule Role Banner */}
          <div className="mt-[14px] bg-[#1e2022] rounded-full px-[18px] py-[10px] shadow-[0_6px_14px_rgba(0,0,0,0.16)] flex items-center justify-center">
            <span
              className="font-display text-[11.5px] font-extrabold uppercase tracking-[0.045em] text-center leading-tight"
              style={{ color: theme.bannerText }}
            >
              {data.roleTitle}
            </span>
          </div>

          {/* Intro Summary */}
          <p className="mt-[14px] text-[12px] leading-[1.5] text-[#27272a]">
            {data.introSummary}
          </p>

          {/* HABILIDADES */}
          <section className="mt-[20px]">
            <div className="flex items-center gap-[9px]">
              <PixelStar
                className="w-[32px] h-[32px] shrink-0"
                accent={theme.accent}
                accentSoft={theme.accentSoft}
              />
              <h2 className="font-display text-[18.5px] font-extrabold uppercase tracking-[0.01em] text-[#18191b] leading-none">
                HABILIDADES
              </h2>
            </div>

            <ul className="mt-[10px] space-y-[6px] pl-[4px]">
              {data.skills.map((skill) => (
                <li
                  key={skill.id}
                  className="flex items-baseline justify-between gap-[10px] text-[12px] leading-[1.38] text-[#27272a]"
                >
                  <span className="flex items-baseline gap-[8px]">
                    <span
                      className="inline-block w-[4.5px] h-[4.5px] rounded-full bg-[#18191b] shrink-0 translate-y-[-2px]"
                      aria-hidden="true"
                    />
                    <span>{skill.name}</span>
                  </span>
                  {typeof skill.level === 'number' && (
                    <span className="font-mono text-[10.5px] font-medium text-[#52525b] tabular-nums shrink-0">
                      {skill.level}%
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* EDUCACIÓN */}
          <section className="mt-[20px]">
            <div className="flex items-center gap-[8px]">
              <PixelClipboardSearch
                className="w-[36px] h-[40px] shrink-0 -ml-[2px]"
                accent={theme.accent}
                accentSoft={theme.accentSoft}
              />
              <h2 className="font-display text-[18.5px] font-extrabold uppercase tracking-[0.01em] text-[#18191b] leading-none">
                EDUCACIÓN
              </h2>
            </div>

            <div className="mt-[8px] space-y-[10px] pl-[2px]">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-display text-[13.5px] font-bold text-[#18191b] leading-snug">
                    {edu.institution}
                  </h3>
                  <p className="text-[12px] text-[#27272a] leading-snug">
                    {edu.degree}
                  </p>
                  <p className="font-mono text-[10.5px] text-[#52525b] mt-[1px] tabular-nums">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* EXPERIENCIA LABORAL */}
          <section className="mt-[20px]">
            <h2 className="font-display text-[18.5px] font-extrabold uppercase tracking-[0.01em] text-[#18191b] leading-none">
              EXPERIENCIA LABORAL
            </h2>

            <div className="mt-[10px] space-y-[12px]">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between gap-[8px]">
                    <h3 className="font-display text-[13px] font-bold text-[#18191b] leading-snug">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-[10.2px] font-medium text-[#52525b] tabular-nums whitespace-nowrap shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[11.4px] font-semibold text-[#3f3f46] leading-snug">
                    {exp.company}
                  </p>
                  <p className="mt-[2.5px] text-[11.5px] leading-[1.42] text-[#27272a]">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
};
