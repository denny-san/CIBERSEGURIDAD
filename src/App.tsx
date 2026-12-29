import React, { useEffect, useRef, useState } from 'react';
import { Check, Download, Loader2, Printer } from 'lucide-react';
import {
  CERTIFICATES_BY_PROFILE,
  CertificateItem,
  CVData,
  CVProfileId,
  CYBER_CERTIFICATES,
  DEFAULT_CV_BY_PROFILE,
  MARKETING_CERTIFICATES,
} from './data/cvData';
import { PortfolioBrand } from './data/portfolioData';
import { CVPageOne } from './components/CVPageOne';
import { CVPageTwo } from './components/CVPageTwo';
import { CVCertificatesPage } from './components/CVCertificatesPage';
import { CertificateLightbox } from './components/CertificateLightbox';
import { ProjectLightbox } from './components/ProjectLightbox';
import { MarketingPortfolio } from './components/MarketingPortfolio';
import { CyberPortfolio } from './components/CyberPortfolio';
import { CVEditor } from './components/CVEditor';
import { CertificatesGallery } from './components/CertificatesGallery';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { downloadCvAsPdf } from './utils/exportPdf';

type ViewTab = 'portfolio' | 'cyber-portfolio' | 'cv' | 'projects' | 'certificates' | 'editor';
type PageMode = '1' | '2-certs' | '3';

const STORAGE_KEYS: Record<CVProfileId, string> = {
  marketing: 'denny-sanchez-cv-v1',
  cyber: 'denny-sanchez-cv-cyber-v1',
};

const PROFILE_META: Record<
  CVProfileId,
  {
    label: string;
    fileSlug: string;
    eyebrow: string;
    projectsHeading: string;
    certsSubtitle: string;
    gallerySubtitle: string;
  }
> = {
  marketing: {
    label: 'Marketing & Community',
    fileSlug: 'Marketing',
    eyebrow: 'Portafolio & Trayectoria',
    projectsHeading: 'PROYECTOS DESTACADOS',
    certsSubtitle: 'Google & Claseflix · 2024–2025',
    gallerySubtitle:
      'Seis credenciales verificadas de Google y Claseflix emitidas entre agosto de 2024 y agosto de 2025.',
  },
  cyber: {
    label: 'Ciberseguridad / SOC',
    fileSlug: 'Ciberseguridad',
    eyebrow: 'Laboratorios & Formación',
    projectsHeading: 'LABORATORIOS Y RUTAS SOC',
    certsSubtitle: 'Cisco Networking Academy & LetsDefend · 2024–2025',
    gallerySubtitle:
      'Seis certificaciones oficiales de Cisco Networking Academy y LetsDefend (SOC Analyst, Malware Analysis, CompTIA Security+ y CySA+).',
  },
};

function loadProfileData(profile: CVProfileId): CVData {
  const defaults = DEFAULT_CV_BY_PROFILE[profile];
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS[profile]);
    if (!saved) return defaults;
    const parsed = JSON.parse(saved) as Partial<CVData>;
    const merged: CVData = { ...defaults, ...parsed };
    if (profile === 'marketing') {
      if (
        !merged.portfolioUrl ||
        merged.portfolioUrl.includes('bento.me/dennybluesec')
      ) {
        merged.portfolioUrl = defaults.portfolioUrl;
      }
      if (
        !merged.roleTitle ||
        merged.roleTitle.toUpperCase().includes('DISEÑADOR GRÁFICO')
      ) {
        merged.roleTitle = defaults.roleTitle;
      }
    }
    if (profile === 'cyber') {
      if (
        !merged.portfolioUrl ||
        merged.portfolioUrl.includes('bento.me/dennybluesec')
      ) {
        merged.portfolioUrl = defaults.portfolioUrl;
      }
    }
    return merged;
  } catch {
    return defaults;
  }
}

