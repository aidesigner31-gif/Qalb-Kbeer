/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { SESSIONS, MASCOT_DIALOGUE } from './data/curriculum';
import {
  loadProgress,
  recordWordMastered,
  clearAllProgress,
  type PlatformProgress,
} from './utils/storage';
import { soundEngine } from './utils/audio';
import { Dashboard } from './components/Dashboard';
import { PuzzleGame } from './components/PuzzleGame';
import { WelcomeScreen } from './components/WelcomeScreen';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeSessionId, setActiveSessionId] = useState<number | null>(null);
  const [progress, setProgress] = useState<PlatformProgress>(() =>
    loadProgress()
  );

  const initialAudio = soundEngine.getPrefs();
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(
    initialAudio.sfxAndVoiceEnabled
  );
  const [musicEnabled, setMusicEnabled] = useState<boolean>(
    initialAudio.musicEnabled
  );
  const [isMascotSpeaking, setIsMascotSpeaking] = useState(false);

  // Stop background music cleanly on unmount
  useEffect(() => {
    return () => {
      soundEngine.stopBgMusic();
      soundEngine.stopSpeaking();
    };
  }, []);

  const handleToggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      soundEngine.setSfxAndVoiceEnabled(next);
      if (next) {
        soundEngine.playPop();
      }
      return next;
    });
  }, []);

  const handleToggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const next = !prev;
      soundEngine.setMusicEnabled(next);
      return next;
    });
  }, []);

  const handleSpeakEntryGreeting = useCallback(() => {
    soundEngine.speakArabic(MASCOT_DIALOGUE.entryWelcome, {
      rate: 0.92,
      onStart: () => setIsMascotSpeaking(true),
      onEnd: () => setIsMascotSpeaking(false),
    });
  }, []);

  const handleEnterPlatform = useCallback(() => {
    soundEngine.playSnapCorrect();
    soundEngine.stopSpeaking();
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSpeakWelcome = useCallback(() => {
    soundEngine.speakArabic(MASCOT_DIALOGUE.dashboardWelcome, {
      rate: 0.94,
      onStart: () => setIsMascotSpeaking(true),
      onEnd: () => setIsMascotSpeaking(false),
    });
  }, []);

  const handleSelectSession = useCallback((sessionId: number) => {
    soundEngine.playPop();
    soundEngine.stopSpeaking();
    setActiveSessionId(sessionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleWordMastered = useCallback(
    (sessionId: number, vocabId: string, pointsEarned: number) => {
      setProgress((prev) =>
        recordWordMastered(prev, sessionId, vocabId, pointsEarned)
      );
    },
    []
  );

  const handleResetProgress = useCallback(() => {
    soundEngine.playPop();
    setProgress(clearAllProgress());
  }, []);

  const activeSession =
    activeSessionId !== null
      ? SESSIONS.find((s) => s.id === activeSessionId) ?? null
      : null;

  return (
    <MotionConfig reducedMotion="user">
      {!hasEntered ? (
        <WelcomeScreen
          sfxEnabled={sfxEnabled}
          musicEnabled={musicEnabled}
          isSpeaking={isMascotSpeaking}
          onToggleSfx={handleToggleSfx}
          onToggleMusic={handleToggleMusic}
          onSpeakGreeting={handleSpeakEntryGreeting}
          onEnter={handleEnterPlatform}
        />
      ) : activeSession ? (
        <PuzzleGame
          key={activeSession.id}
          session={activeSession}
          initialCompletedIds={
            progress.sessions[activeSession.id]?.completedVocabIds ?? []
          }
          sfxEnabled={sfxEnabled}
          musicEnabled={musicEnabled}
          onToggleSfx={handleToggleSfx}
          onToggleMusic={handleToggleMusic}
          onWordMastered={handleWordMastered}
          onExit={() => {
            setActiveSessionId(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : (
        <Dashboard
          progress={progress}
          sfxEnabled={sfxEnabled}
          musicEnabled={musicEnabled}
          isMascotSpeaking={isMascotSpeaking}
          onToggleSfx={handleToggleSfx}
          onToggleMusic={handleToggleMusic}
          onSpeakWelcome={handleSpeakWelcome}
          onSelectSession={handleSelectSession}
          onResetProgress={handleResetProgress}
        />
      )}
    </MotionConfig>
  );
}
