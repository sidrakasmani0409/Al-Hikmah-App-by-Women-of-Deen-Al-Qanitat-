import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Clock, Compass, Flame, HeartHandshake, RefreshCw } from 'lucide-react';
import type { AsrMadhab, AyahItem, HadithItem, LangCode, RouteView, StreakState, VoiceGender } from '../types';
import { CURATED_35_AYAHS, DAWAH_AYAH, enhanceAyahOnline } from '../data/ayahs';
import { CURATED_65_HADITHS, DAWAH_HADITHS, enhanceHadithOnline } from '../data/hadiths';
import { MOOD_DUAS, type MoodKey } from '../data/duasAndAdhkar';
import {
  calculateMumbaiPrayerTimes,
  getDayOfYearIST,
  getNextPrayerCountdown,
  getRamadanCountdown,
} from '../lib/calendar';
import { getISTDateKey } from '../lib/storage';
import { pickText, t } from '../lib/i18n';
import { AudioBar } from './AudioBar';

interface HomeTabProps {
  lang: LangCode;
  voice: VoiceGender;
  onVoiceChange: (v: VoiceGender) => void;
  hijriOffset: number;
  asrMadhab: AsrMadhab;
  onAsrMadhabChange: (m: AsrMadhab) => void;
  streak: StreakState;
  onNavigate: (view: RouteView) => void;
  onToast: (msg: string) => void;
}

const ACTION_LABELS: Array<{ key: 'visit' | 'dhikr' | 'games' | 'journal' | 'quran'; label: string }> = [
  { key: 'visit', label: 'Visit' },
  { key: 'dhikr', label: 'Dhikr' },
  { key: 'games', label: 'Games' },
  { key: 'journal', label: 'Journal' },
  { key: 'quran', label: 'Qur’an' },
];

