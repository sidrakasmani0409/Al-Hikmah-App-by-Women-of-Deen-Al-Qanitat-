import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Compass,
  Flame,
  Home,
  Minus,
  MoonStar,
  Plus,
  User,
  WifiOff,
  X,
} from 'lucide-react';
import type {
  AsrMadhab,
  ExploreSubpage,
  LangCode,
  LiveAlert,
  MainTab,
  NotificationSettings,
  RouteView,
  StreakState,
  TextSize,
  ThemeMode,
  VoiceGender,
} from './types';
import {
  calculateMumbaiPrayerTimes,
  formatGregorianIST,
  getISTParts,
  gregorianToHijri,
  isJummahWindow,
} from './lib/calendar';
import { isRTL, t } from './lib/i18n';
import {
  DEFAULT_NOTIFICATIONS,
  readStorage,
  recordStreakAction,
  STORAGE_KEYS,
  writeStorage,
} from './lib/storage';
import { HomeTab } from './components/HomeTab';
import { AdhkarTab } from './components/AdhkarTab';
import { JournalTab } from './components/JournalTab';
import { ExploreTab } from './components/ExploreTab';
import { ProfileTab } from './components/ProfileTab';
import { HealingView } from './components/explore/HealingView';
import { GamesView } from './components/explore/GamesView';
import { WallpapersView } from './components/explore/WallpapersView';
import { NamesView, WuduSalahView } from './components/explore/WuduAndNamesViews';
import {
  CaliphsView,
  DuasView,
  DuroodView,
  JannahView,
  PrivacyView,
  SeerahView,
  SourcesView,
  SurahsView,
} from './components/explore/DuasAndLibraryViews';

const SUBPAGE_TITLES: Record<ExploreSubpage, string> = {
  healing: 'Mental Healing & Peace',
  games: 'Islamic & Deen Games',
  wuduSalah: 'Wudu, Salah & Prayer Times',
  names: 'Asma ul Husna — 99 Names',
  duas: 'Duas & 40 Rabbana',
  durood: 'Durood Sharif',
  surahs: 'Al-Fatihah & Short Surahs',
  jannah: 'Jannah & Everyday Sunnah',
  seerah: 'Seerah & Mothers of the Believers',
  caliphs: 'The Four Rightly-Guided Caliphs',
  wallpapers: 'Wallpapers & Dua Vision Board',
  sources: 'Authentic Sources & References',
};

function parseHashRoute(): RouteView {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw || raw === 'home') return { kind: 'tab', tab: 'home' };
  if (raw === 'adhkar' || raw === 'journal' || raw === 'explore' || raw === 'profile') {
    return { kind: 'tab', tab: raw };
  }
  if (raw === 'privacy') return { kind: 'privacy' };
  if (raw.startsWith('explore/')) {
    const sub = raw.replace('explore/', '') as ExploreSubpage;
    if (sub in SUBPAGE_TITLES) return { kind: 'subpage', subpage: sub };
  }
  return { kind: 'tab', tab: 'home' };
}

