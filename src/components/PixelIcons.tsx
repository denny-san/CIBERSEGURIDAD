import React from 'react';

interface PixelIconProps {
  className?: string;
  accent?: string;
  accentSoft?: string;
}

/** Retro pixel-art pushpin pinned to the top-right corner of the CV sheet */
export const PixelPushpin: React.FC<PixelIconProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Top cap outline */}
    <rect x="14" y="2" width="4" height="1" fill="#18191b" />
    <rect x="13" y="3" width="1" height="2" fill="#18191b" />
    <rect x="18" y="3" width="2" height="1" fill="#18191b" />
    <rect x="20" y="4" width="1" height="2" fill="#18191b" />
    <rect x="21" y="6" width="1" height="3" fill="#18191b" />
    <rect x="19" y="9" width="2" height="1" fill="#18191b" />
    {/* Cap fill */}
    <rect x="14" y="3" width="4" height="2" fill="#f4f4f5" />
    <rect x="14" y="4" width="5" height="2" fill="#e4e4e7" />
    <rect x="15" y="5" width="5" height="2" fill="#d4d4d8" />
    <rect x="17" y="6" width="4" height="2" fill="#a1a1aa" />
    <rect x="18" y="8" width="3" height="1" fill="#71717a" />
    {/* Neck & body */}
    <rect x="12" y="5" width="2" height="2" fill="#18191b" />
    <rect x="11" y="7" width="1" height="2" fill="#18191b" />
    <rect x="12" y="7" width="3" height="2" fill="#d4d4d8" />
    <rect x="15" y="7" width="2" height="2" fill="#f4f4f5" />
    <rect x="10" y="9" width="1" height="1" fill="#18191b" />
    <rect x="11" y="9" width="4" height="2" fill="#e4e4e7" />
    <rect x="15" y="9" width="3" height="1" fill="#a1a1aa" />
    <rect x="18" y="9" width="1" height="1" fill="#18191b" />
    {/* Lower base flange */}
    <rect x="8" y="8" width="2" height="1" fill="#18191b" />
    <rect x="7" y="9" width="1" height="2" fill="#18191b" />
    <rect x="8" y="9" width="2" height="2" fill="#f4f4f5" />
    <rect x="8" y="11" width="3" height="2" fill="#d4d4d8" />
    <rect x="11" y="11" width="4" height="1" fill="#a1a1aa" />
    <rect x="15" y="10" width="3" height="1" fill="#18191b" />
    <rect x="14" y="11" width="2" height="1" fill="#18191b" />
    <rect x="13" y="12" width="2" height="2" fill="#18191b" />
    <rect x="12" y="14" width="2" height="1" fill="#18191b" />
    <rect x="11" y="15" width="2" height="1" fill="#18191b" />
    <rect x="9" y="13" width="4" height="1" fill="#e4e4e7" />
    <rect x="10" y="14" width="2" height="1" fill="#a1a1aa" />
    <rect x="7" y="11" width="1" height="2" fill="#18191b" />
    <rect x="8" y="13" width="1" height="2" fill="#18191b" />
    <rect x="9" y="15" width="2" height="1" fill="#18191b" />
    {/* Diagonal needle */}
    <rect x="8" y="14" width="1" height="2" fill="#18191b" />
    <rect x="7" y="15" width="1" height="2" fill="#18191b" />
    <rect x="6" y="16" width="1" height="2" fill="#18191b" />
    <rect x="5" y="17" width="1" height="2" fill="#18191b" />
    <rect x="4" y="18" width="1" height="2" fill="#18191b" />
    <rect x="3" y="19" width="1" height="2" fill="#18191b" />
    <rect x="2" y="20" width="2" height="2" fill="#18191b" />
  </svg>
);

