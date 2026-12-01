import React from 'react';
import type { IllustrationKey } from '../../data/curriculum';

/**
 * Storybook-style vector illustrations for Session 1 (8 items) & Session 2 (8 items).
 * Carefully designed to visually communicate each concept clearly to ages 6-9
 * WITHOUT printing the target Arabic vocabulary word inside the illustration.
 */
export function renderSession1to2Art(key: IllustrationKey): React.ReactNode | null {
  switch (key) {
    /* ==================== SESSION 1 ==================== */
    case 'screen': // الشاشة: glowing tablet screen
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="شاشة مضيئة">
          <defs>
            <linearGradient id="s1ScreenBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#CCFBF1" />
            </linearGradient>
            <linearGradient id="s1Glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#FEF08A" />
            </linearGradient>
          </defs>
          <rect width="320" height="220" rx="24" fill="url(#s1ScreenBg)" />
          {/* Radiant glow rays behind screen */}
          <g stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" opacity="0.75">
            <line x1="160" y1="12" x2="160" y2="26" />
            <line x1="60" y1="30" x2="72" y2="42" />
            <line x1="260" y1="30" x2="248" y2="42" />
            <line x1="34" y1="110" x2="48" y2="110" />
            <line x1="272" y1="110" x2="286" y2="110" />
          </g>
          {/* Tablet frame */}
          <rect x="64" y="38" width="192" height="144" rx="22" fill="#1E293B" />
          {/* Glowing screen surface */}
          <rect x="78" y="50" width="164" height="120" rx="14" fill="url(#s1Glow)" />
          {/* Friendly sunshine & clouds on screen */}
          <circle cx="114" cy="84" r="18" fill="#FEF08A" />
          <path d="M92 152 Q125 112 162 142 Q196 105 228 152 Z" fill="#0D9488" opacity="0.85" />
          <path d="M168 88 Q176 74 190 78 Q198 70 208 78 Q218 78 218 88 Z" fill="#FFFFFF" opacity="0.92" />
          {/* Screen glass sheen */}
          <path d="M90 58 L134 58 L98 118 L86 118 Z" fill="#FFFFFF" opacity="0.28" />
          {/* Glowing border highlight */}
          <rect x="78" y="50" width="164" height="120" rx="14" fill="none" stroke="#FFFFFF" strokeWidth="3.5" opacity="0.85" />
        </svg>
      );

    case 'keyboard': // لوحة المفاتيح: visible keyboard
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="لوحة مفاتيح ملونة">
          <rect width="320" height="220" rx="24" fill="#ECFEFF" />
          {/* Cable */}
          <path d="M160 56 C160 28 195 26 205 14" fill="none" stroke="#0F766E" strokeWidth="6" strokeLinecap="round" />
          {/* Keyboard base */}
          <rect x="30" y="58" width="260" height="120" rx="20" fill="#0F766E" />
          <rect x="30" y="52" width="260" height="118" rx="20" fill="#14B8A6" />
          <rect x="42" y="64" width="236" height="94" rx="12" fill="#F0FDFA" />
          {/* Row 1 keys */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={`r1-${i}`}
              x={52 + i * 27}
              y={74}
              width="22"
              height="20"
              rx="5"
              fill={i === 7 ? '#F43F5E' : '#FFFFFF'}
              stroke="#99F6E4"
              strokeWidth="2"
            />
          ))}
          {/* Row 2 keys */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect
              key={`r2-${i}`}
              x={62 + i * 28}
              y={101}
              width="23"
              height="20"
              rx="5"
              fill={i === 3 ? '#F59E0B' : '#FFFFFF'}
              stroke="#99F6E4"
              strokeWidth="2"
            />
          ))}
          {/* Row 3 spacebar + side keys */}
          <rect x="52" y="128" width="38" height="20" rx="5" fill="#38BDF8" />
          <rect x="96" y="128" width="126" height="20" rx="5" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="2" />
          <rect x="228" y="128" width="40" height="20" rx="5" fill="#F59E0B" />
        </svg>
      );

    case 'mouse': // الماوس: computer mouse
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="فأرة كمبيوتر">
          <rect width="320" height="220" rx="24" fill="#F0F9FF" />
          {/* Mousepad */}
          <ellipse cx="160" cy="182" rx="95" ry="18" fill="#BAE6FD" />
          {/* Curvy cable */}
          <path d="M160 54 C160 22 212 22 218 40 C224 58 260 44 268 24" fill="none" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
          {/* Mouse body */}
          <rect x="108" y="52" width="104" height="132" rx="50" fill="#FFFFFF" stroke="#0284C7" strokeWidth="5" />
          {/* Left & right click buttons */}
          <path d="M111 106 L209 106" stroke="#BAE6FD" strokeWidth="4" />
          <path d="M160 54 L160 106" stroke="#BAE6FD" strokeWidth="4" />
          <path d="M112 104 C112 72 132 55 158 55 L158 104 Z" fill="#38BDF8" opacity="0.32" />
          {/* Scroll wheel */}
          <rect x="152" y="68" width="16" height="28" rx="8" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
          {/* Pointer arrow icon beside mouse */}
          <path d="M62 66 L86 92 L74 94 L80 110 L71 114 L65 98 L56 105 Z" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );

    case 'tablet': // التابلت: tablet device
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="جهاز تابلت">
          <rect width="320" height="220" rx="24" fill="#ECFEFF" />
          {/* Shadow */}
          <ellipse cx="160" cy="194" rx="96" ry="12" fill="#0F766E" opacity="0.14" />
          {/* Tablet colorful case */}
          <rect x="72" y="28" width="176" height="156" rx="24" fill="#0D9488" />
          <rect x="80" y="36" width="160" height="140" rx="18" fill="#1E293B" />
          {/* Screen with playful app icons */}
          <rect x="92" y="46" width="136" height="114" rx="10" fill="#F8FAFC" />
          <rect x="104" y="58" width="32" height="32" rx="9" fill="#F43F5E" />
          <rect x="144" y="58" width="32" height="32" rx="9" fill="#F59E0B" />
          <rect x="184" y="58" width="32" height="32" rx="9" fill="#0EA5E9" />
          <rect x="104" y="102" width="32" height="32" rx="9" fill="#8B5CF6" />
          <rect x="144" y="102" width="32" height="32" rx="9" fill="#10B981" />
          <rect x="184" y="102" width="32" height="32" rx="9" fill="#EC4899" />
          {/* Camera & home button */}
          <circle cx="160" cy="41" r="2.8" fill="#64748B" />
          <circle cx="160" cy="168" r="5" fill="#94A3B8" />
        </svg>
      );

    case 'press': // اضغط: finger pressing an icon
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="إصبع يضغط على أيقونة">
          <rect width="320" height="220" rx="24" fill="#FFFBEB" />
          {/* Tablet surface */}
          <rect x="44" y="28" width="232" height="156" rx="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="5" />
          {/* Target colorful button */}
          <circle cx="152" cy="96" r="44" fill="#FEF3C7" />
          <circle cx="152" cy="96" r="32" fill="#FDE68A" />
          <rect x="128" y="72" width="48" height="48" rx="14" fill="#F43F5E" />
          <path d="M152 82 L156 91 L166 92 L158 99 L160 109 L152 104 L144 109 L146 99 L138 92 L148 91 Z" fill="#FFFFFF" />
          {/* Tap impact lines */}
          <g stroke="#F59E0B" strokeWidth="4" strokeLinecap="round">
            <line x1="152" y1="42" x2="152" y2="54" />
            <line x1="108" y1="64" x2="118" y2="72" />
            <line x1="196" y1="64" x2="186" y2="72" />
          </g>
          {/* Cartoon hand pointing and pressing */}
          <g transform="translate(148, 102)">
            <path d="M10 8 C10 -2 24 -2 24 8 L24 44 C34 40 48 48 48 64 L48 84 C48 98 34 106 16 106 C-2 106 -14 94 -14 76 L-14 54 C-14 44 -2 42 4 48 L10 52 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="3.5" strokeLinejoin="round" />
            <rect x="13" y="4" width="8" height="11" rx="4" fill="#FED7AA" />
          </g>
        </svg>
      );

    case 'swipe': // مرر: finger swiping across a screen
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="إصبع يمرر على الشاشة">
          <rect width="320" height="220" rx="24" fill="#F0F9FF" />
          {/* Screen frame */}
          <rect x="38" y="30" width="244" height="148" rx="20" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="5" />
          {/* Sliding cards on screen */}
          <rect x="58" y="54" width="66" height="72" rx="12" fill="#BAE6FD" />
          <rect x="136" y="48" width="76" height="84" rx="14" fill="#0EA5E9" />
          <circle cx="174" cy="84" r="16" fill="#FEF08A" />
          <rect x="224" y="54" width="40" height="72" rx="12" fill="#E0F2FE" />
          {/* Motion swipe arrow */}
          <path d="M226 148 L96 148" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" strokeDasharray="1 0" />
          <path d="M112 134 L92 148 L112 162" fill="none" stroke="#F59E0B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          {/* Hand swiping */}
          <g transform="translate(182, 132)">
            <path d="M8 6 C8 -4 22 -4 22 6 L22 36 C32 32 44 40 44 54 L44 68 C44 80 30 86 14 86 C-2 86 -12 76 -12 62 L-12 44 C-12 36 -2 34 4 40 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="3.5" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'zoom': // كبر: two fingers enlarging an image
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="إصبعان يكبران صورة">
          <rect width="320" height="220" rx="24" fill="#F5F3FF" />
          {/* Screen */}
          <rect x="44" y="24" width="232" height="172" rx="22" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="5" />
          {/* Enlarging photo card */}
          <rect x="92" y="48" width="136" height="106" rx="16" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="3" strokeDasharray="7 5" />
          <rect x="114" y="66" width="92" height="70" rx="12" fill="#38BDF8" />
          <circle cx="140" cy="88" r="10" fill="#FDE047" />
          <path d="M118 134 L146 102 L168 122 L186 106 L204 134 Z" fill="#10B981" />
          {/* Diagonal expand arrows */}
          <g stroke="#F43F5E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <line x1="126" y1="84" x2="78" y2="48" />
            <polyline points="78,64 78,48 94,48" />
            <line x1="194" y1="124" x2="242" y2="160" />
            <polyline points="242,144 242,160 226,160" />
          </g>
          {/* Two fingertips touching corners */}
          <circle cx="106" cy="68" r="14" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
          <circle cx="214" cy="140" r="14" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
        </svg>
      );

    case 'drag': // اسحب: finger dragging an object
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="إصبع يسحب شكلاً">
          <rect width="320" height="220" rx="24" fill="#ECFDF5" />
          <rect x="38" y="28" width="244" height="164" rx="22" fill="#FFFFFF" stroke="#10B981" strokeWidth="5" />
          {/* Original dashed spot */}
          <rect x="64" y="72" width="58" height="58" rx="14" fill="#D1FAE5" stroke="#10B981" strokeWidth="3.5" strokeDasharray="7 6" />
          {/* Curved drag trail */}
          <path d="M126 98 Q164 62 198 86" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" strokeDasharray="8 8" />
          <path d="M188 76 L202 88 L186 94" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Dragged colorful star block */}
          <rect x="198" y="64" width="60" height="60" rx="15" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
          <path d="M228 76 L232 87 L244 88 L235 96 L238 108 L228 101 L218 108 L221 96 L212 88 L224 87 Z" fill="#FFFFFF" />
          {/* Finger holding and dragging the block */}
          <g transform="translate(216, 108)">
            <path d="M8 6 C8 -4 22 -4 22 6 L22 38 C32 34 44 42 44 56 L44 70 C44 82 30 88 14 88 C-2 88 -12 78 -12 64 L-12 46 C-12 38 -2 36 4 42 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="3.5" strokeLinejoin="round" />
          </g>
        </svg>
      );

    /* ==================== SESSION 2 ==================== */
    case 'icon': // أيقونة: colorful application icon
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="أيقونة تطبيق ملونة">
          <rect width="320" height="220" rx="24" fill="#F0F9FF" />
          {/* Soft decorative shapes */}
          <circle cx="74" cy="64" r="14" fill="#BAE6FD" />
          <circle cx="248" cy="156" r="18" fill="#FDE68A" />
          {/* Big glossy rounded app icon */}
          <rect x="96" y="42" width="128" height="128" rx="34" fill="#0284C7" />
          <rect x="96" y="34" width="128" height="128" rx="34" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="5" />
          {/* Cute paint palette / star motif inside icon */}
          <circle cx="160" cy="98" r="36" fill="#FFFFFF" />
          <path d="M160 72 L167 88 L184 90 L171 102 L175 118 L160 110 L145 118 L149 102 L136 90 L153 88 Z" fill="#F59E0B" />
          {/* Gloss */}
          <path d="M118 48 Q160 40 202 48" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.45" fill="none" />
        </svg>
      );

    case 'app': // تطبيق: application opening on a tablet
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="تطبيق يفتح على التابلت">
          <rect width="320" height="220" rx="24" fill="#EEF2FF" />
          {/* Tablet */}
          <rect x="52" y="28" width="216" height="164" rx="22" fill="#1E293B" />
          <rect x="64" y="40" width="192" height="140" rx="14" fill="#E0E7FF" />
          {/* Popped-out colorful app window */}
          <rect x="82" y="52" width="156" height="114" rx="16" fill="#FFFFFF" stroke="#6366F1" strokeWidth="4" />
          <rect x="82" y="52" width="156" height="28" rx="12" fill="#6366F1" />
          <circle cx="100" cy="66" r="5" fill="#FCA5A5" />
          <circle cx="116" cy="66" r="5" fill="#FDE047" />
          <circle cx="132" cy="66" r="5" fill="#6EE7B7" />
          {/* App playful content: music & puzzle shapes */}
          <rect x="98" y="92" width="54" height="58" rx="10" fill="#FEF3C7" />
          <circle cx="125" cy="121" r="16" fill="#F59E0B" />
          <rect x="164" y="92" width="58" height="24" rx="8" fill="#BAE6FD" />
          <rect x="164" y="124" width="58" height="26" rx="8" fill="#A7F3D0" />
        </svg>
      );

    case 'open': // افتح: finger opening an application
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="فتح تطبيق">
          <rect width="320" height="220" rx="24" fill="#ECFDF5" />
          {/* Expanding motion rings */}
          <rect x="66" y="34" width="188" height="136" rx="24" fill="#D1FAE5" stroke="#10B981" strokeWidth="4" strokeDasharray="8 6" />
          {/* App popping open */}
          <rect x="96" y="52" width="128" height="96" rx="20" fill="#10B981" />
          <rect x="108" y="64" width="104" height="72" rx="12" fill="#FFFFFF" />
          {/* Play / open triangle symbol */}
          <path d="M148 80 L182 100 L148 120 Z" fill="#10B981" stroke="#047857" strokeWidth="3" strokeLinejoin="round" />
          {/* Outward burst arrows */}
          <g stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round">
            <line x1="78" y1="48" x2="62" y2="34" />
            <line x1="242" y1="48" x2="258" y2="34" />
          </g>
          {/* Finger tapping */}
          <g transform="translate(154, 126)">
            <path d="M6 6 C6 -4 20 -4 20 6 L20 36 C30 32 42 40 42 54 L42 66 C42 78 28 84 12 84 C-4 84 -14 74 -14 60 L-14 44 C-14 36 -4 34 2 40 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="3.5" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'close': // أغلق: application closing
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="إغلاق تطبيق">
          <rect width="320" height="220" rx="24" fill="#FFF1F2" />
          {/* App window */}
          <rect x="64" y="42" width="192" height="136" rx="22" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="5" />
          <rect x="64" y="42" width="192" height="40" rx="18" fill="#FFE4E6" />
          {/* Dimmed content bars */}
          <rect x="88" y="102" width="144" height="18" rx="9" fill="#F1F5F9" />
          <rect x="112" y="132" width="96" height="18" rx="9" fill="#F1F5F9" />
          {/* Prominent red X Close button */}
          <circle cx="226" cy="62" r="28" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="5" />
          <g stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round">
            <line x1="215" y1="51" x2="237" y2="73" />
            <line x1="237" y1="51" x2="215" y2="73" />
          </g>
          {/* Finger tapping X */}
          <g transform="translate(220, 74)">
            <path d="M6 6 C6 -4 20 -4 20 6 L20 36 C30 32 42 40 42 54 L42 66 C42 78 28 84 12 84 C-4 84 -14 74 -14 60 L-14 44 C-14 36 -4 34 2 40 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="3.5" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'letter': // حرف: large Arabic letter (shows decorative 'أ' block, NOT the word 'حرف')
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="حرف عربي كبير">
          <rect width="320" height="220" rx="24" fill="#FEFCE8" />
          {/* Floating colorful sparkles */}
          <circle cx="64" cy="58" r="10" fill="#38BDF8" />
          <circle cx="258" cy="64" r="12" fill="#F43F5E" />
          <circle cx="246" cy="166" r="9" fill="#10B981" />
          {/* Wooden toy cube holding a single Arabic letter */}
          <rect x="96" y="42" width="128" height="136" rx="28" fill="#D97706" />
          <rect x="96" y="32" width="128" height="136" rx="28" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="5" />
          <rect x="112" y="48" width="96" height="104" rx="18" fill="#FFFBEB" />
          {/* Single big cheerful Arabic letter 'ب' */}
          <text
            x="160"
            y="122"
            textAnchor="middle"
            fontSize="72"
            fontWeight="800"
            fill="#0284C7"
            fontFamily="Baloo Bhaijaan 2, Tajawal, sans-serif"
          >
            ب
          </text>
        </svg>
      );

    case 'button': // زر: keyboard button
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="زر لوحة المفاتيح">
          <rect width="320" height="220" rx="24" fill="#F0F9FF" />
          {/* Surrounding faded keys */}
          <rect x="34" y="96" width="60" height="60" rx="14" fill="#E0F2FE" />
          <rect x="226" y="96" width="60" height="60" rx="14" fill="#E0F2FE" />
          {/* Main highlighted 3D keycap */}
          <rect x="104" y="54" width="112" height="118" rx="24" fill="#0369A1" />
          <rect x="104" y="40" width="112" height="114" rx="24" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="4" />
          <rect x="118" y="52" width="84" height="86" rx="16" fill="#E0F2FE" />
          {/* Power / enter arrow symbol on button */}
          <path d="M174 78 L174 102 L144 102" fill="none" stroke="#0284C7" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M156 90 L142 102 L156 114" fill="none" stroke="#0284C7" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'write': // اكتب: child typing a letter
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="طفل يكتب على لوحة المفاتيح">
          <rect width="320" height="220" rx="24" fill="#F0FDFA" />
          {/* Mini screen showing a typing cursor & colorful pencil */}
          <rect x="64" y="24" width="192" height="92" rx="16" fill="#FFFFFF" stroke="#0D9488" strokeWidth="4" />
          {/* Typed colorful dots & blinking cursor */}
          <rect x="184" y="56" width="44" height="14" rx="7" fill="#0EA5E9" />
          <rect x="130" y="56" width="44" height="14" rx="7" fill="#F59E0B" />
          <rect x="112" y="46" width="5" height="34" rx="2.5" fill="#F43F5E" />
          {/* Pencil floating */}
          <g transform="translate(76, 44) rotate(-25)">
            <rect x="0" y="0" width="14" height="36" rx="3" fill="#F59E0B" />
            <polygon points="0,36 14,36 7,48" fill="#FDE68A" />
            <polygon points="5,44 9,44 7,48" fill="#1E293B" />
          </g>
          {/* Keyboard below */}
          <rect x="52" y="128" width="216" height="66" rx="14" fill="#14B8A6" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={68 + i * 31} y={140} width="24" height="18" rx="5" fill="#FFFFFF" />
          ))}
          <rect x="98" y="166" width="124" height="16" rx="5" fill="#FFFFFF" />
          {/* Child's two hands typing */}
          <circle cx="110" cy="164" r="18" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
          <circle cx="210" cy="164" r="18" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
        </svg>
      );

    case 'word': // كلمة: collection of Arabic letters forming a sample word ('قلم', NOT 'كلمة')
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="حروف تجتمع لتكون كلمة">
          <rect width="320" height="220" rx="24" fill="#F5F3FF" />
          {/* Three colorful letter tiles joining together into a sample word */}
          <g>
            <rect x="206" y="42" width="60" height="62" rx="16" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="4" />
            <text x="236" y="84" textAnchor="middle" fontSize="34" fontWeight="800" fill="#FFFFFF" fontFamily="Baloo Bhaijaan 2, Tajawal, sans-serif">ق</text>

            <rect x="130" y="42" width="60" height="62" rx="16" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="4" />
            <text x="160" y="84" textAnchor="middle" fontSize="34" fontWeight="800" fill="#FFFFFF" fontFamily="Baloo Bhaijaan 2, Tajawal, sans-serif">ل</text>

            <rect x="54" y="42" width="60" height="62" rx="16" fill="#10B981" stroke="#FFFFFF" strokeWidth="4" />
            <text x="84" y="84" textAnchor="middle" fontSize="34" fontWeight="800" fill="#FFFFFF" fontFamily="Baloo Bhaijaan 2, Tajawal, sans-serif">م</text>
          </g>
          {/* Downward arrow joining them */}
          <path d="M160 112 L160 132" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" />
          <path d="M148 122 L160 135 L172 122" fill="none" stroke="#8B5CF6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          {/* Unified connected sample word bubble */}
          <rect x="78" y="142" width="164" height="54" rx="20" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="4" />
          <text x="160" y="180" textAnchor="middle" fontSize="36" fontWeight="800" fill="#FFFFFF" fontFamily="Baloo Bhaijaan 2, Tajawal, sans-serif">
            قلم
          </text>
        </svg>
      );

    default:
      return null;
  }
}
