import React from 'react';
import { Volume2 } from 'lucide-react';

export type MascotMood =
  | 'welcome'
  | 'listen'
  | 'encourage'
  | 'celebrate'
  | 'tryAgain'
  | 'trophy';

interface RobotMascotProps {
  mood?: MascotMood;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  onSpeakMessage?: () => void;
  isSpeaking?: boolean;
  compact?: boolean;
}

export const RobotMascot: React.FC<RobotMascotProps> = ({
  mood = 'welcome',
  message,
  size = 'md',
  onSpeakMessage,
  isSpeaking = false,
  compact = false,
}) => {
  const dimensions =
    size === 'lg'
      ? 'w-32 h-32 sm:w-40 sm:h-40'
      : size === 'sm'
      ? 'w-16 h-16 sm:w-20 sm:h-20'
      : 'w-20 h-20 sm:w-24 sm:h-24';

  const antennaColor =
    mood === 'celebrate' || mood === 'trophy'
      ? '#F59E0B'
      : mood === 'tryAgain'
      ? '#FB7185'
      : mood === 'listen'
      ? '#38BDF8'
      : '#14B8A6';

  return (
    <div
      className={`flex items-center gap-3 sm:gap-4 ${
        compact ? 'flex-row' : 'flex-row'
      }`}
    >
      {/* Animated SVG Digital Robot "Bibo" */}
      <button
        type="button"
        onClick={onSpeakMessage}
        aria-label="استمع إلى بيبو"
        className={`relative shrink-0 ${dimensions} focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 rounded-full transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer`}
      >
        <svg
          viewBox="0 0 160 160"
          className={`w-full h-full drop-shadow-md ${
            mood === 'celebrate' || mood === 'trophy'
              ? 'animate-bounce'
              : 'animate-gentle-float'
          }`}
          role="img"
          aria-label="الروبوت بيبو"
        >
          <defs>
            <linearGradient id="biboBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
            <linearGradient id="biboHead" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
            <linearGradient id="biboVisor" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#1E3A5F" />
            </linearGradient>
          </defs>

          {/* Soft Ground Shadow */}
          <ellipse cx="80" cy="148" rx="34" ry="7" fill="#0F172A" opacity="0.1" />

          {/* Antenna */}
          <line
            x1="80"
            y1="22"
            x2="80"
            y2="38"
            stroke="#0F766E"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="80" cy="18" r="9" fill={antennaColor} />
          <circle cx="77" cy="15" r="3" fill="#FFFFFF" opacity="0.8" />

          {/* Sound waves around antenna when speaking or listening */}
          {(isSpeaking || mood === 'listen') && (
            <g stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="round">
              <path d="M62 18 Q56 12 62 6" opacity="0.85" />
              <path d="M98 18 Q104 12 98 6" opacity="0.85" />
            </g>
          )}

          {/* Robot Torso */}
          <rect
            x="48"
            y="102"
            width="64"
            height="38"
            rx="18"
            fill="url(#biboBody)"
            stroke="#0F766E"
            strokeWidth="3"
          />
          {/* Chest badge / heart star */}
          <rect
            x="64"
            y="112"
            width="32"
            height="18"
            rx="9"
            fill="#F0FDFA"
            opacity="0.92"
          />
          {mood === 'trophy' || mood === 'celebrate' ? (
            <path
              d="M80 114 L82.5 119 L88 119.5 L83.8 123 L85 128.5 L80 125.5 L75 128.5 L76.2 123 L72 119.5 L77.5 119 Z"
              fill="#F59E0B"
            />
          ) : (
            <g>
              <circle cx="73" cy="121" r="3.2" fill="#0EA5E9" />
              <circle cx="87" cy="121" r="3.2" fill="#F59E0B" />
            </g>
          )}

          {/* Left Arm */}
          <path
            d={
              mood === 'welcome' || mood === 'celebrate' || mood === 'trophy'
                ? 'M48 114 Q30 98 26 84'
                : 'M48 114 Q32 120 34 130'
            }
            stroke="#0D9488"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
          <circle
            cx={
              mood === 'welcome' || mood === 'celebrate' || mood === 'trophy'
                ? 25
                : 34
            }
            cy={
              mood === 'welcome' || mood === 'celebrate' || mood === 'trophy'
                ? 82
                : 131
            }
            r="6.5"
            fill="#F59E0B"
          />

          {/* Right Arm */}
          <path
            d={
              mood === 'celebrate' || mood === 'trophy'
                ? 'M112 114 Q130 98 134 84'
                : 'M112 114 Q128 120 126 130'
            }
            stroke="#0D9488"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
          <circle
            cx={mood === 'celebrate' || mood === 'trophy' ? 135 : 126}
            cy={mood === 'celebrate' || mood === 'trophy' ? 82 : 131}
            r="6.5"
            fill="#F59E0B"
          />

          {/* Ear Speakers */}
          <rect
            x="24"
            y="58"
            width="12"
            height="28"
            rx="6"
            fill="#F59E0B"
            stroke="#B45309"
            strokeWidth="2.5"
          />
          <rect
            x="124"
            y="58"
            width="12"
            height="28"
            rx="6"
            fill="#F59E0B"
            stroke="#B45309"
            strokeWidth="2.5"
          />

          {/* Rounded Head */}
          <rect
            x="34"
            y="36"
            width="92"
            height="70"
            rx="28"
            fill="url(#biboHead)"
            stroke="#0EA5E9"
            strokeWidth="3.5"
          />

          {/* Face Visor */}
          <rect
            x="44"
            y="48"
            width="72"
            height="46"
            rx="18"
            fill="url(#biboVisor)"
          />
          {/* Visor subtle highlight */}
          <path
            d="M52 54 Q80 49 106 54"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.22"
            fill="none"
          />

          {/* Expressive Eyes based on Mood */}
          {mood === 'celebrate' || mood === 'trophy' ? (
            <g fill="#FBBF24">
              {/* Starry happy eyes */}
              <path d="M64 60 L66.5 65.5 L72.5 66 L68 70 L69.5 76 L64 73 L58.5 76 L60 70 L55.5 66 L61.5 65.5 Z" />
              <path d="M96 60 L98.5 65.5 L104.5 66 L100 70 L101.5 76 L96 73 L90.5 76 L92 70 L87.5 66 L93.5 65.5 Z" />
            </g>
          ) : mood === 'tryAgain' ? (
            <g>
              {/* Warm encouraging eyes */}
              <circle cx="64" cy="68" r="6.5" fill="#38BDF8" />
              <circle cx="96" cy="68" r="6.5" fill="#38BDF8" />
              <circle cx="66" cy="66" r="2.2" fill="#FFFFFF" />
              <circle cx="98" cy="66" r="2.2" fill="#FFFFFF" />
            </g>
          ) : mood === 'encourage' ? (
            <g stroke="#38BDF8" strokeWidth="4.5" strokeLinecap="round" fill="none">
              <path d="M56 70 Q64 60 72 70" />
              <path d="M88 70 Q96 60 104 70" />
            </g>
          ) : (
            <g>
              <circle cx="64" cy="67" r="7" fill="#38BDF8" />
              <circle cx="96" cy="67" r="7" fill="#38BDF8" />
              <circle cx="66.5" cy="64.5" r="2.6" fill="#FFFFFF" />
              <circle cx="98.5" cy="64.5" r="2.6" fill="#FFFFFF" />
            </g>
          )}

          {/* Cheek Blush */}
          <ellipse cx="52" cy="79" rx="5" ry="3" fill="#FB7185" opacity="0.55" />
          <ellipse cx="108" cy="79" rx="5" ry="3" fill="#FB7185" opacity="0.55" />

          {/* Expressive Mouth */}
          {mood === 'celebrate' || mood === 'trophy' ? (
            <path
              d="M68 80 Q80 92 92 80 Z"
              fill="#FBBF24"
              stroke="#FBBF24"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ) : mood === 'tryAgain' ? (
            <path
              d="M71 83 Q80 87 89 83"
              stroke="#38BDF8"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <path
              d="M70 80 Q80 89 90 80"
              stroke="#38BDF8"
              strokeWidth="3.8"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* Trophy crown on trophy mood */}
          {mood === 'trophy' && (
            <path
              d="M60 36 L66 22 L75 30 L80 19 L85 30 L94 22 L100 36 Z"
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </button>

      {/* Egyptian Arabic Speech Bubble */}
      {message && (
        <div className="relative bg-white border-2 border-sky-200 rounded-2xl px-4 py-3 shadow-sm max-w-md flex items-center gap-3">
          {/* Speech tail pointing right toward robot in RTL */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-r-2 border-t-2 border-sky-200 rotate-45"
          />
          <p className="text-base sm:text-lg font-bold text-slate-800 leading-snug">
            {message}
          </p>
          {onSpeakMessage && (
            <button
              type="button"
              onClick={onSpeakMessage}
              aria-label="إعادة سماع كلام بيبو"
              className="shrink-0 w-10 h-10 rounded-xl bg-sky-50 hover:bg-sky-100 active:scale-95 text-sky-700 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <Volume2 className={`w-5 h-5 ${isSpeaking ? 'text-amber-500' : ''}`} />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
