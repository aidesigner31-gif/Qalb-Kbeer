export interface PuzzleSlot {
  /** Global sequential index across the entire phrase (excluding spaces) */
  slotIndex: number;
  /** Which word in a multiword expression (0-based) */
  wordIndex: number;
  /** Position inside its word (0-based, RTL reading order: 0 is rightmost) */
  charIndexInWord: number;
  /** Total letters in this word */
  wordLength: number;
  /** Expected Arabic grapheme character */
  expectedChar: string;
}

export interface PuzzlePieceData {
  /** Unique ID per piece instance so repeated letters are distinct pieces */
  pieceId: string;
  /** The single Arabic grapheme character */
  char: string;
  /** Visual palette index for playful piece coloring */
  colorIndex: number;
}

export interface ParsedArabicPhrase {
  original: string;
  words: {
    wordIndex: number;
    text: string;
    slots: PuzzleSlot[];
  }[];
  allSlots: PuzzleSlot[];
}

/**
 * Segments a single Arabic word into grapheme clusters without ever splitting
 * base letters from attached diacritics (harakat/shadda/madda).
 */
export function segmentArabicWord(word: string): string[] {
  const trimmed = word.trim();
  if (!trimmed) return [];

  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('ar', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(trimmed), (seg) => seg.segment);
  }

  // Fallback grouping base char + Arabic combining marks
  const chars = Array.from(trimmed);
  const clusters: string[] = [];
  const combiningRegex = /[\u064B-\u065F\u0670\u06D6-\u06ED]/;

  for (const ch of chars) {
    if (combiningRegex.test(ch) && clusters.length > 0) {
      clusters[clusters.length - 1] += ch;
    } else {
      clusters.push(ch);
    }
  }
  return clusters;
}

/**
 * Parses an Arabic word or multiword phrase into RTL-ordered word groups and slots.
 * Spaces are preserved structurally as word separators, NEVER as letter pieces.
 */
export function parseArabicPhrase(phrase: string): ParsedArabicPhrase {
  const rawWords = phrase.trim().split(/\s+/).filter(Boolean);
  let globalIndex = 0;

  const words = rawWords.map((wordText, wordIndex) => {
    const graphemes = segmentArabicWord(wordText);
    const slots: PuzzleSlot[] = graphemes.map((char, charIndexInWord) => ({
      slotIndex: globalIndex++,
      wordIndex,
      charIndexInWord,
      wordLength: graphemes.length,
      expectedChar: char,
    }));
    return {
      wordIndex,
      text: wordText,
      slots,
    };
  });

  return {
    original: phrase.trim(),
    words,
    allSlots: words.flatMap((w) => w.slots),
  };
}

/**
 * Creates shuffled puzzle pieces from parsed slots.
 * Guarantees repeated letters become separate pieces and the shuffled order
 * differs from the exact solved order whenever there are at least 2 distinct letters.
 */
export function createShuffledPieces(slots: PuzzleSlot[]): PuzzlePieceData[] {
  const basePieces: PuzzlePieceData[] = slots.map((slot, idx) => ({
    pieceId: `piece-${slot.slotIndex}-${idx}`,
    char: slot.expectedChar,
    colorIndex: idx % 6,
  }));

  const uniqueChars = new Set(basePieces.map((p) => p.char));
  const originalSeq = basePieces.map((p) => p.char).join('|');

  const shuffled = [...basePieces];

  const fisherYates = (arr: PuzzlePieceData[]) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  };

  if (uniqueChars.size >= 2) {
    let attempts = 0;
    do {
      fisherYates(shuffled);
      attempts++;
    } while (
      shuffled.map((p) => p.char).join('|') === originalSeq &&
      attempts < 12
    );

    // Deterministic swap fallback if RNG happened to hit identity every time
    if (shuffled.map((p) => p.char).join('|') === originalSeq) {
      const swapIdx = shuffled.findIndex((p) => p.char !== shuffled[0].char);
      if (swapIdx > 0) {
        [shuffled[0], shuffled[swapIdx]] = [shuffled[swapIdx], shuffled[0]];
      }
    }
  }

  return shuffled;
}
