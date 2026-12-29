import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GalleryHorizontalEnd,
  Instagram,
  LayoutGrid,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Play,
} from 'lucide-react';
import {
  CertificateItem,
  CVData,
  MARKETING_CERTIFICATES,
} from '../data/cvData';
import {
  AGUA_BUENA_REEL,
  PORTFOLIO_BRANDS,
  PORTFOLIO_FILTERS,
  PortfolioBrand,
  PortfolioCategory,
  SERVICES_LIST,
  TOTAL_PIECES_COUNT,
} from '../data/portfolioData';
import {
  PixelBadge,
  PixelBolt,
  PixelCursor,
  PixelFolder,
  PixelPushpin,
  PixelStar,
} from './PixelIcons';
import {
  CountUpNumber,
  RotatingRoleText,
  ScrollProgressBar,
  TiltSurface,
} from './DynamicPrimitives';
import { AguaBuenaSpotlight } from './AguaBuenaSpotlight';
import { ProjectCardShowcase } from './ProjectCardShowcase';
import { useReveal } from '../hooks/useReveal';

interface MarketingPortfolioProps {
  cvData: CVData;
  onOpenBrand: (brand: PortfolioBrand, initialItemId?: string | null) => void;
  onOpenCertificate: (cert: CertificateItem) => void;
  onOpenCv: () => void;
  onDownloadPdf: () => void;
  exportingPdf: boolean;
}

const MARQUEE_WORDS = [
  'Marketing Digital',
  'Community Manager',
  'Dirección de Arte',
  'Meta & Google Ads',
  'Identidad Visual',
  'Reels Verticales',
  'Diseño Web Responsive',
  'Carruseles Editoriales',
];

const ROTATING_SPECIALTIES = [
  'Community Management',
  'Dirección de Arte',
  'Meta & Google Ads',
  'Contenido para Reels',
  'Diseño Web Responsive',
];

