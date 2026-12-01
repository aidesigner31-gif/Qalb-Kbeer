const AUDIO_PREFS_KEY = 'digital_skills_audio_prefs_v1';

export interface AudioPrefs {
  sfxAndVoiceEnabled: boolean;
  musicEnabled: boolean;
}

export function loadAudioPrefs(): AudioPrefs {
  try {
    const raw = localStorage.getItem(AUDIO_PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AudioPrefs>;
      return {
        sfxAndVoiceEnabled: parsed.sfxAndVoiceEnabled ?? true,
        musicEnabled: parsed.musicEnabled ?? false,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { sfxAndVoiceEnabled: true, musicEnabled: false };
}

export function saveAudioPrefs(prefs: AudioPrefs): void {
  try {
    localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage errors
  }
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private sfxAndVoiceEnabled = true;
  private musicEnabled = false;
  private musicTimer: number | null = null;
  private musicStep = 0;
  private voicesLoaded = false;

  constructor() {
    const prefs = loadAudioPrefs();
    this.sfxAndVoiceEnabled = prefs.sfxAndVoiceEnabled;
    this.musicEnabled = prefs.musicEnabled;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        this.voicesLoaded = true;
      };
      // Trigger voice loading early
      window.speechSynthesis.getVoices();
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSfxAndVoiceEnabled(enabled: boolean): void {
    this.sfxAndVoiceEnabled = enabled;
    if (!enabled) {
      this.stopSpeaking();
    }
    saveAudioPrefs({
      sfxAndVoiceEnabled: this.sfxAndVoiceEnabled,
      musicEnabled: this.musicEnabled,
    });
  }

  public setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    saveAudioPrefs({
      sfxAndVoiceEnabled: this.sfxAndVoiceEnabled,
      musicEnabled: this.musicEnabled,
    });
    if (enabled) {
      this.startBgMusic();
    } else {
      this.stopBgMusic();
    }
  }

  public getPrefs(): AudioPrefs {
    return {
      sfxAndVoiceEnabled: this.sfxAndVoiceEnabled,
      musicEnabled: this.musicEnabled,
    };
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    delay = 0
  ): void {
    if (!this.sfxAndVoiceEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playPop(): void {
    this.playTone(520, 0.08, 'triangle', 0.11, 0);
    this.playTone(680, 0.06, 'sine', 0.08, 0.03);
  }

  public playSnapCorrect(): void {
    // Cheerful ascending marimba notes C5 -> E5 -> G5
    this.playTone(523.25, 0.14, 'triangle', 0.16, 0);
    this.playTone(659.25, 0.16, 'triangle', 0.16, 0.07);
    this.playTone(783.99, 0.22, 'sine', 0.18, 0.14);
  }

  public playGentleTryAgain(): void {
    // Soft, warm, non-frustrating low marimba double-tap
    this.playTone(311.13, 0.16, 'sine', 0.12, 0);
    this.playTone(261.63, 0.22, 'sine', 0.11, 0.11);
  }

  public playHintChime(): void {
    this.playTone(698.46, 0.14, 'sine', 0.11, 0);
    this.playTone(880, 0.24, 'sine', 0.12, 0.09);
  }

  public playWordComplete(): void {
    // Joyful star celebration arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.28, i === 3 ? 'sine' : 'triangle', 0.16, i * 0.09);
    });
  }

  public playSessionComplete(): void {
    // Celebratory trophy melody
    const melody = [
      { f: 523.25, d: 0.16, t: 0 },
      { f: 659.25, d: 0.16, t: 0.12 },
      { f: 783.99, d: 0.16, t: 0.24 },
      { f: 1046.5, d: 0.26, t: 0.36 },
      { f: 880.0, d: 0.16, t: 0.56 },
      { f: 1046.5, d: 0.42, t: 0.7 },
    ];
    melody.forEach((m) => {
      this.playTone(m.f, m.d, 'triangle', 0.16, m.t);
    });
  }

  public startBgMusic(): void {
    if (!this.musicEnabled) return;
    if (this.musicTimer !== null) return;

    // Gentle C-major pentatonic music-box pattern
    const pentatonic = [
      261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 329.63,
      261.63, 392.0, 523.25, 440.0, 392.0, 329.63, 293.66, 261.63,
    ];

    const tick = () => {
      if (!this.musicEnabled) return;
      const ctx = this.getContext();
      if (!ctx) return;

      const freq = pentatonic[this.musicStep % pentatonic.length];
      this.musicStep++;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.032, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.56);
    };

    tick();
    this.musicTimer = window.setInterval(tick, 580);
  }

  public stopBgMusic(): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private pickArabicVoice(): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return null;
    }
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length && !this.voicesLoaded) return null;

    // Prefer Egyptian Arabic first, then Saudi/Standard Arabic, then any Arabic voice
    const exactEg = voices.find((v) =>
      v.lang.toLowerCase().replace('_', '-').startsWith('ar-eg')
    );
    if (exactEg) return exactEg;

    const exactSa = voices.find((v) =>
      v.lang.toLowerCase().replace('_', '-').startsWith('ar-sa')
    );
    if (exactSa) return exactSa;

    const anyAr = voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
    return anyAr ?? null;
  }

  public stopSpeaking(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  public speakArabic(
    text: string,
    options?: {
      rate?: number;
      pitch?: number;
      onStart?: () => void;
      onEnd?: () => void;
    }
  ): void {
    if (!this.sfxAndVoiceEnabled) {
      options?.onEnd?.();
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.playPop();
      options?.onStart?.();
      globalThis.setTimeout(() => options?.onEnd?.(), 650);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voice = this.pickArabicVoice();
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = 'ar-EG';
      }
      utterance.rate = options?.rate ?? 0.84;
      utterance.pitch = options?.pitch ?? 1.08;
      utterance.volume = 1;

      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        options?.onEnd?.();
      };

      utterance.onstart = () => {
        options?.onStart?.();
      };
      utterance.onend = done;
      utterance.onerror = done;

      // Safety fallback in case browser speech engine stalls without firing onend
      window.setTimeout(done, Math.max(2200, text.length * 160));

      window.speechSynthesis.speak(utterance);
      options?.onStart?.();
    } catch {
      options?.onEnd?.();
    }
  }
}

export const soundEngine = new SoundEngine();
