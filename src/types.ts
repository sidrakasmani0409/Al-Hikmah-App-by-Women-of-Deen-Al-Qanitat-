export type LangCode = 'en' | 'ro' | 'hi' | 'ar' | 'ur';
export type ThemeMode = 'pastel' | 'emerald' | 'gold';
export type TextSize = 'standard' | 'large';
export type VoiceGender = 'male' | 'female';
export type AsrMadhab = 'hanafi' | 'shafi';

export type MainTab = 'home' | 'adhkar' | 'journal' | 'explore' | 'profile';
export type ExploreSubpage =
  | 'healing'
  | 'games'
  | 'wuduSalah'
  | 'names'
  | 'duas'
  | 'durood'
  | 'surahs'
  | 'jannah'
  | 'seerah'
  | 'caliphs'
  | 'wallpapers'
  | 'sources';

export type RouteView =
  | { kind: 'tab'; tab: MainTab }
  | { kind: 'subpage'; subpage: ExploreSubpage }
  | { kind: 'privacy' };

export type LocalizedText = {
  en: string;
  ro: string;
  hi: string;
  ar: string;
  ur: string;
};

export type StreakActionKey = 'visit' | 'dhikr' | 'games' | 'journal' | 'quran';

export interface StreakState {
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD in IST
  dailyActions: Record<string, StreakActionKey[]>;
}

export interface JournalEntry {
  id: string;
  date: string;
  text: string;
  habitsDone: number;
  source?: 'manual' | 'shared' | 'file';
}

export interface NotificationSettings {
  enabled: boolean;
  salahEnabled: {
    Fajr: boolean;
    Dhuhr: boolean;
    Asr: boolean;
    Maghrib: boolean;
    Isha: boolean;
  };
  salahOffsetMin: 0 | 5 | 10 | 15;
  morningReminderTime: string; // HH:MM
  eveningReminderTime: string; // HH:MM
  gamesReminderTime: string; // HH:MM
  dailyEnabled: boolean;
  gamesEnabled: boolean;
}

export interface LiveAlert {
  id: string;
  title: string;
  body: string;
  target: RouteView;
  actionLabel: string;
}

export interface AyahItem {
  id: number;
  surahNum: number;
  ayahNum: number;
  ayahCode: string; // e.g. 002286
  surahName: string;
  edition: string;
  arabic: string;
  transliteration: string;
  translation: LocalizedText;
  tafsir: string;
}

export interface HadithItem {
  id: number;
  book: string;
  chapter: string;
  number: string;
  grade: 'Sahih' | 'Hasan';
  arabic: string;
  transliteration: string;
  translation: LocalizedText;
  apiCollection?: string;
  apiNumber?: number;
}

export interface DuaItem {
  id: string;
  title: LocalizedText;
  arabic: string;
  transliteration: string;
  meaning: LocalizedText;
  reference: string;
  category?: string;
  ayahCode?: string;
}

export interface NameOfAllah {
  num: number;
  arabic: string;
  transliteration: string;
  en: string;
  ro: string;
  hi: string;
  ar: string;
  ur: string;
  reflection: string;
  duaEn: string;
  duaRo: string;
}

export interface PrayerTimeInfo {
  name: 'Fajr' | 'Sunrise' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';
  minutes: number;
  formatted: string;
}

export interface WallpaperItem {
  id: string;
  title: string;
  category: 'sanctuaries' | 'flowers' | 'quotes';
  src: string;
  accent: string;
  note: string;
}

export interface VisionPin {
  id: string;
  text: string;
  tag: string;
}
