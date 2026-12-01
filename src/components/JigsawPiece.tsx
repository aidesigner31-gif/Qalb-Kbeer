import React from 'react';

export type EdgeType = 'flat' | 'tab' | 'notch';

interface JigsawPalette {
  fill: string;
  stroke: string;
  bottomShadow: string;
  text: string;
}

const PIECE_PALETTES: JigsawPalette[] = [
  { fill: '#0EA5E9', stroke: '#0369A1', bottomShadow: '#0284C7', text: '#FFFFFF' }, // Sky Blue
  { fill: '#14B8A6', stroke: '#0F766E', bottomShadow: '#0D9488', text: '#FFFFFF' }, // Turquoise
  { fill: '#F59E0B', stroke: '#B45309', bottomShadow: '#D97706', text: '#FFFFFF' }, // Warm Yellow/Marigold
  { fill: '#F43F5E', stroke: '#BE123C', bottomShadow: '#E11D48', text: '#FFFFFF' }, // Coral
  { fill: '#8B5CF6', stroke: '#6D28D9', bottomShadow: '#7C3AED', text: '#FFFFFF' }, // Soft Purple
  { fill: '#10B981', stroke: '#047857', bottomShadow: '#059669', text: '#FFFFFF' }, // Emerald
];

/**
 * Generates an authentic SVG jigsaw puzzle path inside viewBox "0 0 112 96".
 * Core tile square: x from 16 to 96 (width 80), y from 8 to 88 (height 80).
 * Left edge can protrude outward to x=3 (tab), right edge can curve inward to x=83 (notch).
 */
function buildJigsawPath(rightEdge: EdgeType, leftEdge: EdgeType): string {
  const r = 10; // corner radius
  const xL = 16;
  const xR = 96;
  const yT = 8;
  const yB = 88;
  const midY = 48;

  // Start top-left corner after radius
  let d = `M ${xL + r} ${yT} `;
  // Top edge -> top-right corner
  d += `L ${xR - r} ${yT} Q ${xR} ${yT} ${xR} ${yT + r} `;

  // Right edge (x = 96, going down from yT+r to yB-r)
  if (rightEdge === 'flat') {
    d += `L ${xR} ${yB - r} `;
  } else if (rightEdge === 'notch') {
    // Curves inward to the left so adjacent right piece's tab locks cleanly in
    d += `L ${xR} ${midY - 12} `;
    d += `C ${xR - 2} ${midY - 12}, ${xR - 4} ${midY - 7}, ${xR - 7} ${midY - 9} `;
    d += `C ${xR - 15} ${midY - 14}, ${xR - 16} ${midY + 14}, ${xR - 7} ${midY + 9} `;
    d += `C ${xR - 4} ${midY + 7}, ${xR - 2} ${midY + 12}, ${xR} ${midY + 12} `;
    d += `L ${xR} ${yB - r} `;
  } else {
    // Outward tab to the right
    d += `L ${xR} ${midY - 12} `;
    d += `C ${xR + 2} ${midY - 12}, ${xR + 4} ${midY - 7}, ${xR + 7} ${midY - 9} `;
    d += `C ${xR + 15} ${midY - 14}, ${xR + 16} ${midY + 14}, ${xR + 7} ${midY + 9} `;
    d += `C ${xR + 4} ${midY + 7}, ${xR + 2} ${midY + 12}, ${xR} ${midY + 12} `;
    d += `L ${xR} ${yB - r} `;
  }

  // Bottom-right corner -> bottom edge -> bottom-left corner
  d += `Q ${xR} ${yB} ${xR - r} ${yB} `;
  d += `L ${xL + r} ${yB} Q ${xL} ${yB} ${xL} ${yB - r} `;

  // Left edge (x = 16, going UP from yB-r to yT+r)
  if (leftEdge === 'flat') {
    d += `L ${xL} ${yT + r} `;
  } else if (leftEdge === 'tab') {
    // Outward tab protruding to the left
    d += `L ${xL} ${midY + 12} `;
    d += `C ${xL - 2} ${midY + 12}, ${xL - 4} ${midY + 7}, ${xL - 7} ${midY + 9} `;
    d += `C ${xL - 15} ${midY + 14}, ${xL - 16} ${midY - 14}, ${xL - 7} ${midY - 9} `;
    d += `C ${xL - 4} ${midY - 7}, ${xL - 2} ${midY - 12}, ${xL} ${midY - 12} `;
    d += `L ${xL} ${yT + r} `;
  } else {
    // Inward notch on the left
    d += `L ${xL} ${midY + 12} `;
    d += `C ${xL + 2} ${midY + 12}, ${xL + 4} ${midY + 7}, ${xL + 7} ${midY + 9} `;
    d += `C ${xL + 15} ${midY + 14}, ${xL + 16} ${midY - 14}, ${xL + 7} ${midY - 9} `;
    d += `C ${xL + 4} ${midY - 7}, ${xL + 2} ${midY - 12}, ${xL} ${midY - 12} `;
    d += `L ${xL} ${yT + r} `;
  }

  // Top-left corner close
  d += `Q ${xL} ${yT} ${xL + r} ${yT} Z`;
  return d;
}

