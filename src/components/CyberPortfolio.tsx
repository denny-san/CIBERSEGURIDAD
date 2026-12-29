import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Award,
  Bug,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileSearch,
  FileText,
  Instagram,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  RotateCcw,
  Shield,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import {
  CertificateItem,
  CVData,
  CYBER_CERTIFICATES,
} from '../data/cvData';
import {
  CYBER_LABS,
  CYBER_MARQUEE_WORDS,
  CYBER_ROTATING_ROLES,
  CYBER_TOOLS_STACK,
  CyberLabItem,
} from '../data/cyberPortfolioData';
import {
  CountUpNumber,
  RotatingRoleText,
  TiltSurface,
} from './DynamicPrimitives';
import { MatrixRainCanvas } from './MatrixRainCanvas';
import { CyberBootLoader } from './CyberBootLoader';
import { MalwareVisualizer } from './MalwareVisualizer';
import { HackerTerminal } from './HackerTerminal';
import { SocLabInspector } from './SocLabInspector';
import { useReveal } from '../hooks/useReveal';

interface CyberPortfolioProps {
  cvData: CVData;
  onOpenCertificate: (cert: CertificateItem) => void;
  onOpenCv: () => void;
  onDownloadPdf: () => void;
  exportingPdf: boolean;
}

