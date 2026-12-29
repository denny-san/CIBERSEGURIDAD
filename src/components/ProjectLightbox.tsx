import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Film, Grid2X2, X } from 'lucide-react';
import { PortfolioBrand, PortfolioMediaItem } from '../data/portfolioData';

interface ProjectLightboxProps {
  brand: PortfolioBrand | null;
  initialItemId?: string | null;
  onClose: () => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  brand,
  initialItemId = null,
  onClose,
}) => {
  const [selectedCampaign, setSelectedCampaign] = useState<string>('todas');
  const [activeItemId, setActiveItemId] = useState<string | null>(initialItemId);
  const activeThumbRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeThumbRef.current) {
      activeThumbRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeItemId]);

  useEffect(() => {
    if (brand) {
      setSelectedCampaign('todas');
      setActiveItemId(initialItemId ?? null);
    }
  }, [brand, initialItemId]);

  const visibleItems = useMemo<PortfolioMediaItem[]>(() => {
    if (!brand) return [];
    if (!brand.campaigns || selectedCampaign === 'todas') return brand.items;
    return brand.items.filter((item) => item.campaignId === selectedCampaign);
  }, [brand, selectedCampaign]);

  const activeIndex = useMemo(() => {
    if (!activeItemId) return -1;
    return visibleItems.findIndex((i) => i.id === activeItemId);
  }, [activeItemId, visibleItems]);

  const activeItem = activeIndex >= 0 ? visibleItems[activeIndex] : null;

  useEffect(() => {
    if (!brand) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeItem) {
          setActiveItemId(null);
        } else {
          onClose();
        }
        return;
      }
      if (!activeItem || visibleItems.length <= 1) return;
      if (e.key === 'ArrowRight') {
        const next = visibleItems[(activeIndex + 1) % visibleItems.length];
        setActiveItemId(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          visibleItems[(activeIndex - 1 + visibleItems.length) % visibleItems.length];
        setActiveItemId(prev.id);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [brand, activeItem, activeIndex, visibleItems, onClose]);

  if (!brand) return null;

  const currentCampaignObj = brand.campaigns?.find((c) => c.id === selectedCampaign);

  const goPrev = () => {
    if (visibleItems.length <= 1) return;
    setActiveItemId(
      visibleItems[(activeIndex - 1 + visibleItems.length) % visibleItems.length].id
    );
  };

  const goNext = () => {
    if (visibleItems.length <= 1) return;
    setActiveItemId(visibleItems[(activeIndex + 1) % visibleItems.length].id);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#18191b]/88 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6 print-hide"
      role="dialog"
      aria-modal="true"
      aria-label={`Galería de ${brand.name}`}
      onClick={onClose}
    >
      <div
        className="anim-modal-in relative w-full max-w-6xl max-h-[92vh] bg-[#f4f4f2] border-2 border-[#18191b] rounded-[26px] shadow-[8px_8px_0px_#18191b] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-start sm:items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-white border-b-2 border-[#18191b] shrink-0">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src={brand.logo}
              alt={brand.name}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-xl border border-[#18191b] object-cover shrink-0 bg-zinc-100"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#18191b] truncate">
                  {brand.name}
                </h2>
                <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#b8f75a] text-[#18191b] border border-[#18191b] whitespace-nowrap">
                  {brand.items.length} piezas
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 truncate">
                {brand.role} · {brand.year}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeItem && (
              <>
                <a
                  href={activeItem.src}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#b8f75a] hover:bg-[#ccf982] border border-[#18191b] text-xs font-bold text-[#18191b] transition-colors"
                  title="Descargar esta pieza"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Descargar</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveItemId(null)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-zinc-100 border border-[#18191b] text-xs font-bold text-[#18191b] cursor-pointer transition-colors"
                >
                  <Grid2X2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Ver cuadrícula</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar proyecto"
              className="w-10 h-10 rounded-xl bg-[#18191b] hover:bg-zinc-800 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sub-campaign Tabs for Agua Buena */}
        {brand.campaigns && !activeItem && (
          <div className="px-5 sm:px-7 py-3 bg-[#e8e8e6] border-b border-zinc-300 flex flex-col gap-2 shrink-0">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {brand.campaigns.map((camp) => {
                const isActive = selectedCampaign === camp.id;
                const count =
                  camp.id === 'todas'
                    ? brand.items.length
                    : brand.items.filter((i) => i.campaignId === camp.id).length;
                return (
                  <button
                    key={camp.id}
                    type="button"
                    onClick={() => {
                      setSelectedCampaign(camp.id);
                      setActiveItemId(null);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#18191b] text-[#b8f75a] border-[#18191b]'
                        : 'bg-white text-[#18191b] border-[#18191b]/30 hover:border-[#18191b]'
                    }`}
                  >
                    {camp.label} ({count})
                  </button>
                );
              })}
            </div>
            {currentCampaignObj && (
              <p className="text-xs text-zinc-700">{currentCampaignObj.description}</p>
            )}
          </div>
        )}

        {/* Body: Either Single Focused Viewer or Masonry/Grid Overview */}
        {activeItem ? (
          <div className="flex-1 overflow-hidden flex flex-col bg-[#121315]">
            <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8 min-h-[340px] max-h-[68vh]">
              {visibleItems.length > 1 && (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Pieza anterior"
                  className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#b8f75a] hover:text-[#18191b] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              {activeItem.kind === 'video' ? (
                <video
                  key={activeItem.src}
                  src={activeItem.src}
                  poster={activeItem.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[54vh] max-w-full rounded-2xl border border-white/20 shadow-2xl bg-black anim-slide-swap"
                />
              ) : (
                <img
                  key={activeItem.src}
                  src={activeItem.src}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[54vh] max-w-full w-auto object-contain rounded-xl shadow-2xl anim-slide-swap"
                />
              )}

              {visibleItems.length > 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente pieza"
                  className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#b8f75a] hover:text-[#18191b] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Interactive Thumbnail Filmstrip */}
            {visibleItems.length > 1 && (
              <div className="px-4 sm:px-6 py-2.5 bg-[#0e0f11] border-t border-white/10 overflow-x-auto no-scrollbar shrink-0">
                <div className="flex items-center gap-2 w-max mx-auto">
                  {visibleItems.map((thumb) => {
                    const isSelected = thumb.id === activeItem.id;
                    return (
                      <button
                        key={thumb.id}
                        ref={isSelected ? activeThumbRef : null}
                        type="button"
                        onClick={() => setActiveItemId(thumb.id)}
                        aria-label={thumb.title}
                        title={thumb.title}
                        className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#b8f75a] scale-105 opacity-100'
                            : 'border-white/15 opacity-55 hover:opacity-100 hover:border-white/50'
                        }`}
                      >
                        {thumb.kind === 'video' ? (
                          <>
                            <img
                              src={thumb.poster || '/assets/aistudio/01-portada_32e4c444.jpg'}
                              alt={thumb.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute inset-0 bg-black/45 flex items-center justify-center text-[#b8f75a]">
                              <Film className="w-4 h-4" />
                            </span>
                          </>
                        ) : (
                          <img
                            src={thumb.src}
                            alt={thumb.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="px-5 sm:px-7 py-3.5 bg-[#18191b] border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
              <div className="min-w-0">
                <p className="font-display text-sm sm:text-base font-bold text-white truncate">
                  {activeItem.title}
                </p>
                <p className="text-xs text-zinc-400 truncate">{activeItem.caption}</p>
              </div>
              <p className="font-mono text-xs text-[#b8f75a] tabular-nums shrink-0">
                {activeIndex + 1} / {visibleItems.length} · Usa ← → o ESC
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            {/* Compact Brand Overview Strip */}
            <div className="bg-white border-[1.75px] border-[#18191b] rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <p className="text-sm text-zinc-700 leading-relaxed max-w-3xl">
                {brand.summary}
              </p>
              <div className="flex flex-wrap gap-2 shrink-0">
                {brand.deliverables.map((del) => (
                  <span
                    key={del}
                    className="font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-[#f4f4f2] border border-[#18191b]/20 text-[#18191b]"
                  >
                    {del}
                  </span>
                ))}
              </div>
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {visibleItems.map((item) => {
                const isVideo = item.kind === 'video';
                const isWide = item.aspect === 'landscape';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveItemId(item.id)}
                    className={`group text-left bg-white border-[1.75px] border-[#18191b] rounded-2xl overflow-hidden shadow-[3px_3px_0px_#18191b] hover:shadow-[5px_5px_0px_#18191b] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col ${
                      isWide ? 'col-span-2 sm:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-zinc-100 border-b border-[#18191b]/15 ${
                        isWide ? 'aspect-[21/9]' : 'aspect-square'
                      }`}
                    >
                      {isVideo ? (
                        <>
                          <img
                            src={item.poster || '/assets/aistudio/01-portada_32e4c444.jpg'}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-[#18191b]/40 flex items-center justify-center">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#b8f75a] text-[#18191b] border border-[#18191b] font-bold text-xs shadow-md">
                              <Film className="w-3.5 h-3.5" />
                              Reproducir reel
                            </span>
                          </div>
                        </>
                      ) : (
                        <img
                          src={item.src}
                          alt={item.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                    </div>

                    <div className="p-3">
                      <p className="font-display text-xs sm:text-sm font-bold text-[#18191b] truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-zinc-600 line-clamp-1 mt-0.5">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
