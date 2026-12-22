export type IllustrationKey =
  // Session 1
  | 'screen'
  | 'keyboard'
  | 'mouse'
  | 'tablet'
  | 'press'
  | 'swipe'
  | 'zoom'
  | 'drag'
  // Session 2
  | 'icon'
  | 'app'
  | 'open'
  | 'close'
  | 'letter'
  | 'button'
  | 'write'
  | 'word'
  // Session 3
  | 'picture'
  | 'file'
  | 'folder'
  | 'name'
  // Session 4
  | 'internet'
  | 'wifi'
  | 'search'
  | 'ad'
  // Session 5
  | 'platform'
  | 'learn'
  | 'password'
  | 'adult'
  // Session 6
  | 'ai'
  | 'question'
  | 'answer'
  | 'verify';

export interface VocabItem {
  id: string;
  word: string;
  sessionId: number;
  illustrationKey: IllustrationKey;
  /** Child-friendly Egyptian Arabic audio clue without giving away spelling */
  clueAudio: string;
}

export interface ReviewRound {
  id: string;
  title: string;
  vocabIds: string[];
}

export interface SessionConfig {
  id: number;
  number: number;
  title: string;
  subtitle: string;
  accent: string;
  accentDark: string;
  softBg: string;
  borderTint: string;
  vocabIds: string[];
  isReview?: boolean;
  rounds?: ReviewRound[];
}

