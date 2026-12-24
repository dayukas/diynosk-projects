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
    aria-label="Minimalist dark geometric grid visual"
  >
    <defs>
      <pattern id="d-grid" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#27272A" strokeWidth="1" />
      </pattern>
      <radialGradient id="d-grid-glow" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#E7381C" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="640" height="480" fill="#0D0D11" />
    <rect width="640" height="480" fill="url(#d-grid)" />
    <rect width="640" height="480" fill="url(#d-grid-glow)" />
    <g fill="none" stroke="#52525B" strokeWidth="1.2">
      <rect x="128" y="96" width="384" height="288" rx="8" />
      <rect x="160" y="128" width="160" height="104" rx="4" stroke="#E7381C" strokeOpacity="0.7" />
      <rect x="336" y="128" width="144" height="224" rx="4" />
      <rect x="160" y="248" width="160" height="104" rx="4" />
    </g>
    <g fill="#FF7A61" fillOpacity="0.7">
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
    aria-label="Minimalist dark acoustic signal wave visual"
  >
    <defs>
      <radialGradient id="d-wave-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#E7381C" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="640" height="480" fill="#0D0D11" />
    <rect width="640" height="480" fill="url(#d-wave-glow)" />
    <g fill="none" strokeLinecap="round">
      <path
        d="M 40 240 Q 110 110 180 240 T 320 240 T 460 240 T 600 240"
        stroke="#FAFAFA"
        strokeOpacity="0.75"
        strokeWidth="1.6"
      />
      <path
        d="M 40 240 Q 110 150 180 240 T 320 240 T 460 240 T 600 240"
        stroke="#E7381C"
        strokeOpacity="0.9"
        strokeWidth="1.8"
      />
      <path
        d="M 40 240 Q 110 190 180 240 T 320 240 T 460 240 T 600 240"
        stroke="#52525B"
        strokeOpacity="0.8"
        strokeWidth="1.2"
      />
      <line x1="40" y1="240" x2="600" y2="240" stroke="#27272A" strokeWidth="1" strokeDasharray="4 6" />
    </g>
  </svg>
);

const BlueprintNodes: React.FC = () => (
  <svg
    viewBox="0 0 640 480"
    className="w-full h-full"
    role="img"
    aria-label="Minimalist dark connected node architecture visual"
  >
    <defs>
      <radialGradient id="d-node-glow" cx="50%" cy="48%" r="52%">
        <stop offset="0%" stopColor="#E7381C" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#09090B" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="640" height="480" fill="#0D0D11" />
    <rect width="640" height="480" fill="url(#d-node-glow)" />
    <g stroke="#3F3F46" strokeWidth="1.2">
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
      <circle cx="160" cy="150" r="8" fill="#18181C" stroke="#71717A" strokeWidth="1.5" />
      <circle cx="320" cy="120" r="9" fill="#18181C" stroke="#FAFAFA" strokeWidth="1.5" />
      <circle cx="480" cy="165" r="8" fill="#18181C" stroke="#71717A" strokeWidth="1.5" />
      <circle cx="230" cy="265" r="8" fill="#18181C" stroke="#E7381C" strokeWidth="1.8" />
      <circle cx="320" cy="240" r="14" fill="#E7381C" fillOpacity="0.18" stroke="#FF7A61" strokeWidth="1.8" />
      <circle cx="320" cy="240" r="4" fill="#FAFAFA" />
      <circle cx="420" cy="290" r="8" fill="#18181C" stroke="#E7381C" strokeWidth="1.8" />
      <circle cx="310" cy="365" r="8" fill="#18181C" stroke="#71717A" strokeWidth="1.5" />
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
  bgClass = 'bg-[#0D0D11]',
}) => {
  const [failed, setFailed] = useState(false);
  const presetSrc = VISUAL_PRESET_OPTIONS.find((item) => item.id === preset)?.src;
  const resolved = (imageSrc && imageSrc.trim()) || presetSrc || '';

  if (preset === 'blueprint-grid' && !imageSrc) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden bg-[#0D0D11] ${className}`}>
        <BlueprintGrid />
      </div>
    );
  }
  if (preset === 'blueprint-wave' && !imageSrc) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden bg-[#0D0D11] ${className}`}>
        <BlueprintWave />
      </div>
    );
  }
  if (preset === 'blueprint-nodes' && !imageSrc) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden bg-[#0D0D11] ${className}`}>
        <BlueprintNodes />
      </div>
    );
  }

  if (!resolved || failed) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden bg-[#0D0D11] ${className}`}>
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
