import React from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, Music, LogIn, Star } from 'lucide-react';
import { MASCOT_DIALOGUE } from '../data/curriculum';
import { RobotMascot } from './RobotMascot';

interface WelcomeScreenProps {
  sfxEnabled: boolean;
  musicEnabled: boolean;
  isSpeaking: boolean;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
  onSpeakGreeting: () => void;
  onEnter: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  sfxEnabled,
  musicEnabled,
  isSpeaking,
  onToggleSfx,
  onToggleMusic,
  onSpeakGreeting,
  onEnter,
}) => {
  return (
    <div className="min-h-screen bg-[#F4F9FD] flex flex-col relative overflow-hidden">
      {/* Subtle decorative sky/teal glow shapes behind content */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-teal-200/35 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute top-1/3 left-10 w-40 h-40 rounded-full bg-amber-200/25 blur-2xl" />
      </div>

      {/* Minimal top audio controls bar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-teal-500 text-white flex items-center justify-center shadow-sm font-display font-extrabold text-xl">
            ر
          </div>
          <span className="font-display font-extrabold text-lg sm:text-xl text-slate-900 whitespace-nowrap">
            رحلة المهارات الرقمية
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSfx}
            aria-label={sfxEnabled ? 'كتم الصوت' : 'تشغيل الصوت'}
            aria-pressed={sfxEnabled}
            className={`min-h-[44px] px-3 sm:px-4 rounded-xl font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              sfxEnabled
                ? 'bg-white text-sky-800 hover:bg-sky-50 border border-sky-200'
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            {sfxEnabled ? (
              <Volume2 className="w-5 h-5" />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
            <span className="hidden sm:inline">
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
                : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Music className="w-5 h-5" />
            <span className="hidden sm:inline">
              {musicEnabled ? 'موسيقى' : 'بلا موسيقى'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Welcome Focal Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-10">
        <motion.section
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-2xl bg-white rounded-3xl border-2 border-sky-100 shadow-sm p-7 sm:p-11 flex flex-col items-center text-center gap-7"
        >
          {/* Large Friendly Robot Mascot */}
          <div className="flex flex-col items-center gap-2">
            <RobotMascot
              mood="welcome"
              size="lg"
              onSpeakMessage={onSpeakGreeting}
              isSpeaking={isSpeaking}
            />
          </div>

          {/* Exact Welcome Heading */}
          <div className="space-y-3 max-w-xl">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-[2.6rem] text-slate-900 leading-[1.35]">
              {MASCOT_DIALOGUE.entryWelcome}
            </h1>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              ٧ ألعاب تعليمية تفاعلية لتعلم ٣٢ كلمة في المهارات الرقمية بالصوت والصورة وبازل الحروف
            </p>
          </div>

          {/* Primary Enter Action & Audio Replay */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full pt-1">
            <button
              type="button"
              onClick={onEnter}
              style={{
                backgroundColor: '#0D9488',
                boxShadow: '0 5px 0 #0F766E',
              }}
              className="min-h-[60px] px-10 py-3.5 rounded-2xl text-white font-display font-extrabold text-xl sm:text-2xl flex items-center justify-center gap-3 hover:brightness-105 active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300"
            >
              <LogIn className="w-6 h-6 rotate-180" />
              <span>دخول</span>
            </button>

            <button
              type="button"
              onClick={onSpeakGreeting}
              className="min-h-[60px] px-6 py-3.5 rounded-2xl bg-sky-50 hover:bg-sky-100 active:scale-95 text-sky-800 border-2 border-sky-200 font-display font-bold text-lg sm:text-xl flex items-center justify-center gap-2.5 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
            >
              <Volume2 className={`w-6 h-6 ${isSpeaking ? 'text-amber-500' : 'text-sky-600'}`} />
              <span>اسمع الترحيب</span>
            </button>
          </div>

          {/* Quiet Child-Safe Reassurance Metadata */}
          <div className="flex items-center justify-center gap-3 text-sm font-bold text-slate-500 pt-1">
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
              للأطفال ٦–٩ سنوات
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>بدون تسجيل حساب</span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>بدون إعلانات</span>
          </div>
        </motion.section>
      </main>
    </div>
  );
};
