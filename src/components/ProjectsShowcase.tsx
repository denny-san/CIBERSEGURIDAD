import React from 'react';
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import {
  ACCENT_THEMES,
  CVData,
  formatPortfolioLabel,
  normalizePortfolioHref,
} from '../data/cvData';

interface ProjectsShowcaseProps {
  data: CVData;
  heading?: string;
  subtitle?: string;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({
  data,
  heading = 'Proyectos destacados y perfil',
  subtitle,
}) => {
  const theme = ACCENT_THEMES[data.accentTheme];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      <div className="pb-6 border-b border-zinc-300 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#18191b] text-balance">
            {heading}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-zinc-600 max-w-2xl">
            {subtitle ??
              `Resumen de campañas, gestión de redes, branding y diseño web documentadas en el currículum de ${data.firstName} ${data.lastName}.`}
          </p>
        </div>

        <a
          href={normalizePortfolioHref(data.portfolioUrl)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#18191b] text-white text-sm font-semibold hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
        >
          <span>{formatPortfolioLabel(data.portfolioUrl)}</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.projects.map((project, index) => (
          <article
            key={project.id}
            className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-xs text-zinc-500 tabular-nums">
                0{index + 1}. {project.category}
                {project.highlight ? ` · ${project.highlight}` : ''}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#18191b] leading-snug">
                {project.title}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-zinc-700">
                {project.summary}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Strengths, Languages & Contact Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-zinc-200 p-6">
          <h3 className="font-display text-lg font-bold text-[#18191b]">
            Fortalezas
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700">
            {data.strengths.join(' · ')}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200 p-6">
          <h3 className="font-display text-lg font-bold text-[#18191b]">
            Idiomas
          </h3>
          <ul className="mt-3 space-y-2">
            {data.languages.map((lang) => (
              <li
                key={lang.name}
                className="flex items-center justify-between text-sm text-zinc-700"
              >
                <span className="font-semibold text-[#18191b]">{lang.name}</span>
                <span className="font-mono text-xs text-zinc-500">{lang.level}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#1e2022] rounded-2xl p-6 text-white">
          <h3
            className="font-display text-lg font-bold"
            style={{ color: theme.bannerText }}
          >
            Contacto directo
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-zinc-200">
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 shrink-0 text-zinc-400" />
              <span className="truncate">{data.email}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 shrink-0 text-zinc-400" />
              <span className="tabular-nums">{data.phone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 shrink-0 text-zinc-400" />
              <span>{data.location}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Instagram className="w-4 h-4 shrink-0 text-zinc-400" />
              <span>{data.instagram}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
