import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Minus, Plus, Save } from 'lucide-react';
import type { JournalEntry, LangCode, VoiceGender } from '../types';
import { CREATOR_DUA } from '../data/duasAndAdhkar';
import { getISTDateKey, readStorage, STORAGE_KEYS, writeStorage } from '../lib/storage';
import { pickText, t } from '../lib/i18n';
import { AudioBar } from './AudioBar';

const DAILY_HABITS = [
  'Fajr',
  'Dhuhr',
  'Asr',
  'Maghrib',
  'Isha',
  'Qur’an',
  'Morning Adhkar',
  'Evening Adhkar',
  'Kindness / Sadaqah',
  'Witr',
];

const CYCLE_ACTS = [
  'Abundant Dhikr (SubhanAllah, Alhamdulillah, Allahu Akbar)',
  'Sincere Dua & Istighfar during Salah times',
  'Sending Durood Sharif upon the Prophet ﷺ',
  'Listening to Qur’an recitations & pondering translations',
  'Giving Sadaqah, smiling & serving family with kindness',
  'Seeking sacred knowledge & reading Seerah',
];

interface JournalTabProps {
  lang: LangCode;
  voice: VoiceGender;
  onVoiceChange: (v: VoiceGender) => void;
  incomingNote: string | null;
  onClearIncomingNote: () => void;
  onRecordJournal: () => void;
  onToast: (msg: string) => void;
}