/** Retro pixel-art star for HABILIDADES heading */
export const PixelStar: React.FC<PixelIconProps> = ({
  className = 'w-9 h-9',
  accent = '#b8f75a',
  accentSoft = '#d5fa98',
}) => (
  <svg
    viewBox="0 0 18 18"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Outline */}
    <rect x="8" y="1" width="2" height="1" fill="#18191b" />
    <rect x="7" y="2" width="1" height="2" fill="#18191b" />
    <rect x="10" y="2" width="1" height="2" fill="#18191b" />
    <rect x="6" y="4" width="1" height="2" fill="#18191b" />
    <rect x="11" y="4" width="1" height="2" fill="#18191b" />
    <rect x="1" y="6" width="5" height="1" fill="#18191b" />
    <rect x="12" y="6" width="5" height="1" fill="#18191b" />
    <rect x="1" y="7" width="1" height="2" fill="#18191b" />
    <rect x="16" y="7" width="1" height="2" fill="#18191b" />
    <rect x="2" y="9" width="1" height="1" fill="#18191b" />
    <rect x="15" y="9" width="1" height="1" fill="#18191b" />
    <rect x="3" y="10" width="1" height="1" fill="#18191b" />
    <rect x="14" y="10" width="1" height="1" fill="#18191b" />
    <rect x="4" y="11" width="1" height="2" fill="#18191b" />
    <rect x="13" y="11" width="1" height="2" fill="#18191b" />
    <rect x="3" y="13" width="1" height="3" fill="#18191b" />
    <rect x="14" y="13" width="1" height="3" fill="#18191b" />
    <rect x="4" y="16" width="2" height="1" fill="#18191b" />
    <rect x="12" y="16" width="2" height="1" fill="#18191b" />
    <rect x="6" y="15" width="2" height="1" fill="#18191b" />
    <rect x="10" y="15" width="2" height="1" fill="#18191b" />
    <rect x="8" y="14" width="2" height="1" fill="#18191b" />
    {/* Fill */}
    <rect x="8" y="2" width="2" height="2" fill={accentSoft} />
    <rect x="7" y="4" width="4" height="2" fill={accent} />
    <rect x="8" y="4" width="1" height="2" fill={accentSoft} />
    <rect x="6" y="6" width="6" height="1" fill={accent} />
    <rect x="2" y="7" width="14" height="2" fill={accent} />
    <rect x="3" y="7" width="4" height="1" fill={accentSoft} />
    <rect x="3" y="9" width="12" height="1" fill={accent} />
    <rect x="4" y="10" width="10" height="1" fill={accent} />
    <rect x="5" y="11" width="8" height="2" fill={accent} />
    <rect x="4" y="13" width="4" height="2" fill={accent} />
    <rect x="10" y="13" width="4" height="2" fill={accent} />
    <rect x="4" y="15" width="2" height="1" fill={accent} />
    <rect x="12" y="15" width="2" height="1" fill={accent} />
    <rect x="8" y="13" width="2" height="1" fill={accent} />
    {/* Tiny specular pixel eyes / shine */}
    <rect x="7" y="8" width="1" height="1" fill="#18191b" />
    <rect x="10" y="8" width="1" height="1" fill="#18191b" />
  </svg>
);

/** Retro pixel-art open folder for PERFIL heading */
export const PixelFolder: React.FC<PixelIconProps> = ({
  className = 'w-10 h-8',
  accent = '#b8f75a',
  accentSoft = '#d5fa98',
}) => (
  <svg
    viewBox="0 0 22 18"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Back tab outline */}
    <rect x="2" y="2" width="6" height="1" fill="#18191b" />
    <rect x="1" y="3" width="1" height="12" fill="#18191b" />
    <rect x="8" y="3" width="1" height="1" fill="#18191b" />
    <rect x="9" y="4" width="9" height="1" fill="#18191b" />
    <rect x="18" y="5" width="1" height="3" fill="#18191b" />
    {/* Back fill */}
    <rect x="2" y="3" width="6" height="2" fill={accentSoft} />
    <rect x="2" y="5" width="16" height="3" fill={accentSoft} />
    {/* Front flap outline */}
    <rect x="3" y="7" width="17" height="1" fill="#18191b" />
    <rect x="2" y="8" width="1" height="4" fill="#18191b" />
    <rect x="1" y="12" width="1" height="3" fill="#18191b" />
    <rect x="20" y="8" width="1" height="4" fill="#18191b" />
    <rect x="19" y="12" width="1" height="3" fill="#18191b" />
    <rect x="2" y="15" width="17" height="1" fill="#18191b" />
    {/* Front flap fill */}
    <rect x="3" y="8" width="17" height="4" fill={accent} />
    <rect x="2" y="12" width="17" height="3" fill={accent} />
    {/* Top highlight line */}
    <rect x="3" y="8" width="16" height="1" fill="#e5fba8" />
    {/* Bottom shadow */}
    <rect x="2" y="14" width="17" height="1" fill="#90da32" />
  </svg>
);