interface JigsawPieceProps {
  char: string;
  colorIndex: number;
  rightEdge?: EdgeType;
  leftEdge?: EdgeType;
  sizeClass?: string;
  isHinted?: boolean;
  isWobbling?: boolean;
  isJustSnapped?: boolean;
  isDragging?: boolean;
  isGhost?: boolean;
}

export const JigsawPieceVisual: React.FC<JigsawPieceProps> = ({
  char,
  colorIndex,
  rightEdge = 'notch',
  leftEdge = 'tab',
  sizeClass = 'w-[74px] h-[64px] sm:w-[88px] sm:h-[76px]',
  isHinted = false,
  isWobbling = false,
  isJustSnapped = false,
  isDragging = false,
  isGhost = false,
}) => {
  const palette = PIECE_PALETTES[Math.abs(colorIndex) % PIECE_PALETTES.length];
  const path = buildJigsawPath(rightEdge, leftEdge);

  return (
    <div
      className={`relative select-none touch-none ${sizeClass} ${
        isWobbling ? 'animate-piece-wobble' : ''
      } ${isJustSnapped ? 'animate-snap-sparkle' : ''} ${
        isHinted ? 'animate-hint-glow' : ''
      } ${isDragging ? 'opacity-25 scale-95' : ''} ${
        isGhost ? 'scale-110 -rotate-3 drop-shadow-2xl' : ''
      } transition-transform duration-150`}
    >
      <svg
        viewBox="0 0 112 96"
        className="w-full h-full overflow-visible drop-shadow-sm"
        aria-hidden="true"
      >
        {/* Subtle 3D bottom depth layer */}
        <path
          d={path}
          transform="translate(0, 4)"
          fill={palette.bottomShadow}
          opacity="0.92"
        />
        {/* Main colorful puzzle body */}
        <path
          d={path}
          fill={palette.fill}
          stroke={isHinted ? '#FDE047' : palette.stroke}
          strokeWidth={isHinted ? '4.5' : '3'}
          strokeLinejoin="round"
        />
        {/* Soft glossy highlight along top edge */}
        <path
          d="M 28 16 L 84 16"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.35"
        />
        {/* Crisp centered Arabic letter */}
        <text
          x="56"
          y="60"
          textAnchor="middle"
          fill={palette.text}
          fontSize="42"
          fontWeight="800"
          fontFamily="Tajawal, Baloo Bhaijaan 2, sans-serif"
          style={{ userSelect: 'none' }}
        >
          {char}
        </text>
      </svg>

      {/* Brief sparkle ring when snapped in */}
      {isJustSnapped && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -right-1 text-amber-400 text-xl font-bold"
        >
          ✦
        </span>
      )}
    </div>
  );
};

interface JigsawSlotProps {
  rightEdge: EdgeType;
  leftEdge: EdgeType;
  sizeClass?: string;
  isActiveTarget?: boolean;
  isDragHovered?: boolean;
  isHinted?: boolean;
  filledChar?: string;
  filledColorIndex?: number;
  isJustSnapped?: boolean;
  onClick?: () => void;
  slotRef?: (el: HTMLButtonElement | null) => void;
  slotIndex: number;
}

export const JigsawSlot: React.FC<JigsawSlotProps> = ({
  rightEdge,
  leftEdge,
  sizeClass = 'w-[74px] h-[64px] sm:w-[88px] sm:h-[76px]',
  isActiveTarget = false,
  isDragHovered = false,
  isHinted = false,
  filledChar,
  filledColorIndex = 0,
  isJustSnapped = false,
  onClick,
  slotRef,
  slotIndex,
}) => {
  const path = buildJigsawPath(rightEdge, leftEdge);

  if (filledChar) {
    return (
      <div
        className={`relative shrink-0 ${sizeClass}`}
        aria-label={`الحرف ${filledChar} في مكانه الصحيح`}
      >
        <JigsawPieceVisual
          char={filledChar}
          colorIndex={filledColorIndex}
          rightEdge={rightEdge}
          leftEdge={leftEdge}
          sizeClass="w-full h-full"
          isJustSnapped={isJustSnapped}
        />
      </div>
    );
  }

  return (
    <button
      ref={slotRef}
      type="button"
      onClick={onClick}
      aria-label={`مكان الحرف رقم ${slotIndex + 1}`}
      className={`relative shrink-0 ${sizeClass} cursor-pointer focus-visible:outline-none transition-transform duration-150 ${
        isDragHovered ? 'scale-108' : ''
      } ${isHinted ? 'animate-hint-glow' : ''}`}
    >
      <svg
        viewBox="0 0 112 96"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <path
          d={path}
          fill={
            isDragHovered
              ? '#FEF3C7'
              : isActiveTarget
              ? '#E0F2FE'
              : '#F8FAFC'
          }
          stroke={
            isDragHovered || isHinted
              ? '#F59E0B'
              : isActiveTarget
              ? '#0284C7'
              : '#94A3B8'
          }
          strokeWidth={isDragHovered || isActiveTarget || isHinted ? '4' : '3'}
          strokeDasharray={isDragHovered ? 'none' : '7 5'}
          strokeLinejoin="round"
        />
        {isActiveTarget && !isDragHovered && (
          <circle cx="56" cy="48" r="6" fill="#38BDF8" opacity="0.65" />
        )}
      </svg>
    </button>
  );
};