export const VOCABULARY_ITEMS: VocabItem[] = [
  // Session 1 – Welcome to the Device and Touch (8)
  {
    id: 's1-screen',
    word: 'الشاشة',
    sessionId: 1,
    illustrationKey: 'screen',
    clueAudio: 'الجزء المنور اللي بنشوف عليه الصور في التابلت!',
  },
  {
    id: 's1-keyboard',
    word: 'لوحة المفاتيح',
    sessionId: 1,
    illustrationKey: 'keyboard',
    clueAudio: 'فيها زراير الحروف اللي بنكتب بيها!',
  },
  {
    id: 's1-mouse',
    word: 'الماوس',
    sessionId: 1,
    illustrationKey: 'mouse',
    clueAudio: 'بنحرك بيه السهم على الشاشة!',
  },
  {
    id: 's1-tablet',
    word: 'التابلت',
    sessionId: 1,
    illustrationKey: 'tablet',
    clueAudio: 'جهاز ذكي بنمسكه بإيدينا ونلمس شاشته!',
  },
  {
    id: 's1-press',
    word: 'اضغط',
    sessionId: 1,
    illustrationKey: 'press',
    clueAudio: 'لمسة خفيفة بصباعنا على الأيقونة!',
  },
  {
    id: 's1-swipe',
    word: 'مرر',
    sessionId: 1,
    illustrationKey: 'swipe',
    clueAudio: 'نحرك صباعنا يمين وشمال على الشاشة!',
  },
  {
    id: 's1-zoom',
    word: 'كبر',
    sessionId: 1,
    illustrationKey: 'zoom',
    clueAudio: 'نفتح صباعين عشان نشوف الصورة أكبر!',
  },
  {
    id: 's1-drag',
    word: 'اسحب',
    sessionId: 1,
    illustrationKey: 'drag',
    clueAudio: 'نمسك الشكل بصباعنا وننقله لمكان تاني!',
  },

  // Session 2 – Icons, Applications and Writing (8)
  {
    id: 's2-icon',
    word: 'أيقونة',
    sessionId: 2,
    illustrationKey: 'icon',
    clueAudio: 'صورة صغيرة ملونة بندوس عليها!',
  },
  {
    id: 's2-app',
    word: 'تطبيق',
    sessionId: 2,
    illustrationKey: 'app',
    clueAudio: 'برنامج حلو بنفتحه على التابلت عشان نلعب أو نتعلم!',
  },
  {
    id: 's2-open',
    word: 'افتح',
    sessionId: 2,
    illustrationKey: 'open',
    clueAudio: 'ندوس على التطبيق عشان يبدأ يشتغل!',
  },
  {
    id: 's2-close',
    word: 'أغلق',
    sessionId: 2,
    illustrationKey: 'close',
    clueAudio: 'نقفل التطبيق لما نخلص لعب!',
  },
  {
    id: 's2-letter',
    word: 'حرف',
    sessionId: 2,
    illustrationKey: 'letter',
    clueAudio: 'رمز واحد بنكون منه الكلمات!',
  },
  {
    id: 's2-button',
    word: 'زر',
    sessionId: 2,
    illustrationKey: 'button',
    clueAudio: 'مفتاح صغير بندوس عليه في لوحة المفاتيح!',
  },
  {
    id: 's2-write',
    word: 'اكتب',
    sessionId: 2,
    illustrationKey: 'write',
    clueAudio: 'لما ندوس على الحروف عشان تظهر على الشاشة!',
  },
  {
    id: 's2-word',
    word: 'كلمة',
    sessionId: 2,
    illustrationKey: 'word',
    clueAudio: 'مجموعة حروف جمب بعض ليها معنى جميل!',
  },

  // Session 3 – My Files and Folders (4)
  {
    id: 's3-picture',
    word: 'صورة',
    sessionId: 3,
    illustrationKey: 'picture',
    clueAudio: 'رسمة أو لقطة ملونة بنحفظها على الجهاز!',
  },
  {
    id: 's3-file',
    word: 'ملف',
    sessionId: 3,
    illustrationKey: 'file',
    clueAudio: 'ورقة رقمية بنحفظ فيها شغلنا على الجهاز!',
  },
  {
    id: 's3-folder',
    word: 'مجلد',
    sessionId: 3,
    illustrationKey: 'folder',
    clueAudio: 'بيت منظم بنجمع جواه الملفات!',
  },
  {
    id: 's3-name',
    word: 'اسم',
    sessionId: 3,
    illustrationKey: 'name',
    clueAudio: 'العنوان اللي بنكتبه تحت الملف عشان نعرفه بسهولة!',
  },

  // Session 4 – Internet, Search and Advertisements (4)
  {
    id: 's4-internet',
    word: 'إنترنت',
    sessionId: 4,
    illustrationKey: 'internet',
    clueAudio: 'شبكة كبيرة بتربط الأجهزة والمعلومات في العالم كله!',
  },
  {
    id: 's4-wifi',
    word: 'واي فاي',
    sessionId: 4,
    illustrationKey: 'wifi',
    clueAudio: 'إشارة سحرية بتوصل التابلت بالإنترنت من غير سلك!',
  },
  {
    id: 's4-search',
    word: 'بحث',
    sessionId: 4,
    illustrationKey: 'search',
    clueAudio: 'لما ندور على معلومة باستخدام العدسة المكبرة!',
  },
  {
    id: 's4-ad',
    word: 'إعلان',
    sessionId: 4,
    illustrationKey: 'ad',
    clueAudio: 'لوحة ملونة بتعرض لعبة أو منتج وما نضغطش عليها من غير إذن!',
  },

  // Session 5 – Learning Platforms and Safe Device Use (4)
  {
    id: 's5-platform',
    word: 'منصة',
    sessionId: 5,
    illustrationKey: 'platform',
    clueAudio: 'موقع تعليمي آمن وممتع للأطفال!',
  },
  {
    id: 's5-learn',
    word: 'أتعلم',
    sessionId: 5,
    illustrationKey: 'learn',
    clueAudio: 'لما نكتشف حاجات جديدة ومفيدة كل يوم!',
  },
  {
    id: 's5-password',
    word: 'كلمة السر',
    sessionId: 5,
    illustrationKey: 'password',
    clueAudio: 'مفتاح سري بيحمي حسابنا وما نقولهوش لحد غريب!',
  },
  {
    id: 's5-adult',
    word: 'شخص بالغ',
    sessionId: 5,
    illustrationKey: 'adult',
    clueAudio: 'زي ماما أو بابا أو المعلم اللي بيساعدنا وبيحمينا!',
  },

  // Session 6 – Artificial Intelligence and Verification (4)
  {
    id: 's6-ai',
    word: 'ذكاء اصطناعي',
    sessionId: 6,
    illustrationKey: 'ai',
    clueAudio: 'برامج ذكية بتقدر تساعدنا وتجاوب على أسئلتنا!',
  },
  {
    id: 's6-question',
    word: 'سؤال',
    sessionId: 6,
    illustrationKey: 'question',
    clueAudio: 'حاجة عايزين نعرفها وبنحط في آخرها علامة استفهام!',
  },
  {
    id: 's6-answer',
    word: 'جواب',
    sessionId: 6,
    illustrationKey: 'answer',
    clueAudio: 'المعلومة اللي بنعرفها لما نسأل سؤال!',
  },
  {
    id: 's6-verify',
    word: 'أتأكد',
    sessionId: 6,
    illustrationKey: 'verify',
    clueAudio: 'نراجع المعلومة كويس عشان نعرف إنها صح!',
  },
];

