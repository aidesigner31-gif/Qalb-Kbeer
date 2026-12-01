import React from 'react';
import type { IllustrationKey } from '../../data/curriculum';
import { renderSession1to2Art } from './Session1to2Art';
import { renderSession3to6Art } from './Session3to6Art';

interface VocabIllustrationProps {
  illustrationKey: IllustrationKey;
  className?: string;
}

export const VocabIllustration: React.FC<VocabIllustrationProps> = ({
  illustrationKey,
  className = 'w-full h-full',
}) => {
  const artwork =
    renderSession1to2Art(illustrationKey) ??
    renderSession3to6Art(illustrationKey);

  return <div className={className}>{artwork}</div>;
};

interface SessionCoverProps {
  sessionId: number;
  className?: string;
}

/**
 * Unique cohesive cover illustration for each of the 7 sessions on the Dashboard.
 */
export const SessionCoverIllustration: React.FC<SessionCoverProps> = ({
  sessionId,
  className = 'w-full h-full',
}) => {
  switch (sessionId) {
    case 1: // Device & Touch
      return (
        <div className={className}>
          <svg viewBox="0 0 220 130" className="w-full h-full" role="img" aria-label="الجهاز واللمس">
            <rect width="220" height="130" rx="18" fill="#CCFBF1" />
            <rect x="44" y="20" width="132" height="90" rx="16" fill="#0F766E" />
            <rect x="54" y="28" width="112" height="74" rx="10" fill="#F0FDFA" />
            <circle cx="90" cy="64" r="18" fill="#14B8A6" opacity="0.3" />
            <circle cx="90" cy="64" r="10" fill="#0D9488" />
            <rect x="116" y="46" width="38" height="12" rx="6" fill="#F59E0B" />
            <rect x="116" y="66" width="32" height="12" rx="6" fill="#38BDF8" />
            {/* Touch hand */}
            <circle cx="96" cy="84" r="12" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.5" />
          </svg>
        </div>
      );

    case 2: // Icons, Apps & Writing
      return (
        <div className={className}>
          <svg viewBox="0 0 220 130" className="w-full h-full" role="img" aria-label="الأيقونات والكتابة">
            <rect width="220" height="130" rx="18" fill="#E0F2FE" />
            <rect x="34" y="24" width="44" height="44" rx="13" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="88" y="24" width="44" height="44" rx="13" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="142" y="24" width="44" height="44" rx="13" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="3" />
            <text x="110" y="54" textAnchor="middle" fontSize="24" fontWeight="800" fill="#FFFFFF" fontFamily="Baloo Bhaijaan 2, Tajawal, sans-serif">أ</text>
            {/* Keyboard bar */}
            <rect x="40" y="82" width="140" height="30" rx="10" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="3" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={52 + i * 24} y={90} width="18" height="14" rx="4" fill="#BAE6FD" />
            ))}
          </svg>
        </div>
      );

    case 3: // Files & Folders
      return (
        <div className={className}>
          <svg viewBox="0 0 220 130" className="w-full h-full" role="img" aria-label="الملفات والمجلدات">
            <rect width="220" height="130" rx="18" fill="#FEF3C7" />
            <path d="M50 38 C50 31 56 26 63 26 L100 26 L112 38 L160 38 C167 38 172 44 172 50 L172 104 C172 110 167 115 160 115 L63 115 C56 115 50 110 50 104 Z" fill="#D97706" />
            <rect x="74" y="34" width="44" height="54" rx="8" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="3" />
            <rect x="108" y="38" width="44" height="54" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="3" />
            <path d="M44 58 L176 58 L170 115 L52 115 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
          </svg>
        </div>
      );

    case 4: // Internet, Search & Ads
      return (
        <div className={className}>
          <svg viewBox="0 0 220 130" className="w-full h-full" role="img" aria-label="الإنترنت والبحث">
            <rect width="220" height="130" rx="18" fill="#FFE4E6" />
            {/* Globe */}
            <circle cx="84" cy="66" r="34" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="4" />
            <ellipse cx="84" cy="66" rx="16" ry="34" fill="none" stroke="#BAE6FD" strokeWidth="2.5" />
            <line x1="50" y1="66" x2="118" y2="66" stroke="#BAE6FD" strokeWidth="2.5" />
            {/* Magnifier */}
            <circle cx="148" cy="58" r="22" fill="#FFFFFF" stroke="#E11D48" strokeWidth="6" />
            <line x1="164" y1="74" x2="184" y2="96" stroke="#E11D48" strokeWidth="8" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 5: // Learning Platforms & Safety
      return (
        <div className={className}>
          <svg viewBox="0 0 220 130" className="w-full h-full" role="img" aria-label="منصات التعلم والأمان">
            <rect width="220" height="130" rx="18" fill="#EDE9FE" />
            {/* Shield */}
            <path d="M110 18 L158 34 L158 68 C158 96 110 114 110 114 C110 114 62 96 62 68 L62 34 Z" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="4" />
            {/* Padlock inside */}
            <path d="M96 60 L96 48 A14 14 0 0 1 124 48 L124 60" fill="none" stroke="#FDE047" strokeWidth="6" strokeLinecap="round" />
            <rect x="88" y="58" width="44" height="34" rx="9" fill="#F59E0B" />
            <circle cx="110" cy="75" r="5" fill="#78350F" />
          </svg>
        </div>
      );

    case 6: // AI & Verification
      return (
        <div className={className}>
          <svg viewBox="0 0 220 130" className="w-full h-full" role="img" aria-label="الذكاء الاصطناعي والتحقق">
            <rect width="220" height="130" rx="18" fill="#D1FAE5" />
            {/* Friendly AI Robot head */}
            <line x1="94" y1="22" x2="94" y2="34" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
            <circle cx="94" cy="20" r="6" fill="#F59E0B" />
            <rect x="54" y="34" width="80" height="62" rx="18" fill="#FFFFFF" stroke="#059669" strokeWidth="4" />
            <rect x="64" y="46" width="60" height="36" rx="10" fill="#0F172A" />
            <circle cx="82" cy="62" r="5" fill="#34D399" />
            <circle cx="106" cy="62" r="5" fill="#34D399" />
            {/* Check badge */}
            <circle cx="156" cy="78" r="24" fill="#10B981" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M145 78 L153 86 L168 69" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );

    case 7: // Final Review Challenge
    default:
      return (
        <div className={className}>
          <svg viewBox="0 0 220 130" className="w-full h-full" role="img" aria-label="تحدي المراجعة النهائي">
            <rect width="220" height="130" rx="18" fill="#E0E7FF" />
            {/* Golden Trophy */}
            <path d="M84 30 L136 30 L130 70 C128 84 92 84 90 70 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="3.5" />
            <path d="M84 38 C64 38 64 64 88 64" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
            <path d="M136 38 C156 38 156 64 132 64" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
            <rect x="102" y="80" width="16" height="18" fill="#D97706" />
            <rect x="82" y="96" width="56" height="14" rx="6" fill="#4F46E5" />
            {/* Stars */}
            <path d="M52 34 L55 41 L62 42 L57 47 L58 54 L52 50 L46 54 L47 47 L42 42 L49 41 Z" fill="#F59E0B" />
            <path d="M168 34 L171 41 L178 42 L173 47 L174 54 L168 50 L162 54 L163 47 L158 42 L165 41 Z" fill="#F59E0B" />
          </svg>
        </div>
      );
  }
};
