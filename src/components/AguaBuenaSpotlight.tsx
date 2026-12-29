import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Pause,
  Play,
} from 'lucide-react';
import { PortfolioBrand } from '../data/portfolioData';
import { TiltSurface } from './DynamicPrimitives';

interface SpotlightSlide {
  campaignId: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  itemCountLabel: string;
  hasReel?: boolean;
  reelItemId?: string;
}

const AGUA_BUENA_SLIDES: SpotlightSlide[] = [
  {
    campaignId: 'prevencion',
    title: 'Juntos por la prevención',
    subtitle: 'Octubre Rosa · AFP Siembra',
    description:
      'Serie editorial de concientización sobre la detección temprana del cáncer de mama con dirección de arte consistente en arcos azules.',
    image: '/assets/aistudio/01-portada_3b5242e7.jpg',
    itemCountLabel: '9 piezas',
  },
  {
    campaignId: 'familia',
    title: 'Somos una familia',
    subtitle: 'Cultura interna · #FamiliaAguaBuena',
    description:
      'Campaña humana destacando el esfuerzo diario, orgullo y cercanía de los colaboradores desde planta hasta entrega.',
    image: '/assets/aistudio/01-portada_8ebfcce5.jpg',
    itemCountLabel: '6 piezas',
  },
  {
    campaignId: 'wellness',
    title: 'Revital Wellness 2026',
    subtitle: '8 de noviembre · Azua de Compostela',
    description:
      'Cobertura visual del evento de salud e hidratación con diseño limpio, curvas dinámicas y presencia lifestyle del producto.',
    image: '/assets/aistudio/01-portada_42f225a9.jpg',
    itemCountLabel: '6 piezas',
  },
  {
    campaignId: 'constitucion',
    title: 'Día de la Constitución',
    subtitle: '6 de noviembre · Incluye Reel MP4',
    description:
      'Pieza patria conmemorativa acompañada del reel vertical «Dominicanos de corazón» editado para retención en Instagram Reels.',
    image: '/assets/aistudio/01-portada_32e4c444.jpg',
    itemCountLabel: '1 portada + 1 reel',
    hasReel: true,
    reelItemId: 'ab-const-reel',
  },
  {
    campaignId: 'reforestacion',
    title: 'Sembramos vida',
    subtitle: 'Responsabilidad social ambiental',
    description:
      'Mensaje de reforestación que conecta la protección de los árboles con el cuidado sostenible del agua.',
    image: '/assets/aistudio/01-sembramos-vida_c8b0ec65.jpg',
    itemCountLabel: '2 piezas',
  },
];

const AUTO_INTERVAL_MS = 4800;

interface AguaBuenaSpotlightProps {
  brand: PortfolioBrand;
  onOpenBrand: (brand: PortfolioBrand, initialItemId?: string | null) => void;
}