export const HomeTab: React.FC<HomeTabProps> = ({
  lang,
  voice,
  onVoiceChange,
  hijriOffset,
  asrMadhab,
  onAsrMadhabChange,
  streak,
  onNavigate,
  onToast,
}) => {
  const dayOfYear = useMemo(() => getDayOfYearIST(), []);
  const [ayahIndex, setAyahIndex] = useState(dayOfYear % CURATED_35_AYAHS.length);
  const [hadithIndex, setHadithIndex] = useState(dayOfYear % CURATED_65_HADITHS.length);
  const [dawahIdx, setDawahIdx] = useState(0);
  const [selectedMood, setSelectedMood] = useState<MoodKey | null>('anxious');
  const [now, setNow] = useState(() => new Date());
  const [enhancedAyah, setEnhancedAyah] = useState<Record<number, Partial<AyahItem>>>({});
  const [enhancedHadith, setEnhancedHadith] = useState<Record<number, string>>({});

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const currentAyah: AyahItem = useMemo(() => {
    const base = CURATED_35_AYAHS[ayahIndex];
    const patch = enhancedAyah[base.id];
    if (!patch) return base;
    return {
      ...base,
      ...patch,
      translation: patch.translation ? { ...base.translation, ...patch.translation } : base.translation,
    };
  }, [ayahIndex, enhancedAyah]);

  const currentHadith: HadithItem = useMemo(() => {
    const base = CURATED_65_HADITHS[hadithIndex];
    const onlineTxt = enhancedHadith[base.id];
    if (!onlineTxt) return base;
    return {
      ...base,
      translation: { ...base.translation, en: onlineTxt },
    };
  }, [hadithIndex, enhancedHadith]);

  useEffect(() => {
    let active = true;
    enhanceAyahOnline(CURATED_35_AYAHS[ayahIndex]).then((patch) => {
      if (active && patch) {
        setEnhancedAyah((prev) => ({ ...prev, [CURATED_35_AYAHS[ayahIndex].id]: patch }));
      }
    });
    return () => {
      active = false;
    };
  }, [ayahIndex]);

  useEffect(() => {
    let active = true;
    enhanceHadithOnline(CURATED_65_HADITHS[hadithIndex]).then((txt) => {
      if (active && txt) {
        setEnhancedHadith((prev) => ({ ...prev, [CURATED_65_HADITHS[hadithIndex].id]: txt }));
      }
    });
    return () => {
      active = false;
    };
  }, [hadithIndex]);

  const countdown = useMemo(() => getRamadanCountdown(now, hijriOffset), [now, hijriOffset]);
  const prayers = useMemo(() => calculateMumbaiPrayerTimes(now, asrMadhab), [now, asrMadhab]);
  const nextPrayer = useMemo(() => getNextPrayerCountdown(prayers, now), [prayers, now]);
  const todayKey = getISTDateKey(now);
  const todayActions = streak.dailyActions[todayKey] || [];
  const dawahHadith = DAWAH_HADITHS[dawahIdx];
  const moodObj = MOOD_DUAS.find((m) => m.key === selectedMood);

  // Build last 7 days check-in strip
  const last7 = useMemo(() => {
    const arr: Array<{ key: string; day: string; done: boolean }> = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 86400000);
      const k = getISTDateKey(d);
      const label = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'narrow' }).format(d);
      arr.push({ key: k, day: label, done: (streak.dailyActions[k] || []).length > 0 });
    }
    return arr;
  }, [now, streak.dailyActions]);

  return (
    <div className="space-y-5">
      {/* Top 2-column grid on desktop: Streak + Ramadan Countdown */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="card-surface p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[var(--ink)]">{t('streakTitle', lang)}</h2>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                {t('currentStreak', lang)}: <strong className="tabular-nums text-[var(--ink)]">{streak.currentStreak}</strong> {t('days', lang)} · {t('bestStreak', lang)}: <strong className="tabular-nums text-[var(--ink)]">{streak.bestStreak}</strong>
              </p>
            </div>
            <Flame className="h-5 w-5 shrink-0 text-[var(--accent-gold-deep)]" />
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {last7.map((d) => (
              <div
                key={d.key}
                className={`flex flex-col items-center justify-center rounded-xl py-2 text-xs font-medium transition ${
                  d.done
                    ? 'bg-[var(--accent-sage-deep)] text-white'
                    : 'bg-[var(--bg-card-soft)] text-[var(--ink-muted)] border border-[var(--border-hairline)]'
                }`}
              >
                <span>{d.day}</span>
                <span className="mt-0.5 text-[10px]">{d.done ? '✓' : '·'}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-xs text-[var(--ink-muted)]">
            {ACTION_LABELS.map((a) => {
              const done = todayActions.includes(a.key);
              return (
                <span key={a.key} className={`inline-flex items-center gap-1 ${done ? 'font-semibold text-[var(--accent-sage-deep)]' : ''}`}>
                  <CheckCircle2 className={`h-3.5 w-3.5 ${done ? 'opacity-100' : 'opacity-30'}`} />
                  {a.label}
                </span>
              );
            })}
          </div>
        </section>

        <section className="hero-surface p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[var(--ink-muted)]">
                {countdown.mode === 'toEid' ? t('eidHeading', lang) : t('ramadanHeading', lang)}
              </p>
              <h2 className="font-arabic mt-1 text-xl font-bold text-[var(--ink)]">
                اللَّهُمَّ بَلِّغْنَا رَمَضَانَ
              </h2>
            </div>
            <span className="text-xs font-medium text-[var(--accent-gold-deep)] tabular-nums">
              {countdown.targetYear} AH
            </span>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2 text-center">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Min', value: countdown.minutes },
              { label: 'Sec', value: countdown.seconds },
            ].map((u) => (
              <div key={u.label} className="rounded-xl bg-[var(--bg-card)]/90 py-2.5 border border-[var(--border-hairline)]">
                <div className="text-xl font-bold tabular-nums text-[var(--ink)]">
                  {String(u.value).padStart(2, '0')}
                </div>
                <div className="text-[10px] font-medium text-[var(--ink-muted)]">{u.label}</div>
              </div>
            ))}
          </div>

          <p className="mt-3 text-xs text-[var(--ink-muted)]">
            <em>Allahumma ballighna Ramadan</em> — O Allah, allow us to reach Ramadan with peace, health, and accepted deeds.
          </p>
          <AudioBar
            id="ramadan-dua"
            arabicText="اللَّهُمَّ بَلِّغْنَا رَمَضَانَ"
            voice={voice}
            onVoiceChange={onVoiceChange}
            lang={lang}
          />
        </section>
      </div>

      {/* Today's Salah Timings (Mumbai IST) */}
      <section className="card-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-sage-soft)] text-[var(--accent-sage-deep)]">
              <Clock className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-medium text-[var(--accent-sage-deep)]">Today’s Salah Timings · Mumbai (IST)</p>
              <h2 className="text-sm font-semibold text-[var(--ink)]">
                Next: {nextPrayer.name} at {nextPrayer.time}{' '}
                <span className="font-normal text-[var(--ink-muted)] tabular-nums">({nextPrayer.countdown})</span>
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] p-0.5">
              <button
                type="button"
                onClick={() => onAsrMadhabChange('hanafi')}
                className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold ${
                  asrMadhab === 'hanafi' ? 'bg-[var(--accent-sage-deep)] text-white' : 'text-[var(--ink-muted)]'
                }`}
              >
                Hanafi
              </button>
              <button
                type="button"
                onClick={() => onAsrMadhabChange('shafi')}
                className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold ${
                  asrMadhab === 'shafi' ? 'bg-[var(--accent-sage-deep)] text-white' : 'text-[var(--ink-muted)]'
                }`}
              >
                Shafi‘i
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ kind: 'subpage', subpage: 'wuduSalah' })}
              className="btn-soft inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold whitespace-nowrap"
            >
              <Compass className="h-3.5 w-3.5" />
              Qiblah &amp; Wudu
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {prayers.map((p) => {
            const isNext = p.name === nextPrayer.name;
            return (
              <div
                key={p.name}
                className={`rounded-xl border px-2.5 py-2.5 text-center transition ${
                  isNext
                    ? 'border-[var(--accent-sage-deep)] bg-[var(--bg-sage-soft)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-card-soft)]'
                }`}
              >
                <span className="block text-[11px] font-medium text-[var(--ink-muted)]">{p.name}</span>
                <span className={`mt-0.5 block text-xs font-bold tabular-nums ${isNext ? 'text-[var(--accent-sage-deep)]' : 'text-[var(--ink)]'}`}>
                  {p.formatted}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Daily Ayah + Daily Hadith 2-column grid on desktop */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="card-surface p-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-[var(--accent-sage-deep)]">{t('dailyAyah', lang)}</p>
              <h3 className="mt-0.5 text-sm font-semibold text-[var(--ink)]">{currentAyah.surahName}</h3>
            </div>
            <button
              type="button"
              onClick={() => setAyahIndex((i) => (i + 1) % CURATED_35_AYAHS.length)}
              className="btn-soft inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {t('nextAyah', lang)}
            </button>
          </div>

          <p className="font-arabic mt-4 text-right text-2xl leading-loose text-[var(--ink)]">
            {currentAyah.arabic}
          </p>
          <p className="mt-2 text-xs italic text-[var(--ink-muted)]">{currentAyah.transliteration}</p>
          <p className={`mt-2.5 text-sm leading-relaxed text-[var(--ink)] ${lang === 'ur' ? 'font-urdu text-right' : ''}`}>
            {pickText(currentAyah.translation, lang)}
          </p>
          <p className="mt-2 text-[11px] text-[var(--ink-subtle)]">{currentAyah.edition}</p>

          <div className="card-soft mt-3 p-3.5">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold-deep)]">
              <BookOpen className="h-3.5 w-3.5" />
              Tafsir Ibn Kathir Reflection
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">{currentAyah.tafsir}</p>
          </div>

          <AudioBar
            id={`daily-ayah-${currentAyah.id}`}
            arabicText={currentAyah.arabic}
            ayahCode={currentAyah.ayahCode}
            voice={voice}
            onVoiceChange={onVoiceChange}
            lang={lang}
            shareText={`${currentAyah.arabic}\n\n${currentAyah.transliteration}\n"${currentAyah.translation.en}"\n— ${currentAyah.surahName}\n\nShared via Al Hikmah App | Women Of Deen`}
            onToast={onToast}
          />
        </section>

        <section className="card-surface p-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-[var(--accent-sage-deep)]">{t('dailyHadith', lang)}</p>
              <h3 className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
                {currentHadith.book} · #{currentHadith.number}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setHadithIndex((i) => (i + 1) % CURATED_65_HADITHS.length)}
              className="btn-soft inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {t('anotherHadith', lang)}
            </button>
          </div>

          <p className="mt-1 text-xs text-[var(--ink-subtle)]">
            {currentHadith.chapter} · Grade: {currentHadith.grade}
          </p>
          <p className="font-arabic mt-4 text-right text-xl leading-loose text-[var(--ink)]">
            {currentHadith.arabic}
          </p>
          <p className="mt-2 text-xs italic text-[var(--ink-muted)]">{currentHadith.transliteration}</p>
          <p className={`mt-2.5 text-sm leading-relaxed text-[var(--ink)] ${lang === 'ur' ? 'font-urdu text-right' : ''}`}>
            {pickText(currentHadith.translation, lang)}
          </p>

          <AudioBar
            id={`daily-hadith-${currentHadith.id}`}
            arabicText={currentHadith.arabic}
            voice={voice}
            onVoiceChange={onVoiceChange}
            lang={lang}
            shareText={`${currentHadith.arabic}\n\n"${currentHadith.translation.en}"\n— ${currentHadith.book} #${currentHadith.number} (${currentHadith.grade})\n\nShared via Al Hikmah App | Women Of Deen`}
            onToast={onToast}
          />
        </section>
      </div>

      {/* Heart Mood Selector */}
      <section className="card-surface p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[var(--ink)]">{t('moodHeading', lang)}</h2>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">{t('moodSubtitle', lang)}</p>
          </div>
          <HeartHandshake className="h-5 w-5 text-[var(--accent-blush-deep)]" />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {MOOD_DUAS.map((m) => {
            const active = selectedMood === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setSelectedMood(m.key)}
                className={`min-h-[42px] rounded-xl px-4 text-xs font-semibold transition whitespace-nowrap ${
                  active
                    ? 'bg-[var(--accent-sage-deep)] text-white shadow-xs'
                    : 'bg-[var(--bg-card-soft)] text-[var(--ink)] border border-[var(--border-soft)] hover:bg-[var(--bg-blush)]'
                }`}
              >
                {pickText(m.label, lang)}
              </button>
            );
          })}
        </div>

        {moodObj && (
          <div className="card-soft mt-4 p-4">
            <p className="text-xs font-semibold text-[var(--accent-sage-deep)]">{pickText(moodObj.dua.title, lang)}</p>
            <p className="font-arabic mt-2 text-right text-xl leading-loose text-[var(--ink)]">{moodObj.dua.arabic}</p>
            <p className="mt-2 text-xs italic text-[var(--ink-muted)]">{moodObj.dua.transliteration}</p>
            <p className={`mt-2 text-sm text-[var(--ink)] ${lang === 'ur' ? 'font-urdu text-right' : ''}`}>
              {pickText(moodObj.dua.meaning, lang)}
            </p>
            <p className="mt-1.5 text-[11px] text-[var(--ink-subtle)]">{moodObj.dua.reference}</p>

            {(moodObj.key === 'anxious' || moodObj.key === 'sad') && (
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'subpage', subpage: 'healing' })}
                className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--bg-blush)] px-4 text-xs font-semibold text-[var(--ink)] transition hover:opacity-90"
              >
                {t('openHealing', lang)} →
              </button>
            )}

            <AudioBar
              id={moodObj.dua.id}
              arabicText={moodObj.dua.arabic}
              ayahCode={moodObj.dua.ayahCode}
              voice={voice}
              onVoiceChange={onVoiceChange}
              lang={lang}
              shareText={`${moodObj.dua.arabic}\n\n${moodObj.dua.transliteration}\n"${moodObj.dua.meaning.en}"\n— ${moodObj.dua.reference}`}
              onToast={onToast}
            />
          </div>
        )}
      </section>

      {/* Deen Da'wah Card */}
      <section className="card-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[var(--ink)]">{t('dawahHeading', lang)}</h2>
            <p className="text-xs text-[var(--ink-muted)]">{DAWAH_AYAH.surahName}</p>
          </div>
          <button
            type="button"
            onClick={() => setDawahIdx((i) => (i + 1) % DAWAH_HADITHS.length)}
            className="btn-soft inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold whitespace-nowrap"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Next Hadith
          </button>
        </div>

        <p className="font-arabic mt-3 text-right text-xl leading-loose text-[var(--ink)]">{DAWAH_AYAH.arabic}</p>
        <p className="mt-2 text-sm text-[var(--ink)]">{pickText(DAWAH_AYAH.translation, lang)}</p>

        <div className="card-soft mt-3 p-3.5">
          <p className="text-xs font-semibold text-[var(--accent-gold-deep)]">
            {dawahHadith.book} · #{dawahHadith.number} ({dawahHadith.grade})
          </p>
          <p className="mt-1 text-sm text-[var(--ink)]">{pickText(dawahHadith.translation, lang)}</p>
        </div>

        <AudioBar
          id="dawah-ayah"
          arabicText={DAWAH_AYAH.arabic}
          ayahCode={DAWAH_AYAH.ayahCode}
          voice={voice}
          onVoiceChange={onVoiceChange}
          lang={lang}
          shareText={`${DAWAH_AYAH.arabic}\n\n"${DAWAH_AYAH.translation.en}"\n— ${DAWAH_AYAH.surahName}`}
          onToast={onToast}
        />
      </section>
    </div>
  );
};