export const JournalTab: React.FC<JournalTabProps> = ({
  lang,
  voice,
  onVoiceChange,
  incomingNote,
  onClearIncomingNote,
  onRecordJournal,
  onToast,
}) => {
  const todayKey = getISTDateKey();
  const [text, setText] = useState('');
  const [entries, setEntries] = useState<JournalEntry[]>(() =>
    readStorage<JournalEntry[]>(STORAGE_KEYS.journalEntries, [])
  );
  const [habitsMap, setHabitsMap] = useState<Record<string, string[]>>(() =>
    readStorage(STORAGE_KEYS.habitsToday, {})
  );
  const [qazaCount, setQazaCount] = useState<number>(() => readStorage(STORAGE_KEYS.qazaRoza, 0));
  const [guideOpen, setGuideOpen] = useState(false);

  const todayHabits = habitsMap[todayKey] || [];

  useEffect(() => {
    if (incomingNote) {
      setText((prev) => (prev ? `${prev}\n${incomingNote}` : incomingNote));
      onClearIncomingNote();
      onToast('Shared note added to Qalb Journal');
    }
  }, [incomingNote, onClearIncomingNote, onToast]);

  const handleSaveEntry = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      onToast('Write a gentle reflection first.');
      return;
    }
    const newEntry: JournalEntry = {
      id: `${Date.now()}`,
      date: todayKey,
      text: trimmed,
      habitsDone: todayHabits.length,
      source: 'manual',
    };
    const next = [newEntry, ...entries].slice(0, 15);
    setEntries(next);
    writeStorage(STORAGE_KEYS.journalEntries, next);
    setText('');
    onRecordJournal();
    onToast('Reflection saved privately on your device');
  };

  const toggleHabit = (habit: string) => {
    const nextList = todayHabits.includes(habit)
      ? todayHabits.filter((h) => h !== habit)
      : [...todayHabits, habit];
    const nextMap = { ...habitsMap, [todayKey]: nextList };
    setHabitsMap(nextMap);
    writeStorage(STORAGE_KEYS.habitsToday, nextMap);
    onRecordJournal();
  };

  const updateQaza = (delta: number) => {
    const next = Math.max(0, qazaCount + delta);
    setQazaCount(next);
    writeStorage(STORAGE_KEYS.qazaRoza, next);
  };

  return (
    <div className="space-y-5">
      {/* Quick Purification & Ibadah Guide Widget */}
      <section className="card-surface p-5">
        <button
          type="button"
          onClick={() => setGuideOpen((o) => !o)}
          className="flex w-full items-center justify-between text-left"
        >
          <div>
            <h2 className="text-base font-semibold text-[var(--ink)]">Quick Purification & Ibadah Guide</h2>
            <p className="text-xs text-[var(--ink-muted)]">Summary of Wudu, Tayammum, Ghusl & Salah essentials</p>
          </div>
          {guideOpen ? <ChevronUp className="h-5 w-5 text-[var(--ink-muted)]" /> : <ChevronDown className="h-5 w-5 text-[var(--ink-muted)]" />}
        </button>

        {guideOpen && (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="card-soft p-3.5 text-xs text-[var(--ink-muted)]">
              <strong className="block text-[var(--ink)]">Wudu (Ablution)</strong>
              Intention, wash hands, mouth, nose, face, arms to elbows, wipe head, wash feet up to ankles.
            </div>
            <div className="card-soft p-3.5 text-xs text-[var(--ink-muted)]">
              <strong className="block text-[var(--ink)]">Tayammum (Dry Ablution)</strong>
              When water is unavailable or harmful: strike clean earth, blow off excess, wipe face once and hands to wrists.
            </div>
            <div className="card-soft p-3.5 text-xs text-[var(--ink-muted)]">
              <strong className="block text-[var(--ink)]">Ghusl (Ritual Bath)</strong>
              Intention, rinse mouth thoroughly, rinse nose, wash entire body completely so no dry spot remains.
            </div>
            <div className="card-soft p-3.5 text-xs text-[var(--ink-muted)]">
              <strong className="block text-[var(--ink)]">Salah Essentials</strong>
              Purity, covering Awrah, facing Qiblah, intention, Takbir, Al-Fatihah, Ruku, Sujud, Tashahhud, and Salam.
            </div>
          </div>
        )}
      </section>

      {/* Gratitude Journal & 10-Habit Checklist */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="card-surface p-5">
          <h2 className="text-base font-semibold text-[var(--ink)]">{t('journalTitle', lang)}</h2>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">{t('journalPrompt', lang)}</p>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            placeholder={t('journalPrompt', lang)}
            className="mt-3 w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] p-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)]"
          />

          <button
            type="button"
            onClick={handleSaveEntry}
            className="btn-primary mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl px-5 text-xs font-semibold"
          >
            <Save className="h-4 w-4" />
            {t('save', lang)}
          </button>

          <div className="mt-5">
            <h3 className="text-xs font-semibold text-[var(--ink-muted)]">
              {t('pastReflections', lang)} ({entries.length}/15)
            </h3>
            {entries.length === 0 ? (
              <p className="mt-2 text-xs text-[var(--ink-subtle)]">Your saved reflections will appear privately here.</p>
            ) : (
              <div className="mt-2 space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {entries.map((entry) => (
                  <div key={entry.id} className="card-soft p-3 text-xs">
                    <div className="flex items-center justify-between text-[11px] text-[var(--ink-subtle)]">
                      <span>{entry.date}</span>
                      <span className="tabular-nums">{entry.habitsDone}/10 habits</span>
                    </div>
                    <p className="mt-1.5 whitespace-pre-wrap text-[var(--ink)]">{entry.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="card-surface p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[var(--ink)]">{t('habitsTitle', lang)}</h2>
            <span className="text-xs font-semibold tabular-nums text-[var(--accent-sage-deep)]">
              {todayHabits.length}/10
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {DAILY_HABITS.map((habit) => {
              const checked = todayHabits.includes(habit);
              return (
                <button
                  key={habit}
                  type="button"
                  onClick={() => toggleHabit(habit)}
                  className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3 text-left text-xs font-medium transition ${
                    checked
                      ? 'border-[var(--accent-sage-deep)] bg-[var(--bg-sage-soft)] text-[var(--ink)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-card-soft)] text-[var(--ink-muted)]'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[11px] ${
                      checked
                        ? 'border-[var(--accent-sage-deep)] bg-[var(--accent-sage-deep)] text-white'
                        : 'border-[var(--border-soft)] bg-white'
                    }`}
                  >
                    {checked ? '✓' : ''}
                  </span>
                  <span className="truncate">{habit}</span>
                </button>
              );
            })}
          </div>

          {/* Qaza-e-Roza Tracker */}
          <div className="card-soft mt-5 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-[var(--ink)]">{t('qazaTitle', lang)}</h3>
                <p className="text-[11px] text-[var(--ink-muted)]">Missed Ramadan fasts remaining to make up</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateQaza(-1)}
                  className="btn-soft flex h-10 w-10 items-center justify-center rounded-xl"
                  aria-label="Decrease qaza fasts"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-lg font-bold tabular-nums text-[var(--ink)]">{qazaCount}</span>
                <button
                  type="button"
                  onClick={() => updateQaza(1)}
                  className="btn-soft flex h-10 w-10 items-center justify-center rounded-xl"
                  aria-label="Increase qaza fasts"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Cycle-Friendly Worship Guide */}
      <section className="card-surface p-5">
        <h2 className="text-base font-semibold text-[var(--ink)]">{t('cycleGuideTitle', lang)}</h2>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">
          Allah’s mercy makes rest itself an act of obedience. Your connection with Him never pauses.
        </p>
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {CYCLE_ACTS.map((act) => (
            <li key={act} className="card-soft px-3.5 py-2.5 text-xs text-[var(--ink)]">
              • {act}
            </li>
          ))}
        </ul>
      </section>

      {/* Creator Dua Card */}
      <section className="hero-surface p-5">
        <h2 className="text-base font-semibold text-[var(--ink)]">{t('creatorDuaTitle', lang)}</h2>
        <p className="font-arabic mt-3 text-right text-xl leading-loose text-[var(--ink)]">{CREATOR_DUA.arabic}</p>
        <p className="mt-2 text-xs italic text-[var(--ink-muted)]">{CREATOR_DUA.transliteration}</p>
        <p className="mt-1.5 text-xs text-[var(--ink)]">{pickText(CREATOR_DUA.meaning, lang)}</p>
        <AudioBar
          id="creator-dua-audio"
          arabicText={CREATOR_DUA.arabic}
          voice={voice}
          onVoiceChange={onVoiceChange}
          lang={lang}
          shareText={`${CREATOR_DUA.arabic}\n\n"${CREATOR_DUA.meaning.en}"\n— Al Hikmah App | Women Of Deen`}
          onToast={onToast}
        />
      </section>
    </div>
  );
};