export default function App() {
  const [profile, setProfile] = useState<CVProfileId>('cyber');
  const [profilesData, setProfilesData] = useState<Record<CVProfileId, CVData>>(() => ({
    marketing: loadProfileData('marketing'),
    cyber: loadProfileData('cyber'),
  }));
  const [view, setView] = useState<ViewTab>('cyber-portfolio');
  const [pageMode, setPageMode] = useState<PageMode>('3');
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  const [activeBrand, setActiveBrand] = useState<PortfolioBrand | null>(null);
  const [activeBrandItemId, setActiveBrandItemId] = useState<string | null>(null);
  const [sheetScale, setSheetScale] = useState<number>(1);
  const [exporting, setExporting] = useState<boolean>(false);
  const [exportStatus, setExportStatus] = useState<'idle' | 'done' | 'error'>('idle');
  const [exportError, setExportError] = useState<string>('');
  const [lastFileName, setLastFileName] = useState<string>('');

  const page1Ref = useRef<HTMLDivElement>(null);
  const page2Ref = useRef<HTMLDivElement>(null);
  const page3Ref = useRef<HTMLDivElement>(null);

  const cvData = profilesData[profile];
  const certificates =
    view === 'portfolio'
      ? MARKETING_CERTIFICATES
      : view === 'cyber-portfolio'
        ? CYBER_CERTIFICATES
        : CERTIFICATES_BY_PROFILE[profile];
  const meta = PROFILE_META[profile];

  const updateCurrentData = (next: CVData) => {
    setProfilesData((prev) => ({ ...prev, [profile]: next }));
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.marketing,
        JSON.stringify(profilesData.marketing)
      );
      window.localStorage.setItem(
        STORAGE_KEYS.cyber,
        JSON.stringify(profilesData.cyber)
      );
    } catch {
      // Ignore storage quota errors (e.g. very large uploaded images)
    }
  }, [profilesData]);

  useEffect(() => {
    const updateScale = () => {
      const sidePadding = window.innerWidth < 640 ? 24 : 64;
      const availableWidth =
        view === 'editor' && window.innerWidth >= 1024
          ? window.innerWidth - 460 - sidePadding
          : window.innerWidth - sidePadding;
      const nextScale = Math.min(1, Math.max(0.36, availableWidth / 794));
      setSheetScale(nextScale);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [view]);

  const showProjectsPage = pageMode === '3';
  const showCertsPage = pageMode === '2-certs' || pageMode === '3';
  const totalPages = pageMode === '3' ? 3 : pageMode === '2-certs' ? 2 : 1;

  const collectActiveSheets = (): HTMLElement[] => {
    const list: HTMLElement[] = [];
    const pickArticle = (container: HTMLDivElement | null) => {
      if (!container) return;
      const article = container.querySelector('.cv-sheet') as HTMLElement | null;
      if (article) list.push(article);
    };
    pickArticle(page1Ref.current);
    if (showProjectsPage) pickArticle(page2Ref.current);
    if (showCertsPage) pickArticle(page3Ref.current);
    return list;
  };

  const handleDownloadPdf = async () => {
    if (exporting) return;
    setExportError('');
    setExportStatus('idle');
    setExporting(true);

    try {
      let targetProfile = profile;
      if (view === 'portfolio') {
        targetProfile = 'marketing';
        setProfile('marketing');
      } else if (view === 'cyber-portfolio') {
        targetProfile = 'cyber';
        setProfile('cyber');
      }
      if (view !== 'cv') {
        setView('cv');
        await new Promise((resolve) => window.setTimeout(resolve, 260));
      }

      const elements = collectActiveSheets();
      const targetData = profilesData[targetProfile];
      const targetMeta = PROFILE_META[targetProfile];
      const safeName = `${targetData.firstName}-${targetData.lastName}`
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      const fileName = `${safeName || 'Curriculum'}-${targetMeta.fileSlug}-CV.pdf`;
      await downloadCvAsPdf(elements, fileName);
      setLastFileName(fileName);
      setExportStatus('done');
      window.setTimeout(() => setExportStatus('idle'), 3500);
    } catch {
      setExportStatus('error');
      setExportError(
        'No se pudo generar el archivo directo. Usa el botón Imprimir para guardarlo como PDF.'
      );
    } finally {
      setExporting(false);
    }
  };

  const handlePrint = () => {
    setView('cv');
    window.setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleReset = () => {
    updateCurrentData(DEFAULT_CV_BY_PROFILE[profile]);
    try {
      window.localStorage.removeItem(STORAGE_KEYS[profile]);
    } catch {
      // ignore
    }
  };

  const scaledHeight = Math.round(1123 * sheetScale);
  const scaledWidth = Math.round(794 * sheetScale);

  const navItems: { id: ViewTab; label: string; setProfileTo?: CVProfileId }[] = [
    { id: 'cyber-portfolio', label: 'Ciberseguridad', setProfileTo: 'cyber' },
    { id: 'portfolio', label: 'Marketing', setProfileTo: 'marketing' },
    { id: 'certificates', label: 'Certificados' },
    { id: 'cv', label: 'CV' },
    { id: 'editor', label: 'Editar' },
  ];

  const isPortfolioView = view === 'portfolio' || view === 'cyber-portfolio';
  const isCyberView = view === 'cyber-portfolio';

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isCyberView ? 'bg-[#0b0c0d] text-white' : 'bg-[#e8e8e6] text-[#18191b]'
      }`}
    >
      {/* Strict 3-zone Top Navigation Bar (hidden on print) */}
      <header
        className={`print-hide sticky top-0 z-40 backdrop-blur-md px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8 transition-colors duration-200 ${
          isCyberView
            ? 'bg-[#0b0c0d]/92 border-b border-white/12'
            : 'bg-white/95 border-b-2 border-[#18191b]'
        }`}
      >
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            setView(profile === 'cyber' ? 'cyber-portfolio' : 'portfolio');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`font-display text-base sm:text-lg font-black tracking-tight whitespace-nowrap shrink-0 ${
            isCyberView ? 'text-white' : 'text-[#18191b]'
          }`}
        >
          {isCyberView ? (
            <>
              DENNY <span className="text-zinc-400 font-semibold">BLUESEC</span>
            </>
          ) : (
            `${cvData.firstName} ${cvData.lastName}`
          )}
        </a>

        <nav
          aria-label="Navegación principal"
          className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar"
        >
          {navItems.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.setProfileTo) setProfile(item.setProfileTo);
                  setActiveCertificate(null);
                  setView(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer border-b-2 ${
                  isCyberView
                    ? active
                      ? 'text-white border-[#00ff88] font-semibold'
                      : 'text-zinc-400 border-transparent hover:text-white'
                    : active
                      ? 'text-[#18191b] border-[#18191b] font-semibold'
                      : 'text-zinc-600 border-transparent hover:text-[#18191b]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={handleDownloadPdf}
          disabled={exporting}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-md disabled:opacity-70 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            isCyberView
              ? 'bg-zinc-100 hover:bg-white text-[#0b0c0d]'
              : 'bg-[#18191b] hover:bg-zinc-800 text-white'
          }`}
        >
          {exporting ? (
            <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
          ) : exportStatus === 'done' ? (
            <Check
              className={`w-4 h-4 shrink-0 ${
                isCyberView ? 'text-[#128c4b]' : 'text-[#b8f75a]'
              }`}
            />
          ) : (
            <Download className="w-4 h-4 shrink-0" />
          )}
          <span>
            {exporting
              ? 'Generando PDF...'
              : exportStatus === 'done'
                ? 'PDF descargado'
                : 'Descargar PDF'}
          </span>
        </button>
      </header>

      {/* Profile Switcher Sub-bar (shown in CV/Certs/Projects/Editor views, hidden on print) */}
      {!isPortfolioView && (
      <div className="print-hide bg-[#f4f4f2] border-b border-zinc-200 px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-zinc-200/90 rounded-lg">
          {(['cyber', 'marketing'] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setProfile(id);
                setActiveCertificate(null);
              }}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                profile === id
                  ? 'bg-[#18191b] text-white shadow-sm'
                  : 'text-zinc-700 hover:text-[#18191b]'
              }`}
            >
              {PROFILE_META[id].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {profile === 'marketing' && (
            <a
              href="/downloads/PORT-MARKETING-actualizado.zip"
              download="PORT-MARKETING-actualizado.zip"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18191b] hover:underline whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar ZIP GitHub</span>
            </a>
          )}
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 hover:text-[#18191b] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir versión actual</span>
          </button>
        </div>
      </div>
      )}

      {/* Main Content */}
      <main className="flex-1 print-stage">
        {view === 'cyber-portfolio' && (
          <CyberPortfolio
            cvData={profilesData.cyber}
            onOpenCertificate={(cert) => setActiveCertificate(cert)}
            onOpenCv={() => {
              setProfile('cyber');
              setView('cv');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDownloadPdf={handleDownloadPdf}
            exportingPdf={exporting}
          />
        )}

        {view === 'portfolio' && (
          <MarketingPortfolio
            cvData={profilesData.marketing}
            onOpenBrand={(brand, itemId) => {
              setActiveBrand(brand);
              setActiveBrandItemId(itemId ?? null);
            }}
            onOpenCertificate={(cert) => setActiveCertificate(cert)}
            onOpenCv={() => {
              setProfile('marketing');
              setView('cv');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDownloadPdf={handleDownloadPdf}
            exportingPdf={exporting}
          />
        )}

        {view === 'cv' && (
          <div className="print-stage py-6 sm:py-8 px-3 sm:px-6 flex flex-col items-center gap-6">
            {/* Workspace Control Toolbar */}
            <div className="print-hide w-full max-w-[794px] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-zinc-700 font-medium">
                {meta.label} ·{' '}
                {totalPages === 1
                  ? '1 hoja A4'
                  : totalPages === 2
                    ? '2 hojas A4'
                    : '3 hojas A4'}
              </p>

              <div className="flex items-center gap-1 p-1 bg-zinc-200/90 rounded-lg overflow-x-auto max-w-full">
                {(
                  [
                    { id: '1', label: '1 página' },
                    { id: '2-certs', label: '2 págs (CV + Certs)' },
                    { id: '3', label: '3 págs (Completo)' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setPageMode(mode.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      pageMode === mode.id
                        ? 'bg-white text-[#18191b] shadow-sm'
                        : 'text-zinc-600 hover:text-[#18191b]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {exportStatus === 'done' && (
              <div className="print-hide w-full max-w-[794px] rounded-xl bg-[#18191b] text-white px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-3">
                <span>
                  Archivo <strong>{lastFileName}</strong> ({totalPages}{' '}
                  {totalPages === 1 ? 'página' : 'páginas'}) guardado en tu carpeta de Descargas / Archivos.
                </span>
              </div>
            )}

            {exportStatus === 'error' && exportError && (
              <div className="print-hide w-full max-w-[794px] rounded-xl bg-red-50 border border-red-200 text-red-900 px-4 py-3 text-xs sm:text-sm">
                {exportError}
              </div>
            )}

            {/* Printable Page 1: Main CV */}
            <div
              ref={page1Ref}
              className="cv-scale-wrapper shadow-[0_22px_50px_rgba(0,0,0,0.16)] rounded-[8px] overflow-hidden shrink-0"
              style={{ width: scaledWidth, height: scaledHeight }}
            >
              <div
                className="cv-scale-inner"
                style={{
                  transform: `scale(${sheetScale})`,
                  transformOrigin: 'top left',
                  width: 794,
                  height: 1123,
                }}
              >
                <CVPageOne data={cvData} />
              </div>
            </div>

            {/* Printable Page 2: Projects / Labs, Strengths, Languages & Contact */}
            {showProjectsPage && (
              <div
                ref={page2Ref}
                className="cv-scale-wrapper shadow-[0_22px_50px_rgba(0,0,0,0.16)] rounded-[8px] overflow-hidden shrink-0"
                style={{ width: scaledWidth, height: scaledHeight }}
              >
                <div
                  className="cv-scale-inner"
                  style={{
                    transform: `scale(${sheetScale})`,
                    transformOrigin: 'top left',
                    width: 794,
                    height: 1123,
                  }}
                >
                  <CVPageTwo
                    data={cvData}
                    eyebrow={meta.eyebrow}
                    sectionHeading={meta.projectsHeading}
                    pageNumber={2}
                    totalPages={totalPages}
                  />
                </div>
              </div>
            )}

            {/* Printable Page 3 (or 2): Dedicated Large Certificates Sheet */}
            {showCertsPage && (
              <div
                ref={page3Ref}
                className="cv-scale-wrapper shadow-[0_22px_50px_rgba(0,0,0,0.16)] rounded-[8px] overflow-hidden shrink-0"
                style={{ width: scaledWidth, height: scaledHeight }}
              >
                <div
                  className="cv-scale-inner"
                  style={{
                    transform: `scale(${sheetScale})`,
                    transformOrigin: 'top left',
                    width: 794,
                    height: 1123,
                  }}
                >
                  <CVCertificatesPage
                    data={cvData}
                    certificates={certificates}
                    subtitle={meta.certsSubtitle}
                    pageNumber={showProjectsPage ? 3 : 2}
                    totalPages={totalPages}
                    onOpenCertificate={(cert) => setActiveCertificate(cert)}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {view === 'projects' && (
          <ProjectsShowcase
            data={cvData}
            heading={
              profile === 'cyber'
                ? 'Laboratorios y rutas de formación'
                : 'Proyectos destacados y perfil'
            }
            subtitle={
              profile === 'cyber'
                ? 'Resumen de laboratorios prácticos, auditorías simuladas y rutas de preparación SOC, Malware Analysis y CompTIA documentadas en el perfil de ciberseguridad.'
                : `Resumen de campañas de dirección de arte, gestión de redes, branding y diseño web documentadas en el currículum de ${cvData.firstName} ${cvData.lastName}.`
            }
          />
        )}

        {view === 'certificates' && (
          <CertificatesGallery
            certificates={certificates}
            subtitle={meta.gallerySubtitle}
            onSelect={(cert) => setActiveCertificate(cert)}
          />
        )}

        {view === 'editor' && (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="print-hide lg:col-span-5 max-w-xl w-full mx-auto lg:mx-0">
              <div className="mb-4">
                <h1 className="font-display text-2xl font-extrabold text-[#18191b]">
                  Editar CV · {meta.label}
                </h1>
                <p className="text-sm text-zinc-600 mt-1">
                  Los cambios de cada versión se guardan por separado en tu navegador y se reflejan en vivo.
                </p>
              </div>
              <CVEditor
                data={cvData}
                onChange={updateCurrentData}
                onReset={handleReset}
              />
            </div>

            <div className="lg:col-span-7 flex flex-col items-center lg:sticky lg:top-24">
              <div
                className="cv-scale-wrapper shadow-[0_22px_50px_rgba(0,0,0,0.16)] rounded-[8px] overflow-hidden shrink-0"
                style={{ width: scaledWidth, height: scaledHeight }}
              >
                <div
                  className="cv-scale-inner"
                  style={{
                    transform: `scale(${sheetScale})`,
                    transformOrigin: 'top left',
                    width: 794,
                    height: 1123,
                  }}
                >
                  <CVPageOne data={cvData} />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Project Gallery Lightbox Modal (with Agua Buena campaigns + MP4 reel) */}
      <ProjectLightbox
        brand={activeBrand}
        initialItemId={activeBrandItemId}
        onClose={() => {
          setActiveBrand(null);
          setActiveBrandItemId(null);
        }}
      />

      {/* Lightbox Modal for full-res certificate viewing */}
      <CertificateLightbox
        certificates={certificates}
        activeCertificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
        onSelect={(cert) => setActiveCertificate(cert)}
      />
    </div>
  );
}