export const AguaBuenaSpotlight: React.FC<AguaBuenaSpotlightProps> = ({
  brand,
  onOpenBrand,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);

  const isRunning = autoPlay && !hovered;

  useEffect(() => {
    if (!isRunning) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % AGUA_BUENA_SLIDES.length);
    }, AUTO_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isRunning, activeIdx]);

  const current = AGUA_BUENA_SLIDES[activeIdx];
  const goPrev = () =>
    setActiveIdx((prev) => (prev - 1 + AGUA_BUENA_SLIDES.length) % AGUA_BUENA_SLIDES.length);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % AGUA_BUENA_SLIDES.length);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cv-card shadow-[8px_8px_0px_#18191b] overflow-hidden bg-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Full Uncropped Campaign Poster Frame */}
        <div className="lg:col-span-6 bg-[#f0f4f8] border-b-2 lg:border-b-0 lg:border-r-2 border-[#18191b] p-5 sm:p-7 flex flex-col items-center justify-center relative">
          <TiltSurface maxTiltDeg={4} className="w-full max-w-[440px] rounded-[22px]">
            <button
              type="button"
              onClick={() => onOpenBrand(brand)}
              className="block w-full aspect-square rounded-[22px] overflow-hidden border-2 border-[#18191b] shadow-[6px_6px_0px_#18191b] bg-white cursor-pointer group"
            >
              <img
                key={current.image}
                src={current.image}
                alt={`${brand.name} — ${current.title}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain anim-slide-swap bg-white group-hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
          </TiltSurface>

          {/* Floating Prev / Next controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Campaña anterior"
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-[#b8f75a] border-2 border-[#18191b] shadow-[2px_2px_0px_#18191b] flex items-center justify-center text-[#18191b] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Siguiente campaña"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-[#b8f75a] border-2 border-[#18191b] shadow-[2px_2px_0px_#18191b] flex items-center justify-center text-[#18191b] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Right: Campaign Copy + Auto Progress + 5-Campaign Thumbnail Switcher */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-xl border border-[#18191b] object-cover bg-zinc-100"
                />
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-700">
                    Caso destacado · 5 campañas
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-black text-[#18191b] leading-none">
                    {brand.name}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAutoPlay((v) => !v)}
                aria-label={autoPlay ? 'Pausar carrusel' : 'Reanudar carrusel'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f4f4f2] hover:bg-[#b8f75a] border border-[#18191b] text-xs font-bold text-[#18191b] transition-colors cursor-pointer"
              >
                {autoPlay ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                <span>{autoPlay ? 'Auto' : 'Pausado'}</span>
              </button>
            </div>

            <div className="pt-2 border-t border-zinc-200 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#18191b] bg-[#b8f75a] border border-[#18191b] px-2.5 py-0.5 rounded-full">
                  0{activeIdx + 1} / 0{AGUA_BUENA_SLIDES.length}
                </span>
                <span className="font-mono text-xs text-zinc-600">
                  {current.subtitle} · {current.itemCountLabel}
                </span>
              </div>

              <h4
                key={current.title}
                className="anim-word-swap font-display text-2xl sm:text-3xl font-extrabold text-[#18191b]"
              >
                {current.title}
              </h4>

              <p
                key={current.description}
                className="anim-word-swap text-sm sm:text-base text-zinc-700 leading-relaxed"
              >
                {current.description}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenBrand(brand)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#18191b] hover:bg-zinc-800 text-[#b8f75a] font-display text-sm font-extrabold border-2 border-[#18191b] shadow-[3px_3px_0px_#b8f75a] transition-all cursor-pointer"
              >
                <span>Ver las {brand.items.length} piezas</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              {current.hasReel && current.reelItemId && (
                <button
                  type="button"
                  onClick={() => onOpenBrand(brand, current.reelItemId)}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-[#b8f75a] hover:bg-[#ccf982] text-[#18191b] font-display text-sm font-extrabold border-2 border-[#18191b] transition-colors cursor-pointer"
                >
                  <Film className="w-4 h-4" />
                  <span>Ver reel ahora</span>
                </button>
              )}
            </div>
          </div>

          {/* 5-Campaign Thumbnail Switcher with animated progress bar */}
          <div className="space-y-3 pt-2">
            <div className="w-full h-1.5 rounded-full bg-zinc-200 overflow-hidden border border-[#18191b]/15">
              {isRunning ? (
                <div
                  key={`bar-${activeIdx}-${autoPlay}-${hovered}`}
                  className="h-full bg-[#18191b] anim-progress-fill"
                  style={{ '--fill-duration': `${AUTO_INTERVAL_MS}ms` } as React.CSSProperties}
                />
              ) : (
                <div
                  className="h-full bg-[#18191b] transition-all duration-300"
                  style={{
                    width: `${((activeIdx + 1) / AGUA_BUENA_SLIDES.length) * 100}%`,
                  }}
                />
              )}
            </div>

            <div className="grid grid-cols-5 gap-2.5">
              {AGUA_BUENA_SLIDES.map((slide, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={slide.campaignId}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={slide.title}
                    title={slide.title}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-white ${
                      selected
                        ? 'border-[#18191b] shadow-[3px_3px_0px_#b8f75a] scale-[1.04]'
                        : 'border-[#18191b]/25 opacity-70 hover:opacity-100 hover:border-[#18191b]'
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
