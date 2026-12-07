import React from 'react';

export const SidebarAbacusIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none">
    <rect x="4" y="4" width="32" height="32" rx="3" stroke="#111827" strokeWidth="3.5" fill="none" />
    <line x1="4" y1="15" x2="36" y2="15" stroke="#111827" strokeWidth="3" />
    <line x1="13" y1="5" x2="13" y2="35" stroke="#111827" strokeWidth="2.5" />
    <line x1="27" y1="5" x2="27" y2="35" stroke="#111827" strokeWidth="2.5" />
    {/* Heaven beads */}
    <rect x="8" y="8" width="10" height="4.5" rx="2" fill="#111827" />
    <rect x="22" y="8" width="10" height="4.5" rx="2" fill="#111827" />
    {/* Earth beads */}
    <rect x="8" y="19" width="10" height="4.2" rx="2" fill="#111827" />
    <rect x="8" y="25" width="10" height="4.2" rx="2" fill="#111827" />
    <rect x="22" y="22" width="10" height="4.2" rx="2" fill="#111827" />
    <rect x="22" y="28" width="10" height="4.2" rx="2" fill="#111827" />
  </svg>
);

export const BrandLogoAbacusIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none">
    <rect x="8" y="6" width="32" height="36" rx="4" stroke="#f8fafc" strokeWidth="3" fill="rgba(0,0,0,0.22)" />
    <line x1="8" y1="18" x2="40" y2="18" stroke="#f8fafc" strokeWidth="3" />
    <line x1="17" y1="7" x2="17" y2="41" stroke="#cbd5e1" strokeWidth="2.2" />
    <line x1="24" y1="7" x2="24" y2="41" stroke="#cbd5e1" strokeWidth="2.2" />
    <line x1="31" y1="7" x2="31" y2="41" stroke="#cbd5e1" strokeWidth="2.2" />
    <ellipse cx="17" cy="12" rx="4" ry="2.6" fill="#f8fafc" stroke="#111827" strokeWidth="1" />
    <ellipse cx="24" cy="14" rx="4" ry="2.6" fill="#f8fafc" stroke="#111827" strokeWidth="1" />
    <ellipse cx="31" cy="12" rx="4" ry="2.6" fill="#f8fafc" stroke="#111827" strokeWidth="1" />
    <ellipse cx="17" cy="24" rx="4" ry="2.4" fill="#f8fafc" stroke="#111827" strokeWidth="1" />
    <ellipse cx="17" cy="30" rx="4" ry="2.4" fill="#f8fafc" stroke="#111827" strokeWidth="1" />
    <ellipse cx="24" cy="27" rx="4" ry="2.4" fill="#f8fafc" stroke="#111827" strokeWidth="1" />
    <ellipse cx="24" cy="34" rx="4" ry="2.4" fill="#f8fafc" stroke="#111827" strokeWidth="1" />
    <ellipse cx="31" cy="22" rx="4" ry="2.4" fill="#f8fafc" stroke="#111827" strokeWidth="1" />
    <ellipse cx="31" cy="34" rx="4" ry="2.4" fill="#f8fafc" stroke="#111827" strokeWidth="1" />
  </svg>
);

export const TutorialCapIcon: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <defs>
      <radialGradient id="tutSphere" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="65%" stopColor="#d1d5db" />
        <stop offset="100%" stopColor="#9ca3af" />
      </radialGradient>
    </defs>
    {/* Sphere */}
    <circle cx="32" cy="36" r="15" fill="url(#tutSphere)" stroke="#111827" strokeWidth="2.2" />
    {/* Cap top */}
    <polygon points="32,8 56,18 32,28 8,18" fill="#111827" stroke="#000" strokeWidth="1.5" />
    {/* Cap base */}
    <path d="M19 23 L19 31 C24 35 40 35 45 31 L45 23 L32 28 Z" fill="#1f2937" />
    {/* Tassel */}
    <path d="M51 19 L51 32" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="51" cy="33" r="2.5" fill="#111827" />
  </svg>
);

export const ReviewChecklistIcon: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <rect x="14" y="10" width="36" height="44" rx="2" fill="#f3f4f6" stroke="#111827" strokeWidth="2.2" />
    {/* Checkbox 1 checked */}
    <rect x="20" y="17" width="8" height="8" fill="#fff" stroke="#111827" strokeWidth="1.8" />
    <path d="M21 21 L24 24 L30 16" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="33" y1="21" x2="44" y2="21" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
    {/* Checkbox 2 */}
    <rect x="20" y="29" width="8" height="8" fill="#fff" stroke="#111827" strokeWidth="1.8" />
    <line x1="33" y1="33" x2="44" y2="33" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
    {/* Checkbox 3 */}
    <rect x="20" y="41" width="8" height="8" fill="#fff" stroke="#111827" strokeWidth="1.8" />
    <line x1="33" y1="45" x2="44" y2="45" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const PlayTriangleIcon: React.FC<{ className?: string; withOps?: boolean }> = ({
  className = 'w-14 h-14',
  withOps = false,
}) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <defs>
      <linearGradient id="playGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f3f4f6" />
        <stop offset="100%" stopColor="#9ca3af" />
      </linearGradient>
    </defs>
    <polygon
      points="17,11 51,32 17,53"
      fill="url(#playGrad)"
      stroke="#111827"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    {withOps && (
      <g fill="#111827">
        {/* Plus */}
        <rect x="24" y="23" width="6" height="2" rx="0.5" />
        <rect x="26" y="21" width="2" height="6" rx="0.5" />
        {/* Minus */}
        <rect x="24" y="36" width="6" height="2" rx="0.5" />
      </g>
    )}
  </svg>
);

export const MentalHeadIcon: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    {/* Head silhouette */}
    <path
      d="M23 52 L23 44 C17 42 15 36 16 29 C16 17 24 10 34 10 C44 10 50 17 50 26 L53 32 C53.5 33 53 34 51 34 L49 35 L49 41 C49 44 46 46 42 46 L40 46 L40 52 Z"
      fill="#f3f4f6"
      stroke="#111827"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Mini Abacus inside head */}
    <rect x="26" y="15" width="15" height="10" rx="1" stroke="#111827" strokeWidth="1.6" fill="#fff" />
    <line x1="26" y1="19" x2="41" y2="19" stroke="#111827" strokeWidth="1.4" />
    <line x1="31" y1="15" x2="31" y2="25" stroke="#111827" strokeWidth="1.2" />
    <line x1="36" y1="15" x2="36" y2="25" stroke="#111827" strokeWidth="1.2" />
    {/* + - inside head */}
    <text x="25" y="37" fill="#111827" fontSize="13" fontWeight="900" fontFamily="sans-serif">
      +
    </text>
    <text x="36" y="37" fill="#111827" fontSize="14" fontWeight="900" fontFamily="sans-serif">
      -
    </text>
  </svg>
);

export const HomeArrowIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none">
    <path
      d="M20 7 L7 19 L12 19 L12 32 L17 32 L17 24 L23 24 L23 32 L28 32 L28 19 L33 19 Z"
      fill="#86efac"
      stroke="#14532d"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);