const CORE_COMPETENCIES = [
  { label: 'Monitoreo SIEM', icon: Activity },
  { label: 'Análisis de Redes', icon: Network },
  { label: 'Análisis de Logs', icon: FileSearch },
  { label: 'Respuesta a Incidentes', icon: ShieldAlert },
  { label: 'Análisis de Malware', icon: Bug },
  { label: 'Hardening Linux/Win', icon: Lock },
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

const CyberLabCard: React.FC<{ lab: CyberLabItem }> = ({ lab }) => {
  const [tab, setTab] = useState<'summary' | 'cli'>('summary');
  const [copiedCmd, setCopiedCmd] = useState(false);

  const isMalware = lab.id === 'lab-malware';

  const handleCopyCmd = async () => {
    try {
      await navigator.clipboard.writeText(lab.sampleCommand);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      setCopiedCmd(false);
    }
  };

  return (
    <TiltSurface maxTiltDeg={3} showSheen={false} className="h-full rounded-[18px]">
      <div
        className={`cyber-card p-6 sm:p-7 h-full flex flex-col justify-between gap-5 ${
          isMalware ? 'cyber-card-threat' : ''
        }`}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-bold px-2.5 py-1 rounded-md border ${
                  isMalware
                    ? 'bg-[#ff3b5c]/12 text-[#ff8fa3] border-[#ff3b5c]/45'
                    : 'bg-white/[0.05] text-zinc-200 border-white/15'
                }`}
              >
                {isMalware && <Bug className="w-3 h-3" />}
                {lab.code}
              </span>
              <span className="font-mono text-[11px] text-zinc-400">{lab.period}</span>
            </div>

            <div className="flex items-center gap-0.5 p-0.5 bg-[#0b0c0d] rounded-md border border-white/12">
              <button
                type="button"
                onClick={() => setTab('summary')}
                className={`px-2.5 py-1 rounded font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                  tab === 'summary'
                    ? 'bg-zinc-100 text-[#0b0c0d]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Resumen
              </button>
              <button
                type="button"
                onClick={() => setTab('cli')}
                className={`px-2.5 py-1 rounded font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                  tab === 'cli'
                    ? 'bg-[#00ff88] text-[#0b0c0d]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                CLI
              </button>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
              {lab.category}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1 leading-snug">
              {lab.title}
            </h3>
          </div>

          {tab === 'summary' ? (
            <div key="summary" className="space-y-3 anim-word-swap">
              <p className="text-sm text-zinc-300 leading-relaxed">{lab.summary}</p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
                {lab.methodology.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span
                      className={`mt-2 w-1.5 h-1.5 rounded-[2px] shrink-0 ${
                        isMalware ? 'bg-[#ff3b5c]' : 'bg-[#00ff88]'
                      }`}
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div key="cli" className="space-y-3 anim-word-swap">
              <div className="bg-[#090a0b] text-[#00ff88] rounded-lg p-4 border border-white/12 font-mono text-xs leading-relaxed break-all">
                <span className="text-zinc-500 select-none">$ </span>
                {lab.sampleCommand}
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-zinc-500">
                  Entorno aislado de laboratorio
                </span>
                <button
                  type="button"
                  onClick={handleCopyCmd}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/[0.05] hover:bg-zinc-100 hover:text-[#0b0c0d] border border-white/15 font-mono text-[11px] font-semibold text-zinc-200 transition-colors cursor-pointer shrink-0"
                >
                  {copiedCmd ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedCmd ? 'Copiado' : 'Copiar'}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
          {lab.tools.map((tool) => (
            <span
              key={tool}
              className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </TiltSurface>
  );
};

export const CyberPortfolio: React.FC<CyberPortfolioProps> = ({
  cvData,
  onOpenCertificate,
  onOpenCv,
  onDownloadPdf,
  exportingPdf,
}) => {
  const [showBoot, setShowBoot] = useState(true);
  const [glitchPulse, setGlitchPulse] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setGlitchPulse(true);
      window.setTimeout(() => setGlitchPulse(false), 480);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const docH =
          document.documentElement.scrollHeight - document.documentElement.clientHeight;
        setScrollPct(docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(cvData.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const cleanPhoneHref = `https://wa.me/${cvData.phone.replace(/\D/g, '')}`;

  return (
    <div className="cyber-surface min-h-screen overflow-x-clip relative">
      {/* Terminal Boot Loader Entrance */}
      {showBoot && <CyberBootLoader onComplete={() => setShowBoot(false)} />}

      {/* Subtle Scroll Progress Bar */}
      <div
        className="print-hide fixed top-16 left-0 right-0 z-40 h-[2px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#00ff88] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* 1. REFERENCE-FAITHFUL ABOUT ME / DOSSIER HERO (ciberseguridad-pi.vercel.app) */}
      <section className="relative overflow-hidden border-b border-white/10">
        <MatrixRainCanvas className="absolute inset-0 w-full h-full" opacity={0.18} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0c0d]/55 via-[#0b0c0d]/80 to-[#0b0c0d]"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 pb-12 sm:pb-16">
          {/* Reference Eyebrow & Section Title with left vertical accent bar */}
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="pl-4 border-l-2 border-zinc-200/80 space-y-1">
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.22em] text-zinc-400 uppercase">
                // SYSTEM PROFILE :: DETECTED
              </p>
              <h1 className="font-display font-extrabold tracking-tight text-white text-3xl sm:text-5xl leading-none">
                <span
                  data-text="About Me"
                  className={`cyber-glitch ${glitchPulse ? 'cyber-glitch-active' : ''}`}
                >
                  About Me
                </span>
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] text-zinc-400 px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/12">
                <RotatingRoleText words={CYBER_ROTATING_ROLES} intervalMs={2600} />
              </span>
              <button
                type="button"
                onClick={() => setShowBoot(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/[0.04] hover:bg-white/[0.1] text-zinc-300 hover:text-[#00ff88] border border-white/12 font-mono text-[11px] font-medium transition-colors cursor-pointer"
                title="Volver a ver secuencia de carga"
              >
                <RotateCcw className="w-3 h-3" />
                Repetir carga
              </button>
            </div>
          </div>

          {/* Split Dossier Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
            {/* LEFT: Grayscale Viewfinder Portrait + 2 Verified Metric Tiles */}
            <div className="lg:col-span-5 flex flex-col gap-4 max-w-[400px] w-full mx-auto lg:mx-0">
              <TiltSurface maxTiltDeg={4} showSheen={false} className="rounded-xl">
                <div className="relative p-3 sm:p-3.5">
                  {/* L-shaped viewfinder corner brackets matching reference */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-zinc-200/80"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 w-7 h-7 border-t-2 border-r-2 border-zinc-200/80"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 w-7 h-7 border-b-2 border-l-2 border-zinc-200/80"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-zinc-200/80"
                  />

                  <div className="relative aspect-[4/4.35] overflow-hidden rounded-sm bg-[#242629] border border-white/10">
                    <img
                      src={cvData.photoUrl}
                      alt={`${cvData.firstName} ${cvData.lastName} — Analista SOC`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top grayscale contrast-110 hover:grayscale-0 transition-[filter] duration-500"
                    />
                    {/* Subtle scan sweep overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                      <div className="w-full h-14 bg-gradient-to-b from-transparent via-[#00ff88]/20 to-transparent anim-scan-sweep" />
                    </div>
                  </div>
                </div>
              </TiltSurface>

              {/* 2 Sleek Verified Metric Tiles underneath portrait */}
              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-lg bg-[#141517] border border-white/12 px-4 py-4 text-center hover:border-[#00ff88]/40 transition-colors">
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-white leading-none">
                    <CountUpNumber target={6} />
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 mt-1.5">
                    Certificaciones
                  </p>
                </div>
                <div className="rounded-lg bg-[#141517] border border-white/12 px-4 py-4 text-center hover:border-[#00ff88]/40 transition-colors">
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-white leading-none">
                    <CountUpNumber target={4} />
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 mt-1.5">
                    Labs SOC
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT: Matte Carbon Dossier Card */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="rounded-xl bg-[#141517]/95 border border-white/12 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.55)] space-y-6">
                {/* Identity Row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                      <span
                        data-text={`${cvData.firstName} ${cvData.lastName}`}
                        className={`cyber-glitch ${glitchPulse ? 'cyber-glitch-active' : ''}`}
                      >
                        {cvData.firstName} {cvData.lastName}
                      </span>
                    </h2>
                    <p className="font-mono text-xs tracking-[0.18em] text-zinc-400 uppercase">
                      // SOC DEFENSIVE ANALYST
                    </p>
                  </div>

                  <div
                    className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/12 flex items-center justify-center shrink-0"
                    title="Perfil defensivo Blue Team"
                  >
                    <Shield className="w-4.5 h-4.5 text-zinc-200" />
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
                  {cvData.introSummary}
                </p>

                {/* Core Competencies Grid matching reference */}
                <div className="space-y-3 pt-1">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                    Competencias clave
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {CORE_COMPETENCIES.map(({ label, icon: Icon }) => (
                      <div
                        key={label}
                        className="flex items-center gap-2 px-3 py-2.5 rounded-md bg-[#0e0f11] border border-white/10 hover:border-[#00ff88]/45 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
                        <span className="font-mono text-[11px] font-medium text-zinc-200 leading-tight">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reference Primary Light Solid + Secondary Dark Outline CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onDownloadPdf}
                    disabled={exportingPdf}
                    className="flex-1 min-w-[175px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-zinc-100 hover:bg-white text-[#0b0c0d] font-display text-sm font-bold transition-colors cursor-pointer disabled:opacity-70"
                  >
                    <Download className="w-4 h-4" />
                    <span>{exportingPdf ? 'Generando...' : 'Descargar CV'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('certificaciones')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="flex-1 min-w-[175px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-transparent hover:bg-white/[0.06] text-zinc-100 font-display text-sm font-semibold border border-white/20 transition-colors cursor-pointer"
                  >
                    <Award className="w-4 h-4" />
                    <span>Ver Certificaciones</span>
                  </button>
                </div>

                {/* Meta Row */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-400">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                      {cvData.location}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 hover:text-[#00ff88] transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <Check className="w-3.5 h-3.5 text-[#00ff88]" />
                      ) : (
                        <Mail className="w-3.5 h-3.5 text-zinc-400" />
                      )}
                      <span>{copiedEmail ? 'Correo copiado' : cvData.email}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenCv}
                    className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Ver CV</span>
                  </button>
                </div>
              </div>

              {/* Compact Console Strip matching reference beneath the dossier card */}
              <div className="rounded-lg bg-[#0d0e10] border border-white/12 px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="font-mono text-[11px] sm:text-xs leading-relaxed space-y-0.5 text-[#00ff88]/90">
                  <p>&gt; init_sequence.sh</p>
                  <p>&gt; System check complete. Defensive modules loaded.</p>
                  <p className="text-zinc-300">
                    &gt; User profile: <span className="text-white">Denny_Sanchez</span>
                    <span className="inline-block w-1.5 h-3 bg-[#00ff88] ml-1.5 align-middle anim-blink-cursor" />
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('malware-lab')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#ff3b5c]/15 hover:bg-[#ff3b5c]/25 text-[#ff8fa3] border border-[#ff3b5c]/40 font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    <Bug className="w-3.5 h-3.5" />
                    Simulador malware
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('terminal')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white/[0.05] hover:bg-white/[0.12] text-zinc-200 border border-white/15 font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    <Terminal className="w-3.5 h-3.5 text-[#00ff88]" />
                    Abrir consola
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RESTRAINED CARBON MARQUEE */}
      <div
        className="marquee-wrapper bg-[#101113] border-b border-white/10 py-3.5 overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[...CYBER_MARQUEE_WORDS, ...CYBER_MARQUEE_WORDS].map((word, idx) => (
            <div key={`${word}-${idx}`} className="flex items-center gap-6 pr-6">
              <span className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-zinc-300 whitespace-nowrap">
                {word}
              </span>
              <span
                className={`w-1.5 h-1.5 rounded-[1px] rotate-45 shrink-0 ${
                  idx % 3 === 0
                    ? 'bg-[#00ff88]'
                    : idx % 3 === 1
                      ? 'bg-zinc-500'
                      : 'bg-[#ff3b5c]'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE MALWARE / VIRUS RADAR SANDBOX */}
      <section
        id="malware-lab"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 scroll-mt-16"
      >
        <RevealBlock className="pl-4 border-l-2 border-[#ff3b5c]/80 space-y-2 mb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#ff8fa3]">
            // MALWARE DEFENSE :: SIMULATION
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Simulador interactivo de <span className="text-[#00ff88]">contención</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">
            Prueba la secuencia de respuesta SOC: simula un intento de propagación, aísla el
            tráfico en el firewall y asegura la red.
          </p>
        </RevealBlock>

        <RevealBlock delayMs={80}>
          <MalwareVisualizer />
        </RevealBlock>
      </section>

      {/* 4. INTERACTIVE TERMINAL */}
      <section
        id="terminal"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-14 scroll-mt-16"
      >
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="pl-4 border-l-2 border-zinc-200/75 space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                // INTERACTIVE CONSOLE
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                Explora mi perfil desde la terminal
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Ejecuta comandos reales como{' '}
              <code className="font-mono text-[#00ff88] bg-[#141517] px-1.5 py-0.5 rounded border border-white/12">
                whoami
              </code>
              ,{' '}
              <code className="font-mono text-[#00ff88] bg-[#141517] px-1.5 py-0.5 rounded border border-white/12">
                labs
              </code>
              ,{' '}
              <code className="font-mono text-[#00ff88] bg-[#141517] px-1.5 py-0.5 rounded border border-white/12">
                certs
              </code>{' '}
              o{' '}
              <code className="font-mono text-[#00ff88] bg-[#141517] px-1.5 py-0.5 rounded border border-white/12">
                skills
              </code>
              .
            </p>
            <div className="rounded-lg bg-[#141517] border border-white/12 p-4">
              <p className="font-mono text-xs text-zinc-300 leading-relaxed">
                <span className="text-white font-semibold">Ética defensiva:</span> formación
                orientada a detección temprana, respuesta a incidentes y auditorías
                autorizadas en laboratorio.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <HackerTerminal cvData={cvData} />
          </div>
        </RevealBlock>
      </section>

      {/* 5. LABORATORIOS & RUTAS SOC + LOG INSPECTOR */}
      <section
        id="laboratorios"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 scroll-mt-16"
      >
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="pl-4 border-l-2 border-[#00ff88]/80 space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
              // PRACTICAL LABS :: SOC
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Laboratorios & rutas SOC
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Alterna entre <strong className="text-white">Resumen</strong> y{' '}
            <strong className="text-[#00ff88]">CLI</strong> en cada tarjeta para ver la
            metodología y copiar el comando.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CYBER_LABS.map((lab, idx) => (
            <RevealBlock key={lab.id} delayMs={idx * 55}>
              <CyberLabCard lab={lab} />
            </RevealBlock>
          ))}
        </div>

        <RevealBlock delayMs={80} className="mt-10">
          <SocLabInspector />
        </RevealBlock>
      </section>

      {/* 6. EXPERIENCIA, ARSENAL & REAL VERCEL PREVIEW */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
        <RevealBlock className="pl-4 border-l-2 border-zinc-200/75 space-y-1.5 mb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
            // EXPERIENCE & ARSENAL
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Experiencia & herramientas
          </h2>
        </RevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            {cvData.experience.map((exp, idx) => (
              <RevealBlock key={exp.id} delayMs={idx * 55}>
                <div className="cyber-card p-6 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/[0.05] text-zinc-200 border border-white/12">
                      {exp.period}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-[#00ff88]">{exp.company}</p>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </RevealBlock>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-4">
            <RevealBlock delayMs={85}>
              <div className="cyber-card p-6 space-y-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Arsenal técnico
                </p>
                <div className="space-y-2">
                  {CYBER_TOOLS_STACK.map((t) => (
                    <div
                      key={t.name}
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#0d0e10] hover:border-[#00ff88]/45 border border-white/10 transition-colors"
                    >
                      <span className="font-mono text-sm font-semibold text-white">
                        {t.name}
                      </span>
                      <span className="text-xs text-zinc-400 text-right">{t.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>

            <RevealBlock delayMs={120}>
              <a
                href="https://ciberseguridad-pi.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="group block cyber-card overflow-hidden"
              >
                <div className="aspect-[16/10] bg-[#0d0e10] border-b border-white/10 overflow-hidden">
                  <img
                    src="/assets/aistudio/FOTO_3_4a40f6e8.png"
                    alt="Vista real del portafolio publicado en ciberseguridad-pi.vercel.app"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-sm font-bold text-white">
                      Sitio publicado en Vercel
                    </p>
                    <p className="font-mono text-[11px] text-zinc-400 group-hover:text-[#00ff88] transition-colors">
                      ciberseguridad-pi.vercel.app
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-300 group-hover:text-[#00ff88] shrink-0 transition-colors" />
                </div>
              </a>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 7. CERTIFICACIONES OFICIALES */}
      <section
        id="certificaciones"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16 scroll-mt-16"
      >
        <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="pl-4 border-l-2 border-zinc-200/75 space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
              // CISCO & LETSDEFEND
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Certificaciones verificadas
            </h2>
          </div>
          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={exportingPdf}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-zinc-100 hover:bg-white text-[#0b0c0d] font-mono text-xs font-bold transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{exportingPdf ? 'Generando PDF...' : 'Descargar CV PDF'}</span>
          </button>
        </RevealBlock>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CYBER_CERTIFICATES.map((cert, idx) => {
            const isLight = cert.surface === 'light';
            return (
              <RevealBlock key={cert.id} delayMs={idx * 45}>
                <button
                  type="button"
                  onClick={() => onOpenCertificate(cert)}
                  className="group text-left w-full cyber-card overflow-hidden cursor-pointer flex flex-col h-full"
                >
                  <div
                    className={`relative aspect-[16/10] border-b border-white/10 flex items-center justify-center p-2.5 ${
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
                    <h3 className="font-display text-sm font-bold text-white leading-snug">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-[11px] text-zinc-400 tabular-nums">
                      {cert.issuer} · {cert.date}
                    </p>
                  </div>
                </button>
              </RevealBlock>
            );
          })}
        </div>
      </section>

      {/* 8. CONTACTO FINAL */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-20">
        <RevealBlock>
          <div className="rounded-xl border border-white/14 bg-gradient-to-br from-[#161719] via-[#111214] to-[#0d0e10] shadow-[0_24px_60px_rgba(0,0,0,0.55)] p-7 sm:p-11 lg:p-13 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00ff88]">
                // CONTACT :: OPEN FOR SOC & IT ROLES
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.08] text-white text-balance">
                ¿Hablamos de seguridad y defensa digital?
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Disponible para roles junior, prácticas en ciberseguridad defensiva, soporte
                técnico y auditorías educativas controladas.
              </p>
            </div>

            <div className="flex flex-col gap-3 w-full lg:w-auto lg:min-w-[305px]">
              <a
                href={cleanPhoneHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-md bg-zinc-100 hover:bg-white text-[#0b0c0d] font-display text-sm sm:text-base font-bold transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="w-4.5 h-4.5 text-[#128c4b]" />
                  WhatsApp {cvData.phone}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-between gap-3 px-5 py-3 rounded-md bg-[#0b0c0d] hover:bg-white/[0.06] text-zinc-100 font-mono text-xs sm:text-sm font-medium border border-white/15 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <Mail className="w-4 h-4 shrink-0 text-zinc-400" />
                  <span className="truncate">{cvData.email}</span>
                </span>
                {copiedEmail ? (
                  <Check className="w-4 h-4 shrink-0 text-[#00ff88]" />
                ) : (
                  <Copy className="w-4 h-4 shrink-0 text-zinc-500" />
                )}
              </button>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href="https://www.instagram.com/denny.sanchez_/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md bg-white/[0.04] hover:bg-white/[0.1] border border-white/12 text-xs font-medium text-zinc-200 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-zinc-400" />
                  Instagram
                </a>
                <a
                  href="https://www.linkedin.com/in/denny-sanchez-6910b537b/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md bg-white/[0.04] hover:bg-white/[0.1] border border-white/12 text-xs font-medium text-zinc-200 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-zinc-400" />
                  LinkedIn
                </a>
                <a
                  href="https://ciberseguridad-pi.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md bg-white/[0.04] hover:bg-white/[0.1] border border-white/12 text-xs font-medium text-zinc-200 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#00ff88]" />
                  Vercel
                </a>
              </div>
            </div>
          </div>
        </RevealBlock>

        <footer className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-zinc-500">
          <p>
            © {new Date().getFullYear()} {cvData.firstName} {cvData.lastName} · Denny
            Bluesec
          </p>
          <p>{cvData.location}</p>
        </footer>
      </section>
    </div>
  );
};
