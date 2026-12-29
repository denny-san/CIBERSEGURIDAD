import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
} from 'lucide-react';
import { PortfolioBrand } from '../data/portfolioData';
import { TiltSurface } from './DynamicPrimitives';

interface ProjectCardShowcaseProps {
  brand: PortfolioBrand;
  onOpenBrand: (brand: PortfolioBrand, initialItemId?: string | null) => void;
  className?: string;
}

export const ProjectCardShowcase: React.FC<ProjectCardShowcaseProps> = ({
  brand,
  onOpenBrand,
  className = '',
}) => {
  // Show real image items in card mini-carousel (filter out overview collage only if there are individual slides)
  const previewItems = useMemo(() => {
    const imgs = brand.items.filter((i) => i.kind === 'image' && i.aspect !== 'landscape');
    return imgs.length > 0 ? imgs : brand.items;
  }, [brand.items]);

  const [slideIdx, setSlideIdx] = useState(0);
  const current = previewItems[slideIdx % previewItems.length];
  const hasVideo = brand.items.some((item) => item.kind === 'video');

  // Show up to 4 quick-pick thumbnails underneath the main frame
  const quickThumbs = useMemo(() => previewItems.slice(0, 4), [previewItems]);

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev - 1 + previewItems.length) % previewItems.length);
  };

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev + 1) % previewItems.length);
  };

  return (
    <TiltSurface maxTiltDeg={3.5} showSheen={false} className={`h-full rounded-[24px] ${className}`}>
      <article className="group cv-card cv-card-shadow overflow-hidden h-full flex flex-col bg-white">
        {/* Main Uncropped Artwork Frame with in-card JS Carousel */}
        <div
          onClick={() => onOpenBrand(brand, current.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenBrand(brand, current.id);
            }
          }}
          className="relative aspect-[4/3.6] bg-[#f4f4f2] border-b-[1.75px] border-[#18191b] p-3 sm:p-4 flex items-center justify-center cursor-pointer overflow-hidden"
        >
          {/* Soft brand-colored ambient mat behind uncropped poster */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 45%, ${brand.accentHex}, transparent 72%)`,
            }}
          />

          <img
            key={current.src}
            src={current.src}
            alt={current.title}
            referrerPolicy="no-referrer"
            className="relative z-[1] w-full h-full object-contain rounded-xl drop-shadow-md anim-slide-swap group-hover:scale-[1.02] transition-transform duration-300"
          />

          {/* Top-right expand / video badges */}
          <div className="absolute right-3.5 top-3.5 z-10 flex items-center gap-2">
            {hasVideo && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#b8f75a] text-[#18191b] border border-[#18191b] text-[11px] font-extrabold">
                <Film className="w-3 h-3" />
                Reel
              </span>
            )}
            <span className="w-9 h-9 rounded-full bg-[#18191b]/90 text-white border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Interactive slide arrows */}
          {previewItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label={`Anterior pieza de ${brand.name}`}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-[#b8f75a] border border-[#18191b] shadow-sm text-[#18191b] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={`Siguiente pieza de ${brand.name}`}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-[#b8f75a] border border-[#18191b] shadow-sm text-[#18191b] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Slide counter pill */}
          <span className="absolute left-3.5 bottom-3 z-10 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#18191b]/88 text-white tabular-nums">
            {(slideIdx % previewItems.length) + 1} / {previewItems.length} · {current.title}
          </span>
        </div>

        {/* Clickable 4-Thumbnail Mini Strip showing breadth immediately */}
        <div className="px-4 pt-3.5 pb-1 grid grid-cols-4 gap-2 bg-white">
          {quickThumbs.map((thumb, idx) => {
            const active = current.id === thumb.id;
            return (
              <button
                key={thumb.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                title={thumb.title}
                className={`aspect-square rounded-lg overflow-hidden border-[1.5px] transition-all cursor-pointer bg-zinc-50 ${
                  active
                    ? 'border-[#18191b] shadow-[2px_2px_0px_#b8f75a]'
                    : 'border-zinc-300 opacity-70 hover:opacity-100 hover:border-[#18191b]'
                }`}
              >
                <img
                  src={thumb.src}
                  alt={thumb.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>

        {/* Card Copy & Footer */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={brand.logo}
                  alt={`Logo de ${brand.name}`}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl border border-[#18191b] object-cover shrink-0 bg-zinc-50"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#18191b] leading-tight truncate">
                    {brand.name}
                  </h3>
                  <p className="text-xs font-medium text-zinc-600 truncate">{brand.role}</p>
                </div>
              </div>

              <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#e8e8e6] border border-[#18191b]/25 text-[#18191b] whitespace-nowrap shrink-0 tabular-nums">
                {brand.items.length} piezas
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed line-clamp-2">
              {brand.summary}
            </p>
          </div>

          <div className="pt-3 border-t border-zinc-200 flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-600">
              {brand.categoryLabel} · {brand.year}
            </span>
            <button
              type="button"
              onClick={() => onOpenBrand(brand)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#18191b] hover:bg-[#b8f75a] text-white hover:text-[#18191b] border border-[#18191b] text-xs font-extrabold transition-colors cursor-pointer"
            >
              <span>Abrir galería</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </article>
    </TiltSurface>
  );
};