/** Retro pixel-art clipboard + magnifying glass for EDUCACIÓN heading */
export const PixelClipboardSearch: React.FC<PixelIconProps> = ({
  className = 'w-11 h-12',
  accent = '#b8f75a',
  accentSoft = '#d5fa98',
}) => (
  <svg
    viewBox="0 0 22 24"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Clipboard clip */}
    <rect x="6" y="1" width="6" height="1" fill="#18191b" />
    <rect x="5" y="2" width="1" height="2" fill="#18191b" />
    <rect x="12" y="2" width="1" height="2" fill="#18191b" />
    <rect x="6" y="2" width="6" height="2" fill={accentSoft} />
    {/* Clipboard board outline */}
    <rect x="2" y="3" width="3" height="1" fill="#18191b" />
    <rect x="13" y="3" width="3" height="1" fill="#18191b" />
    <rect x="1" y="4" width="1" height="17" fill="#18191b" />
    <rect x="16" y="4" width="1" height="8" fill="#18191b" />
    <rect x="2" y="21" width="10" height="1" fill="#18191b" />
    {/* Paper white interior */}
    <rect x="2" y="4" width="14" height="17" fill="#ffffff" />
    <rect x="3" y="5" width="12" height="1" fill="#e4e4e7" />
    {/* Checkboxes & lines */}
    <rect x="4" y="7" width="3" height="3" fill="#18191b" />
    <rect x="5" y="8" width="1" height="1" fill="#ffffff" />
    <rect x="8" y="8" width="5" height="1" fill="#18191b" />
    <rect x="4" y="12" width="3" height="3" fill="#18191b" />
    <rect x="5" y="13" width="1" height="1" fill="#ffffff" />
    <rect x="8" y="13" width="4" height="1" fill="#18191b" />
    <rect x="4" y="17" width="3" height="3" fill="#18191b" />
    <rect x="5" y="18" width="1" height="1" fill="#ffffff" />
    {/* Magnifying glass */}
    <rect x="12" y="11" width="5" height="1" fill="#18191b" />
    <rect x="11" y="12" width="1" height="1" fill="#18191b" />
    <rect x="17" y="12" width="1" height="1" fill="#18191b" />
    <rect x="10" y="13" width="1" height="4" fill="#18191b" />
    <rect x="18" y="13" width="1" height="4" fill="#18191b" />
    <rect x="11" y="17" width="1" height="1" fill="#18191b" />
    <rect x="17" y="17" width="1" height="1" fill="#18191b" />
    <rect x="12" y="18" width="5" height="1" fill="#18191b" />
    {/* Glass lens */}
    <rect x="12" y="12" width="5" height="6" fill={accent} />
    <rect x="11" y="13" width="7" height="4" fill={accent} />
    <rect x="12" y="13" width="2" height="2" fill="#e8fcb3" />
    {/* Handle */}
    <rect x="17" y="18" width="2" height="2" fill="#18191b" />
    <rect x="18" y="19" width="2" height="2" fill="#18191b" />
    <rect x="19" y="20" width="2" height="2" fill="#18191b" />
    <rect x="17" y="19" width="1" height="1" fill={accentDarkColor(accent)} />
    <rect x="18" y="20" width="1" height="1" fill={accentDarkColor(accent)} />
  </svg>
);