export const VOCAB_MAP: Record<string, VocabItem> = Object.fromEntries(
  VOCABULARY_ITEMS.map((item) => [item.id, item])
);

const SESSION_7_ROUNDS: ReviewRound[] = [
  {
    id: 'round-1',
    title: 'الجولة ١: أدواتي الذكية',
    vocabIds: [
      's1-screen',
      's1-tablet',
      's1-keyboard',
      's2-icon',
      's2-button',
      's3-picture',
      's4-wifi',
      's6-ai',
    ],
  },
  {
    id: 'round-2',
    title: 'الجولة ٢: حركات ولمسات',
    vocabIds: [
      's1-mouse',
      's1-press',
      's1-swipe',
      's1-zoom',
      's1-drag',
      's2-open',
      's2-close',
      's2-app',
    ],
  },
  {
    id: 'round-3',
    title: 'الجولة ٣: الكلمات والملفات',
    vocabIds: [
      's2-letter',
      's2-write',
      's2-word',
      's3-file',
      's3-folder',
      's3-name',
      's5-platform',
      's5-learn',
    ],
  },
  {
    id: 'round-4',
    title: 'الجولة ٤: الإنترنت والأمان والذكاء',
    vocabIds: [
      's4-internet',
      's4-search',
      's4-ad',
      's5-password',
      's5-adult',
      's6-question',
      's6-answer',
      's6-verify',
    ],
  },
];

export const SESSIONS: SessionConfig[] = [
  {
    id: 1,
    number: 1,
    title: 'أهلاً بالجهاز واللمس',
    subtitle: 'تعرف على التابلت والشاشة وحركات اللمس',
    accent: '#0D9488',
    accentDark: '#0F766E',
    softBg: '#ECFEFF',
    borderTint: '#99F6E4',
    vocabIds: [
      's1-screen',
      's1-keyboard',
      's1-mouse',
      's1-tablet',
      's1-press',
      's1-swipe',
      's1-zoom',
      's1-drag',
    ],
  },
  {
    id: 2,
    number: 2,
    title: 'الأيقونات والتطبيقات والكتابة',
    subtitle: 'افتح التطبيقات واكتب الحروف والكلمات',
    accent: '#0284C7',
    accentDark: '#0369A1',
    softBg: '#F0F9FF',
    borderTint: '#BAE6FD',
    vocabIds: [
      's2-icon',
      's2-app',
      's2-open',
      's2-close',
      's2-letter',
      's2-button',
      's2-write',
      's2-word',
    ],
  },
  {
    id: 3,
    number: 3,
    title: 'ملفاتي ومجلداتي',
    subtitle: 'نظم صورك وملفاتك داخل المجلدات',
    accent: '#D97706',
    accentDark: '#B45309',
    softBg: '#FFFBEB',
    borderTint: '#FDE68A',
    vocabIds: ['s3-picture', 's3-file', 's3-folder', 's3-name'],
  },
  {
    id: 4,
    number: 4,
    title: 'الإنترنت والبحث والإعلانات',
    subtitle: 'اكتشف الإنترنت والواي فاي والبحث الآمن',
    accent: '#E11D48',
    accentDark: '#BE123C',
    softBg: '#FFF1F2',
    borderTint: '#FECDD3',
    vocabIds: ['s4-internet', 's4-wifi', 's4-search', 's4-ad'],
  },
  {
    id: 5,
    number: 5,
    title: 'منصات التعلم والاستخدام الآمن',
    subtitle: 'تعلم بأمان مع كلمة السر ومساعدة الكبار',
    accent: '#7C3AED',
    accentDark: '#6D28D9',
    softBg: '#F5F3FF',
    borderTint: '#DDD6FE',
    vocabIds: ['s5-platform', 's5-learn', 's5-password', 's5-adult'],
  },
  {
    id: 6,
    number: 6,
    title: 'الذكاء الاصطناعي والتحقق',
    subtitle: 'اسأل وتأكد من صحة المعلومات بذكاء',
    accent: '#059669',
    accentDark: '#047857',
    softBg: '#ECFDF5',
    borderTint: '#A7F3D0',
    vocabIds: ['s6-ai', 's6-question', 's6-answer', 's6-verify'],
  },
  {
    id: 7,
    number: 7,
    title: 'تحدي المراجعة النهائي',
    subtitle: 'مراجعة ممتعة لكل ٣٢ كلمة في ٤ جولات',
    accent: '#4F46E5',
    accentDark: '#4338CA',
    softBg: '#EEF2FF',
    borderTint: '#C7D2FE',
    isReview: true,
    rounds: SESSION_7_ROUNDS,
    vocabIds: SESSION_7_ROUNDS.flatMap((r) => r.vocabIds),
  },
];

