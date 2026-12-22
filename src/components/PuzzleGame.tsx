import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  ArrowRight,
  Volume2,
  VolumeX,
  Music,
  Star,
  Trophy,
  Lightbulb,
  RotateCcw,
  Sparkles,
  ChevronLeft,
  CheckCircle2,
  Home,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  VOCAB_MAP,
  MASCOT_DIALOGUE,
  pickDialogue,
  type SessionConfig,
  type VocabItem,
} from '../data/curriculum';
import {
  parseArabicPhrase,
  createShuffledPieces,
  type PuzzlePieceData,
} from '../utils/arabicPuzzle';
import { soundEngine } from '../utils/audio';
import { RobotMascot, type MascotMood } from './RobotMascot';
import { VocabIllustration } from './illustrations/VocabIllustration';
import { JigsawPieceVisual, JigsawSlot, type EdgeType } from './JigsawPiece';

type GamePhase = 'PICTURE' | 'PUZZLE' | 'REVEALED' | 'COMPLETE';

interface PlacedSlotValue {
  pieceId: string;
  char: string;
  colorIndex: number;
}

interface DragState {
  piece: PuzzlePieceData;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  isDragging: boolean;
  hoveredSlotIndex: number | null;
}

interface PuzzleGameProps {
  session: SessionConfig;
  initialCompletedIds: string[];
  sfxEnabled: boolean;
  musicEnabled: boolean;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
  onWordMastered: (sessionId: number, vocabId: string, pointsEarned: number) => void;
  onExit: () => void;
}

const CONFETTI_COLORS = [
  '#0EA5E9',
  '#14B8A6',
  '#F59E0B',
  '#F43F5E',
  '#8B5CF6',
  '#10B981',
];

