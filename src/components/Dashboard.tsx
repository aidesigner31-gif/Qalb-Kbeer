import React from 'react';
import {
  Star,
  Trophy,
  Volume2,
  VolumeX,
  Music,
  Play,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';
import { SESSIONS, MASCOT_DIALOGUE, type SessionConfig } from '../data/curriculum';
import type { PlatformProgress } from '../utils/storage';
import { RobotMascot } from './RobotMascot';
import { SessionCoverIllustration } from './illustrations/VocabIllustration';

interface DashboardProps {
  progress: PlatformProgress;
  sfxEnabled: boolean;
  musicEnabled: boolean;
  isMascotSpeaking: boolean;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
  onSpeakWelcome: () => void;
  onSelectSession: (sessionId: number) => void;
  onResetProgress: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  sfxEnabled,
  musicEnabled,
  isMascotSpeaking,
  onToggleSfx,
  onToggleMusic,
  onSpeakWelcome,
  onSelectSession,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = React.useState(false);

  // Total unique core words mastered across sessions 1-6 (out of 32)
  const masteredCoreSet = new Set<string>();
  SESSIONS.forEach((s) => {
    const done = progress.sessions[s.id]?.completedVocabIds ?? [];
    done.forEach((id) => masteredCoreSet.add(id));
  });

  // Total stars earned across all 7 sessions (Sessions 1-6 have 32, Session 7 has 32 = 64 max stars)
  const totalStarsEarned = SESSIONS.reduce((acc, session) => {
    const doneCount = progress.sessions[session.id]?.completedVocabIds.length ?? 0;
    return acc + Math.min(doneCount, session.vocabIds.length);
  }, 0);

  const totalPossibleStars = SESSIONS.reduce(
    (acc, session) => acc + session.vocabIds.length,
    0
  );

  const coreMasteredCount = masteredCoreSet.size;
  const overallPercent = Math.round((coreMasteredCount / 32) * 100);

  const getSessionStars = (session: SessionConfig) => {
    const completed = progress.sessions[session.id]?.completedVocabIds ?? [];
    return Math.min(completed.length, session.vocabIds.length);
  };

  return (
    <div className="min-h-screen bg-[#F4F9FD] flex flex-col">
      {/* Clean 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-sky-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Title */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-teal-500 text-white flex items-center justify-center shadow-sm font-display font-extrabold text-xl">
              ر
            </div>
            <span className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 whitespace-nowrap">
              رحلة المهارات الرقمية
            </span>
          </div>

          {/* Zone 2: Clean Unboxed Score & Stars Summary */}
          <div className="hidden sm:flex items-center gap-6 text-base font-bold text-slate-700 tabular-nums">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
              <span>
                {totalStarsEarned} / {totalPossibleStars} نجمة
              </span>
            </div>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-sky-600" />
              <span>{progress.totalScore} نقطة</span>
            </div>
          </div>

          {/* Zone 3: Separate Audio & Music Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleSfx}
              aria-label={sfxEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
              aria-pressed={sfxEnabled}
              className={`min-h-[44px] px-3 sm:px-4 rounded-xl font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                sfxEnabled
                  ? 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {sfxEnabled ? (
                <Volume2 className="w-5 h-5" />
              ) : (
                <VolumeX className="w-5 h-5" />
              )}
              <span className="hidden md:inline">
                {sfxEnabled ? 'الأصوات' : 'صامت'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={musicEnabled ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
              aria-pressed={musicEnabled}
              className={`min-h-[44px] px-3 sm:px-4 rounded-xl font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                musicEnabled
                  ? 'bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              <Music className="w-5 h-5" />
              <span className="hidden md:inline">
                {musicEnabled ? 'موسيقى' : 'بلا موسيقى'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Hero Welcome Banner with Large Cartoon Mascot */}
        <section className="bg-white rounded-3xl border-2 border-sky-100 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex-1 space-y-4 text-center lg:text-right">
              <div className="space-y-1.5">
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 leading-tight">
                  رحلة المهارات الرقمية
                </h1>
                <p className="text-xl sm:text-2xl font-bold text-teal-600">
                  هيا نتعلم ونلعب!
                </p>
              </div>

              {/* Mobile Score/Stars Row */}
              <div className="flex sm:hidden items-center justify-center gap-4 text-base font-bold text-slate-700 tabular-nums">
                <span className="flex items-center gap-1.5">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
                  {totalStarsEarned} / {totalPossibleStars} نجمة
                </span>
                <span className="text-slate-300">·</span>
                <span className="flex items-center gap-1.5">
                  <Trophy className="w-5 h-5 text-sky-600" />
                  {progress.totalScore} نقطة
                </span>
              </div>

              {/* Journey Progress Bar */}
              <div className="max-w-lg mx-auto lg:mx-0 pt-1 space-y-2">
                <div className="flex items-center justify-between text-sm sm:text-base font-bold text-slate-600 tabular-nums">
                  <span>تقدمك في الرحلة</span>
                  <span>
                    {coreMasteredCount} من ٣٢ كلمة ({overallPercent}%)
                  </span>
                </div>
                <div
                  className="w-full h-4 bg-sky-50 rounded-full overflow-hidden border border-sky-100"
                  role="progressbar"
                  aria-valuenow={overallPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full bg-gradient-to-l from-teal-400 to-sky-500 rounded-full transition-all duration-500"
                    style={{ width: `${Math.max(overallPercent, coreMasteredCount > 0 ? 6 : 0)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Large Expressive Mascot Bibo */}
            <div className="shrink-0">
              <RobotMascot
                mood={coreMasteredCount >= 32 ? 'trophy' : 'welcome'}
                message={MASCOT_DIALOGUE.dashboardWelcome}
                size="lg"
                onSpeakMessage={onSpeakWelcome}
                isSpeaking={isMascotSpeaking}
              />
            </div>
          </div>
        </section>

        {/* 7 Independent Educational Games Grid */}
        <section aria-labelledby="sessions-heading" className="space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2
                id="sessions-heading"
                className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900"
              >
                اختر لعبتك وابدأ فوراً
              </h2>
              <p className="text-base text-slate-600 mt-1">
                جميع الألعاب السبع مفتوحة ويمكنك اللعب بأي ترتيب تحبه
              </p>
            </div>

            {progress.totalScore > 0 && (
              confirmReset ? (
                <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-2xl px-3 py-1.5">
                  <span className="text-sm font-bold text-rose-800">
                    متأكد نبدأ من جديد؟
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmReset(false);
                      onResetProgress();
                    }}
                    className="min-h-[38px] px-3 py-1 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold cursor-pointer whitespace-nowrap"
                  >
                    نعم
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[38px] px-3 py-1 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-sm font-bold border border-slate-200 cursor-pointer whitespace-nowrap"
                  >
                    إلغاء
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="min-h-[44px] px-4 py-2 text-sm font-bold text-slate-600 hover:text-rose-700 hover:bg-rose-50 rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>ابدأ رحلة جديدة</span>
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SESSIONS.map((session) => {
              const stars = getSessionStars(session);
              const total = session.vocabIds.length;
              const percent = Math.round((stars / total) * 100);
              const isCompleted = stars >= total;

              return (
                <article
                  key={session.id}
                  className={`bg-white rounded-3xl border-2 p-5 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-1 shadow-sm ${
                    session.isReview
                      ? 'md:col-span-2 lg:col-span-3 border-indigo-200 bg-gradient-to-l from-indigo-50/40 via-white to-amber-50/40'
                      : 'border-slate-200/80'
                  }`}
                >
                  <div
                    className={
                      session.isReview
                        ? 'flex flex-col md:flex-row items-center gap-6'
                        : 'space-y-4'
                    }
                  >
                    {/* Unique Session Cover Illustration */}
                    <div
                      className={`rounded-2xl overflow-hidden shrink-0 ${
                        session.isReview
                          ? 'w-full md:w-64 aspect-[16/10]'
                          : 'w-full aspect-[16/10]'
                      }`}
                      style={{ backgroundColor: session.softBg }}
                    >
                      <SessionCoverIllustration sessionId={session.id} />
                    </div>

                    {/* Session Details */}
                    <div className="flex-1 w-full space-y-2.5">
                      {/* Clean unboxed editorial metadata line */}
                      <div className="flex items-center justify-between gap-2 text-sm font-bold text-slate-500 tabular-nums">
                        <span style={{ color: session.accentDark }}>
                          الجلسة {session.number}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span>{total} كلمات</span>
                          <span aria-hidden="true">·</span>
                          <span className="flex items-center gap-1 text-amber-600">
                            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                            {stars}/{total}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 leading-snug flex items-center gap-2">
                        <span>{session.title}</span>
                        {isCompleted && (
                          <CheckCircle2
                            className="w-6 h-6 text-emerald-500 shrink-0"
                            aria-label="مكتملة"
                          />
                        )}
                      </h3>

                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {session.subtitle}
                      </p>

                      {/* Progress Bar */}
                      <div className="pt-1">
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${percent}%`,
                              backgroundColor: session.accent,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Start Game CTA */}
                  <div className={session.isReview ? 'md:self-end' : 'pt-1'}>
                    <button
                      type="button"
                      onClick={() => onSelectSession(session.id)}
                      style={{
                        backgroundColor: session.accent,
                        boxShadow: `0 4px 0 ${session.accentDark}`,
                      }}
                      className={`min-h-[52px] px-6 py-3 rounded-2xl text-white font-display font-bold text-lg flex items-center justify-center gap-2.5 transition-transform duration-150 hover:brightness-105 active:translate-y-0.5 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 ${
                        session.isReview ? 'w-full md:w-auto md:min-w-[220px]' : 'w-full'
                      }`}
                    >
                      <Play className="w-5 h-5 fill-white" />
                      <span>
                        {isCompleted
                          ? 'العب مرة تانية'
                          : stars > 0
                          ? 'أكمل اللعب'
                          : 'ابدأ اللعب'}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      {/* Quiet Child-Safe Footer */}
      <footer className="py-6 text-center text-sm font-medium text-slate-500 border-t border-sky-100/80 bg-white/60">
        <p>
          رحلة المهارات الرقمية للأطفال (٦–٩ سنوات) · تعلم آمن وممتع بلا إعلانات أو تسجيل حساب
        </p>
      </footer>
    </div>
  );
};