function viewToHash(view: RouteView): string {
  if (view.kind === 'tab') return `#${view.tab}`;
  if (view.kind === 'subpage') return `#explore/${view.subpage}`;
  return '#privacy';
}

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => readStorage(STORAGE_KEYS.lang, 'en'));
  const [theme, setTheme] = useState<ThemeMode>(() => readStorage(STORAGE_KEYS.theme, 'pastel'));
  const [textSize, setTextSize] = useState<TextSize>(() => readStorage(STORAGE_KEYS.textSize, 'standard'));
  const [voice, setVoice] = useState<VoiceGender>(() => readStorage(STORAGE_KEYS.voice, 'male'));
  const [hijriOffset, setHijriOffset] = useState<number>(() => readStorage(STORAGE_KEYS.hijriOffset, -1));
  const [asrMadhab, setAsrMadhab] = useState<AsrMadhab>(() => readStorage(STORAGE_KEYS.asrMadhab, 'hanafi'));
  const [notifSettings, setNotifSettings] = useState<NotificationSettings>(() =>
    readStorage(STORAGE_KEYS.notifications, DEFAULT_NOTIFICATIONS)
  );
  const [streak, setStreak] = useState<StreakState>(() => recordStreakAction('visit'));
  const [route, setRoute] = useState<RouteView>(() => parseHashRoute());
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [liveAlert, setLiveAlert] = useState<LiveAlert | null>(null);
  const [incomingNote, setIncomingNote] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());
  const firedAlertKeys = useRef<Set<string>>(new Set());

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const id = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(id);
  }, [toastMsg]);

  // Apply theme, RTL direction, and text size to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-emerald', 'theme-gold');
    if (theme === 'emerald') root.classList.add('theme-emerald');
    if (theme === 'gold') root.classList.add('theme-gold');
    writeStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dir = isRTL(lang) ? 'rtl' : 'ltr';
    root.lang = lang;
    writeStorage(STORAGE_KEYS.lang, lang);
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (textSize === 'large') root.classList.add('large-reading');
    else root.classList.remove('large-reading');
    writeStorage(STORAGE_KEYS.textSize, textSize);
  }, [textSize]);

  useEffect(() => writeStorage(STORAGE_KEYS.voice, voice), [voice]);
  useEffect(() => writeStorage(STORAGE_KEYS.hijriOffset, hijriOffset), [hijriOffset]);
  useEffect(() => writeStorage(STORAGE_KEYS.asrMadhab, asrMadhab), [asrMadhab]);
  useEffect(() => writeStorage(STORAGE_KEYS.notifications, notifSettings), [notifSettings]);

  // Online / Offline indicator
  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  // Android hardware Back button via history pushState / popstate
  const navigate = useCallback((next: RouteView) => {
    const hash = viewToHash(next);
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePop = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  // Handle OS share_target params & file_handlers launch queue
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const shared = [params.get('share_title'), params.get('share_text'), params.get('share_url')]
      .filter(Boolean)
      .join(' — ');
    if (shared) {
      setIncomingNote(shared);
      navigate({ kind: 'tab', tab: 'journal' });
      window.history.replaceState(null, '', window.location.pathname + '#journal');
    }

    const lq = (window as unknown as { launchQueue?: { setConsumer: (cb: (lp: { files?: Array<{ getFile: () => Promise<File> }> }) => void) => void } }).launchQueue;
    if (lq && typeof lq.setConsumer === 'function') {
      lq.setConsumer(async (launchParams) => {
        if (!launchParams.files?.length) return;
        const file = await launchParams.files[0].getFile();
        const text = await file.text();
        setIncomingNote(text.slice(0, 1200));
        navigate({ kind: 'tab', tab: 'journal' });
      });
    }
  }, [navigate]);

  // Reminder polling every 20s
  useEffect(() => {
    const check = () => {
      const current = new Date();
      setNow(current);
      if (!notifSettings.enabled) return;
      const p = getISTParts(current);
      const hhmm = `${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}`;
      const dayKey = `${p.year}-${p.month}-${p.day}`;

      const trigger = (key: string, alert: LiveAlert) => {
        if (firedAlertKeys.current.has(key)) return;
        firedAlertKeys.current.add(key);
        setLiveAlert(alert);
        if ('Notification' in window && Notification.permission === 'granted') {
          try {
            new Notification(alert.title, { body: alert.body, icon: './pwa-192x192.png' });
          } catch {
            // In-app banner already active
          }
        }
      };

      if (notifSettings.dailyEnabled && hhmm === notifSettings.morningReminderTime) {
        trigger(`${dayKey}-morning`, {
          id: 'morning-reminder',
          title: 'Morning Adhkar Reminder',
          body: 'Begin your day gently with morning remembrance and daily Ayah.',
          target: { kind: 'tab', tab: 'adhkar' },
          actionLabel: 'Open',
        });
      }
      if (notifSettings.dailyEnabled && hhmm === notifSettings.eveningReminderTime) {
        trigger(`${dayKey}-evening`, {
          id: 'evening-reminder',
          title: 'Evening Adhkar & Qalb Journal',
          body: 'Pause for evening Adhkar and record three quiet gratitudes.',
          target: { kind: 'tab', tab: 'journal' },
          actionLabel: 'Open',
        });
      }
      if (notifSettings.gamesEnabled && hhmm === notifSettings.gamesReminderTime) {
        trigger(`${dayKey}-games`, {
          id: 'games-reminder',
          title: 'Deen Games Time',
          body: 'Keep your family learning streak glowing!',
          target: { kind: 'subpage', subpage: 'games' },
          actionLabel: 'Open',
        });
      }

      const nowMin = p.hour * 60 + p.minute;
      const prayers = calculateMumbaiPrayerTimes(current, asrMadhab);
      for (const pr of prayers) {
        if (pr.name === 'Sunrise') continue;
        if (!notifSettings.salahEnabled[pr.name]) continue;
        if (nowMin === pr.minutes - notifSettings.salahOffsetMin) {
          trigger(`${dayKey}-salah-${pr.name}`, {
            id: `salah-${pr.name}`,
            title: `${pr.name} Prayer Reminder`,
            body: `${pr.name} is at ${pr.formatted} (Mumbai IST).`,
            target: { kind: 'subpage', subpage: 'wuduSalah' },
            actionLabel: 'Open',
          });
        }
      }
    };

    const timer = window.setInterval(check, 20000);
    return () => window.clearInterval(timer);
  }, [notifSettings, asrMadhab]);

  // Listen for SW navigation messages
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    const handler = (event: MessageEvent) => {
      if (event.data?.type === 'AL_HIKMAH_NAVIGATE' && typeof event.data.target === 'string') {
        window.location.hash = event.data.target;
        setRoute(parseHashRoute());
      }
    };
    navigator.serviceWorker.addEventListener('message', handler);
    return () => navigator.serviceWorker.removeEventListener('message', handler);
  }, []);

  const hijri = useMemo(() => gregorianToHijri(now, hijriOffset), [now, hijriOffset]);
  const gregorianStr = useMemo(() => formatGregorianIST(now), [now]);
  const jummahActive = useMemo(() => isJummahWindow(now), [now]);

  const handleRecordAction = useCallback((action: 'dhikr' | 'games' | 'journal' | 'quran') => {
    setStreak(recordStreakAction(action));
  }, []);

  const adjustOffset = (delta: number) => {
    setHijriOffset((prev) => Math.max(-3, Math.min(3, prev + delta)));
  };

  const navItems: Array<{ id: MainTab; label: string; icon: React.FC<{ className?: string }> }> = [
    { id: 'home', label: t('navHome', lang), icon: Home },
    { id: 'adhkar', label: t('navAdhkar', lang), icon: MoonStar },
    { id: 'journal', label: t('navJournal', lang), icon: BookOpen },
    { id: 'explore', label: t('navExplore', lang), icon: Compass },
    { id: 'profile', label: t('navProfile', lang), icon: User },
  ];

  const activeTab: MainTab =
    route.kind === 'tab' ? route.tab : route.kind === 'subpage' ? 'explore' : 'profile';

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink)] pb-24 safe-pb">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--header-bg)] backdrop-blur-md safe-pt">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
          <button
            type="button"
            onClick={() => navigate({ kind: 'tab', tab: 'home' })}
            className="flex min-w-0 items-center gap-2.5 text-left"
          >
            <img src="./icon.svg" alt="Al Hikmah logo" className="h-9 w-9 shrink-0 rounded-xl border border-[var(--border-soft)] bg-white" />
            <div className="min-w-0">
              <h1 className="truncate text-sm font-bold leading-tight text-[var(--ink)] sm:text-base">
                {t('appTitle', lang)}
              </h1>
              <p className="truncate text-[11px] text-[var(--ink-muted)]">{t('appSubtitle', lang)}</p>
            </div>
          </button>

          <div className="flex shrink-0 items-center gap-2">
            {/* Compact Hijri offset control */}
            <div className="hidden items-center gap-1 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card)] px-2 py-1 text-[11px] sm:flex">
              <span className="font-medium text-[var(--ink-muted)]">
                {hijri.day} {hijri.monthName} {hijri.year}
              </span>
              <span className="text-[var(--ink-subtle)]">·</span>
              <span className="text-[var(--ink-subtle)]">{gregorianStr}</span>
              <button
                type="button"
                onClick={() => adjustOffset(-1)}
                className="ml-1 flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--bg-card-soft)] text-[var(--ink)] hover:bg-[var(--bg-blush)]"
                aria-label="Decrease Hijri offset"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-[20px] text-center font-semibold tabular-nums">
                {hijriOffset >= 0 ? `+${hijriOffset}` : hijriOffset}
              </span>
              <button
                type="button"
                onClick={() => adjustOffset(1)}
                className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--bg-card-soft)] text-[var(--ink)] hover:bg-[var(--bg-blush)]"
                aria-label="Increase Hijri offset"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate({ kind: 'tab', tab: 'home' })}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card)] px-2.5 text-xs font-semibold tabular-nums text-[var(--ink)]"
              aria-label="Daily streak"
            >
              <Flame className="h-3.5 w-3.5 text-[var(--accent-gold-deep)]" />
              {streak.currentStreak}
            </button>
            <button
              type="button"
              onClick={() => navigate({ kind: 'tab', tab: 'profile' })}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card)] text-[var(--ink)]"
              aria-label="Notification settings"
            >
              <Bell className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Hijri date bar */}
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] px-4 py-1 text-[11px] sm:hidden">
          <span className="truncate text-[var(--ink-muted)]">
            {gregorianStr} · <strong>{hijri.day} {hijri.monthName} {hijri.year}</strong>
          </span>
          <div className="flex items-center gap-1 shrink-0">
            <button type="button" onClick={() => adjustOffset(-1)} className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-hairline)]">−</button>
            <span className="tabular-nums font-semibold">{hijriOffset >= 0 ? `+${hijriOffset}` : hijriOffset}</span>
            <button type="button" onClick={() => adjustOffset(1)} className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-hairline)]">+</button>
          </div>
        </div>
      </header>

      {/* Banners inside scrollable flow (keeps sticky header compact!) */}
      <div className="mx-auto max-w-6xl space-y-3 px-4 pt-3">
        {!isOnline && (
          <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900">
            <WifiOff className="h-4 w-4 shrink-0" />
            <span>{t('offlineNotice', lang)}</span>
          </div>
        )}

        {liveAlert && (
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--accent-sage)] bg-[var(--bg-sage-soft)] px-4 py-3 text-xs text-[var(--ink)]">
            <div className="min-w-0">
              <strong className="block">{liveAlert.title}</strong>
              <span className="text-[var(--ink-muted)]">{liveAlert.body}</span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const target = liveAlert.target;
                  setLiveAlert(null);
                  navigate(target);
                }}
                className="btn-primary rounded-xl px-3 py-1.5 text-xs font-semibold"
              >
                {liveAlert.actionLabel}
              </button>
              <button type="button" onClick={() => setLiveAlert(null)} aria-label="Dismiss alert">
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {jummahActive && (
          <div className="hero-surface flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div>
              <h2 className="text-sm font-bold text-[var(--ink)]">{t('jummahBannerTitle', lang)}</h2>
              <p className="text-xs text-[var(--ink-muted)]">{t('jummahBannerSub', lang)}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => navigate({ kind: 'subpage', subpage: 'durood' })}
                className="btn-primary min-h-[36px] rounded-xl px-3 text-xs font-semibold whitespace-nowrap"
              >
                {t('duroodBtn', lang)}
              </button>
              <button
                type="button"
                onClick={() => navigate({ kind: 'subpage', subpage: 'duas' })}
                className="btn-soft min-h-[36px] rounded-xl px-3 text-xs font-semibold whitespace-nowrap"
              >
                {t('duasBtn', lang)}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Subpage sticky back header */}
      {(route.kind === 'subpage' || route.kind === 'privacy') && (
        <div className="mx-auto max-w-6xl px-4 pt-3">
          <button
            type="button"
            onClick={() =>
              navigate(
                route.kind === 'privacy'
                  ? { kind: 'tab', tab: 'profile' }
                  : { kind: 'tab', tab: 'explore' }
              )
            }
            className="btn-soft inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 text-xs font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            {route.kind === 'privacy' ? 'Back to Profile' : t('backToExplore', lang)}
          </button>
          <h2 className="mt-3 text-xl font-bold text-[var(--ink)]">
            {route.kind === 'privacy' ? t('privacyPolicy', lang) : SUBPAGE_TITLES[route.subpage]}
          </h2>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-4">
        {route.kind === 'tab' && route.tab === 'home' && (
          <HomeTab
            lang={lang}
            voice={voice}
            onVoiceChange={setVoice}
            hijriOffset={hijriOffset}
            asrMadhab={asrMadhab}
            onAsrMadhabChange={setAsrMadhab}
            streak={streak}
            onNavigate={navigate}
            onToast={showToast}
          />
        )}

        {route.kind === 'tab' && route.tab === 'adhkar' && (
          <AdhkarTab
            lang={lang}
            voice={voice}
            onVoiceChange={setVoice}
            onRecordDhikr={() => handleRecordAction('dhikr')}
            onToast={showToast}
          />
        )}

        {route.kind === 'tab' && route.tab === 'journal' && (
          <JournalTab
            lang={lang}
            voice={voice}
            onVoiceChange={setVoice}
            incomingNote={incomingNote}
            onClearIncomingNote={() => setIncomingNote(null)}
            onRecordJournal={() => handleRecordAction('journal')}
            onToast={showToast}
          />
        )}

        {route.kind === 'tab' && route.tab === 'explore' && (
          <ExploreTab lang={lang} onOpenSubpage={(subpage) => navigate({ kind: 'subpage', subpage })} />
        )}

        {route.kind === 'tab' && route.tab === 'profile' && (
          <ProfileTab
            lang={lang}
            onLangChange={setLang}
            theme={theme}
            onThemeChange={setTheme}
            textSize={textSize}
            onTextSizeChange={setTextSize}
            voice={voice}
            onVoiceChange={setVoice}
            notifSettings={notifSettings}
            onNotifChange={setNotifSettings}
            onTriggerAlert={setLiveAlert}
            onNavigate={navigate}
            onResetComplete={() => {
              setLang('en');
              setTheme('pastel');
              setTextSize('standard');
              setHijriOffset(-1);
              setNotifSettings(DEFAULT_NOTIFICATIONS);
              setStreak(recordStreakAction('visit'));
            }}
            onToast={showToast}
          />
        )}

        {route.kind === 'subpage' && route.subpage === 'healing' && (
          <HealingView lang={lang} voice={voice} onVoiceChange={setVoice} onToast={showToast} />
        )}
        {route.kind === 'subpage' && route.subpage === 'games' && (
          <GamesView onRecordGame={() => handleRecordAction('games')} onToast={showToast} />
        )}
        {route.kind === 'subpage' && route.subpage === 'wuduSalah' && (
          <WuduSalahView
            lang={lang}
            voice={voice}
            onVoiceChange={setVoice}
            asrMadhab={asrMadhab}
            onAsrMadhabChange={setAsrMadhab}
            onNavigate={navigate}
            onToast={showToast}
          />
        )}
        {route.kind === 'subpage' && route.subpage === 'names' && (
          <NamesView lang={lang} voice={voice} onVoiceChange={setVoice} onToast={showToast} />
        )}
        {route.kind === 'subpage' && route.subpage === 'duas' && (
          <DuasView lang={lang} voice={voice} onVoiceChange={setVoice} onToast={showToast} />
        )}
        {route.kind === 'subpage' && route.subpage === 'durood' && (
          <DuroodView lang={lang} voice={voice} onVoiceChange={setVoice} onToast={showToast} />
        )}
        {route.kind === 'subpage' && route.subpage === 'surahs' && (
          <SurahsView lang={lang} voice={voice} onVoiceChange={setVoice} onToast={showToast} />
        )}
        {route.kind === 'subpage' && route.subpage === 'jannah' && <JannahView />}
        {route.kind === 'subpage' && route.subpage === 'seerah' && <SeerahView />}
        {route.kind === 'subpage' && route.subpage === 'caliphs' && <CaliphsView />}
        {route.kind === 'subpage' && route.subpage === 'wallpapers' && (
          <WallpapersView onToast={showToast} />
        )}
        {route.kind === 'subpage' && route.subpage === 'sources' && <SourcesView />}
        {route.kind === 'privacy' && <PrivacyView />}
      </main>

      {/* Non-blocking Toast */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-[var(--ink)] px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          {toastMsg}
        </div>
      )}

      {/* Fixed 5-Tab Bottom Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--nav-bg)] backdrop-blur-md safe-pb"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-5 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate({ kind: 'tab', tab: item.id })}
                className={`flex min-h-[60px] flex-col items-center justify-center gap-0.5 transition ${
                  active ? 'text-[var(--accent-sage-deep)]' : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className={`text-[11px] whitespace-nowrap ${active ? 'font-semibold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