const RevealBlock: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className = '' }) => {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal-base ${visible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export const MarketingPortfolio: React.FC<MarketingPortfolioProps> = ({
  cvData,
  onOpenBrand,
  onOpenCertificate,
  onOpenCv,
  onDownloadPdf,
  exportingPdf,
}) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('todos');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'carousel'>('grid');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [heroParallax, setHeroParallax] = useState({ x: 0, y: 0 });
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const aguaBuenaBrand = PORTFOLIO_BRANDS[0];

  const showSpotlight =
    activeCategory === 'todos' || activeCategory === 'direccion-arte';

  const showcaseBrands = useMemo(() => {
    if (activeCategory === 'todos') {
      // Agua Buena renders in the full interactive Spotlight right above;
      // the remaining 4 brands sit in a balanced 2×2 showcase grid (or all 5 in carousel)
      return layoutMode === 'carousel' ? PORTFOLIO_BRANDS : PORTFOLIO_BRANDS.slice(1);
    }
    return PORTFOLIO_BRANDS.filter((b) => b.category === activeCategory);
  }, [activeCategory, layoutMode]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(cvData.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroParallax({ x: nx, y: ny });
  };

  const handleHeroPointerLeave = () => {
    setHeroParallax({ x: 0, y: 0 });
  };

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' });
  };

  const cleanPhoneHref = `https://wa.me/${cvData.phone.replace(/\D/g, '')}`;

  return (
    <div className="cv-paper-grid text-[#18191b] overflow-x-clip">
      <ScrollProgressBar />

      {/* 1. HERO SPLIT WITH JS PARALLAX & 3D TILT */}
      <section
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 pb-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Typography & CTA Card */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div
                className="anim-hero-up flex flex-wrap items-center gap-2.5"
                style={{ animationDelay: '0ms' }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#18191b] text-white font-mono text-[11px] sm:text-xs font-semibold tracking-wider uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#b8f75a]" />
                  {cvData.roleTitle}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700">
                  <MapPin className="w-3.5 h-3.5" />
                  {cvData.location}
                </span>
              </div>

              <h1
                className="anim-hero-up font-display font-black tracking-[-0.04em] leading-[0.92] text-[#18191b] text-[clamp(3.15rem,7.2vw,6rem)]"
                style={{ animationDelay: '70ms' }}
              >
                {cvData.firstName}
                <br />
                <span className="lime-underline">{cvData.lastName}</span>
              </h1>

              <div
                className="anim-hero-up space-y-2 max-w-xl"
                style={{ animationDelay: '140ms' }}
              >
                <p className="text-base sm:text-lg text-zinc-800 font-medium">
                  Enfocado en{' '}
                  <span className="inline-block px-2 py-0.5 rounded-lg bg-[#b8f75a] border border-[#18191b] align-baseline">
                    <RotatingRoleText words={ROTATING_SPECIALTIES} intervalMs={2500} />
                  </span>
                </p>
                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  Construyo campañas reales, sistemas visuales consistentes y contenido que
                  conecta con audiencias y genera oportunidades comerciales.
                </p>
              </div>
            </div>

            <div
              className="anim-hero-up space-y-5"
              style={{ animationDelay: '220ms' }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#18191b] hover:bg-zinc-800 text-[#b8f75a] font-display text-sm sm:text-base font-extrabold border-2 border-[#18191b] shadow-[4px_4px_0px_#b8f75a] hover:shadow-[6px_6px_0px_#b8f75a] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <span>Explorar proyectos</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-[#b8f75a] text-[#18191b] font-display text-sm sm:text-base font-bold border-2 border-[#18191b] shadow-[4px_4px_0px_#18191b] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Ver CV completo</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-zinc-700">
                <a
                  href={cleanPhoneHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#18191b] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#18191b]" />
                  WhatsApp directo
                </a>
                <a
                  href="https://www.instagram.com/denny.sanchez_/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#18191b] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#18191b]" />
                  {cvData.instagram}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 hover:text-[#18191b] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <Mail className="w-4 h-4 text-[#18191b]" />
                  )}
                  <span>{copiedEmail ? 'Correo copiado' : cvData.email}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Tilted Portrait Card with pointer parallax & 3D tilt */}
          <div
            className="lg:col-span-5 flex items-center justify-center lg:justify-end relative anim-hero-pop"
            style={{ animationDelay: '160ms' }}
          >
            <div className="relative w-full max-w-[390px]">
              {/* Parallax pixel stickers */}
              <div
                className="absolute -top-7 -right-5 z-20 pointer-events-none select-none drop-shadow-md transition-transform duration-200 ease-out"
                style={{
                  transform: `translate3d(${(heroParallax.x * -18).toFixed(1)}px, ${(heroParallax.y * -14).toFixed(1)}px, 0)`,
                }}
              >
                <div className="anim-float-slow">
                  <PixelPushpin className="w-16 h-16" />
                </div>
              </div>

              <div
                className="absolute -bottom-5 -left-5 z-20 pointer-events-none select-none hidden sm:block transition-transform duration-200 ease-out"
                style={{
                  transform: `translate3d(${(heroParallax.x * 20).toFixed(1)}px, ${(heroParallax.y * 16).toFixed(1)}px, 0)`,
                }}
              >
                <div className="anim-float-gentle">
                  <PixelStar className="w-11 h-11" />
                </div>
              </div>

              <TiltSurface maxTiltDeg={7} className="rounded-[28px]">
                <div className="bg-white border-2 border-[#18191b] rounded-[28px] p-3 shadow-[8px_8px_0px_#18191b] rotate-[1.4deg] hover:rotate-0 transition-transform duration-300">
                  <div className="aspect-[4/4.35] rounded-[20px] overflow-hidden border-[1.75px] border-[#18191b] bg-[#2a73d9]">
                    <img
                      src={cvData.photoUrl}
                      alt={`${cvData.firstName} ${cvData.lastName}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="pt-3 px-1.5 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-extrabold text-[#18191b] leading-tight">
                        {cvData.firstName} {cvData.lastName}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-600">
                        Marketing & Community
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#b8f75a] border border-[#18191b] font-mono text-[11px] font-bold text-[#18191b] whitespace-nowrap">
                      Portafolio
                    </span>
                  </div>
                </div>
              </TiltSurface>

              <div
                className="absolute -bottom-6 -right-3 z-20 pointer-events-none select-none transition-transform duration-200 ease-out"
                style={{
                  transform: `translate3d(${(heroParallax.x * 26).toFixed(1)}px, ${(heroParallax.y * 22).toFixed(1)}px, 0)`,
                }}
              >
                <PixelCursor className="w-11 h-14 drop-shadow-sm" />
              </div>
            </div>
          </div>
        </div>

        {/* Verified Animated Proof Strip directly below Hero */}
        <RevealBlock delayMs={100} className="mt-10 sm:mt-12">
          <div className="cv-card shadow-[5px_5px_0px_#18191b] grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#18191b]/20 overflow-hidden">
            {[
              { target: 5, label: 'Marcas reales documentadas' },
              { target: 5, label: 'Campañas para Agua Buena' },
              { target: TOTAL_PIECES_COUNT, label: 'Piezas gráficas y reel MP4' },
              { target: 6, label: 'Certificados Google & Claseflix' },
            ].map((stat) => (
              <div key={stat.label} className="p-5 sm:p-6 flex flex-col gap-1">
                <span className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#18191b]">
                  <CountUpNumber target={stat.target} />
                </span>
                <span className="text-xs sm:text-sm font-medium text-zinc-600 leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* 2. INFINITE MARQUEE RIBBON */}
      <div
        className="marquee-wrapper bg-[#18191b] border-y-2 border-[#18191b] py-3.5 overflow-hidden select-none my-4 sm:my-6"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <div key={`${word}-${idx}`} className="flex items-center gap-6 pr-6">
              <span className="font-display text-sm sm:text-base font-extrabold uppercase tracking-wider text-white whitespace-nowrap">
                {word}
              </span>
              <span className="w-2.5 h-2.5 rounded-sm bg-[#b8f75a] rotate-45 shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. PROYECTOS DESTACADOS — INTERACTIVE STAGE + SHOWCASE CARDS */}
      <section
        id="proyectos"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 scroll-mt-16"
      >
        <RevealBlock className="flex flex-col gap-6 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <PixelBolt className="w-7 h-8" />
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-700">
                  Vitrina interactiva
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-[#18191b] text-balance">
                Proyectos & campañas
              </h2>
              <p className="text-sm sm:text-base text-zinc-700 max-w-2xl">
                Cada tarjeta incluye su propio carrusel interactivo para explorar piezas sin
                recortes. Haz clic en cualquier diseño para abrir la galería completa.
              </p>
            </div>

            {/* Layout mode switcher (Grid vs Horizontal Carousel) */}
            <div className="flex items-center gap-1 p-1 bg-white border-[1.75px] border-[#18191b] rounded-2xl shadow-[3px_3px_0px_#18191b] self-start lg:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setLayoutMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  layoutMode === 'grid'
                    ? 'bg-[#18191b] text-[#b8f75a]'
                    : 'text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Cuadrícula
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('carousel')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  layoutMode === 'carousel'
                    ? 'bg-[#18191b] text-[#b8f75a]'
                    : 'text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                <GalleryHorizontalEnd className="w-3.5 h-3.5" />
                Carrusel
              </button>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {PORTFOLIO_FILTERS.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border-[1.75px] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#18191b] text-[#b8f75a] border-[#18191b] shadow-[3px_3px_0px_#b8f75a] -translate-y-0.5'
                      : 'bg-white text-[#18191b] border-[#18191b]/30 hover:border-[#18191b]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Featured Auto-Playing 5-Campaign Stage for Agua Buena */}
        {showSpotlight && layoutMode === 'grid' && (
          <RevealBlock className="mb-8 lg:mb-10">
            <AguaBuenaSpotlight brand={aguaBuenaBrand} onOpenBrand={onOpenBrand} />
          </RevealBlock>
        )}

        {/* Brands in either 2-col Grid or Smooth Horizontal Carousel */}
        {layoutMode === 'carousel' ? (
          <div className="relative">
            <div className="flex items-center justify-end gap-2 mb-4">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Deslizar proyectos a la izquierda"
                className="w-10 h-10 rounded-full bg-white hover:bg-[#b8f75a] border-2 border-[#18191b] shadow-[2px_2px_0px_#18191b] flex items-center justify-center text-[#18191b] cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Deslizar proyectos a la derecha"
                className="w-10 h-10 rounded-full bg-white hover:bg-[#b8f75a] border-2 border-[#18191b] shadow-[2px_2px_0px_#18191b] flex items-center justify-center text-[#18191b] cursor-pointer transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div
              ref={carouselRef}
              className="flex gap-6 overflow-x-auto pb-5 pt-2 snap-x snap-mandatory no-scrollbar -mx-2 px-2"
            >
              {showcaseBrands.map((brand) => (
                <div
                  key={brand.id}
                  className="snap-start shrink-0 w-[86vw] sm:w-[440px] lg:w-[470px]"
                >
                  <ProjectCardShowcase brand={brand} onOpenBrand={onOpenBrand} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          showcaseBrands.length > 0 &&
          !(activeCategory === 'direccion-arte' && showcaseBrands.length === 1) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
              {showcaseBrands.map((brand, index) => (
                <RevealBlock key={brand.id} delayMs={index * 60}>
                  <ProjectCardShowcase brand={brand} onOpenBrand={onOpenBrand} />
                </RevealBlock>
              ))}
            </div>
          )
        )}
      </section>

      {/* 4. PLAYABLE VIDEO REEL SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
        <RevealBlock>
          <div className="bg-[#18191b] text-white border-2 border-[#18191b] rounded-[30px] shadow-[8px_8px_0px_#b8f75a] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Vertical Reel Player Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[300px] sm:max-w-[320px] bg-black rounded-[34px] p-2.5 border-2 border-white/20 shadow-2xl">
                <div className="w-16 h-1.5 rounded-full bg-white/25 mx-auto mb-2" />
                <div className="aspect-[9/16] rounded-[24px] overflow-hidden bg-zinc-950">
                  <video
                    src={AGUA_BUENA_REEL.src}
                    poster={AGUA_BUENA_REEL.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Reel Context & Campaign CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#b8f75a] text-[#18191b] font-mono text-xs font-extrabold uppercase tracking-wider">
                <Play className="w-3.5 h-3.5 fill-current" />
                Reel destacado · {AGUA_BUENA_REEL.brand}
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-[1.02] text-balance">
                {AGUA_BUENA_REEL.title}
              </h2>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl">
                Pieza vertical en formato Instagram Reels producida para la campaña del{' '}
                <strong className="text-white">Día de la Constitución (6 de noviembre)</strong>.
                Ritmo visual pensado para retención en los primeros segundos, coherencia con la
                identidad de Agua Buena y mensaje emocional de orgullo dominicano.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {[
                  { label: 'Formato', value: 'Vertical 9:16 MP4' },
                  { label: 'Campañas marca', value: '5 series completas' },
                  { label: 'Total activos', value: '25 gráficos + 1 reel' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/8 border border-white/15 px-4 py-3"
                  >
                    <p className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="font-display text-sm font-bold text-white mt-0.5">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBrand(aguaBuenaBrand)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#b8f75a] hover:bg-[#ccf982] text-[#18191b] font-display text-sm font-extrabold transition-colors cursor-pointer"
                >
                  <span>Explorar las 5 campañas de Agua Buena</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* 5. SERVICIOS & HERRAMIENTAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <PixelFolder className="w-8 h-7" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-700">
                Qué hago
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-[#18191b]">
              Servicios & herramientas
            </h2>
          </div>
          <p className="text-sm text-zinc-700 max-w-md">
            De la idea y la estética visual hasta la publicación diaria, pauta pagada y análisis
            de resultados.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICES_LIST.map((srv, idx) => (
            <RevealBlock key={srv.number} delayMs={idx * 55}>
              <div className="group cv-card cv-card-shadow p-6 sm:p-7 h-full flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-sm font-bold px-3 py-1 rounded-full bg-[#e8e8e6] group-hover:bg-[#b8f75a] border border-[#18191b] text-[#18191b] transition-colors">
                    {srv.number}
                  </span>
                  <PixelStar className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-extrabold text-[#18191b]">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">{srv.description}</p>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>

        {/* Tools Strip matching CV Programs */}
        <RevealBlock delayMs={100} className="mt-7">
          <div className="cv-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-600 shrink-0">
              Stack diario
            </span>
            <div className="flex flex-wrap gap-2">
              {cvData.programs.map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 rounded-full bg-[#f4f4f2] hover:bg-[#b8f75a] border border-[#18191b] font-display text-xs sm:text-sm font-bold text-[#18191b] transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* 6. CERTIFICACIONES OFICIALES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-12">
        <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <PixelBadge className="w-7 h-8" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-700">
                Google & Claseflix · 2024–2025
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-[#18191b]">
              Certificaciones verificadas
            </h2>
          </div>
          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={exportingPdf}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#b8f75a] border-[1.75px] border-[#18191b] text-xs font-bold text-[#18191b] shadow-[3px_3px_0px_#18191b] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{exportingPdf ? 'Generando PDF...' : 'Descargar CV con certificados'}</span>
          </button>
        </RevealBlock>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MARKETING_CERTIFICATES.map((cert, idx) => {
            const isLight = cert.surface === 'light';
            return (
              <RevealBlock key={cert.id} delayMs={idx * 45}>
                <button
                  type="button"
                  onClick={() => onOpenCertificate(cert)}
                  className="group text-left w-full cv-card cv-card-shadow overflow-hidden cursor-pointer flex flex-col h-full"
                >
                  <div
                    className={`relative aspect-[16/10] border-b border-[#18191b]/20 flex items-center justify-center p-2.5 ${
                      isLight ? 'bg-white' : 'bg-[#071326]'
                    }`}
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-200"
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-1">
                    <h3 className="font-display text-sm font-extrabold text-[#18191b] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-[11px] text-zinc-600 tabular-nums">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                </button>
              </RevealBlock>
            );
          })}
        </div>
      </section>

      {/* 7. CONTACTO & CTA FINAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-20">
        <RevealBlock>
          <div className="bg-[#b8f75a] border-2 border-[#18191b] rounded-[30px] shadow-[8px_8px_0px_#18191b] p-7 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#18191b] text-white font-mono text-[11px] font-bold uppercase tracking-wider">
                Disponible para proyectos
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-[1.02] text-[#18191b] text-balance">
                ¿Hacemos que tu marca destaque de verdad?
              </h2>
              <p className="text-sm sm:text-base font-medium text-[#18191b]/85 leading-relaxed">
                Escríbeme por WhatsApp o correo para campañas, gestión mensual de redes,
                dirección de arte o diseño web responsive.
              </p>
            </div>

            <div className="flex flex-col gap-3 w-full lg:w-auto lg:min-w-[310px]">
              <a
                href={cleanPhoneHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-[#18191b] hover:bg-zinc-800 text-white font-display text-sm sm:text-base font-extrabold border-2 border-[#18191b] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="w-5 h-5 text-[#b8f75a]" />
                  WhatsApp {cvData.phone}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#b8f75a]" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-white hover:bg-zinc-50 text-[#18191b] font-mono text-xs sm:text-sm font-bold border-2 border-[#18191b] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 shrink-0" />
                  <span className="truncate">{cvData.email}</span>
                </span>
                {copiedEmail ? (
                  <Check className="w-4 h-4 shrink-0 text-emerald-700" />
                ) : (
                  <Copy className="w-4 h-4 shrink-0" />
                )}
              </button>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href="https://www.instagram.com/denny.sanchez_/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/80 hover:bg-white border border-[#18191b] text-xs font-bold text-[#18191b] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  Instagram
                </a>
                <a
                  href="https://www.linkedin.com/in/denny-sanchez-6910b537b/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/80 hover:bg-white border border-[#18191b] text-xs font-bold text-[#18191b] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a
                  href="https://port-marketing.vercel.app/#/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/80 hover:bg-white border border-[#18191b] text-xs font-bold text-[#18191b] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Vercel
                </a>
              </div>
            </div>
          </div>
        </RevealBlock>

        <footer className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-zinc-600">
          <p>
            © {new Date().getFullYear()} {cvData.firstName} {cvData.lastName} · Marketing &
            Community Manager
          </p>
          <p className="font-mono">{cvData.location}</p>
        </footer>
      </section>
    </div>
  );
};
