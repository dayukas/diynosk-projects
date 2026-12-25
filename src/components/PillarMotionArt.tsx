import React from 'react';

export type PillarKind = 'ai' | 'software' | 'entertainment';

export const PillarMotionArt: React.FC<{ kind: PillarKind }> = ({ kind }) => {
  if (kind === 'ai') {
    return (
      <svg
        viewBox="0 0 280 112"
        aria-hidden="true"
        className="w-full h-28 overflow-visible"
      >
        <defs>
          <radialGradient id="pillar-ai-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D01840" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D01840" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="140" cy="56" r="56" fill="url(#pillar-ai-glow)" />

        {/* Static structural filaments */}
        <g stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.2" fill="none">
          <path d="M 28 32 Q 84 18 140 56" />
          <path d="M 28 82 Q 84 94 140 56" />
          <path d="M 140 56 Q 196 20 252 34" />
          <path d="M 140 56 Q 196 92 252 80" />
        </g>

        {/* Animated crimson neural pulses */}
        <g stroke="#F06078" strokeWidth="1.5" fill="none" strokeLinecap="round">
          <path d="M 28 32 Q 84 18 140 56" className="anim-dash-flow" />
          <path
            d="M 140 56 Q 196 92 252 80"
            className="anim-dash-flow"
            style={{ animationDelay: '-1.1s' }}
          />
        </g>

        {/* Terminal & center nodes */}
        <g>
          <circle cx="28" cy="32" r="4" fill="#141418" stroke="#F06078" strokeWidth="1.4" />
          <circle cx="28" cy="82" r="4" fill="#141418" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="252" cy="34" r="4" fill="#141418" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="252" cy="80" r="4" fill="#141418" stroke="#F06078" strokeWidth="1.4" />
        </g>
        <g className="anim-float-slow">
          <circle cx="140" cy="56" r="14" fill="#D01840" fillOpacity="0.18" stroke="#D01840" strokeWidth="1.5" />
          <circle cx="140" cy="56" r="4.5" fill="#F06078" />
        </g>
      </svg>
    );
  }

  if (kind === 'software') {
    const heights = [26, 48, 34, 68, 42, 76, 54, 38, 62, 30, 52, 40];
    return (
      <svg
        viewBox="0 0 280 112"
        aria-hidden="true"
        className="w-full h-28 overflow-visible"
      >
        <line
          x1="20"
          y1="92"
          x2="260"
          y2="92"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        {heights.map((h, i) => {
          const x = 32 + i * 19;
          const isAccent = i === 3 || i === 5 || i === 8;
          return (
            <rect
              key={i}
              x={x}
              y={92 - h}
              width="7"
              height={h}
              rx="3.5"
              fill={isAccent ? '#D01840' : 'currentColor'}
              fillOpacity={isAccent ? 0.92 : 0.22}
              className="anim-eq-bar"
              style={{
                animationDelay: `${(i % 5) * -0.35}s`,
                animationDuration: `${1.6 + (i % 3) * 0.35}s`,
              }}
            />
          );
        })}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 112"
      aria-hidden="true"
      className="w-full h-28 overflow-visible"
    >
      <defs>
        <linearGradient id="pillar-wave-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#D01840" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#F06078" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#D01840" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round">
        <path
          d="M 16 58 Q 62 22 108 58 T 200 58 T 264 58"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1.4"
        />
        <path
          d="M 16 58 Q 62 94 108 58 T 200 58 T 264 58"
          stroke="url(#pillar-wave-grad)"
          strokeWidth="2"
          className="anim-dash-flow"
        />
        <path
          d="M 16 58 Q 62 34 108 58 T 200 58 T 264 58"
          stroke="#F06078"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          className="anim-dash-flow"
          style={{ animationDelay: '-1.4s' }}
        />
      </g>
      <g className="anim-float-slow">
        <rect
          x="122"
          y="38"
          width="36"
          height="36"
          rx="10"
          fill="#0A0A0C"
          stroke="#D01840"
          strokeWidth="1.4"
        />
        <polygon points="136,49 136,63 149,56" fill="#F06078" />
      </g>
    </svg>
  );
};
