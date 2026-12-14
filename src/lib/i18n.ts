import type { LangCode, LocalizedText } from '../types';

export const LANG_OPTIONS: Array<{ code: LangCode; label: string; native: string; dir: 'ltr' | 'rtl' }> = [
  { code: 'en', label: 'English', native: 'English', dir: 'ltr' },
  { code: 'ro', label: 'Roman Urdu', native: 'Roman Urdu', dir: 'ltr' },
  { code: 'hi', label: 'Hinglish', native: 'Hinglish (Roman)', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', native: 'العربية', dir: 'rtl' },
  { code: 'ur', label: 'Urdu', native: 'اردو', dir: 'rtl' },
];

export function isRTL(lang: LangCode): boolean {
  return lang === 'ar' || lang === 'ur';
}

export function pickText(text: LocalizedText, lang: LangCode): string {
  return text[lang] || text.en;
}

type UiKey =
  | 'appTitle'
  | 'appSubtitle'
  | 'navHome'
  | 'navAdhkar'
  | 'navJournal'
  | 'navExplore'
  | 'navProfile'
  | 'backToExplore'
  | 'streakTitle'
  | 'currentStreak'
  | 'bestStreak'
  | 'days'
  | 'ramadanHeading'
  | 'eidHeading'
  | 'dailyAyah'
  | 'nextAyah'
  | 'dailyHadith'
  | 'anotherHadith'
  | 'dawahHeading'
  | 'moodHeading'
  | 'moodSubtitle'
  | 'openHealing'
  | 'listen'
  | 'stop'
  | 'maleVoice'
  | 'femaleVoice'
  | 'share'
  | 'copy'
  | 'copied'
  | 'offlineNotice'
  | 'jummahBannerTitle'
  | 'jummahBannerSub'
  | 'duroodBtn'
  | 'duasBtn'
  | 'morning'
  | 'evening'
  | 'reset'
  | 'save'
  | 'tasbihTitle'
  | 'journalTitle'
  | 'journalPrompt'
  | 'pastReflections'
  | 'habitsTitle'
  | 'qazaTitle'
  | 'cycleGuideTitle'
  | 'creatorDuaTitle'
  | 'exploreTitle'
  | 'featuredSpaces'
  | 'allGuides'
  | 'profileTitle'
  | 'preferences'
  | 'language'
  | 'theme'
  | 'readingSize'
  | 'standard'
  | 'largeReading'
  | 'notifications'
  | 'privacyPolicy'
  | 'clearData'
  | 'clearDataConfirm';

const DICT: Record<UiKey, LocalizedText> = {
  appTitle: {
    en: 'Al Hikmah App',
    ro: 'Al Hikmah App',
    hi: 'Al Hikmah App',
    ar: 'تطبيق الحكمة',
    ur: 'الحکمہ ایپ',
  },
  appSubtitle: {
    en: 'Women Of Deen | Al Qanitat',
    ro: 'Women Of Deen | Al Qanitat',
    hi: 'Women Of Deen | Al Qanitat',
    ar: 'نساء الدين | القانتات',
    ur: 'ویمن آف دین | القانتات',
  },
  navHome: { en: 'Home', ro: 'Ghar', hi: 'Home', ar: 'الرئيسية', ur: 'ہوم' },
  navAdhkar: { en: 'Adhkar', ro: 'Adhkar', hi: 'Adhkar', ar: 'الأذكار', ur: 'اذکار' },
  navJournal: { en: 'Journal', ro: 'Journal', hi: 'Journal', ar: 'اليوميات', ur: 'جرنل' },
  navExplore: { en: 'Explore', ro: 'Explore', hi: 'Explore', ar: 'استكشاف', ur: 'دریافت' },
  navProfile: { en: 'Profile', ro: 'Profile', hi: 'Profile', ar: 'الملف', ur: 'پروفائل' },
  backToExplore: {
    en: 'Back to Explore',
    ro: 'Explore par wapas',
    hi: 'Explore par wapas',
    ar: 'العودة إلى الاستكشاف',
    ur: 'دریافت پر واپس',
  },
  streakTitle: {
    en: 'Daily Spiritual Streak',
    ro: 'Rozana Ibadat Streak',
    hi: 'Rozana Spiritual Streak',
    ar: 'سلسلة العبادة اليومية',
    ur: 'روزانہ عبادت اسٹریک',
  },
  currentStreak: { en: 'Current', ro: 'Abhi ka', hi: 'Current', ar: 'الحالي', ur: 'موجودہ' },
  bestStreak: { en: 'Best', ro: 'Behtareen', hi: 'Best', ar: 'الأفضل', ur: 'بہترین' },
  days: { en: 'days', ro: 'din', hi: 'din', ar: 'أيام', ur: 'دن' },
  ramadanHeading: {
    en: 'Countdown to Ramadan',
    ro: 'Ramadan ki Aamad',
    hi: 'Ramadan Countdown',
    ar: 'العد التنازلي لرمضان',
    ur: 'رمضان کی آمد',
  },
  eidHeading: {
    en: 'Countdown to Eid al-Fitr',
    ro: 'Eid ul-Fitr Countdown',
    hi: 'Eid al-Fitr Countdown',
    ar: 'العد التنازلي لعيد الفطر',
    ur: 'عید الفطر کا انتظار',
  },
  dailyAyah: {
    en: 'Daily Qur’an Reflection',
    ro: 'Aaj ki Qur’ani Ayat',
    hi: 'Aaj ki Qur’an Ayah',
    ar: 'آية اليوم من القرآن',
    ur: 'آج کی قرآنی آیت',
  },
  nextAyah: { en: 'Next ayah', ro: 'Agli ayat', hi: 'Agli ayah', ar: 'الآية التالية', ur: 'اگلی آیت' },
  dailyHadith: {
    en: 'Daily Verified Hadith',
    ro: 'Aaj ki Sahih Hadith',
    hi: 'Aaj ki Sahih Hadith',
    ar: 'حديث اليوم الصحيح',
    ur: 'آج کی صحیح حدیث',
  },
  anotherHadith: {
    en: 'Another hadith',
    ro: 'Doosri hadith',
    hi: 'Dusri hadith',
    ar: 'حديث آخر',
    ur: 'دوسری حدیث',
  },
  dawahHeading: {
    en: 'Deen Da‘wah — Call with Wisdom',
    ro: 'Deen ki Da‘wat — Hikmat se',
    hi: 'Deen ki Da‘wah — Hikmat ke saath',
    ar: 'الدعوة بالحكمة والموعظة الحسنة',
    ur: 'دین کی دعوت حکمت کے ساتھ',
  },
  moodHeading: {
    en: 'How is your heart today?',
    ro: 'Aaj aap ka dil kaisa hai?',
    hi: 'Aaj aapka dil kaisa mehsoos kar raha hai?',
    ar: 'كيف حال قلبك اليوم؟',
    ur: 'آج آپ کا دل کیسا ہے؟',
  },
  moodSubtitle: {
    en: 'Choose a feeling to receive a comforting Qur’anic or Prophetic Dua.',
    ro: 'Ek jazba chunein aur tasalli dene wali Dua payein.',
    hi: 'Ek feeling choose karein aur sukoon bhari Dua paayein.',
    ar: 'اختر شعورك لتجد دعاءً مطمئناً من القرآن والسنة.',
    ur: 'ایک کیفیت منتخب کریں اور تسلی بخش دعا پائیں۔',
  },
  openHealing: {
    en: 'Open Mental Healing & Peace',
    ro: 'Mental Healing aur Sukoon kholein',
    hi: 'Mental Healing & Peace kholein',
    ar: 'افتح قسم السكينة والعلاج الروحي',
    ur: 'ذہنی سکون کا گوشہ کھولیں',
  },
  listen: { en: 'Listen', ro: 'Sunein', hi: 'Sunein', ar: 'استمع', ur: 'سنیں' },
  stop: { en: 'Stop', ro: 'Rokein', hi: 'Rokein', ar: 'إيقاف', ur: 'روکیں' },
  maleVoice: { en: 'Male', ro: 'Mard', hi: 'Male', ar: 'رجل', ur: 'مرد' },
  femaleVoice: { en: 'Female', ro: 'Khatoon', hi: 'Female', ar: 'امرأة', ur: 'خاتون' },
  share: { en: 'Share', ro: 'Share', hi: 'Share', ar: 'مشاركة', ur: 'شیئر' },
  copy: { en: 'Copy', ro: 'Copy', hi: 'Copy', ar: 'نسخ', ur: 'کاپی' },
  copied: { en: 'Copied', ro: 'Copy ho gaya', hi: 'Copy ho gaya', ar: 'تم النسخ', ur: 'کاپی ہو گیا' },
  offlineNotice: {
    en: 'Offline mode — All saved guides, Adhkar, and local calculations remain available.',
    ro: 'Offline mode — Tamam mehfooz guides aur Adhkar dastiyab hain.',
    hi: 'Offline mode — Saari saved guides aur Adhkar offline available hain.',
    ar: 'وضع عدم الاتصال — جميع الأذكار والأدلة المحفوظة متاحة.',
    ur: 'آف لائن موڈ — تمام محفوظ اذکار اور رہنمائی دستیاب ہیں۔',
  },
  jummahBannerTitle: {
    en: 'Jummah Mubarak',
    ro: 'Jummah Mubarak',
    hi: 'Jummah Mubarak',
    ar: 'جمعة مباركة',
    ur: 'جمعہ مبارک',
  },
  jummahBannerSub: {
    en: 'Send abundant Salawat upon the Prophet ﷺ and catch the blessed hour of Dua.',
    ro: 'Nabi ﷺ par kasrat se Durood bhejein aur qubooliyat ki ghari mein dua karein.',
    hi: 'Nabi ﷺ par khoob Durood bhejein aur Jummah ki khaas ghari mein dua karein.',
    ar: 'أكثر من الصلاة على النبي ﷺ واغتنم ساعة الاستجابة.',
    ur: 'نبی کریم ﷺ پر کثرت سے درود بھیجیں اور قبولیت کی گھڑی میں دعا کریں۔',
  },
  duroodBtn: { en: 'Durood Sharif', ro: 'Durood Sharif', hi: 'Durood Sharif', ar: 'الصلاة على النبي', ur: 'درود شریف' },
  duasBtn: { en: 'Duas', ro: 'Duain', hi: 'Duas', ar: 'الأدعية', ur: 'دعائیں' },
  morning: { en: 'Morning', ro: 'Subah', hi: 'Subah', ar: 'الصباح', ur: 'صبح' },
  evening: { en: 'Evening', ro: 'Shaam', hi: 'Shaam', ar: 'المساء', ur: 'شام' },
  reset: { en: 'Reset', ro: 'Reset', hi: 'Reset', ar: 'إعادة', ur: 'ری سیٹ' },
  save: { en: 'Save', ro: 'Mehfooz', hi: 'Save', ar: 'حفظ', ur: 'محفوظ' },
  tasbihTitle: { en: 'Digital Tasbih', ro: 'Digital Tasbih', hi: 'Digital Tasbih', ar: 'المسبحة الرقمية', ur: 'ڈیجیٹل تسبیح' },
  journalTitle: { en: 'Qalb Journal', ro: 'Qalb Journal', hi: 'Qalb Journal', ar: 'يوميات القلب', ur: 'قلب جرنل' },
  journalPrompt: {
    en: 'Three things I’m grateful for today...',
    ro: 'Teen cheezein jin ka aaj shukar hai...',
    hi: 'Teen cheezein jinke liye aaj dil se shukar hai...',
    ar: 'ثلاث نعم أشكر الله عليها اليوم...',
    ur: 'تین نعمتیں جن کا آج شکر گزار ہوں...',
  },
  pastReflections: {
    en: 'Past Reflections',
    ro: 'Pichli Tehreerein',
    hi: 'Purani Entries',
    ar: 'التأملات السابقة',
    ur: 'گزشتہ تحریریں',
  },
  habitsTitle: {
    en: 'Daily Salah & Sunnah Checklist',
    ro: 'Rozana Namaz aur Sunnah Checklist',
    hi: 'Rozana Salah aur Sunnah Checklist',
    ar: 'قائمة الصلوات والسنن اليومية',
    ur: 'روزانہ نماز و سنت چیک لسٹ',
  },
  qazaTitle: { en: 'Qaza-e-Roza Tracker', ro: 'Qaza-e-Roza Hisab', hi: 'Qaza-e-Roza Tracker', ar: 'متابعة قضاء الصيام', ur: 'قضا روزہ ٹریکر' },
  cycleGuideTitle: {
    en: 'Cycle-Friendly Worship Guide',
    ro: 'Ayyaam mein Ibadat ki Rehnumai',
    hi: 'Cycle-Friendly Worship Guide',
    ar: 'العبادات المستحبة أثناء العذر الشرعي',
    ur: 'ایام میں عبادت کی رہنمائی',
  },
  creatorDuaTitle: {
    en: 'Sadaqah Jariyah Dua',
    ro: 'Sadaqah Jariyah Dua',
    hi: 'Sadaqah Jariyah Dua',
    ar: 'دعاء صدقة جارية',
    ur: 'صدقہ جاریہ دعا',
  },
  exploreTitle: { en: 'Explore Sanctuary', ro: 'Explore Library', hi: 'Explore Library', ar: 'مكتبة الحكمة', ur: 'الحکمہ لائبریری' },
  featuredSpaces: { en: 'Featured Sanctuary Spaces', ro: 'Khaas Corner', hi: 'Featured Spaces', ar: 'المساحات المميزة', ur: 'خصوصی گوشے' },
  allGuides: { en: 'All Guides & Knowledge', ro: 'Tamam Rehnumai aur Ilm', hi: 'Saari Guides aur Ilm', ar: 'جميع الأدلة والمعرفة', ur: 'تمام رہنمائی اور علم' },
  profileTitle: { en: 'Profile & Preferences', ro: 'Profile aur Settings', hi: 'Profile & Settings', ar: 'الملف الشخصي والإعدادات', ur: 'پروفائل اور ترتیبات' },
  preferences: { en: 'App Preferences', ro: 'App ki Pasand', hi: 'App Preferences', ar: 'تفضيلات التطبيق', ur: 'ایپ ترجیحات' },
  language: { en: 'Language', ro: 'Zaban', hi: 'Language', ar: 'اللغة', ur: 'زبان' },
  theme: { en: 'Display Theme', ro: 'Rang aur Theme', hi: 'Theme', ar: 'المظهر', ur: 'تھیم' },
  readingSize: { en: 'Reading Text Size', ro: 'Harf ka Size', hi: 'Text Size', ar: 'حجم الخط', ur: 'تحریر کا سائز' },
  standard: { en: 'Standard', ro: 'Aam', hi: 'Standard', ar: 'عادي', ur: 'معیاری' },
  largeReading: { en: 'Large Reading', ro: 'Bara Size', hi: 'Large Reading', ar: 'خط كبير', ur: 'بڑا سائز' },
  notifications: { en: 'Notifications & Reminders', ro: 'Yaad-dehaniyan', hi: 'Notifications & Reminders', ar: 'التنبيهات والتذكيرات', ur: 'اطلاعات و یاددہانیاں' },
  privacyPolicy: { en: 'Privacy Policy', ro: 'Privacy Policy', hi: 'Privacy Policy', ar: 'سياسة الخصوصية', ur: 'پرائیویسی پالیسی' },
  clearData: { en: 'Clear All Local App Data', ro: 'Tamam Local Data Mitayein', hi: 'Saara Local Data Clear Karein', ar: 'مسح جميع البيانات المحلية', ur: 'تمام لوکل ڈیٹا حذف کریں' },
  clearDataConfirm: {
    en: 'Tap again to confirm clearing all data',
    ro: 'Tasdeeq ke liye dobara tap karein',
    hi: 'Confirm karne ke liye dubara tap karein',
    ar: 'اضغط مرة أخرى لتأكيد المسح',
    ur: 'تصدیق کے لیے دوبارہ دبائیں',
  },
};

export function t(key: UiKey, lang: LangCode): string {
  return DICT[key]?.[lang] || DICT[key]?.en || key;
}
