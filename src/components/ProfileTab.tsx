import React, { useEffect, useState } from 'react';
import { Bell, Download, Shield, Trash2 } from 'lucide-react';
import type {
  LangCode,
  LiveAlert,
  NotificationSettings,
  RouteView,
  TextSize,
  ThemeMode,
  VoiceGender,
} from '../types';
import { AL_HIKMAH_AYAH } from '../data/ayahs';
import { LANG_OPTIONS, pickText, t } from '../lib/i18n';
import { clearAllAppData } from '../lib/storage';
import { AudioBar } from './AudioBar';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface ProfileTabProps {
  lang: LangCode;
  onLangChange: (l: LangCode) => void;
  theme: ThemeMode;
  onThemeChange: (th: ThemeMode) => void;
  textSize: TextSize;
  onTextSizeChange: (s: TextSize) => void;
  voice: VoiceGender;
  onVoiceChange: (v: VoiceGender) => void;
  notifSettings: NotificationSettings;
  onNotifChange: (n: NotificationSettings) => void;
  onTriggerAlert: (alert: LiveAlert) => void;
  onNavigate: (view: RouteView) => void;
  onResetComplete: () => void;
  onToast: (msg: string) => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  lang,
  onLangChange,
  theme,
  onThemeChange,
  textSize,
  onTextSizeChange,
  voice,
  onVoiceChange,
  notifSettings,
  onNotifChange,
  onTriggerAlert,
  onNavigate,
  onResetComplete,
  onToast,
}) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);
    setIsIOS(/iphone|ipad|ipod/i.test(window.navigator.userAgent));

    const handlePrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', handlePrompt);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handlePrompt);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      onToast('Al Hikmah installed successfully');
    }
  };

  const requestNotifPermission = async () => {
    const nextEnabled = !notifSettings.enabled;
    if (nextEnabled && 'Notification' in window && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {
        // Fallback to in-app live alerts
      }
    }
    onNotifChange({ ...notifSettings, enabled: nextEnabled });
    onToast(nextEnabled ? 'Reminders enabled' : 'Reminders paused');
  };

  const handleClearData = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      onToast(t('clearDataConfirm', lang));
      setTimeout(() => setConfirmClear(false), 4000);
      return;
    }
    clearAllAppData();
    setConfirmClear(false);
    onResetComplete();
    onToast('All local app data cleared.');
  };

  return (
    <div className="space-y-5">
      {/* PWA Install Bar */}
      {!isInstalled && (deferredPrompt || isIOS) && (
        <section className="hero-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-[var(--ink)]">Install Al Hikmah App</h2>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                {deferredPrompt
                  ? 'Add to your Home Screen for serene offline access.'
                  : 'On iPhone / iPad: tap Share in Safari → Add to Home Screen.'}
              </p>
            </div>
            {deferredPrompt && (
              <button
                type="button"
                onClick={handleInstall}
                className="btn-primary inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 text-xs font-semibold"
              >
                <Download className="h-4 w-4" />
                Install App
              </button>
            )}
          </div>
        </section>
      )}

      {/* App Preferences */}
      <section className="card-surface p-5">
        <h2 className="text-base font-semibold text-[var(--ink)]">{t('preferences', lang)}</h2>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="lang-select" className="block text-xs font-semibold text-[var(--ink-muted)]">
              {t('language', lang)}
            </label>
            <select
              id="lang-select"
              value={lang}
              onChange={(e) => onLangChange(e.target.value as LangCode)}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] px-3 text-xs font-semibold text-[var(--ink)]"
            >
              {LANG_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label} ({opt.native})
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[var(--ink-muted)]">{t('theme', lang)}</span>
            <div className="mt-1.5 flex gap-1.5">
              {(
                [
                  { id: 'pastel', label: 'Pastel' },
                  { id: 'emerald', label: 'Emerald' },
                  { id: 'gold', label: 'Cream Gold' },
                ] as const
              ).map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => onThemeChange(th.id)}
                  className={`min-h-[44px] flex-1 rounded-xl text-xs font-semibold transition whitespace-nowrap px-2 ${
                    theme === th.id
                      ? 'bg-[var(--accent-sage-deep)] text-white'
                      : 'bg-[var(--bg-card-soft)] text-[var(--ink)] border border-[var(--border-soft)]'
                  }`}
                >
                  {th.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[var(--ink-muted)]">{t('readingSize', lang)}</span>
            <div className="mt-1.5 flex gap-1.5">
              <button
                type="button"
                onClick={() => onTextSizeChange('standard')}
                className={`min-h-[44px] flex-1 rounded-xl text-xs font-semibold transition ${
                  textSize === 'standard'
                    ? 'bg-[var(--accent-sage-deep)] text-white'
                    : 'bg-[var(--bg-card-soft)] text-[var(--ink)] border border-[var(--border-soft)]'
                }`}
              >
                {t('standard', lang)}
              </button>
              <button
                type="button"
                onClick={() => onTextSizeChange('large')}
                className={`min-h-[44px] flex-1 rounded-xl text-xs font-semibold transition ${
                  textSize === 'large'
                    ? 'bg-[var(--accent-sage-deep)] text-white'
                    : 'bg-[var(--bg-card-soft)] text-[var(--ink)] border border-[var(--border-soft)]'
                }`}
              >
                {t('largeReading', lang)}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Notifications & Reminders */}
      <section className="card-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-[var(--accent-sage-deep)]" />
            <h2 className="text-base font-semibold text-[var(--ink)]">{t('notifications', lang)}</h2>
          </div>
          <button
            type="button"
            onClick={requestNotifPermission}
            className={`min-h-[38px] rounded-xl px-4 text-xs font-semibold transition ${
              notifSettings.enabled
                ? 'bg-[var(--accent-sage-deep)] text-white'
                : 'bg-[var(--bg-card-soft)] text-[var(--ink)] border border-[var(--border-soft)]'
            }`}
          >
            {notifSettings.enabled ? 'Enabled' : 'Enable Alerts'}
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="card-soft p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-xs text-[var(--ink)]">1. Salah Alerts (Mumbai IST)</strong>
              <select
                value={notifSettings.salahOffsetMin}
                onChange={(e) =>
                  onNotifChange({
                    ...notifSettings,
                    salahOffsetMin: Number(e.target.value) as 0 | 5 | 10 | 15,
                  })
                }
                className="rounded-lg border border-[var(--border-soft)] bg-white px-2.5 py-1.5 text-xs text-[var(--ink)]"
              >
                <option value={0}>At prayer time</option>
                <option value={5}>5 min before</option>
                <option value={10}>10 min before</option>
                <option value={15}>15 min before</option>
              </select>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {(['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const).map((p) => (
                <label
                  key={p}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 text-xs text-[var(--ink)]"
                >
                  <input
                    type="checkbox"
                    checked={notifSettings.salahEnabled[p]}
                    onChange={(e) =>
                      onNotifChange({
                        ...notifSettings,
                        salahEnabled: { ...notifSettings.salahEnabled, [p]: e.target.checked },
                      })
                    }
                  />
                  {p}
                </label>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                onTriggerAlert({
                  id: `test-salah-${Date.now()}`,
                  title: 'Salah Reminder',
                  body: 'It is nearly time for Salah. Renew your Wudu gently.',
                  target: { kind: 'subpage', subpage: 'wuduSalah' },
                  actionLabel: 'Open',
                })
              }
              className="btn-soft mt-3 min-h-[36px] rounded-xl px-3 text-xs font-semibold"
            >
              Test Salah Alert
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="card-soft p-4">
              <strong className="block text-xs text-[var(--ink)]">2. Daily Morning & Evening Reminders</strong>
              <div className="mt-2.5 flex gap-3">
                <label className="flex-1 text-[11px] text-[var(--ink-muted)]">
                  Morning
                  <input
                    type="time"
                    value={notifSettings.morningReminderTime}
                    onChange={(e) => onNotifChange({ ...notifSettings, morningReminderTime: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[var(--border-soft)] bg-white px-2 py-1.5 text-xs text-[var(--ink)]"
                  />
                </label>
                <label className="flex-1 text-[11px] text-[var(--ink-muted)]">
                  Evening
                  <input
                    type="time"
                    value={notifSettings.eveningReminderTime}
                    onChange={(e) => onNotifChange({ ...notifSettings, eveningReminderTime: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-[var(--border-soft)] bg-white px-2 py-1.5 text-xs text-[var(--ink)]"
                  />
                </label>
              </div>
              <button
                type="button"
                onClick={() =>
                  onTriggerAlert({
                    id: `test-daily-${Date.now()}`,
                    title: 'Morning Adhkar & Reflection',
                    body: 'Take two peaceful minutes for your daily Ayah and Adhkar.',
                    target: { kind: 'tab', tab: 'adhkar' },
                    actionLabel: 'Open',
                  })
                }
                className="btn-soft mt-3 min-h-[36px] rounded-xl px-3 text-xs font-semibold"
              >
                Test Daily Alert
              </button>
            </div>

            <div className="card-soft p-4">
              <strong className="block text-xs text-[var(--ink)]">3. Deen Games Reminder</strong>
              <label className="mt-2.5 block text-[11px] text-[var(--ink-muted)]">
                Time
                <input
                  type="time"
                  value={notifSettings.gamesReminderTime}
                  onChange={(e) => onNotifChange({ ...notifSettings, gamesReminderTime: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[var(--border-soft)] bg-white px-2 py-1.5 text-xs text-[var(--ink)]"
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  onTriggerAlert({
                    id: `test-game-${Date.now()}`,
                    title: 'Deen Games Time',
                    body: 'Keep your family learning streak glowing with a quick round.',
                    target: { kind: 'subpage', subpage: 'games' },
                    actionLabel: 'Open',
                  })
                }
                className="btn-soft mt-3 min-h-[36px] rounded-xl px-3 text-xs font-semibold"
              >
                Test Game Alert
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Al-Hikmah Ayah (2:269) */}
      <section className="card-surface p-5">
        <p className="text-xs font-semibold text-[var(--accent-gold-deep)]">{AL_HIKMAH_AYAH.surahName}</p>
        <p className="font-arabic mt-2 text-right text-xl leading-loose text-[var(--ink)]">{AL_HIKMAH_AYAH.arabic}</p>
        <p className="mt-2 text-xs text-[var(--ink)]">{pickText(AL_HIKMAH_AYAH.translation, lang)}</p>
        <AudioBar
          id="profile-hikmah-ayah"
          arabicText={AL_HIKMAH_AYAH.arabic}
          ayahCode={AL_HIKMAH_AYAH.ayahCode}
          voice={voice}
          onVoiceChange={onVoiceChange}
          lang={lang}
          onToast={onToast}
        />
      </section>

      {/* Sisters' Corner, Sources, Privacy & Reset */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="card-surface p-5">
          <h3 className="text-sm font-semibold text-[var(--ink)]">Sisters’ Corner — Women Of Deen</h3>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            A gentle space of Qur’an reminders, sisterhood, and quiet reflection.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href="https://chat.whatsapp.com"
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex min-h-[40px] items-center rounded-xl px-4 text-xs font-semibold"
            >
              WhatsApp Community
            </a>
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'subpage', subpage: 'sources' })}
              className="btn-soft inline-flex min-h-[40px] items-center rounded-xl px-4 text-xs font-semibold"
            >
              Authentic Sources
            </button>
          </div>
        </section>

        <section className="card-surface p-5">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-[var(--accent-sage-deep)]" />
            <h3 className="text-sm font-semibold text-[var(--ink)]">Privacy & On-Device Data</h3>
          </div>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            Zero ads, zero tracking, zero accounts. Everything stays in your device storage.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'privacy' })}
              className="btn-soft inline-flex min-h-[40px] items-center rounded-xl px-4 text-xs font-semibold"
            >
              {t('privacyPolicy', lang)}
            </button>
            <button
              type="button"
              onClick={handleClearData}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition ${
                confirmClear
                  ? 'bg-rose-700 text-white'
                  : 'border border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              <Trash2 className="h-3.5 w-3.5" />
              {confirmClear ? t('clearDataConfirm', lang) : t('clearData', lang)}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
