import React, { useState } from 'react';
import { ProjectVisualPreset, VISUAL_PRESET_OPTIONS } from '../data/projects';

interface ProjectVisualProps {
  preset: ProjectVisualPreset;
  imageSrc?: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  hoverScale?: boolean;
  imageFit?: 'cover' | 'contain';
  bgClass?: string;
}

const BlueprintGrid: React.FC = () => (
  <svg
    viewBox="0 0 640 480"
    className="w-full h-full"
    role="img"
    aria-label="Minimalist pure black geometric grid visual"
  >
    <defs>
      <pattern id="d-grid" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#1F1F24" strokeWidth="1" />
      </pattern>
      <radialGradient id="d-grid-glow" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#D01840" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="640" height="480" fill="#050507" />
    <rect width="640" height="480" fill="url(#d-grid)" />
    <rect width="640" height="480" fill="url(#d-grid-glow)" />
    <g fill="none" stroke="#3A3A44" strokeWidth="1.2">
      <rect x="128" y="96" width="384" height="288" rx="8" />
      <rect x="160" y="128" width="160" height="104" rx="4" stroke="#D01840" strokeOpacity="0.78" />
      <rect x="336" y="128" width="144" height="224" rx="4" />
      <rect x="160" y="248" width="160" height="104" rx="4" />
    </g>
    <g fill="#F06078" fillOpacity="0.85">
      <circle cx="160" cy="128" r="2.5" />
      <circle cx="320" cy="128" r="2.5" />
      <circle cx="160" cy="232" r="2.5" />
      <circle cx="320" cy="232" r="2.5" />
    </g>
  </svg>
);

const BlueprintWave: React.FC = () => (
  <svg
    viewBox="0 0 640 480"
    className="w-full h-full"
    role="img"
    aria-label="Minimalist pure black acoustic signal wave visual"
  >
    <defs>
      <radialGradient id="d-wave-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#D01840" stopOpacity="0.26" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="640" height="480" fill="#050507" />
    <rect width="640" height="480" fill="url(#d-wave-glow)" />
    <g fill="none" strokeLinecap="round">
      <path
        d="M 40 240 Q 110 110 180 240 T 320 240 T 460 240 T 600 240"
        stroke="#FAFAFA"
        strokeOpacity="0.72"
        strokeWidth="1.6"
      />
      <path
        d="M 40 240 Q 110 150 180 240 T 320 240 T 460 240 T 600 240"
        stroke="#D01840"
        strokeOpacity="0.95"
        strokeWidth="1.8"
      />
      <path
        d="M 40 240 Q 110 190 180 240 T 320 240 T 460 240 T 600 240"
        stroke="#F06078"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <line x1="40" y1="240" x2="600" y2="240" stroke="#1F1F24" strokeWidth="1" strokeDasharray="4 6" />
    </g>
  </svg>
);

const BlueprintNodes: React.FC = () => (
  <svg
    viewBox="0 0 640 480"
    className="w-full h-full"
    role="img"
    aria-label="Minimalist pure black connected node architecture visual"
  >
    <defs>
      <radialGradient id="d-node-glow" cx="50%" cy="48%" r="52%">
        <stop offset="0%" stopColor="#D01840" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="640" height="480" fill="#050507" />
    <rect width="640" height="480" fill="url(#d-node-glow)" />
    <g stroke="#2F2F38" strokeWidth="1.2">
      <line x1="160" y1="150" x2="320" y2="120" />
      <line x1="320" y1="120" x2="480" y2="165" />
      <line x1="160" y1="150" x2="230" y2="265" />
      <line x1="320" y1="120" x2="320" y2="240" />
      <line x1="480" y1="165" x2="420" y2="290" />
      <line x1="230" y1="265" x2="320" y2="240" />
      <line x1="320" y1="240" x2="420" y2="290" />
      <line x1="230" y1="265" x2="310" y2="365" />
      <line x1="420" y1="290" x2="310" y2="365" />
    </g>
    <g>
      <circle cx="160" cy="150" r="8" fill="#0A0A0C" stroke="#52525B" strokeWidth="1.5" />
      <circle cx="320" cy="120" r="9" fill="#0A0A0C" stroke="#FAFAFA" strokeWidth="1.5" />
      <circle cx="480" cy="165" r="8" fill="#0A0A0C" stroke="#52525B" strokeWidth="1.5" />
      <circle cx="230" cy="265" r="8" fill="#0A0A0C" stroke="#D01840" strokeWidth="1.8" />
      <circle cx="320" cy="240" r="14" fill="#D01840" fillOpacity="0.2" stroke="#F06078" strokeWidth="1.8" />
      <circle cx="320" cy="240" r="4" fill="#FAFAFA" />
      <circle cx="420" cy="290" r="8" fill="#0A0A0C" stroke="#D01840" strokeWidth="1.8" />
      <circle cx="310" cy="365" r="8" fill="#0A0A0C" stroke="#52525B" strokeWidth="1.5" />
    </g>
  </svg>
);

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  preset,
  imageSrc,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  hoverScale = true,
  imageFit = 'cover',
  bgClass = 'bg-black',
}) => {
  const [failed, setFailed] = useState(false);
  const presetSrc = VISUAL_PRESET_OPTIONS.find((item) => item.id === preset)?.src;
  const resolved = (imageSrc && imageSrc.trim()) || presetSrc || '';

  if (preset === 'blueprint-grid' && !imageSrc) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden bg-[#050507] ${className}`}>
        <BlueprintGrid />
      </div>
    );
  }
  if (preset === 'blueprint-wave' && !imageSrc) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden bg-[#050507] ${className}`}>
        <BlueprintWave />
      </div>
    );
  }
  if (preset === 'blueprint-nodes' && !imageSrc) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden bg-[#050507] ${className}`}>
        <BlueprintNodes />
      </div>
    );
  }

  if (!resolved || failed) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden bg-[#050507] ${className}`}>
        <BlueprintGrid />
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden ${bgClass} ${className}`}>
      <img
        src={resolved}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        loading="lazy"
        className={`w-full h-full ${
          imageFit === 'contain' ? 'object-contain p-3' : 'object-cover'
        } ${
          hoverScale ? 'transition-transform duration-500 ease-out group-hover:scale-[1.03]' : ''
        }`}
      />
    </div>
  );
};