export const MASCOT_DIALOGUE = {
  entryWelcome: 'أهلاً بكم في رحلة المهارات الرقمية',
  dashboardWelcome: 'أهلاً يا بطل! أنا بيبو، يلا نختار لعبة ونبدأ رحلتنا!',
  pictureStep: [
    'اسمع الكلمة كويس وبص على الصورة!',
    'شوف الصورة الجميلة دي واسمع اسمها!',
    'اسمع الكلمة تاني لو حابب، وبعدين ابدأ البازل!',
  ],
  picturePreview: [
    'شوف شكل الكلمة كويس واسمعها! هتختفي كمان شوية!',
    'احفظ شكل الكلمة مع الصورة عشان نلعب البازل!',
    'بص على الحروف كويس قبل ما الكلمة تختفي!',
  ],
  pictureReady: [
    'اختفت الكلمة! يلا اضغط ابدأ البازل وركّبها يا بطل!',
    'جاهز يا بطل؟ اضغط ابدأ البازل وجمّع الحروف!',
    'شاطر! دلوقتي اضغط ابدأ البازل وورينا شطارتك!',
  ],
  puzzleStart: [
    'ممتاز! رتب الحروف من اليمين للشمال!',
    'يلا نجمع حروف الكلمة زي البازل!',
    'اسحب الحرف أو اضغط عليه عشان يتحط في مكانه!',
  ],
  letterCorrect: [
    'ممتاز! حط الحرف اللي بعده في مكانه!',
    'برافو عليك! حرف صح!',
    'شاطر جداً! كمل يا بطل!',
    'هايل! قربنا نكمل الكلمة!',
  ],
  tryAgain: [
    'حاول مرة تانية، أنت تقدر!',
    'قربت يا بطل! جرب حرف تاني!',
    'ولا يهمك، حاول كمان مرة وهتنجح!',
  ],
  hintGiven: [
    'بص على الحرف اللي بينور ده، هو الحرف الصح!',
    'جرب الحرف اللي بيلمع دلوقتي يا بطل!',
  ],
  wordComplete: [
    'جمعت كل الحروف! تستاهل نجمة!',
    'برافو عليك يا بطل! كملت الكلمة صح!',
    'يا سلام عليك! نجمة جديدة في رصيدك!',
  ],
  sessionComplete:
    'مبروك يا بطل الأبطال! خلصت اللعبة كلها وجمعت كل النجوم!',
};

export function pickDialogue(list: string[], seed?: number): string {
  if (seed !== undefined) {
    return list[Math.abs(seed) % list.length];
  }
  return list[Math.floor(Math.random() * list.length)];
}
