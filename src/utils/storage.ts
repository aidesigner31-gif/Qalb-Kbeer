const PROGRESS_KEY = 'digital_skills_progress_v1';

export interface SessionProgress {
  completedVocabIds: string[];
  bestScore: number;
}

export interface PlatformProgress {
  sessions: Record<number, SessionProgress>;
  totalScore: number;
}

const DEFAULT_PROGRESS: PlatformProgress = {
  sessions: {},
  totalScore: 0,
};

export function loadProgress(): PlatformProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS, sessions: {} };
    const parsed = JSON.parse(raw) as Partial<PlatformProgress>;
    return {
      sessions: parsed.sessions ?? {},
      totalScore: typeof parsed.totalScore === 'number' ? parsed.totalScore : 0,
    };
  } catch {
    return { ...DEFAULT_PROGRESS, sessions: {} };
  }
}

export function saveProgress(progress: PlatformProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
}

export function recordWordMastered(
  current: PlatformProgress,
  sessionId: number,
  vocabId: string,
  pointsEarned: number
): PlatformProgress {
  const prevSession = current.sessions[sessionId] ?? {
    completedVocabIds: [],
    bestScore: 0,
  };
  const alreadyHas = prevSession.completedVocabIds.includes(vocabId);
  const completedVocabIds = alreadyHas
    ? prevSession.completedVocabIds
    : [...prevSession.completedVocabIds, vocabId];

  const next: PlatformProgress = {
    sessions: {
      ...current.sessions,
      [sessionId]: {
        completedVocabIds,
        bestScore: Math.max(prevSession.bestScore, prevSession.bestScore + pointsEarned),
      },
    },
    totalScore: current.totalScore + pointsEarned,
  };

  saveProgress(next);
  return next;
}

export function clearAllProgress(): PlatformProgress {
  const fresh: PlatformProgress = { sessions: {}, totalScore: 0 };
  saveProgress(fresh);
  return fresh;
}
