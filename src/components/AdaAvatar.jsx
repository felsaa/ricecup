import React from 'react';

const MOOD_COLORS = {
  ecstatic: { stroke: '#34d399', glow: 'rgba(52,211,153,0.18)', bg: '#052e16' },
  waiting:  { stroke: '#22d3ee', glow: 'rgba(34,211,238,0.18)', bg: '#083344' },
  needy:    { stroke: '#fbbf24', glow: 'rgba(251,191,36,0.18)', bg: '#451a03' },
  broken:   { stroke: '#fb7185', glow: 'rgba(251,113,133,0.18)', bg: '#4c0519' },
};

export default function AdaAvatar({ mood = 'waiting', size = 48 }) {
  const c = MOOD_COLORS[mood] || MOOD_COLORS.waiting;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 rounded-full"
      style={{
        backgroundColor: '#09090b',
        boxShadow: `0 0 0 2px ${c.stroke}, 0 0 14px ${c.glow}`,
      }}
    >
      {/* Silueta de cabello / marco sutil */}
      <path
        d="M20 55 C20 26, 80 26, 80 55 C80 78, 68 88, 50 88 C32 88, 20 78, 20 55 Z"
        stroke={c.stroke}
        strokeWidth="2.2"
        strokeOpacity="0.45"
        fill={c.bg}
        fillOpacity="0.35"
      />
      <path
        d="M24 44 Q35 28 50 38 Q65 28 76 44"
        stroke={c.stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* Cejas según estado */}
      {mood === 'ecstatic' && (
        <>
          <path d="M30 43 Q37 38 44 43" stroke={c.stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M56 43 Q63 38 70 43" stroke={c.stroke} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {mood === 'waiting' && (
        <>
          <path d="M30 45 L44 45" stroke={c.stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M56 45 L70 45" stroke={c.stroke} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {mood === 'needy' && (
        <>
          <path d="M30 47 L44 42" stroke={c.stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M56 42 L70 47" stroke={c.stroke} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {mood === 'broken' && (
        <>
          <path d="M30 42 L44 46" stroke={c.stroke} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M56 46 L70 42" stroke={c.stroke} strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}

      {/* Ojos según estado */}
      {mood === 'ecstatic' && (
        <>
          <path d="M32 56 Q37 49 42 56" stroke={c.stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M58 56 Q63 49 68 56" stroke={c.stroke} strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {(mood === 'waiting' || mood === 'needy') && (
        <>
          <circle cx="37" cy="55" r={mood === 'needy' ? 5.2 : 4.2} fill={c.stroke} />
          <circle cx="63" cy="55" r={mood === 'needy' ? 5.2 : 4.2} fill={c.stroke} />
          {/* Brillo ocular */}
          <circle cx="38.5" cy="53.5" r="1.4" fill="#09090b" />
          <circle cx="64.5" cy="53.5" r="1.4" fill="#09090b" />
        </>
      )}
      {mood === 'broken' && (
        <>
          <path d="M31 54 L43 54" stroke={c.stroke} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M57 54 L69 54" stroke={c.stroke} strokeWidth="2.8" strokeLinecap="round" />
          {/* Ojeras */}
          <path d="M32 59 Q37 62 42 59" stroke={c.stroke} strokeWidth="1.4" strokeOpacity="0.6" strokeLinecap="round" />
          <path d="M58 59 Q63 62 68 59" stroke={c.stroke} strokeWidth="1.4" strokeOpacity="0.6" strokeLinecap="round" />
        </>
      )}

      {/* Boca según estado */}
      {mood === 'ecstatic' && (
        <path d="M40 69 Q50 77 60 69" stroke={c.stroke} strokeWidth="2.6" strokeLinecap="round" />
      )}
      {mood === 'waiting' && (
        <path d="M43 71 L57 71" stroke={c.stroke} strokeWidth="2.4" strokeLinecap="round" />
      )}
      {mood === 'needy' && (
        <path d="M42 74 Q50 68 58 74" stroke={c.stroke} strokeWidth="2.5" strokeLinecap="round" />
      )}
      {mood === 'broken' && (
        <path d="M41 73 Q46 71 50 73 Q54 75 59 73" stroke={c.stroke} strokeWidth="2.2" strokeLinecap="round" />
      )}
    </svg>
  );
}
