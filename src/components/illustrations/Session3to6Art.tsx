import React from 'react';
import type { IllustrationKey } from '../../data/curriculum';

/**
 * Storybook-style vector illustrations for Sessions 3, 4, 5, and 6 (16 items).
 * Carefully obeys educational safety rules (non-clickable simulated ad, hidden password dots)
 * and NEVER prints the target Arabic vocabulary word inside the illustration.
 */
export function renderSession3to6Art(key: IllustrationKey): React.ReactNode | null {
  switch (key) {
    /* ==================== SESSION 3 ==================== */
    case 'picture': // صورة: colorful image
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="صورة ملونة جميلة">
          <rect width="320" height="220" rx="24" fill="#FFFBEB" />
          {/* Picture frame */}
          <rect x="64" y="28" width="192" height="164" rx="20" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="6" />
          {/* Sky inside frame */}
          <rect x="80" y="44" width="160" height="114" rx="12" fill="#7DD3FC" />
          {/* Sun & clouds */}
          <circle cx="206" cy="74" r="18" fill="#FDE047" />
          <path d="M98 76 Q106 62 120 66 Q130 58 140 68 Q150 68 150 78 Z" fill="#FFFFFF" />
          {/* Colorful hills & tree */}
          <path d="M80 158 L128 98 L174 158 Z" fill="#10B981" />
          <path d="M138 158 L188 110 L240 158 Z" fill="#059669" />
          {/* Little colorful rainbow arc */}
          <path d="M94 120 A40 40 0 0 1 164 102" fill="none" stroke="#F43F5E" strokeWidth="5" strokeLinecap="round" />
          <path d="M100 124 A34 34 0 0 1 160 108" fill="none" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'file': // ملف: digital file icon
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="ملف رقمي">
          <rect width="320" height="220" rx="24" fill="#F0F9FF" />
          {/* Shadow */}
          <ellipse cx="160" cy="194" rx="68" ry="11" fill="#0369A1" opacity="0.14" />
          {/* Document page with folded corner */}
          <path
            d="M102 32 L182 32 L222 72 L222 182 C222 190 216 194 208 194 L102 194 C94 194 88 188 88 180 L88 46 C88 38 94 32 102 32 Z"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Folded corner */}
          <path d="M182 32 L182 72 L222 72 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="4" strokeLinejoin="round" />
          {/* Colored content bars */}
          <rect x="110" y="92" width="88" height="14" rx="7" fill="#38BDF8" />
          <rect x="110" y="118" width="72" height="14" rx="7" fill="#F59E0B" />
          <rect x="110" y="144" width="84" height="14" rx="7" fill="#10B981" />
        </svg>
      );

    case 'folder': // مجلد: folder containing files
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="مجلد يحتوي على ملفات">
          <rect width="320" height="220" rx="24" fill="#FFFBEB" />
          {/* Folder back */}
          <path
            d="M66 56 C66 46 74 38 84 38 L138 38 L156 58 L236 58 C246 58 254 66 254 76 L254 176 C254 186 246 194 236 194 L84 194 C74 194 66 186 66 176 Z"
            fill="#D97706"
          />
          {/* Colorful files peeking inside */}
          <rect x="86" y="48" width="66" height="80" rx="10" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="4" transform="rotate(-6 119 88)" />
          <rect x="136" y="46" width="66" height="80" rx="10" fill="#FFFFFF" stroke="#F43F5E" strokeWidth="4" />
          <rect x="176" y="54" width="62" height="80" rx="10" fill="#FFFFFF" stroke="#10B981" strokeWidth="4" transform="rotate(6 207 94)" />
          {/* Folder front pocket */}
          <path
            d="M56 96 C56 86 64 78 74 78 L246 78 C256 78 264 86 264 96 L254 178 C252 188 244 194 234 194 L86 194 C76 194 68 188 66 178 Z"
            fill="#FBBF24"
            stroke="#B45309"
            strokeWidth="4"
          />
          <rect x="128" y="126" width="64" height="12" rx="6" fill="#FFFBEB" opacity="0.85" />
        </svg>
      );

    case 'name': // اسم: file with a visible name tag underneath (using neutral symbol/bars, NOT the word 'اسم')
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="ملف تحته بطاقة عنوان">
          <rect width="320" height="220" rx="24" fill="#FEFCE8" />
          {/* Digital file icon above */}
          <path
            d="M122 24 L178 24 L204 50 L204 128 C204 134 199 138 192 138 L122 138 C116 138 110 133 110 126 L110 36 C110 29 116 24 122 24 Z"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path d="M178 24 L178 50 L204 50 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Cute picture inside file */}
          <circle cx="157" cy="86" r="22" fill="#FEF3C7" />
          <path d="M157 70 L161 81 L172 82 L164 89 L166 100 L157 94 L148 100 L150 89 L142 82 L153 81 Z" fill="#F59E0B" />
          {/* Highlighted Nameplate label directly underneath with pointing arrow */}
          <rect x="74" y="152" width="172" height="44" rx="14" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="4" />
          {/* Label tag visual with friendly dots/lines */}
          <circle cx="222" cy="174" r="7" fill="#FEF08A" />
          <rect x="104" y="168" width="98" height="12" rx="6" fill="#FFFFFF" />
          {/* Glowing pointer arrows to nameplate */}
          <path d="M48 174 L66 174" stroke="#F43F5E" strokeWidth="5" strokeLinecap="round" />
          <path d="M58 166 L68 174 L58 182" fill="none" stroke="#F43F5E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    /* ==================== SESSION 4 ==================== */
    case 'internet': // إنترنت: illustrated information network / globe with connected devices
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="شبكة الإنترنت العالمية">
          <rect width="320" height="220" rx="24" fill="#FFF1F2" />
          {/* Network connection lines */}
          <g stroke="#F43F5E" strokeWidth="4" strokeDasharray="6 6" opacity="0.65">
            <line x1="160" y1="110" x2="64" y2="54" />
            <line x1="160" y1="110" x2="256" y2="54" />
            <line x1="160" y1="110" x2="64" y2="166" />
            <line x1="160" y1="110" x2="256" y2="166" />
          </g>
          {/* Central vibrant Earth globe */}
          <circle cx="160" cy="110" r="52" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="5" />
          <ellipse cx="160" cy="110" rx="26" ry="52" fill="none" stroke="#BAE6FD" strokeWidth="3" />
          <line x1="108" y1="110" x2="212" y2="110" stroke="#BAE6FD" strokeWidth="3" />
          <path d="M120 84 Q160 94 200 84" fill="none" stroke="#BAE6FD" strokeWidth="3" />
          <path d="M120 136 Q160 126 200 136" fill="none" stroke="#BAE6FD" strokeWidth="3" />
          {/* Connected mini devices / nodes */}
          <rect x="42" y="36" width="44" height="34" rx="8" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="234" y="36" width="44" height="34" rx="8" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="42" y="150" width="44" height="34" rx="8" fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="234" y="150" width="44" height="34" rx="8" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="3" />
        </svg>
      );

    case 'wifi': // واي فاي: clear Wi-Fi symbol
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="إشارة واي فاي">
          <rect width="320" height="220" rx="24" fill="#F0F9FF" />
          {/* Soft glowing circle */}
          <circle cx="160" cy="114" r="82" fill="#E0F2FE" />
          {/* Three crisp colorful Wi-Fi arcs */}
          <path
            d="M84 96 A102 102 0 0 1 236 96"
            fill="none"
            stroke="#0284C7"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M108 124 A70 70 0 0 1 212 124"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M132 150 A38 38 0 0 1 188 150"
            fill="none"
            stroke="#14B8A6"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* Center dot */}
          <circle cx="160" cy="172" r="14" fill="#F59E0B" />
        </svg>
      );

    case 'search': // بحث: search box with magnifying glass
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="صندوق بحث مع عدسة مكبرة">
          <rect width="320" height="220" rx="24" fill="#ECFDF5" />
          {/* Search bar */}
          <rect x="34" y="74" width="252" height="62" rx="31" fill="#FFFFFF" stroke="#0EA5E9" strokeWidth="5" />
          {/* Typing lines inside search bar */}
          <rect x="132" y="98" width="124" height="14" rx="7" fill="#BAE6FD" />
          {/* Big friendly magnifying glass */}
          <g transform="translate(88, 105)">
            <line x1="-22" y1="22" x2="-46" y2="48" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" />
            <circle cx="0" cy="0" r="34" fill="#E0F2FE" stroke="#0284C7" strokeWidth="9" />
            <path d="M-16 -12 A20 20 0 0 1 8 -18" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          </g>
          {/* Sparkles */}
          <circle cx="246" cy="48" r="8" fill="#F59E0B" />
          <circle cx="268" cy="166" r="10" fill="#10B981" />
        </svg>
      );

    case 'ad': // إعلان: clearly identifiable SIMULATED educational illustration (non-clickable)
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="لوحة إعلان توضيحية">
          <rect width="320" height="220" rx="24" fill="#FFF1F2" />
          {/* Simulated tablet screen showing a distinct banner frame */}
          <rect x="44" y="28" width="232" height="164" rx="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="4" />
          {/* Normal content bars on top */}
          <rect x="66" y="48" width="188" height="16" rx="8" fill="#E2E8F0" />
          <rect x="96" y="72" width="158" height="12" rx="6" fill="#F1F5F9" />
          {/* Bright simulated megaphone banner box */}
          <rect x="62" y="98" width="196" height="76" rx="16" fill="#FEF3C7" stroke="#F43F5E" strokeWidth="4" strokeDasharray="8 5" />
          {/* Megaphone illustration */}
          <g transform="translate(106, 136)">
            <path d="M-24 -8 L12 -22 L12 22 L-24 8 Z" fill="#F43F5E" stroke="#BE123C" strokeWidth="3" strokeLinejoin="round" />
            <rect x="-32" y="-7" width="12" height="14" rx="4" fill="#F59E0B" />
            <rect x="-20" y="8" width="9" height="16" rx="3" fill="#1E293B" />
            <path d="M22 -14 Q32 0 22 14" fill="none" stroke="#F43F5E" strokeWidth="4" strokeLinecap="round" />
            <path d="M32 -20 Q46 0 32 20" fill="none" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          </g>
          {/* Decorative toy star & gift icon inside simulated banner */}
          <rect x="172" y="114" width="68" height="44" rx="10" fill="#F43F5E" />
          <path d="M206 122 L210 131 L220 132 L212 139 L214 149 L206 144 L198 149 L200 139 L192 132 L202 131 Z" fill="#FDE047" />
        </svg>
      );

    /* ==================== SESSION 5 ==================== */
    case 'platform': // منصة: child-friendly educational website
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="منصة تعليمية للأطفال">
          <rect width="320" height="220" rx="24" fill="#F5F3FF" />
          {/* Browser window */}
          <rect x="40" y="28" width="240" height="164" rx="20" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="5" />
          {/* Top bar */}
          <rect x="40" y="28" width="240" height="36" rx="16" fill="#7C3AED" />
          <circle cx="66" cy="46" r="6" fill="#FCA5A5" />
          <circle cx="86" cy="46" r="6" fill="#FDE047" />
          <circle cx="106" cy="46" r="6" fill="#6EE7B7" />
          {/* Playful educational cards inside website */}
          <rect x="58" y="80" width="96" height="94" rx="14" fill="#EDE9FE" />
          {/* Open book icon */}
          <path d="M74 114 Q90 104 106 114 L106 152 Q90 144 74 152 Z" fill="#8B5CF6" />
          <path d="M138 114 Q122 104 106 114 L106 152 Q122 144 138 152 Z" fill="#6D28D9" />
          {/* Video play & star lesson tiles */}
          <rect x="168" y="80" width="94" height="42" rx="12" fill="#FEF3C7" />
          <path d="M208 90 L226 101 L208 112 Z" fill="#F59E0B" />
          <rect x="168" y="132" width="94" height="42" rx="12" fill="#CCFBF1" />
          <circle cx="194" cy="153" r="10" fill="#14B8A6" />
          <rect x="212" y="148" width="38" height="10" rx="5" fill="#0D9488" />
        </svg>
      );

    case 'learn': // أتعلم: child learning with an adult
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="طفل يتعلم مع شخص بالغ">
          <rect width="320" height="220" rx="24" fill="#ECFDF5" />
          {/* Glowing lightbulb idea above */}
          <circle cx="160" cy="42" r="20" fill="#FEF08A" />
          <circle cx="160" cy="42" r="13" fill="#F59E0B" />
          <rect x="154" y="56" width="12" height="7" rx="3" fill="#64748B" />
          {/* Friendly adult on right */}
          <circle cx="220" cy="86" r="24" fill="#FDBA74" />
          <path d="M196 82 Q220 52 244 82" fill="#1E293B" />
          <path d="M188 154 C188 120 252 120 252 154 Z" fill="#7C3AED" />
          {/* Happy child on left */}
          <circle cx="104" cy="100" r="20" fill="#FDBA74" />
          <path d="M84 96 Q104 72 124 96" fill="#451A03" />
          <path d="M78 154 C78 126 130 126 130 154 Z" fill="#0EA5E9" />
          {/* Shared open book & tablet on desk */}
          <rect x="52" y="154" width="216" height="16" rx="8" fill="#10B981" />
          <rect x="130" y="124" width="60" height="32" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3.5" />
          <circle cx="160" cy="140" r="7" fill="#F59E0B" />
        </svg>
      );

    case 'password': // كلمة السر: lock with hidden password dots
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="قفل آمن مع نقاط سرية مخفية">
          <rect width="320" height="220" rx="24" fill="#F5F3FF" />
          {/* Protective shield aura */}
          <circle cx="160" cy="100" r="76" fill="#EDE9FE" />
          {/* Padlock shackle */}
          <path
            d="M126 90 L126 62 A34 34 0 0 1 194 62 L194 90"
            fill="none"
            stroke="#6D28D9"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* Golden lock body */}
          <rect x="104" y="86" width="112" height="86" rx="22" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="5" />
          {/* Keyhole */}
          <circle cx="160" cy="122" r="11" fill="#78350F" />
          <path d="M155 128 L165 128 L168 148 L152 148 Z" fill="#78350F" />
          {/* Hidden password dots bar below */}
          <rect x="78" y="166" width="164" height="38" rx="19" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="4" />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={108 + i * 26} cy={185} r="7" fill="#7C3AED" />
          ))}
        </svg>
      );

    case 'adult': // شخص بالغ: friendly adult helping a child
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="شخص بالغ يساعد طفلاً">
          <rect width="320" height="220" rx="24" fill="#FFFBEB" />
          {/* Warm protective heart/sun circle behind */}
          <circle cx="160" cy="114" r="82" fill="#FEF3C7" />
          {/* Friendly tall adult */}
          <circle cx="188" cy="72" r="28" fill="#FDBA74" />
          <path d="M160 68 Q188 34 216 68" fill="#334155" />
          <circle cx="179" cy="70" r="3" fill="#1E293B" />
          <circle cx="197" cy="70" r="3" fill="#1E293B" />
          <path d="M180 82 Q188 89 196 82" fill="none" stroke="#9A3412" strokeWidth="3" strokeLinecap="round" />
          <path d="M148 188 L156 112 C158 102 218 102 220 112 L228 188 Z" fill="#0D9488" />
          {/* Child smiling next to adult */}
          <circle cx="116" cy="112" r="22" fill="#FDBA74" />
          <path d="M94 108 Q116 84 138 108" fill="#78350F" />
          <circle cx="109" cy="112" r="2.8" fill="#1E293B" />
          <circle cx="123" cy="112" r="2.8" fill="#1E293B" />
          <path d="M110 121 Q116 126 122 121" fill="none" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M88 188 L94 142 C96 134 136 134 138 142 L144 188 Z" fill="#F43F5E" />
          {/* Caring hand on shoulder / holding hands */}
          <path d="M156 126 Q142 134 136 144" stroke="#FDBA74" strokeWidth="11" strokeLinecap="round" fill="none" />
          {/* Small heart symbol between them */}
          <path d="M148 86 C148 79 138 79 138 86 C138 92 148 99 148 99 C148 99 158 92 158 86 C158 79 148 79 148 86 Z" fill="#F43F5E" />
        </svg>
      );

    /* ==================== SESSION 6 ==================== */
    case 'ai': // ذكاء اصطناعي: friendly robot
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="روبوت ذكاء اصطناعي لطيف">
          <rect width="320" height="220" rx="24" fill="#ECFDF5" />
          {/* Circuit sparkle dots */}
          <circle cx="70" cy="60" r="8" fill="#34D399" />
          <circle cx="250" cy="60" r="8" fill="#38BDF8" />
          <circle cx="70" cy="160" r="8" fill="#FBBF24" />
          <circle cx="250" cy="160" r="8" fill="#A78BFA" />
          {/* Antenna */}
          <line x1="160" y1="26" x2="160" y2="48" stroke="#059669" strokeWidth="6" strokeLinecap="round" />
          <circle cx="160" cy="24" r="10" fill="#F59E0B" />
          {/* Robot head */}
          <rect x="102" y="48" width="116" height="84" rx="26" fill="#FFFFFF" stroke="#10B981" strokeWidth="5" />
          <rect x="116" y="64" width="88" height="52" rx="16" fill="#0F172A" />
          {/* Glowing smiling eyes */}
          <circle cx="142" cy="86" r="8" fill="#34D399" />
          <circle cx="178" cy="86" r="8" fill="#34D399" />
          <path d="M148 102 Q160 112 172 102" fill="none" stroke="#34D399" strokeWidth="4" strokeLinecap="round" />
          {/* Robot body */}
          <rect x="118" y="138" width="84" height="54" rx="18" fill="#10B981" />
          {/* Glowing brain/star chip on chest */}
          <rect x="142" y="150" width="36" height="28" rx="8" fill="#ECFDF5" />
          <path d="M160 155 L163 162 L171 163 L165 168 L167 175 L160 171 L153 175 L155 168 L149 163 L157 162 Z" fill="#F59E0B" />
        </svg>
      );

    case 'question': // سؤال: question-mark card
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="بطاقة علامة استفهام">
          <rect width="320" height="220" rx="24" fill="#EEF2FF" />
          {/* Decorative mini question bubbles */}
          <circle cx="64" cy="70" r="18" fill="#C7D2FE" />
          <circle cx="256" cy="148" r="22" fill="#FDE68A" />
          {/* Center card */}
          <rect x="96" y="28" width="128" height="164" rx="26" fill="#4F46E5" />
          <rect x="96" y="22" width="128" height="162" rx="26" fill="#6366F1" stroke="#FFFFFF" strokeWidth="5" />
          <rect x="112" y="38" width="96" height="130" rx="18" fill="#FFFFFF" />
          {/* Large friendly Arabic question mark '؟' */}
          <text
            x="160"
            y="132"
            textAnchor="middle"
            fontSize="94"
            fontWeight="800"
            fill="#4F46E5"
            fontFamily="Baloo Bhaijaan 2, Tajawal, sans-serif"
          >
            ؟
          </text>
        </svg>
      );

    case 'answer': // جواب: card displaying an answer (glowing lightbulb + checkmark speech bubble)
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="بطاقة إجابة مضيئة">
          <rect width="320" height="220" rx="24" fill="#ECFDF5" />
          {/* Answer card */}
          <rect x="64" y="32" width="192" height="148" rx="26" fill="#FFFFFF" stroke="#10B981" strokeWidth="5" />
          {/* Speech bubble tail */}
          <path d="M144 180 L160 200 L176 180 Z" fill="#10B981" />
          {/* Glowing bulb on right */}
          <circle cx="204" cy="96" r="30" fill="#FEF3C7" />
          <circle cx="204" cy="94" r="20" fill="#F59E0B" />
          <rect x="196" y="114" width="16" height="9" rx="4" fill="#64748B" />
          {/* Checkmark badge & response lines */}
          <circle cx="114" cy="96" r="28" fill="#10B981" />
          <path d="M100 96 L110 107 L129 85" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="92" y="142" width="136" height="14" rx="7" fill="#A7F3D0" />
        </svg>
      );

    case 'verify': // أتأكد: eye examining information & checking symbol
      return (
        <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label="عين تفحص المعلومة وعلامة التحقق">
          <rect width="320" height="220" rx="24" fill="#F0FDFA" />
          {/* Information card being inspected */}
          <rect x="52" y="34" width="154" height="152" rx="20" fill="#FFFFFF" stroke="#0D9488" strokeWidth="4.5" />
          <rect x="74" y="60" width="110" height="14" rx="7" fill="#99F6E4" />
          <rect x="74" y="88" width="90" height="14" rx="7" fill="#CCFBF1" />
          <rect x="74" y="116" width="104" height="14" rx="7" fill="#99F6E4" />
          {/* Friendly examining eye inside magnifying lens */}
          <circle cx="206" cy="98" r="52" fill="#E0F2FE" stroke="#0284C7" strokeWidth="7" />
          <path d="M168 98 Q206 62 244 98 Q206 134 168 98 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <circle cx="206" cy="98" r="16" fill="#0EA5E9" />
          <circle cx="206" cy="98" r="8" fill="#0F172A" />
          <circle cx="211" cy="93" r="3.5" fill="#FFFFFF" />
          {/* Green verified checkmark seal */}
          <circle cx="242" cy="154" r="28" fill="#10B981" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M229 154 L238 164 L256 144" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    default:
      return null;
  }
}