export const PuzzleGame: React.FC<PuzzleGameProps> = ({
  session,
  initialCompletedIds,
  sfxEnabled,
  musicEnabled,
  onToggleSfx,
  onToggleMusic,
  onWordMastered,
  onExit,
}) => {
  const vocabList: VocabItem[] = useMemo(
    () =>
      session.vocabIds
        .map((id) => VOCAB_MAP[id])
        .filter((item): item is VocabItem => Boolean(item)),
    [session.vocabIds]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<GamePhase>('PICTURE');

  // Session run stats
  const [sessionScore, setSessionScore] = useState(0);
  const [sessionStars, setSessionStars] = useState(0);
  const [completedInRun, setCompletedInRun] = useState<string[]>([]);
  const [masteredEver, setMasteredEver] = useState<Set<string>>(
    () => new Set(initialCompletedIds)
  );

  // Puzzle state for active word
  const [shuffledPieces, setShuffledPieces] = useState<PuzzlePieceData[]>([]);
  const [placedSlots, setPlacedSlots] = useState<Record<number, PlacedSlotValue>>({});
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number | null>(null);
  const [wobblingPieceId, setWobblingPieceId] = useState<string | null>(null);
  const [justSnappedSlot, setJustSnappedSlot] = useState<number | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [hintPieceId, setHintPieceId] = useState<string | null>(null);
  const [hintSlotIndex, setHintSlotIndex] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Mascot state
  const [mascotMood, setMascotMood] = useState<MascotMood>('listen');
  const [mascotMessage, setMascotMessage] = useState<string>(
    MASCOT_DIALOGUE.picturePreview[0]
  );

  // One-time word flash preview before hiding so the child sees the word shape once
  const [cardRunKey, setCardRunKey] = useState(0);
  const [wordPreviewState, setWordPreviewState] = useState<'SHOWING' | 'HIDDEN'>('SHOWING');

  // Dragging state
  const [dragState, setDragState] = useState<DragState | null>(null);
  const slotElementsRef = useRef<Record<number, HTMLButtonElement | null>>({});
  const hideWordTimerRef = useRef<number | null>(null);

  const currentVocab = vocabList[currentIndex];
  const parsedPhrase = useMemo(
    () => parseArabicPhrase(currentVocab?.word ?? ''),
    [currentVocab?.word]
  );

  // Determine active round for Session 7
  const activeRoundIndex = useMemo(() => {
    if (!session.rounds || !currentVocab) return 0;
    const idx = session.rounds.findIndex((r) =>
      r.vocabIds.includes(currentVocab.id)
    );
    return idx >= 0 ? idx : 0;
  }, [session.rounds, currentVocab]);

  // First empty slot in natural Arabic RTL reading order (index 0 -> N-1)
  const firstEmptySlotIndex = useMemo(() => {
    for (const slot of parsedPhrase.allSlots) {
      if (!placedSlots[slot.slotIndex]) {
        return slot.slotIndex;
      }
    }
    return null;
  }, [parsedPhrase.allSlots, placedSlots]);

  const activeTargetSlotIndex = useMemo(() => {
    if (selectedSlotIndex !== null && !placedSlots[selectedSlotIndex]) {
      return selectedSlotIndex;
    }
    return firstEmptySlotIndex;
  }, [selectedSlotIndex, placedSlots, firstEmptySlotIndex]);

  const usedPieceIds = useMemo(
    () => new Set(Object.values(placedSlots).map((v) => v.pieceId)),
    [placedSlots]
  );

  const speakWord = useCallback((wordText: string) => {
    soundEngine.speakArabic(wordText, {
      rate: 0.82,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  }, []);

  const speakMascot = useCallback((text: string) => {
    soundEngine.speakArabic(text, {
      rate: 0.94,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  }, []);

  const previewDurationMs = parsedPhrase.allSlots.length >= 7 ? 4200 : 3400;

  // Initialize each vocabulary card cleanly when currentIndex or cardRunKey changes
  useEffect(() => {
    if (!currentVocab || phase === 'COMPLETE') return;
    slotElementsRef.current = {};
    setPlacedSlots({});
    setSelectedSlotIndex(null);
    setWobblingPieceId(null);
    setJustSnappedSlot(null);
    setWrongAttempts(0);
    setHintPieceId(null);
    setHintSlotIndex(null);
    setDragState(null);
    setPhase('PICTURE');
    setWordPreviewState('SHOWING');
    setMascotMood('listen');
    setMascotMessage(pickDialogue(MASCOT_DIALOGUE.picturePreview, currentIndex));

    if (hideWordTimerRef.current !== null) {
      window.clearTimeout(hideWordTimerRef.current);
      hideWordTimerRef.current = null;
    }

    const speakTimer = window.setTimeout(() => {
      speakWord(currentVocab.word);
    }, 260);

    hideWordTimerRef.current = window.setTimeout(() => {
      hideWordTimerRef.current = null;
      setWordPreviewState('HIDDEN');
      setMascotMood('encourage');
      setMascotMessage(pickDialogue(MASCOT_DIALOGUE.pictureReady, currentIndex));
    }, previewDurationMs);

    return () => {
      window.clearTimeout(speakTimer);
      if (hideWordTimerRef.current !== null) {
        window.clearTimeout(hideWordTimerRef.current);
        hideWordTimerRef.current = null;
      }
      soundEngine.stopSpeaking();
    };
  }, [currentIndex, currentVocab?.id, cardRunKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Stop speech when leaving game
  useEffect(() => {
    return () => {
      soundEngine.stopSpeaking();
    };
  }, []);

  const handleStartPuzzle = useCallback(() => {
    if (!currentVocab) return;
    if (hideWordTimerRef.current !== null) {
      window.clearTimeout(hideWordTimerRef.current);
      hideWordTimerRef.current = null;
    }
    soundEngine.playPop();
    const freshShuffled = createShuffledPieces(parsedPhrase.allSlots);
    setShuffledPieces(freshShuffled);
    setPlacedSlots({});
    setSelectedSlotIndex(null);
    setWrongAttempts(0);
    setHintPieceId(null);
    setHintSlotIndex(null);
    setWordPreviewState('HIDDEN');
    setPhase('PUZZLE');
    setMascotMood('encourage');
    setMascotMessage(pickDialogue(MASCOT_DIALOGUE.puzzleStart, currentIndex));
  }, [currentVocab, parsedPhrase.allSlots, currentIndex]);

  const triggerHint = useCallback(() => {
    if (phase !== 'PUZZLE' || activeTargetSlotIndex === null) return;
    const targetSlot = parsedPhrase.allSlots.find(
      (s) => s.slotIndex === activeTargetSlotIndex
    );
    if (!targetSlot) return;

    const matchingPiece = shuffledPieces.find(
      (p) => !usedPieceIds.has(p.pieceId) && p.char === targetSlot.expectedChar
    );
    if (!matchingPiece) return;

    soundEngine.playHintChime();
    setHintSlotIndex(targetSlot.slotIndex);
    setHintPieceId(matchingPiece.pieceId);
    setMascotMood('encourage');
    const msg = pickDialogue(MASCOT_DIALOGUE.hintGiven);
    setMascotMessage(msg);
  }, [phase, activeTargetSlotIndex, parsedPhrase.allSlots, shuffledPieces, usedPieceIds]);

  const attemptPlacement = useCallback(
    (piece: PuzzlePieceData, targetSlotIdx: number | null) => {
      if (phase !== 'PUZZLE' || targetSlotIdx === null || !currentVocab) return;
      if (usedPieceIds.has(piece.pieceId)) return;
      if (placedSlots[targetSlotIdx]) return;

      const targetSlot = parsedPhrase.allSlots.find(
        (s) => s.slotIndex === targetSlotIdx
      );
      if (!targetSlot) return;

      // Validate by Arabic character value (handles repeated letters seamlessly!)
      if (piece.char === targetSlot.expectedChar) {
        const nextPlaced: Record<number, PlacedSlotValue> = {
          ...placedSlots,
          [targetSlotIdx]: {
            pieceId: piece.pieceId,
            char: piece.char,
            colorIndex: piece.colorIndex,
          },
        };
        setPlacedSlots(nextPlaced);
        setSelectedSlotIndex(null);
        setJustSnappedSlot(targetSlotIdx);
        setWrongAttempts(0);
        setHintPieceId(null);
        setHintSlotIndex(null);
        setSessionScore((prev) => prev + 10);

        window.setTimeout(() => {
          setJustSnappedSlot((prev) => (prev === targetSlotIdx ? null : prev));
        }, 480);

        const totalFilled = Object.keys(nextPlaced).length;
        const totalNeeded = parsedPhrase.allSlots.length;

        if (totalFilled >= totalNeeded) {
          // Step 4: Reveal the Completed Word!
          soundEngine.playWordComplete();
          setPhase('REVEALED');
          setSessionScore((prev) => prev + 50);
          setSessionStars((prev) => prev + 1);
          setCompletedInRun((prev) =>
            prev.includes(currentVocab.id) ? prev : [...prev, currentVocab.id]
          );
          setMasteredEver((prev) => {
            const next = new Set(prev);
            next.add(currentVocab.id);
            return next;
          });

          const totalWordPoints = totalNeeded * 10 + 50;
          onWordMastered(session.id, currentVocab.id, totalWordPoints);

          setMascotMood('celebrate');
          setMascotMessage(pickDialogue(MASCOT_DIALOGUE.wordComplete));

          window.setTimeout(() => {
            speakWord(currentVocab.word);
          }, 420);
        } else {
          soundEngine.playSnapCorrect();
          setMascotMood('encourage');
          setMascotMessage(pickDialogue(MASCOT_DIALOGUE.letterCorrect));
        }
      } else {
        // Gentle, non-frustrating feedback — NEVER deduct points
        soundEngine.playGentleTryAgain();
        setWobblingPieceId(piece.pieceId);
        setMascotMood('tryAgain');
        setMascotMessage(pickDialogue(MASCOT_DIALOGUE.tryAgain));

        const nextWrong = wrongAttempts + 1;
        setWrongAttempts(nextWrong);

        window.setTimeout(() => {
          setWobblingPieceId((prev) => (prev === piece.pieceId ? null : prev));
        }, 460);

        // Gently auto-hint after 2 repeated mistakes on the same step
        if (nextWrong >= 2) {
          const matchingPiece = shuffledPieces.find(
            (p) => !usedPieceIds.has(p.pieceId) && p.char === targetSlot.expectedChar
          );
          if (matchingPiece) {
            setHintSlotIndex(targetSlot.slotIndex);
            setHintPieceId(matchingPiece.pieceId);
          }
        }
      }
    },
    [
      phase,
      currentVocab,
      usedPieceIds,
      placedSlots,
      parsedPhrase.allSlots,
      onWordMastered,
      session.id,
      speakWord,
      wrongAttempts,
      shuffledPieces,
    ]
  );

  // Hit-test pointer coordinates against all empty jigsaw slots (generous touch padding!)
  const findNearestEmptySlot = useCallback(
    (clientX: number, clientY: number): number | null => {
      let bestSlot: number | null = null;
      let bestDist = Infinity;
      const touchBuffer = 22;

      for (const slot of parsedPhrase.allSlots) {
        if (placedSlots[slot.slotIndex]) continue;
        const el = slotElementsRef.current[slot.slotIndex];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (
          clientX >= rect.left - touchBuffer &&
          clientX <= rect.right + touchBuffer &&
          clientY >= rect.top - touchBuffer &&
          clientY <= rect.bottom + touchBuffer
        ) {
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(clientX - cx, clientY - cy);
          if (dist < bestDist) {
            bestDist = dist;
            bestSlot = slot.slotIndex;
          }
        }
      }

      return bestSlot;
    },
    [parsedPhrase.allSlots, placedSlots]
  );

  // Global pointer move & pointer up listeners for smooth touch + mouse drag-and-drop
  useEffect(() => {
    if (!dragState) return;

    const handlePointerMove = (e: PointerEvent) => {
      const dist = Math.hypot(
        e.clientX - dragState.startX,
        e.clientY - dragState.startY
      );
      const nowDragging = dragState.isDragging || dist > 8;
      const hovered = nowDragging
        ? findNearestEmptySlot(e.clientX, e.clientY)
        : null;

      setDragState((prev) =>
        prev
          ? {
              ...prev,
              currentX: e.clientX,
              currentY: e.clientY,
              isDragging: nowDragging,
              hoveredSlotIndex: hovered,
            }
          : null
      );
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(
        e.clientX - dragState.startX,
        e.clientY - dragState.startY
      );
      const wasDragging = dragState.isDragging || dist > 8;
      const piece = dragState.piece;
      setDragState(null);

      if (wasDragging) {
        const dropSlot = findNearestEmptySlot(e.clientX, e.clientY);
        if (dropSlot !== null) {
          attemptPlacement(piece, dropSlot);
        }
      } else {
        // Tap-to-select places into the active/next empty slot!
        attemptPlacement(piece, activeTargetSlotIndex);
      }
    };

    const handlePointerCancel = () => {
      setDragState(null);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
    };
  }, [dragState, findNearestEmptySlot, attemptPlacement, activeTargetSlotIndex]);

  const handlePiecePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    piece: PuzzlePieceData
  ) => {
    if (phase !== 'PUZZLE' || usedPieceIds.has(piece.pieceId)) return;
    e.preventDefault();
    soundEngine.playPop();
    setDragState({
      piece,
      startX: e.clientX,
      startY: e.clientY,
      currentX: e.clientX,
      currentY: e.clientY,
      isDragging: false,
      hoveredSlotIndex: null,
    });
  };

  const handleNextWord = () => {
    soundEngine.playPop();
    if (currentIndex + 1 < vocabList.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setPhase('COMPLETE');
      soundEngine.playSessionComplete();
      setMascotMood('trophy');
      setMascotMessage(MASCOT_DIALOGUE.sessionComplete);
      window.setTimeout(() => {
        speakMascot(MASCOT_DIALOGUE.sessionComplete);
      }, 500);
    }
  };

  const handleRestartSession = () => {
    soundEngine.playPop();
    soundEngine.stopSpeaking();
    setSessionScore(0);
    setSessionStars(0);
    setCompletedInRun([]);
    setCurrentIndex(0);
    setPhase('PICTURE');
    setCardRunKey((prev) => prev + 1);
  };

  const handleSelectReviewRound = (roundIdx: number) => {
    if (!session.rounds) return;
    const round = session.rounds[roundIdx];
    if (!round || !round.vocabIds.length) return;
    const targetVocabIndex = vocabList.findIndex(
      (v) => v.id === round.vocabIds[0]
    );
    if (targetVocabIndex >= 0) {
      soundEngine.playPop();
      setCurrentIndex(targetVocabIndex);
      setPhase('PICTURE');
      setCardRunKey((prev) => prev + 1);
    }
  };

  // Compute responsive slot sizing so even 8-letter words ("المفاتيح") fit nicely on one RTL line
  const maxWordLength = useMemo(
    () => Math.max(...parsedPhrase.words.map((w) => w.slots.length), 1),
    [parsedPhrase.words]
  );

  const slotSizeClass =
    maxWordLength >= 8
      ? 'w-[46px] h-[42px] sm:w-[68px] sm:h-[60px] md:w-[78px] md:h-[68px]'
      : maxWordLength >= 6
      ? 'w-[54px] h-[48px] sm:w-[74px] sm:h-[64px] md:w-[82px] md:h-[72px]'
      : 'w-[66px] h-[58px] sm:w-[84px] sm:h-[74px]';

  const overlapClass =
    maxWordLength >= 8
      ? '-ms-[6px] sm:-ms-[9px] md:-ms-[10px]'
      : '-ms-[8px] sm:-ms-[11px]';

  const completedCount = completedInRun.length;
  const remainingCount = Math.max(vocabList.length - completedCount, 0);
  const progressPercent = Math.round((completedCount / vocabList.length) * 100);

  return (
    <div className="min-h-screen bg-[#F4F9FD] flex flex-col select-none">
      {/* Compact Game Top HUD */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-sky-100">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Right side in RTL: Back to Dashboard */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playPop();
                soundEngine.stopSpeaking();
                onExit();
              }}
              className="min-h-[44px] px-3 sm:px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm sm:text-base flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <ArrowRight className="w-5 h-5" />
              <span>الرئيسية</span>
            </button>
            <h1 className="font-display font-extrabold text-base sm:text-xl text-slate-900 truncate">
              الجلسة {session.number}: {session.title}
            </h1>
          </div>

          {/* Center/Left: Live Score, Stars & Audio Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center gap-4 text-sm sm:text-base font-bold text-slate-700 tabular-nums pl-2">
              <span className="flex items-center gap-1.5">
                <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
                {sessionStars}
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="flex items-center gap-1.5">
                <Trophy className="w-5 h-5 text-sky-600" />
                {sessionScore}
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleSfx}
              aria-label={sfxEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                sfxEnabled
                  ? 'bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {sfxEnabled ? (
                <Volume2 className="w-5 h-5" />
              ) : (
                <VolumeX className="w-5 h-5" />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={musicEnabled ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                musicEnabled
                  ? 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              <Music className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleRestartSession}
              aria-label="إعادة اللعبة من البداية"
              title="إعادة اللعبة"
              className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Progress & Session 7 Round Bar */}
      <div className="max-w-5xl w-full mx-auto px-3 sm:px-6 pt-4 space-y-3">
        {/* Session 7 Themed Round Tabs */}
        {session.isReview && session.rounds && phase !== 'COMPLETE' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {session.rounds.map((round, idx) => {
              const isActive = idx === activeRoundIndex;
              const roundDoneCount = round.vocabIds.filter((id) =>
                completedInRun.includes(id)
              ).length;
              return (
                <button
                  key={round.id}
                  type="button"
                  onClick={() => handleSelectReviewRound(idx)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-indigo-50 border border-slate-200'
                  }`}
                >
                  <span>{round.title}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      isActive ? 'text-indigo-100' : 'text-slate-400'
                    }`}
                  >
                    ({roundDoneCount}/{round.vocabIds.length})
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Session Progress Bar & Clear Numeric Readout */}
        <div className="bg-white rounded-2xl border border-slate-200/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-sm sm:text-base font-bold text-slate-700 tabular-nums">
            <span>
              مكتملة: <strong className="text-emerald-600">{completedCount}</strong>
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>
              متبقية: <strong className="text-sky-700">{remainingCount}</strong>
            </span>
            <span className="md:hidden text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="md:hidden flex items-center gap-1 text-amber-600">
              <Star className="w-4 h-4 fill-amber-400" />
              {sessionStars}
            </span>
            <span className="md:hidden flex items-center gap-1 text-sky-700">
              <Trophy className="w-4 h-4" />
              {sessionScore}
            </span>
          </div>

          <div className="flex-1 min-w-[160px] max-w-sm flex items-center gap-3">
            <div
              className="flex-1 h-3.5 bg-slate-100 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.max(progressPercent, completedCount > 0 ? 6 : 0)}%`,
                  backgroundColor: session.accent,
                }}
              />
            </div>
            <span className="text-sm font-extrabold text-slate-600 tabular-nums whitespace-nowrap">
              {currentIndex + 1} / {vocabList.length}
            </span>
          </div>
        </div>
      </div>

      {/* Main Play Stage */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-5">
        {phase === 'COMPLETE' ? (
          /* ==================== ACHIEVEMENT SCREEN ==================== */
          <section className="bg-white rounded-3xl border-2 border-amber-200 p-6 sm:p-10 shadow-sm space-y-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <RobotMascot
                mood="trophy"
                message={MASCOT_DIALOGUE.sessionComplete}
                size="lg"
                onSpeakMessage={() => speakMascot(MASCOT_DIALOGUE.sessionComplete)}
                isSpeaking={isSpeaking}
              />

              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 mt-2">
                أحسنت يا بطل!
              </h2>
              <p className="text-lg sm:text-xl font-bold text-slate-600">
                أنهيت {session.title} بنجاح!
              </p>

              {/* Big Final Score & Stars Summary */}
              <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 py-4 px-6 bg-amber-50/70 rounded-2xl border border-amber-200 tabular-nums">
                <div className="flex items-center gap-3">
                  <Star className="w-10 h-10 text-amber-500 fill-amber-400" />
                  <div className="text-right">
                    <div className="text-xs font-bold text-slate-500">النجوم</div>
                    <div className="font-display font-extrabold text-3xl text-amber-700">
                      {sessionStars} / {vocabList.length}
                    </div>
                  </div>
                </div>

                <div className="w-px h-10 bg-amber-200 hidden sm:block" />

                <div className="flex items-center gap-3">
                  <Trophy className="w-10 h-10 text-sky-600" />
                  <div className="text-right">
                    <div className="text-xs font-bold text-slate-500">مجموع النقاط</div>
                    <div className="font-display font-extrabold text-3xl text-sky-700">
                      {sessionScore} نقطة
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Completed Vocabulary Review Gallery (Tap any card to hear!) */}
            <div className="space-y-3 text-right">
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-800">
                الكلمات التي تعلمتها (اضغط على أي كلمة لتسمعها):
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {vocabList.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => speakWord(item.word)}
                    className="bg-slate-50 hover:bg-sky-50 border-2 border-slate-200 hover:border-sky-300 rounded-2xl p-3 flex flex-col items-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                  >
                    <div className="w-full aspect-[16/11] rounded-xl overflow-hidden bg-white">
                      <VocabIllustration illustrationKey={item.illustrationKey} />
                    </div>
                    <div className="flex items-center gap-1.5 font-display font-extrabold text-lg sm:text-xl text-slate-900">
                      <span>{item.word}</span>
                      <Volume2 className="w-4 h-4 text-sky-600 shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleRestartSession}
                style={{
                  backgroundColor: session.accent,
                  boxShadow: `0 4px 0 ${session.accentDark}`,
                }}
                className="min-h-[56px] px-8 py-3 rounded-2xl text-white font-display font-bold text-xl flex items-center gap-2.5 cursor-pointer hover:brightness-105 active:translate-y-0.5 transition-transform whitespace-nowrap"
              >
                <RotateCcw className="w-6 h-6" />
                <span>العب مرة تانية</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playPop();
                  onExit();
                }}
                className="min-h-[56px] px-8 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-display font-bold text-xl flex items-center gap-2.5 cursor-pointer transition-colors whitespace-nowrap"
              >
                <Home className="w-6 h-6" />
                <span>العودة للرئيسية</span>
              </button>
            </div>
          </section>
        ) : currentVocab ? (
          <>
            {/* Mascot Guidance Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <RobotMascot
                mood={mascotMood}
                message={mascotMessage}
                size="sm"
                onSpeakMessage={() => speakMascot(mascotMessage)}
                isSpeaking={isSpeaking}
              />

              {/* Quick Word Navigation Dots (let child see completed stars in session) */}
              <div
                className="hidden sm:flex items-center gap-1.5 flex-wrap max-w-xs justify-end"
                aria-label="حالة الكلمات"
              >
                {vocabList.slice(0, 12).map((item, idx) => {
                  const done = completedInRun.includes(item.id) || masteredEver.has(item.id);
                  const isCurr = idx === currentIndex;
                  return (
                    <span
                      key={item.id}
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        isCurr
                          ? 'ring-2 ring-offset-1 ring-sky-500 bg-sky-100 text-sky-800'
                          : done
                          ? 'bg-amber-100 text-amber-600'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {done ? (
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                      ) : (
                        idx + 1
                      )}
                    </span>
                  );
                })}
                {vocabList.length > 12 && (
                  <span className="text-xs font-bold text-slate-500">
                    +{vocabList.length - 12}
                  </span>
                )}
              </div>
            </div>

            {/* ==================== STEP 1: DISPLAY PICTURE + ONE-TIME WORD PREVIEW ==================== */}
            {phase === 'PICTURE' && (
              <section className="bg-white rounded-3xl border-2 border-sky-100 p-5 sm:p-8 shadow-sm flex flex-col items-center gap-5 sm:gap-6">
                {/* Large Tappable Illustration Frame */}
                <button
                  type="button"
                  onClick={handleStartPuzzle}
                  aria-label="اضغط على الصورة لبدء بازل الحروف"
                  className="group relative w-full max-w-md aspect-[16/11] rounded-3xl overflow-hidden border-4 border-sky-200 hover:border-amber-400 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99] shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
                  style={{ backgroundColor: session.softBg }}
                >
                  <VocabIllustration illustrationKey={currentVocab.illustrationKey} />
                </button>

                {/* Fixed-height Word Memory Preview Area (appears ONCE, then hides cleanly) */}
                <div className="w-full max-w-md min-h-[108px] flex items-center justify-center">
                  {wordPreviewState === 'SHOWING' ? (
                    <div
                      key={`${currentVocab.id}-${cardRunKey}`}
                      className="w-full bg-amber-50 border-2 border-amber-300 rounded-2xl px-5 py-3.5 text-center space-y-2.5 animate-word-pop-in"
                      aria-live="polite"
                    >
                      <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-amber-800">
                        <Eye className="w-4 h-4 shrink-0" />
                        <span>احفظ شكل الكلمة قبل أن تختفي</span>
                      </div>

                      <div className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 leading-tight">
                        {currentVocab.word}
                      </div>

                      {/* Smooth countdown bar showing the word will disappear */}
                      <div className="w-full h-2 bg-amber-200/80 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full animate-preview-shrink"
                          style={{ animationDuration: `${previewDurationMs}ms` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div
                      className="w-full bg-sky-50/70 border-2 border-dashed border-sky-200 rounded-2xl px-5 py-4 text-center flex items-center justify-center gap-2.5 text-slate-700 font-bold text-base sm:text-lg animate-word-pop-in"
                      aria-live="polite"
                    >
                      <EyeOff className="w-5 h-5 text-sky-600 shrink-0" />
                      <span>اختفت الكلمة! جاهز تركّب حروفها في البازل؟</span>
                    </div>
                  )}
                </div>

                {/* Primary Controls: Replay Audio + Start Puzzle */}
                <div className="flex flex-wrap items-center justify-center gap-4 w-full">
                  <button
                    type="button"
                    onClick={() => speakWord(currentVocab.word)}
                    className="min-h-[60px] px-7 py-3.5 rounded-2xl bg-sky-50 hover:bg-sky-100 active:scale-95 text-sky-800 border-2 border-sky-300 font-display font-bold text-xl flex items-center gap-3 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
                  >
                    <Volume2 className="w-7 h-7 text-sky-600" />
                    <span>اسمع الكلمة</span>
                    {isSpeaking && (
                      <span className="flex items-end gap-0.5 h-5" aria-hidden="true">
                        <span className="w-1 h-3 bg-sky-500 rounded-full animate-sound-bar" />
                        <span
                          className="w-1 h-5 bg-sky-600 rounded-full animate-sound-bar"
                          style={{ animationDelay: '0.15s' }}
                        />
                        <span
                          className="w-1 h-3.5 bg-sky-500 rounded-full animate-sound-bar"
                          style={{ animationDelay: '0.3s' }}
                        />
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleStartPuzzle}
                    style={{
                      backgroundColor: session.accent,
                      boxShadow: `0 5px 0 ${session.accentDark}`,
                    }}
                    className={`min-h-[60px] px-9 py-3.5 rounded-2xl text-white font-display font-extrabold text-xl sm:text-2xl flex items-center gap-3 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 ${
                      wordPreviewState === 'HIDDEN' ? 'animate-hint-glow' : ''
                    }`}
                  >
                    <Sparkles className="w-6 h-6" />
                    <span>ابدأ البازل</span>
                  </button>
                </div>
              </section>
            )}

            {/* ==================== STEP 2 & 3: INTERACTIVE JIGSAW PUZZLE ==================== */}
            {phase === 'PUZZLE' && (
              <section className="bg-white rounded-3xl border-2 border-sky-100 p-4 sm:p-7 shadow-sm flex flex-col items-center gap-6">
                {/* Visual Clue Header: Picture + Replay Audio + Gentle Hint */}
                <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                  <button
                    type="button"
                    onClick={() => speakWord(currentVocab.word)}
                    aria-label="اضغط لسماع الكلمة مرة أخرى"
                    className="w-52 sm:w-64 aspect-[16/11] rounded-2xl overflow-hidden border-3 border-sky-200 hover:border-sky-400 transition-transform hover:scale-[1.02] cursor-pointer shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
                    style={{ backgroundColor: session.softBg }}
                  >
                    <VocabIllustration illustrationKey={currentVocab.illustrationKey} />
                  </button>

                  <div className="flex flex-row sm:flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={() => speakWord(currentVocab.word)}
                      className="min-h-[52px] px-5 py-2.5 rounded-2xl bg-sky-50 hover:bg-sky-100 active:scale-95 text-sky-800 border-2 border-sky-300 font-display font-bold text-lg flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
                    >
                      <Volume2 className="w-6 h-6 text-sky-600" />
                      <span>اسمع الكلمة</span>
                    </button>

                    <button
                      type="button"
                      onClick={triggerHint}
                      className={`min-h-[52px] px-5 py-2.5 rounded-2xl font-display font-bold text-lg flex items-center gap-2.5 cursor-pointer whitespace-nowrap transition-all ${
                        wrongAttempts >= 2
                          ? 'bg-amber-400 hover:bg-amber-500 text-slate-900 shadow-sm animate-hint-glow'
                          : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-2 border-amber-300'
                      }`}
                    >
                      <Lightbulb className="w-6 h-6" />
                      <span>مساعدة</span>
                    </button>
                  </div>
                </div>

                {/* Empty Interlocking Jigsaw Slots (Strict RTL Reading Order, Word Spaces Preserved) */}
                <div className="w-full bg-[#F7FBFF] rounded-2xl border-2 border-dashed border-sky-200 px-3 sm:px-6 py-5 sm:py-6 flex flex-col items-center gap-2">
                  <p className="text-sm font-bold text-slate-500 mb-1">
                    رتّب الحروف من اليمين إلى اليسار (اسحب الحرف أو اضغط عليه)
                  </p>

                  <div
                    dir="rtl"
                    className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-9 gap-y-4 w-full"
                  >
                    {parsedPhrase.words.map((wordGroup) => (
                      <div
                        key={wordGroup.wordIndex}
                        dir="rtl"
                        className="flex flex-row items-center justify-center"
                        aria-label={`كلمة رقم ${wordGroup.wordIndex + 1}`}
                      >
                        {wordGroup.slots.map((slot, idxInWord) => {
                          // RTL edges: index 0 is RIGHTMOST (flat right), last index is LEFTMOST (flat left)
                          const rightEdge: EdgeType =
                            idxInWord === 0 ? 'flat' : 'notch';
                          const leftEdge: EdgeType =
                            idxInWord === wordGroup.slots.length - 1
                              ? 'flat'
                              : 'tab';

                          const placed = placedSlots[slot.slotIndex];
                          const isActive =
                            activeTargetSlotIndex === slot.slotIndex;
                          const isHovered =
                            dragState?.isDragging &&
                            dragState.hoveredSlotIndex === slot.slotIndex;

                          return (
                            <div
                              key={slot.slotIndex}
                              className={idxInWord > 0 ? overlapClass : ''}
                              style={{ zIndex: wordGroup.slots.length - idxInWord }}
                            >
                              <JigsawSlot
                                slotIndex={slot.slotIndex}
                                rightEdge={rightEdge}
                                leftEdge={leftEdge}
                                sizeClass={slotSizeClass}
                                isActiveTarget={isActive}
                                isDragHovered={Boolean(isHovered)}
                                isHinted={hintSlotIndex === slot.slotIndex}
                                filledChar={placed?.char}
                                filledColorIndex={placed?.colorIndex}
                                isJustSnapped={justSnappedSlot === slot.slotIndex}
                                onClick={() => {
                                  if (!placed) {
                                    soundEngine.playPop();
                                    setSelectedSlotIndex(slot.slotIndex);
                                  }
                                }}
                                slotRef={(el) => {
                                  slotElementsRef.current[slot.slotIndex] = el;
                                }}
                              />
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shuffled Single-Letter Jigsaw Pieces Tray */}
                <div className="w-full space-y-2.5">
                  <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1">
                    {shuffledPieces.map((piece) => {
                      const isUsed = usedPieceIds.has(piece.pieceId);
                      const isDraggingThis =
                        dragState?.isDragging &&
                        dragState.piece.pieceId === piece.pieceId;

                      return (
                        <button
                          key={piece.pieceId}
                          type="button"
                          disabled={isUsed}
                          onPointerDown={(e) => handlePiecePointerDown(e, piece)}
                          aria-label={`قطعة حرف ${piece.char}`}
                          className={`touch-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 rounded-2xl transition-all ${
                            isUsed
                              ? 'opacity-0 pointer-events-none scale-75'
                              : 'cursor-grab active:cursor-grabbing hover:-translate-y-1'
                          }`}
                        >
                          <JigsawPieceVisual
                            char={piece.char}
                            colorIndex={piece.colorIndex}
                            rightEdge="notch"
                            leftEdge="tab"
                            sizeClass="w-[74px] h-[64px] sm:w-[88px] sm:h-[76px]"
                            isHinted={hintPieceId === piece.pieceId}
                            isWobbling={wobblingPieceId === piece.pieceId}
                            isDragging={Boolean(isDraggingThis)}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* ==================== STEP 4: REVEAL COMPLETED WORD ==================== */}
            {phase === 'REVEALED' && (
              <section className="relative overflow-hidden bg-white rounded-3xl border-2 border-amber-300 p-6 sm:p-8 shadow-sm flex flex-col items-center gap-6">
                {/* Cheerful Confetti Burst */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden"
                >
                  {Array.from({ length: 16 }).map((_, i) => (
                    <span
                      key={i}
                      className="absolute top-0 w-3 h-3 rounded-sm animate-confetti-fall"
                      style={{
                        left: `${6 + i * 6}%`,
                        backgroundColor:
                          CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                        animationDelay: `${(i % 5) * 0.08}s`,
                      }}
                    />
                  ))}
                </div>

                {/* Star Earned Banner */}
                <div className="flex items-center gap-2 text-amber-600 font-display font-extrabold text-xl sm:text-2xl">
                  <Star className="w-8 h-8 fill-amber-400 text-amber-500 animate-bounce" />
                  <span>أحسنت! حصلت على نجمة جديدة!</span>
                  <Star className="w-8 h-8 fill-amber-400 text-amber-500 animate-bounce" />
                </div>

                {/* Completed Illustration */}
                <div
                  className="w-full max-w-sm aspect-[16/11] rounded-3xl overflow-hidden border-4 border-amber-300 shadow-sm"
                  style={{ backgroundColor: session.softBg }}
                >
                  <VocabIllustration illustrationKey={currentVocab.illustrationKey} />
                </div>

                {/* Revealed Complete Arabic Word in Large Crisp Typography */}
                <div className="text-center space-y-2">
                  <div className="inline-flex items-center gap-3 px-8 py-4 rounded-3xl bg-emerald-50 border-2 border-emerald-300">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
                    <span className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-normal">
                      {currentVocab.word}
                    </span>
                  </div>
                </div>

                {/* Completed Interlocked Puzzle Preview */}
                <div
                  dir="rtl"
                  className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 opacity-95"
                >
                  {parsedPhrase.words.map((wordGroup) => (
                    <div
                      key={wordGroup.wordIndex}
                      dir="rtl"
                      className="flex flex-row items-center"
                    >
                      {wordGroup.slots.map((slot, idxInWord) => {
                        const placed = placedSlots[slot.slotIndex];
                        const rightEdge: EdgeType =
                          idxInWord === 0 ? 'flat' : 'notch';
                        const leftEdge: EdgeType =
                          idxInWord === wordGroup.slots.length - 1
                            ? 'flat'
                            : 'tab';
                        return (
                          <div
                            key={slot.slotIndex}
                            className={idxInWord > 0 ? '-ms-[7px]' : ''}
                          >
                            <JigsawPieceVisual
                              char={placed?.char ?? slot.expectedChar}
                              colorIndex={placed?.colorIndex ?? slot.slotIndex}
                              rightEdge={rightEdge}
                              leftEdge={leftEdge}
                              sizeClass="w-[52px] h-[46px] sm:w-[62px] sm:h-[54px]"
                              isJustSnapped
                            />
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>

                {/* Listen Again + Next Word CTAs */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2 w-full">
                  <button
                    type="button"
                    onClick={() => speakWord(currentVocab.word)}
                    className="min-h-[58px] px-7 py-3 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-800 border-2 border-sky-300 font-display font-bold text-xl flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
                  >
                    <Volume2 className="w-6 h-6 text-sky-600" />
                    <span>اسمع الكلمة تاني</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextWord}
                    style={{
                      backgroundColor: session.accent,
                      boxShadow: `0 5px 0 ${session.accentDark}`,
                    }}
                    className="min-h-[58px] px-9 py-3 rounded-2xl text-white font-display font-extrabold text-xl sm:text-2xl flex items-center gap-2.5 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
                  >
                    <span>
                      {currentIndex + 1 < vocabList.length
                        ? 'الكلمة التالية'
                        : 'شوف نتيجتك'}
                    </span>
                    <ChevronLeft className="w-7 h-7" />
                  </button>
                </div>
              </section>
            )}
          </>
        ) : null}
      </main>

      {/* Floating Drag Ghost Layer (Smooth Touch + Mouse Dragging) */}
      {dragState?.isDragging && (
        <div
          aria-hidden="true"
          className="fixed z-50 pointer-events-none"
          style={{
            left: dragState.currentX,
            top: dragState.currentY,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <JigsawPieceVisual
            char={dragState.piece.char}
            colorIndex={dragState.piece.colorIndex}
            rightEdge="notch"
            leftEdge="tab"
            sizeClass="w-[84px] h-[74px] sm:w-[96px] sm:h-[84px]"
            isGhost
          />
        </div>
      )}
    </div>
  );
};