function accentDarkColor(hex: string): string {
  if (hex === '#38bdf8') return '#0284c7';
  if (hex === '#facc15') return '#ca8a04';
  return '#74b816';
}

/** Retro pixel-art mouse pointer overlapping bottom-right corner of the Profile/Programs card */
export const PixelCursor: React.FC<{ className?: string }> = ({
  className = 'w-14 h-16',
}) => (
  <svg
    viewBox="0 0 18 22"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    {/* Black outline */}
    <rect x="2" y="1" width="2" height="1" fill="#18191b" />
    <rect x="2" y="2" width="1" height="15" fill="#18191b" />
    <rect x="4" y="2" width="1" height="1" fill="#18191b" />
    <rect x="5" y="3" width="1" height="1" fill="#18191b" />
    <rect x="6" y="4" width="1" height="1" fill="#18191b" />
    <rect x="7" y="5" width="1" height="1" fill="#18191b" />
    <rect x="8" y="6" width="1" height="1" fill="#18191b" />
    <rect x="9" y="7" width="1" height="1" fill="#18191b" />
    <rect x="10" y="8" width="1" height="1" fill="#18191b" />
    <rect x="11" y="9" width="1" height="1" fill="#18191b" />
    <rect x="12" y="10" width="1" height="1" fill="#18191b" />
    <rect x="13" y="11" width="2" height="1" fill="#18191b" />
    <rect x="10" y="12" width="5" height="1" fill="#18191b" />
    <rect x="10" y="13" width="1" height="2" fill="#18191b" />
    <rect x="11" y="15" width="1" height="2" fill="#18191b" />
    <rect x="12" y="17" width="1" height="2" fill="#18191b" />
    <rect x="10" y="19" width="2" height="1" fill="#18191b" />
    <rect x="9" y="17" width="1" height="2" fill="#18191b" />
    <rect x="8" y="15" width="1" height="2" fill="#18191b" />
    <rect x="7" y="13" width="1" height="2" fill="#18191b" />
    <rect x="6" y="14" width="1" height="1" fill="#18191b" />
    <rect x="5" y="15" width="1" height="1" fill="#18191b" />
    <rect x="4" y="16" width="1" height="1" fill="#18191b" />
    <rect x="3" y="17" width="1" height="1" fill="#18191b" />
    {/* Crisp interior fill with subtle retro shading */}
    <rect x="3" y="2" width="1" height="14" fill="#ffffff" />
    <rect x="4" y="3" width="1" height="12" fill="#f4f4f5" />
    <rect x="5" y="4" width="1" height="10" fill="#e4e4e7" />
    <rect x="6" y="5" width="1" height="8" fill="#e4e4e7" />
    <rect x="7" y="6" width="1" height="6" fill="#d4d4d8" />
    <rect x="8" y="7" width="1" height="8" fill="#d4d4d8" />
    <rect x="9" y="8" width="1" height="9" fill="#d4d4d8" />
    <rect x="10" y="9" width="1" height="3" fill="#e4e4e7" />
    <rect x="11" y="10" width="1" height="2" fill="#a1a1aa" />
    <rect x="12" y="11" width="1" height="1" fill="#a1a1aa" />
    <rect x="8" y="13" width="1" height="2" fill="#f4f4f5" />
    <rect x="9" y="15" width="1" height="2" fill="#f4f4f5" />
    <rect x="10" y="17" width="1" height="2" fill="#d4d4d8" />
    <rect x="11" y="17" width="1" height="2" fill="#a1a1aa" />
    <rect x="10" y="15" width="1" height="2" fill="#a1a1aa" />
    <rect x="9" y="13" width="1" height="2" fill="#a1a1aa" />
  </svg>
);

