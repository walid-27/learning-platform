/**
 * Arabic interface text. Same keys as `fr` in ./index.ts.
 * Module names, file titles and chapter summaries stay in French: they come from the courses.
 */
import type { Dictionary } from './index';

/** Arabic counting: 1 → one, 2 → two, 3–10 → few (plural), 11+ and 0 → many (singular accusative). */
function count(n: number, one: string, two: string, few: string, many: string): string {
  if (n === 1) return one;
  if (n === 2) return two;
  const r = n % 100;
  if (r >= 3 && r <= 10) return `${n} ${few}`;
  return `${n} ${many}`;
}

export const ar: Dictionary = {
  appName: 'L3 SI',
  appTagline: 'السداسي 5',
  skipToContent: 'الانتقال إلى المحتوى',

  language: {
    switchLabel: 'Afficher le site en français',
    switchShort: 'FR',
  },

  nav: {
    home: 'الرئيسية',
    search: 'البحث',
    mySpace: 'مساحتي',
    average: 'حساب المعدل',
    modules: 'المقاييس',
    collapse: 'تصغير القائمة',
    expand: 'توسيع القائمة',
    main: 'التنقل الرئيسي',
  },

  theme: {
    toLight: 'التبديل إلى الوضع الفاتح',
    toDark: 'التبديل إلى الوضع الداكن',
  },

  home: {
    kicker: 'نظم المعلومات',
    title: 'L3 SI، السداسي 5',
    subtitle: 'كل الدروس والأعمال الموجهة والتطبيقية والاختبارات والامتحانات مع تصحيحها، مرتبة حسب المقياس وبترتيب دراستها.',
    searchPlaceholder: 'ابحث عن درس، سلسلة، امتحان…',
    statModules: 'مقاييس',
    statFiles: 'ملفات',
    statDone: 'منتهية',
    continue: 'أكمل من حيث توقفت',
    recent: 'شوهدت مؤخرًا',
    modulesTitle: 'المقاييس',
    newTitle: (year: string) => `جديد هذه السنة · ${year}`,
    newSubtitle: 'دروس وسلاسل وأعمال تطبيقية لهذه السنة، أضيفت إلى جانب وثائق السنوات السابقة.',
    newCount: (n: number) => count(n, 'جديد واحد', 'جديدان', 'جديدة', 'جديدًا'),
    statNew: 'جديدة هذه السنة',
    shareText: 'عندك موارد (دروس، سلاسل، امتحانات مصححة…)؟ أرسلها إلى بوت Telegram الخاص بنا، وستُضاف إلى الموقع بعد المراجعة.',
    shareButton: 'أرسلها على Telegram',
    channelButton: 'انضم إلى القناة',
    tipTitle: 'نصيحة للمراجعة',
    tip: 'اقرأ الدرس، ثم حل سلسلة الأعمال الموجهة دون النظر إلى الحل، ثم قارن مع التصحيح. اختم بامتحان من السنوات السابقة.',
  },

  module: {
    files: (n: number) => count(n, 'ملف واحد', 'ملفان', 'ملفات', 'ملفًا'),
    teacher: 'الأستاذ(ة)',
    progress: (done: number, total: number) => `${done} / ${total} منتهية`,
    backToModules: 'كل المقاييس',
    categories: 'الأقسام',
    notFound: 'هذا المقياس غير موجود.',
    thisYear: (year: string) => `هذه السنة · ${year}`,
    previousYears: 'السنوات السابقة',
    previousYearsHint: 'نسخ قديمة، غالبًا مع تصحيحها: مفيدة للتدرب.',
  },

  categories: {
    cours: 'الدروس',
    td: 'TD',
    tp: 'TP',
    tests: 'الاختبارات',
    examens: 'الامتحانات',
    ressources: 'موارد',
    autres: 'أخرى',
  },

  categoryHints: {
    cours: 'فصول الدرس بالترتيب.',
    td: 'سلاسل التمارين. التصحيح موضوع مباشرة بعد كل سلسلة.',
    tp: 'الأعمال التطبيقية وحلولها.',
    tests: 'اختبارات واستجوابات مختلف الأفواج.',
    examens: 'الامتحانات والاستدراكات، من الأحدث إلى الأقدم.',
    ressources: 'ملخصات، عروض، مشاريع ووثائق مفيدة.',
    autres: 'ملفات لا تنتمي إلى أي قسم آخر.',
  },

  empty: {
    cours: 'لم يُضف أي درس لهذا المقياس بعد.',
    td: 'لم تُضف أي سلسلة TD بعد.',
    tp: 'لم يُضف أي TP بعد.',
    tests: 'لم يُضف أي اختبار بعد.',
    examens: 'لم يُضف أي امتحان بعد.',
    ressources: 'لا توجد موارد إضافية حاليًا.',
    autres: 'لا شيء هنا.',
  },

  fileTypes: {
    pdf: 'PDF',
    image: 'صورة',
    code: 'كود',
    doc: 'Word',
    sheet: 'جدول',
    slides: 'عرض تقديمي',
    video: 'فيديو',
    archive: 'أرشيف',
    other: 'ملف',
  },

  file: {
    open: 'فتح',
    download: 'تحميل',
    solution: 'التصحيح',
    solutionIncluded: 'مع التصحيح',
    seeSolution: 'عرض التصحيح',
    seeSolutions: (n: number) => `عرض التصحيحات (${n})`,
    seeSubject: 'عرض الموضوع',
    favorite: 'إضافة إلى المفضلة',
    unfavorite: 'إزالة من المفضلة',
    done: 'منتهٍ',
    newThisYear: 'وثيقة من هذه السنة',
    markDone: 'تحديد كمنتهٍ',
    markUndone: 'تحديد كغير منتهٍ',
    openTitle: (title: string) => `فتح «${title}»`,
    downloadTitle: (title: string) => `تحميل «${title}»`,
  },

  viewer: {
    previous: 'السابق',
    next: 'التالي',
    previousPage: 'الصفحة السابقة',
    nextPage: 'الصفحة التالية',
    page: 'الصفحة',
    of: 'من',
    zoomIn: 'تكبير',
    zoomOut: 'تصغير',
    fitWidth: 'ملاءمة العرض',
    fullscreen: 'ملء الشاشة',
    exitFullscreen: 'الخروج من ملء الشاشة',
    openOriginal: 'فتح بالحجم الحقيقي',
    breadcrumb: 'مسار التنقل',
    loading: 'جارٍ تحميل الوثيقة…',
    error: 'تعذّر عرض ملف PDF هذا. يمكنك تحميله.',
    noPreview: 'المعاينة غير متاحة لهذا النوع من الملفات.',
    noPreviewHint: 'حمّله لفتحه بالتطبيق المناسب.',
    codeError: 'تعذّر تحميل هذا الملف.',
    notFound: 'هذا الملف غير موجود أو تم نقله.',
    position: (i: number, n: number) => `${i} / ${n} في هذا المقياس`,
    nextUp: 'التالي',
    keyboardHint: 'نصيحة: استعمل ← و → لتغيير الصفحة.',
    openInDrive: 'فتح في Drive',
    openInDriveHint: 'فتح هذا الملف في Google Drive (علامة تبويب جديدة)',
    driveLoading: 'جارٍ التحميل من Google Drive…',
    driveFallback: 'المعاينة لا تظهر؟ افتح الملف مباشرة في Google Drive.',
  },

  search: {
    title: 'البحث',
    placeholder: 'ابحث في كل المقاييس…',
    label: 'بحث',
    clear: 'مسح',
    filters: 'التصفية',
    allModules: 'كل المقاييس',
    allCategories: 'كل الأقسام',
    module: 'المقياس',
    category: 'القسم',
    results: (n: number) => count(n, 'نتيجة واحدة', 'نتيجتان', 'نتائج', 'نتيجة'),
    noResults: 'لا توجد نتائج',
    noResultsHint: 'جرّب كلمة أخرى، مثلًا «série 3» أو «examen 2024» أو «UML».',
    startTitle: 'عمّ تبحث؟',
    startHint: 'اكتب اسم فصل، سلسلة، امتحان أو مقياس.',
    suggestions: 'اقتراحات',
  },

  mySpace: {
    title: 'مساحتي',
    subtitle: 'تقدمك ومفضلتك، محفوظة على هذا الجهاز.',
    progress: 'التقدم حسب المقياس',
    files: 'ملفاتي',
    overall: 'التقدم الإجمالي',
    favorites: 'المفضلة',
    favoritesEmpty: 'لا توجد مفضلة بعد. اضغط على القلب في ملف لتجده هنا.',
    completed: 'المنتهية',
    completedEmpty: 'لا يوجد ملف منتهٍ. استعمل «تحديد كمنتهٍ» في القارئ.',
    recent: 'السجل',
    recentEmpty: 'لم تفتح أي ملف بعد.',
    reset: 'إعادة تعيين الكل',
    resetConfirm: 'مسح تقدمك ومفضلتك وسجلك على هذا الجهاز؟',
    localNote: 'تبقى البيانات في هذا المتصفح، ولا تتم مزامنتها بين الأجهزة.',
  },

  summary: {
    tab: 'الملخصات',
    short: 'ملخص',
    kicker: 'ملخص الفصل',
    hint: 'أهم ما في كل فصل للمراجعة بسرعة (بالفرنسية مثل الدروس). افتح الدرس الكامل للتفاصيل والأمثلة.',
    read: 'ملخص',
    readLong: 'قراءة ملخص هذا الفصل',
    fromChapter: 'ملخص:',
    minutes: (n: number) => `${n} د للقراءة`,
    notFound: 'هذا الملخص غير موجود.',
    disclaimer: 'ملخص مكتوب انطلاقًا من الدرس للمساعدة على المراجعة، ولا يعوّض الدرس: عند الشك، المرجع هو درس الأستاذ(ة).',
  },

  average: {
    kicker: 'السداسي 5',
    title: 'حساب معدل السداسي',
    subtitle: 'أدخل علامات TD وTP والامتحان: يُحسب معدل كل مقياس وكل وحدة والسداسي فورًا، مع الأرصدة المتحصل عليها.',
    homeHint: 'أدخل علامات TD وTP والامتحان: المعدل والأرصدة تُحسب فورًا.',
    reset: 'مسح العلامات',
    semesterAverage: 'معدل السداسي',
    semester: 'السداسي S5',
    validated: 'السداسي مُكتسب: 30 رصيدًا',
    notValidated: 'السداسي غير مُكتسب',
    empty: 'أدخل علاماتك لرؤية النتيجة',
    credits: (earned: number, total: number) => `${earned} / ${total} رصيد متحصل عليه`,
    colModule: 'المقياس',
    colCoef: 'المعامل',
    colCredits: 'الرصيد',
    colMarks: 'علامات TD | TP | امتحان',
    colAverage: 'المعدل',
    colEarned: 'الرصيد المكتسب',
    marks: { td: 'TD', tp: 'TP', exam: 'امتحان' },
    markLabel: (kind: string, module: string) => `علامة ${kind}، ${module} (من 20)`,
    howTitle: 'طريقة الحساب',
    ruleModule3: (exam: number) => `مقياس فيه TD وTP: الامتحان × ${exam}% + معدل (TD، TP) × ${100 - exam}%.`,
    ruleModule2: (exam: number) => `مقياس فيه TD فقط: الامتحان × ${exam}% + TD × ${100 - exam}%.`,
    ruleExamOnly: 'مقياس دون TD (الاقتصاد): علامة الامتحان.',
    ruleUnit: 'الوحدة والسداسي: معدل المقاييس مرجّح بالمعاملات (المجموع 17).',
    ruleCredits: 'الأرصدة: مقياس ≥ 10 يمنح أرصدته؛ وحدة ≥ 10 تمنح كل أرصدتها (تعويض)؛ سداسي ≥ 10 يمنح 30 رصيدًا.',
    weightTitle: 'وزن الامتحان',
    weightHint: 'عادةً 60% امتحان و40% مراقبة مستمرة. غيّره إذا كان أستاذك يعتمد قاعدة أخرى.',
    localNote: 'تبقى علاماتك في هذا المتصفح ولا تُرسل إلى أي مكان.',
    invalidMark: 'بين 0 و20',
    invalidWarning: (n: number) =>
      n > 1
        ? `عدد العلامات غير الصالحة: ${n}. لا تُحتسب في المعدل. يجب أن تكون العلامة بين 0 و20.`
        : 'علامة غير صالحة: لا تُحتسب في المعدل. يجب أن تكون العلامة بين 0 و20.',
  },

  notFound: {
    title: 'الصفحة غير موجودة',
    text: 'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
    back: 'العودة إلى الرئيسية',
  },

  common: {
    loading: 'جارٍ التحميل…',
    seeAll: 'عرض الكل',
    close: 'إغلاق',
  },
};
