import type { StreakActionKey, StreakState, NotificationSettings } from '../types';

export const STORAGE_KEYS = {
  lang: 'alq_lang',
  theme: 'alq_theme',
  textSize: 'alq_text_size',
  voice: 'alq_voice',
  hijriOffset: 'alq_hijri_offset',
  asrMadhab: 'alq_asr_madhab',
  streak: 'alq_streak',
  tasbihCounts: 'alq_tasbih_counts',
  tasbihSelected: 'alq_tasbih_selected',
  adhkarProgress: 'alq_adhkar_progress',
  journalEntries: 'alq_journal_entries',
  habitsToday: 'alq_habits_today',
  qazaRoza: 'alq_qaza_roza',
  duroodLifetime: 'alq_durood_lifetime',
  duroodJummah: 'alq_durood_jummah',
  khatamJuz: 'alq_khatam_juz',
  qadrChecklist: 'alq_qadr_checklist',
  deceasedChecklist: 'alq_deceased_checklist',
  deceasedName: 'alq_deceased_name',
  gamesStreak: 'alq_games_streak',
  notifications: 'alq_notifications',
  visionBoard: 'alq_vision_board',
  ayahCache: 'alq_ayah_cache',
  hadithCache: 'alq_hadith_cache',
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota or private mode safely ignored
  }
}

export function clearAllAppData(): number {
  let removed = 0;
  try {
    const keys: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith('alq_')) {
        keys.push(k);
      }
    }
    keys.forEach((k) => {
      window.localStorage.removeItem(k);
      removed += 1;
    });
  } catch {
    // Safe ignore
  }
  return removed;
}

export function getISTDateKey(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(date);
}

export function recordStreakAction(action: StreakActionKey): StreakState {
  const today = getISTDateKey();
  const prev = readStorage<StreakState>(STORAGE_KEYS.streak, {
    currentStreak: 0,
    bestStreak: 0,
    lastActiveDate: '',
    dailyActions: {},
  });

  const existing = prev.dailyActions[today] || [];
  if (!existing.includes(action)) {
    existing.push(action);
  }

  let currentStreak = prev.currentStreak;
  if (prev.lastActiveDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yKey = getISTDateKey(yesterday);
    if (prev.lastActiveDate === yKey) {
      currentStreak = prev.currentStreak + 1;
    } else if (prev.lastActiveDate === '') {
      currentStreak = 1;
    } else {
      currentStreak = 1;
    }
  } else if (currentStreak === 0) {
    currentStreak = 1;
  }

  const bestStreak = Math.max(prev.bestStreak, currentStreak);
  const dailyActions: Record<string, StreakActionKey[]> = {
    ...prev.dailyActions,
    [today]: existing,
  };

  // Trim older history beyond 30 days
  const keys = Object.keys(dailyActions).sort();
  if (keys.length > 30) {
    for (const k of keys.slice(0, keys.length - 30)) {
      delete dailyActions[k];
    }
  }

  const next: StreakState = {
    currentStreak,
    bestStreak,
    lastActiveDate: today,
    dailyActions,
  };
  writeStorage(STORAGE_KEYS.streak, next);
  return next;
}

export const DEFAULT_NOTIFICATIONS: NotificationSettings = {
  enabled: false,
  salahEnabled: {
    Fajr: true,
    Dhuhr: true,
    Asr: true,
    Maghrib: true,
    Isha: true,
  },
  salahOffsetMin: 10,
  morningReminderTime: '06:30',
  eveningReminderTime: '18:30',
  gamesReminderTime: '17:00',
  dailyEnabled: true,
  gamesEnabled: false,
};
