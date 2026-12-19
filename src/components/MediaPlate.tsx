import { useState } from 'react';
import { Compass } from 'lucide-react';

interface MediaPlateProps {
  src?: string;
  alt: string;
  plateCode: string;
  plateTone?: 'emerald' | 'gold' | 'earth' | 'sand';
  className?: string;
  captionHint?: string;
  priority?: boolean;
}

const TONE_STYLES = {
  emerald: {
    bg: 'from-[#0D3529] via-[#164A35] to-[#1F5E44]',
    stroke: '#D6A84B',
    text: 'text-[#F8F6EF]',
    sub: 'text-[#E8D9B9]/85',
  },
  gold: {
    bg: 'from-[#3A2B18] via-[#594122] to-[#76543A]',
    stroke: '#E8D9B9',
    text: 'text-[#F8F6EF]',
    sub: 'text-[#E8D9B9]/85',
  },
  earth: {
    bg: 'from-[#4A3525] via-[#654933] to-[#76543A]',
    stroke: '#E8D9B9',
    text: 'text-[#F8F6EF]',
    sub: 'text-[#F8F6EF]/80',
  },
  sand: {
    bg: 'from-[#DFCFAF] via-[#E8D9B9] to-[#D6C39A]',
    stroke: '#164A35',
    text: 'text-[#0D3529]',
    sub: 'text-[#164A35]/80',
  },
};

export function MediaPlate({
  src,
  alt,
  plateCode,
  plateTone = 'emerald',
  className = 'w-full h-full',
  captionHint,
  priority = false,
}: MediaPlateProps) {
  const [failed, setFailed] = useState(false);
  const tone = TONE_STYLES[plateTone];

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-gradient-to-br ${tone.bg} flex flex-col justify-between p-5 ${className}`}
    >
      {/* Subtle topographic contour SVG motif representing Dambulla's granite hills & dry-zone tanks */}
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
      >
        <path
          d="M-20 220 C 70 150, 140 240, 230 175 C 310 120, 360 150, 420 110"
          fill="none"
          stroke={tone.stroke}
          strokeWidth="1.2"
        />
        <path
          d="M-20 180 C 80 110, 150 205, 245 140 C 325 85, 370 115, 420 80"
          fill="none"
          stroke={tone.stroke}
          strokeWidth="1"
        />
        <path
          d="M-20 140 C 90 75, 160 170, 260 105 C 335 55, 375 80, 420 50"
          fill="none"
          stroke={tone.stroke}
          strokeWidth="0.8"
        />
        <ellipse
          cx="290"
          cy="195"
          rx="62"
          ry="34"
          fill="none"
          stroke={tone.stroke}
          strokeWidth="1"
        />
        <ellipse
          cx="290"
          cy="195"
          rx="38"
          ry="20"
          fill="none"
          stroke={tone.stroke}
          strokeWidth="0.8"
        />
        <line x1="28" y1="28" x2="72" y2="28" stroke={tone.stroke} strokeWidth="1" />
        <line x1="28" y1="272" x2="372" y2="272" stroke={tone.stroke} strokeWidth="0.6" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-xs tracking-widest uppercase">
        <span className={`font-medium tabular-nums ${tone.sub}`}>{plateCode}</span>
        <Compass className={`w-4 h-4 ${tone.sub}`} aria-hidden="true" />
      </div>

      <div className="relative z-10 mt-auto">
        <p className={`font-display text-2xl leading-tight font-semibold ${tone.text}`}>
          {alt}
        </p>
        {captionHint && (
          <p className={`mt-1.5 text-xs leading-relaxed ${tone.sub}`}>
            {captionHint}
          </p>
        )}
      </div>
    </div>
  );
}