/** Retro pixel-art medal / ribbon icon for Page 2 Certificates heading */
export const PixelBadge: React.FC<PixelIconProps> = ({
  className = 'w-9 h-9',
  accent = '#b8f75a',
  accentSoft = '#d5fa98',
}) => (
  <svg
    viewBox="0 0 18 20"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="5" y="1" width="8" height="1" fill="#18191b" />
    <rect x="3" y="2" width="2" height="2" fill="#18191b" />
    <rect x="13" y="2" width="2" height="2" fill="#18191b" />
    <rect x="2" y="4" width="1" height="5" fill="#18191b" />
    <rect x="15" y="4" width="1" height="5" fill="#18191b" />
    <rect x="3" y="9" width="2" height="2" fill="#18191b" />
    <rect x="13" y="9" width="2" height="2" fill="#18191b" />
    <rect x="5" y="11" width="8" height="1" fill="#18191b" />
    <rect x="5" y="2" width="8" height="9" fill={accent} />
    <rect x="3" y="4" width="12" height="5" fill={accent} />
    <rect x="4" y="3" width="10" height="7" fill={accent} />
    <rect x="6" y="4" width="3" height="2" fill={accentSoft} />
    <rect x="8" y="5" width="2" height="3" fill="#18191b" />
    {/* Ribbons */}
    <rect x="4" y="12" width="3" height="6" fill="#18191b" />
    <rect x="11" y="12" width="3" height="6" fill="#18191b" />
    <rect x="5" y="12" width="1" height="5" fill={accentSoft} />
    <rect x="12" y="12" width="1" height="5" fill={accentSoft} />
    <rect x="4" y="18" width="1" height="1" fill="#18191b" />
    <rect x="6" y="17" width="1" height="1" fill="#18191b" />
    <rect x="11" y="17" width="1" height="1" fill="#18191b" />
    <rect x="13" y="18" width="1" height="1" fill="#18191b" />
  </svg>
);

/** Retro pixel-art rocket/spark icon for Page 2 Projects heading */
export const PixelBolt: React.FC<PixelIconProps> = ({
  className = 'w-8 h-9',
  accent = '#b8f75a',
  accentSoft = '#d5fa98',
}) => (
  <svg
    viewBox="0 0 16 18"
    fill="none"
    shapeRendering="crispEdges"
    className={className}
    aria-hidden="true"
  >
    <rect x="7" y="1" width="6" height="1" fill="#18191b" />
    <rect x="6" y="2" width="1" height="2" fill="#18191b" />
    <rect x="12" y="2" width="1" height="2" fill="#18191b" />
    <rect x="5" y="4" width="1" height="2" fill="#18191b" />
    <rect x="11" y="4" width="1" height="2" fill="#18191b" />
    <rect x="4" y="6" width="1" height="2" fill="#18191b" />
    <rect x="10" y="6" width="4" height="1" fill="#18191b" />
    <rect x="3" y="8" width="5" height="1" fill="#18191b" />
    <rect x="13" y="7" width="1" height="2" fill="#18191b" />
    <rect x="6" y="9" width="1" height="2" fill="#18191b" />
    <rect x="12" y="9" width="1" height="1" fill="#18191b" />
    <rect x="5" y="11" width="1" height="3" fill="#18191b" />
    <rect x="11" y="10" width="1" height="2" fill="#18191b" />
    <rect x="9" y="12" width="2" height="2" fill="#18191b" />
    <rect x="7" y="14" width="2" height="2" fill="#18191b" />
    <rect x="5" y="16" width="2" height="1" fill="#18191b" />
    <rect x="4" y="14" width="1" height="2" fill="#18191b" />
    {/* Fill */}
    <rect x="7" y="2" width="5" height="2" fill={accentSoft} />
    <rect x="6" y="4" width="5" height="2" fill={accent} />
    <rect x="5" y="6" width="5" height="2" fill={accent} />
    <rect x="8" y="7" width="5" height="2" fill={accent} />
    <rect x="7" y="9" width="5" height="1" fill={accent} />
    <rect x="6" y="10" width="5" height="2" fill={accent} />
    <rect x="6" y="12" width="3" height="2" fill={accent} />
    <rect x="5" y="14" width="2" height="2" fill={accent} />
  </svg>
);
