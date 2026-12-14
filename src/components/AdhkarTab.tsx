import React, { useState } from 'react';
import { Check, Plus, RotateCcw } from 'lucide-react';
import type { LangCode, VoiceGender } from '../types';
import {
  ADHKAR_LIST,
  SAYYIDUL_ISTIGHFAR_FULL,
  SAYYIDUL_ISTIGHFAR_SEGMENTS,
  TASBIH_PHRASES,
} from '../data/duasAndAdhkar';
import { readStorage, STORAGE_KEYS, writeStorage } from '../lib/storage';
import { pickText, t } from '../lib/i18n';
import { AudioBar } from './AudioBar';

interface AdhkarTabProps {
  lang: LangCode;
  voice: VoiceGender;
  onVoiceChange: (v: VoiceGender) => void;
  onRecordDhikr: () => void;
  onToast: (msg: string) => void;
}

export const AdhkarTab: React.FC<AdhkarTabProps> = ({
  lang,
  voice,
  onVoiceChange,
  onRecordDhikr,
  onToast,
}) => {
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    readStorage(STORAGE_KEYS.tasbihCounts, {})
  );
  const [selectedId, setSelectedId] = useState<string>(() =>
    readStorage(STORAGE_KEYS.tasbihSelected, TASBIH_PHRASES[0].id)
  );
  const [adhkarMode, setAdhkarMode] = useState<'morning' | 'evening'>('morning');
  const [adhkarProgress, setAdhkarProgress] = useState<Record<string, number>>(() =>
    readStorage(STORAGE_KEYS.adhkarProgress, {})
  );

  const selectedPhrase = TASBIH_PHRASES.find((p) => p.id === selectedId) || TASBIH_PHRASES[0];
  const currentCount = counts[selectedPhrase.id] || 0;

  const incrementTasbih = (phraseId: string) => {
    const next = { ...counts, [phraseId]: (counts[phraseId] || 0) + 1 };
    setCounts(next);
    writeStorage(STORAGE_KEYS.tasbihCounts, next);
    onRecordDhikr();
  };

  const resetTasbih = (phraseId: string) => {
    const next = { ...counts, [phraseId]: 0 };
    setCounts(next);
    writeStorage(STORAGE_KEYS.tasbihCounts, next);
    onToast('Counter reset');
  };

  const handleSelectPhrase = (id: string) => {
    setSelectedId(id);
    writeStorage(STORAGE_KEYS.tasbihSelected, id);
  };

  const filteredAdhkar = ADHKAR_LIST.filter((a) => a.time === 'both' || a.time === adhkarMode);

  const tapAdhkar = (id: string, target: number) => {
    const key = `${adhkarMode}_${id}`;
    const prev = adhkarProgress[key] || 0;
    const nextVal = prev >= target ? target : prev + 1;
    const next = { ...adhkarProgress, [key]: nextVal };
    setAdhkarProgress(next);
    writeStorage(STORAGE_KEYS.adhkarProgress, next);
    onRecordDhikr();
  };

  const resetAdhkar = () => {
    const next = { ...adhkarProgress };
    filteredAdhkar.forEach((item) => {
      delete next[`${adhkarMode}_${item.id}`];
    });
    setAdhkarProgress(next);
    writeStorage(STORAGE_KEYS.adhkarProgress, next);
  };

  return (
    <div className="space-y-5">
      {/* Interactive Tasbih Counter & 10-phrase bullet list */}
      <section className="card-surface p-5">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center">
          <div className="text-center">
            <p className="text-xs font-medium text-[var(--accent-sage-deep)]">{t('tasbihTitle', lang)}</p>
            <p className="font-arabic mt-2 text-3xl text-[var(--ink)]">{selectedPhrase.arabic}</p>
            <p className="mt-1 text-sm font-medium text-[var(--ink)]">{selectedPhrase.transliteration}</p>
            <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{pickText(selectedPhrase.meaning, lang)}</p>

            <div className="mt-5 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => incrementTasbih(selectedPhrase.id)}
                className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-[var(--accent-sage-deep)] text-white shadow-md transition active:scale-95"
                aria-label="Increment tasbih counter"
              >
                <Plus className="h-8 w-8" />
                <span className="mt-1 text-3xl font-bold tabular-nums">{currentCount}</span>
                <span className="text-[11px] opacity-85">of {selectedPhrase.target}×</span>
              </button>

              <button
                type="button"
                onClick={() => resetTasbih(selectedPhrase.id)}
                className="btn-soft inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t('reset', lang)}
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[var(--ink)]">10 Dhikr Phrases</h3>
            <ul className="mt-3 divide-y divide-[var(--border-hairline)] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card-soft)]">
              {TASBIH_PHRASES.map((phrase) => {
                const isSelected = phrase.id === selectedPhrase.id;
                const val = counts[phrase.id] || 0;
                return (
                  <li key={phrase.id} className="flex items-center justify-between gap-2 px-3 py-2.5">
                    <button
                      type="button"
                      onClick={() => handleSelectPhrase(phrase.id)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <span className={`block truncate text-xs font-semibold ${isSelected ? 'text-[var(--accent-sage-deep)]' : 'text-[var(--ink)]'}`}>
                        • {phrase.transliteration}
                      </span>
                      <span className="block truncate text-[11px] text-[var(--ink-muted)] tabular-nums">
                        {val} / {phrase.target}×
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectPhrase(phrase.id);
                        incrementTasbih(phrase.id);
                      }}
                      className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[var(--accent-sage-deep)] text-white'
                          : 'bg-[var(--bg-card)] text-[var(--ink)] border border-[var(--border-soft)]'
                      }`}
                    >
                      +1
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Sayyidul Istighfar Card */}
      <section className="card-surface p-5">
        <h2 className="text-base font-semibold text-[var(--ink)]">Sayyidul Istighfar: The Best Dua for Allah&apos;s Forgiveness</h2>
        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
          Recite <strong className="text-[var(--accent-blush-deep)]">once</strong> in the Morning and{' '}
          <strong className="text-[var(--accent-blush-deep)]">once</strong> in the Evening
        </p>

        <div className="mt-4 space-y-3">
          {SAYYIDUL_ISTIGHFAR_SEGMENTS.map((seg, i) => (
            <div key={i} className="card-soft p-3.5 text-center">
              <p className="font-arabic text-2xl leading-loose text-[var(--ink)]">{seg.arabic}</p>
              <p className="mt-1 text-xs italic text-[var(--ink-muted)]">{seg.translit}</p>
              <p className="mt-1 text-xs font-medium text-[var(--accent-blush-deep)]">
                {lang === 'ro' || lang === 'hi' ? seg.ro : seg.en}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-[var(--bg-sage-soft)] p-4 text-center text-xs leading-relaxed text-[var(--ink)]">
          <p className="italic">
            If somebody <strong>recites it during the day</strong> with firm faith in it, and dies on the same day before the evening, he will be from the people of Paradise; and if somebody <strong>recites it at night</strong> with firm faith in it, and dies before the morning, he will be from the people of Paradise.
          </p>
          <p className="mt-1.5 font-semibold">[Sahih al-Bukhari 6306]</p>
        </div>

        <AudioBar
          id="sayyidul-istighfar-card"
          arabicText={SAYYIDUL_ISTIGHFAR_FULL}
          voice={voice}
          onVoiceChange={onVoiceChange}
          lang={lang}
          shareText={`${SAYYIDUL_ISTIGHFAR_FULL}\n\n${SAYYIDUL_ISTIGHFAR_SEGMENTS.map((s) => s.en).join(' ')}\n\n[Sahih al-Bukhari 6306]`}
          onToast={onToast}
        />
      </section>

      {/* Morning & Evening Adhkar */}
      <section className="card-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl bg-[var(--bg-card-soft)] p-1 border border-[var(--border-soft)]">
            <button
              type="button"
              onClick={() => setAdhkarMode('morning')}
              className={`min-h-[38px] rounded-lg px-4 text-xs font-semibold transition whitespace-nowrap ${
                adhkarMode === 'morning' ? 'bg-[var(--accent-sage-deep)] text-white' : 'text-[var(--ink-muted)]'
              }`}
            >
              {t('morning', lang)}
            </button>
            <button
              type="button"
              onClick={() => setAdhkarMode('evening')}
              className={`min-h-[38px] rounded-lg px-4 text-xs font-semibold transition whitespace-nowrap ${
                adhkarMode === 'evening' ? 'bg-[var(--accent-sage-deep)] text-white' : 'text-[var(--ink-muted)]'
              }`}
            >
              {t('evening', lang)}
            </button>
          </div>
          <button
            type="button"
            onClick={resetAdhkar}
            className="btn-soft inline-flex min-h-[36px] items-center gap-1 rounded-xl px-3 text-xs font-medium"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t('reset', lang)}
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {filteredAdhkar.map((item) => {
            const prog = adhkarProgress[`${adhkarMode}_${item.id}`] || 0;
            const done = prog >= item.target;
            return (
              <div key={item.id} className="card-soft p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{pickText(item.title, lang)}</h3>
                    <p className="text-[11px] text-[var(--ink-subtle)]">{item.reference}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => tapAdhkar(item.id, item.target)}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold tabular-nums transition whitespace-nowrap ${
                      done
                        ? 'bg-[var(--accent-sage-deep)] text-white'
                        : 'bg-[var(--bg-card)] text-[var(--ink)] border border-[var(--border-soft)]'
                    }`}
                  >
                    {done && <Check className="h-3.5 w-3.5" />}
                    Tap · {prog}/{item.target}
                  </button>
                </div>

                <p className="font-arabic mt-3 text-right text-xl leading-loose text-[var(--ink)]">{item.arabic}</p>
                <p className="mt-1.5 text-xs italic text-[var(--ink-muted)]">{item.transliteration}</p>
                <p className="mt-1.5 text-xs text-[var(--ink)]">{pickText(item.meaning, lang)}</p>

                <AudioBar
                  id={`adhkar-${adhkarMode}-${item.id}`}
                  arabicText={item.arabic}
                  ayahCode={item.ayahCode}
                  voice={voice}
                  onVoiceChange={onVoiceChange}
                  lang={lang}
                  shareText={`${item.arabic}\n\n${item.transliteration}\n"${item.meaning.en}"\n— ${item.reference}`}
                  onToast={onToast}
                />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
