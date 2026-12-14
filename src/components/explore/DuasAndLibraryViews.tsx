import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Search } from 'lucide-react';
import type { LangCode, VoiceGender } from '../../types';
import { DAILY_DUAS, ISAL_DUAS, PROPHETS_DUAS, RABBANA_DUAS } from '../../data/duasAndAdhkar';
import {
  EVERYDAY_SUNNAHS,
  FOUR_CALIPHS,
  MOTHERS_OF_BELIEVERS,
  SEERAH_MILESTONES,
  SHORT_SURAHS,
  SOURCES_LIST,
  WOMEN_OF_JANNAH,
} from '../../data/exploreData';
import { pickText } from '../../lib/i18n';
import { readStorage, STORAGE_KEYS, writeStorage } from '../../lib/storage';
import { AudioBar } from '../AudioBar';

interface AudioCtxProps {
  lang: LangCode;
  voice: VoiceGender;
  onVoiceChange: (v: VoiceGender) => void;
  onToast: (msg: string) => void;
}

export const DuasView: React.FC<AudioCtxProps> = ({ lang, voice, onVoiceChange, onToast }) => {
  const [tab, setTab] = useState<'daily' | 'prophets' | 'rabbana' | 'isal'>('daily');
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState<string>('all');
  const [lovedName, setLovedName] = useState(() => readStorage(STORAGE_KEYS.deceasedName, ''));
  const [checkedDeeds, setCheckedDeeds] = useState<string[]>(() => readStorage(STORAGE_KEYS.deceasedChecklist, []));

  const filteredRabbana = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RABBANA_DUAS.filter((d) => {
      const catOk = cat === 'all' || d.category === cat;
      const qOk =
        !q ||
        d.transliteration.toLowerCase().includes(q) ||
        d.meaning.en.toLowerCase().includes(q) ||
        d.reference.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [search, cat]);

  const toggleDeed = (d: string) => {
    const next = checkedDeeds.includes(d) ? checkedDeeds.filter((x) => x !== d) : [...checkedDeeds, d];
    setCheckedDeeds(next);
    writeStorage(STORAGE_KEYS.deceasedChecklist, next);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'daily', label: 'Daily Duas' },
            { id: 'prophets', label: 'Duas of Prophets (11)' },
            { id: 'rabbana', label: '40 Rabbana' },
            { id: 'isal', label: 'Isal-e-Sawab' },
          ] as const
        ).map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setTab(x.id)}
            className={`min-h-[40px] rounded-xl px-4 text-xs font-semibold ${tab === x.id ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      {tab === 'daily' && (
        <div className="space-y-3">
          {DAILY_DUAS.map((d) => (
            <div key={d.id} className="card-surface p-4">
              <p className="text-xs font-semibold text-[var(--accent-sage-deep)]">{pickText(d.title, lang)}</p>
              <p className="font-arabic mt-2 text-right text-xl text-[var(--ink)]">{d.arabic}</p>
              <p className="mt-1 text-xs italic text-[var(--ink-muted)]">{d.transliteration}</p>
              <p className="mt-1 text-xs text-[var(--ink)]">{pickText(d.meaning, lang)}</p>
              <p className="mt-1 text-[11px] text-[var(--ink-subtle)]">{d.reference}</p>
              <AudioBar id={d.id} arabicText={d.arabic} ayahCode={d.ayahCode} voice={voice} onVoiceChange={onVoiceChange} lang={lang} shareText={`${d.arabic}\n"${d.meaning.en}" — ${d.reference}`} onToast={onToast} />
            </div>
          ))}
        </div>
      )}

      {tab === 'prophets' && (
        <div className="space-y-3">
          {PROPHETS_DUAS.map((d) => (
            <div key={d.id} className="card-surface p-4">
              <p className="text-xs font-semibold text-[var(--accent-gold-deep)]">{pickText(d.title, lang)}</p>
              <p className="font-arabic mt-2 text-right text-xl text-[var(--ink)]">{d.arabic}</p>
              <p className="mt-1 text-xs italic text-[var(--ink-muted)]">{d.transliteration}</p>
              <p className="mt-1 text-xs text-[var(--ink)]">{pickText(d.meaning, lang)}</p>
              <p className="mt-1 text-[11px] text-[var(--ink-subtle)]">{d.reference}</p>
              <AudioBar id={d.id} arabicText={d.arabic} ayahCode={d.ayahCode} voice={voice} onVoiceChange={onVoiceChange} lang={lang} shareText={`${d.arabic}\n"${d.meaning.en}" — ${d.reference}`} onToast={onToast} />
            </div>
          ))}
        </div>
      )}

      {tab === 'rabbana' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-subtle)]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 40 Rabbana Duas..."
              className="min-h-[44px] w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-card)] pl-10 pr-4 text-xs text-[var(--ink)]"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['all', 'forgiveness', 'guidance', 'family', 'mercy', 'protection'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`min-h-[34px] rounded-xl px-3 text-xs font-semibold capitalize ${cat === c ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}
              >
                {c === 'all' ? 'All (40)' : c}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {filteredRabbana.map((d) => (
              <div key={d.id} className="card-surface p-4">
                <p className="text-[11px] font-semibold text-[var(--accent-sage-deep)]">{pickText(d.title, lang)} · {d.reference}</p>
                <p className="font-arabic mt-2 text-right text-xl text-[var(--ink)]">{d.arabic}</p>
                <p className="mt-1 text-xs italic text-[var(--ink-muted)]">{d.transliteration}</p>
                <p className="mt-1 text-xs text-[var(--ink)]">{d.meaning.en}</p>
                <AudioBar id={d.id} arabicText={d.arabic} ayahCode={d.ayahCode} voice={voice} onVoiceChange={onVoiceChange} lang={lang} shareText={`${d.arabic}\n"${d.meaning.en}" — ${d.reference}`} onToast={onToast} />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'isal' && (
        <div className="space-y-4">
          <div className="card-surface p-4 space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Dedicate Sadaqah Jariyah</h3>
            <input
              value={lovedName}
              onChange={(e) => {
                setLovedName(e.target.value);
                writeStorage(STORAGE_KEYS.deceasedName, e.target.value);
              }}
              placeholder="Optional: Loved one’s name..."
              className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] px-3 py-2 text-xs text-[var(--ink)]"
            />
            <div className="flex flex-wrap gap-2">
              {['Sincere Dua', 'Sadaqah in their name', 'Beneficial Knowledge', 'Istighfar (33×)'].map((deed) => (
                <button
                  key={deed}
                  type="button"
                  onClick={() => toggleDeed(deed)}
                  className={`min-h-[36px] rounded-xl px-3 text-xs font-medium ${checkedDeeds.includes(deed) ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}
                >
                  {checkedDeeds.includes(deed) ? `✓ ${deed}` : deed}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onToast(`Dedicated +33 remembrance as Sadaqah Jariyah${lovedName ? ` for ${lovedName}` : ''}`)}
              className="btn-primary min-h-[40px] rounded-xl px-4 text-xs font-semibold"
            >
              Dedicate +33 Tasbih as Sadaqah Jariyah
            </button>
          </div>

          {ISAL_DUAS.map((d) => (
            <div key={d.id} className="card-surface p-4">
              <p className="text-xs font-semibold text-[var(--accent-sage-deep)]">{pickText(d.title, lang)}</p>
              <p className="font-arabic mt-2 text-right text-xl text-[var(--ink)]">{d.arabic}</p>
              <p className="mt-1 text-xs italic text-[var(--ink-muted)]">{d.transliteration}</p>
              <p className="mt-1 text-xs text-[var(--ink)]">{pickText(d.meaning, lang)}</p>
              <p className="mt-1 text-[11px] text-[var(--ink-subtle)]">{d.reference}</p>
              <AudioBar id={d.id} arabicText={d.arabic} voice={voice} onVoiceChange={onVoiceChange} lang={lang} shareText={`${d.arabic}\n"${d.meaning.en}" — ${d.reference}`} onToast={onToast} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const DuroodView: React.FC<AudioCtxProps> = ({ lang, voice, onVoiceChange, onToast }) => {
  const [lifetime, setLifetime] = useState<number>(() => readStorage(STORAGE_KEYS.duroodLifetime, 0));
  const [jummahCount, setJummahCount] = useState<number>(() => readStorage(STORAGE_KEYS.duroodJummah, 0));

  const addDurood = (inc = 1, isJummah = false) => {
    const nextLife = lifetime + inc;
    setLifetime(nextLife);
    writeStorage(STORAGE_KEYS.duroodLifetime, nextLife);
    if (isJummah) {
      const nextJ = jummahCount + inc;
      setJummahCount(nextJ);
      writeStorage(STORAGE_KEYS.duroodJummah, nextJ);
    }
  };

  return (
    <div className="space-y-4">
      <section className="hero-surface p-5">
        <p className="text-xs font-semibold text-[var(--accent-gold-deep)]">Surah Al-Ahzab (33:56)</p>
        <p className="font-arabic mt-2 text-right text-xl text-[var(--ink)]">إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا</p>
        <p className="mt-2 text-xs text-[var(--ink)]">Indeed, Allah and His angels send blessings upon the Prophet. O you who have believed, ask Allah to bless him and grant him peace.</p>
        <AudioBar id="durood-ayah" arabicText="إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ" ayahCode="033056" voice={voice} onVoiceChange={onVoiceChange} lang={lang} onToast={onToast} />
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="card-surface p-5 text-center">
          <h3 className="text-sm font-semibold text-[var(--ink)]">Lifetime Durood Counter</h3>
          <p className="mt-2 text-4xl font-bold tabular-nums text-[var(--accent-sage-deep)]">{lifetime}</p>
          <button type="button" onClick={() => addDurood(1)} className="btn-primary mt-4 min-h-[44px] rounded-xl px-6 text-xs font-semibold">
            +1 Sallallahu ‘alayhi wa sallam
          </button>
        </section>

        <section className="card-surface p-5 text-center">
          <h3 className="text-sm font-semibold text-[var(--ink)]">Jummah Special Salawat (70× / 80×)</h3>
          <p className="mt-2 text-4xl font-bold tabular-nums text-[var(--accent-gold-deep)]">{jummahCount}</p>
          <div className="mt-4 flex justify-center gap-2">
            <button type="button" onClick={() => addDurood(1, true)} className="btn-primary min-h-[44px] rounded-xl px-5 text-xs font-semibold">
              +1 Jummah Salawat
            </button>
            <button
              type="button"
              onClick={() => {
                setJummahCount(0);
                writeStorage(STORAGE_KEYS.duroodJummah, 0);
              }}
              className="btn-soft inline-flex min-h-[44px] items-center gap-1 rounded-xl px-3 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </section>
      </div>

      <section className="card-surface p-5">
        <h3 className="text-sm font-semibold text-[var(--ink)]">Durood-e-Ibrahimi</h3>
        <p className="font-arabic mt-2 text-right text-xl leading-loose text-[var(--ink)]">اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ</p>
        <p className="mt-2 text-xs text-[var(--ink-muted)]">Sahih Muslim 408: Whoever sends blessings upon me once, Allah sends blessings upon them tenfold.</p>
        <AudioBar id="durood-ibrahimi" arabicText="اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ" voice={voice} onVoiceChange={onVoiceChange} lang={lang} onToast={onToast} />
      </section>
    </div>
  );
};

export const SurahsView: React.FC<AudioCtxProps> = ({ lang, voice, onVoiceChange, onToast }) => {
  const [juzDone, setJuzDone] = useState<number[]>(() => readStorage(STORAGE_KEYS.khatamJuz, []));
  const [qadrDone, setQadrDone] = useState<string[]>(() => readStorage(STORAGE_KEYS.qadrChecklist, []));

  const toggleJuz = (j: number) => {
    const next = juzDone.includes(j) ? juzDone.filter((x) => x !== j) : [...juzDone, j];
    setJuzDone(next);
    writeStorage(STORAGE_KEYS.khatamJuz, next);
  };

  const toggleQadr = (item: string) => {
    const next = qadrDone.includes(item) ? qadrDone.filter((x) => x !== item) : [...qadrDone, item];
    setQadrDone(next);
    writeStorage(STORAGE_KEYS.qadrChecklist, next);
  };

  return (
    <div className="space-y-5">
      <section className="card-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-[var(--ink)]">30-Juz Qur’an Khatam Tracker</h3>
            <p className="text-xs text-[var(--ink-muted)] tabular-nums">{juzDone.length} / 30 Juz completed</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setJuzDone([]);
              writeStorage(STORAGE_KEYS.khatamJuz, []);
            }}
            className="btn-soft inline-flex min-h-[36px] items-center gap-1 rounded-xl px-3 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
        <div className="mt-3 grid grid-cols-6 gap-2 sm:grid-cols-10">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((j) => {
            const active = juzDone.includes(j);
            return (
              <button
                key={j}
                type="button"
                onClick={() => toggleJuz(j)}
                className={`min-h-[40px] rounded-xl text-xs font-semibold tabular-nums transition ${
                  active ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'
                }`}
              >
                {j}
              </button>
            );
          })}
        </div>
      </section>

      <section className="card-surface p-5">
        <h3 className="text-sm font-semibold text-[var(--ink)]">Last 10 Nights & Laylatul Qadr Prep</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {['Recite Allahumma innaka Afuwwun', 'Night Prayer (Tahajjud)', 'Give daily Sadaqah', 'Renew Tawbah', 'Write heartfelt Dua list'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => toggleQadr(item)}
              className={`min-h-[38px] rounded-xl px-3 text-xs font-medium ${qadrDone.includes(item) ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}
            >
              {qadrDone.includes(item) ? `✓ ${item}` : item}
            </button>
          ))}
        </div>
      </section>

      <div className="space-y-3">
        {SHORT_SURAHS.map((s) => (
          <section key={s.num} className="card-surface p-5">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Surah {s.name} ({s.num}) · {s.ayahs} Ayahs</h3>
            <p className="font-arabic mt-3 text-right text-xl leading-loose text-[var(--ink)]">{s.arabic}</p>
            <p className="mt-2 text-xs italic text-[var(--ink-muted)]">{s.translit}</p>
            <p className="mt-2 text-xs text-[var(--ink)]">{s.tafsir}</p>
            <AudioBar id={`surah-${s.num}`} arabicText={s.arabic} surahNum={s.num} voice={voice} onVoiceChange={onVoiceChange} lang={lang} onToast={onToast} />
          </section>
        ))}
      </div>
    </div>
  );
};

export const JannahView: React.FC = () => {
  const [sub, setSub] = useState<'women' | 'afterlife' | 'sunnahs'>('women');
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'women', label: 'Women of Jannah' },
            { id: 'afterlife', label: 'Jannah & Jahannam' },
            { id: 'sunnahs', label: 'Everyday Sunnahs (12)' },
          ] as const
        ).map((t) => (
          <button key={t.id} type="button" onClick={() => setSub(t.id)} className={`min-h-[40px] rounded-xl px-4 text-xs font-semibold ${sub === t.id ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {sub === 'women' && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {WOMEN_OF_JANNAH.map((w) => (
            <div key={w.name} className="card-surface p-5">
              <h3 className="text-sm font-semibold text-[var(--ink)]">{w.name}</h3>
              <p className="text-xs font-medium text-[var(--accent-gold-deep)]">{w.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">{w.note}</p>
            </div>
          ))}
        </div>
      )}

      {sub === 'afterlife' && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="card-surface p-5">
            <h3 className="text-sm font-semibold text-[var(--accent-sage-deep)]">Seeking Jannatul Firdaus</h3>
            <p className="font-arabic mt-2 text-right text-xl text-[var(--ink)]">اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ</p>
            <p className="mt-2 text-xs text-[var(--ink-muted)]">O Allah, I ask You for Paradise and whatever words or deeds draw me nearer to it (Sunan Ibn Majah 3846).</p>
          </div>
          <div className="card-surface p-5">
            <h3 className="text-sm font-semibold text-[var(--accent-blush-deep)]">Refuge from the Fire</h3>
            <p className="font-arabic mt-2 text-right text-xl text-[var(--ink)]">اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ</p>
            <p className="mt-2 text-xs text-[var(--ink-muted)]">O Allah, protect me from the Hellfire (Sunan Abi Dawud 5079).</p>
          </div>
        </div>
      )}

      {sub === 'sunnahs' && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {EVERYDAY_SUNNAHS.map((s) => (
            <div key={s.title} className="card-surface p-4 text-xs">
              <strong className="text-[var(--ink)]">{s.title}</strong>
              <p className="mt-1 text-[var(--ink-subtle)]">{s.ref}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const SeerahView: React.FC = () => {
  const [sub, setSub] = useState<'seerah' | 'mothers'>('seerah');
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button type="button" onClick={() => setSub('seerah')} className={`min-h-[40px] rounded-xl px-4 text-xs font-semibold ${sub === 'seerah' ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}>
          Seerah Milestones (The Sealed Nectar)
        </button>
        <button type="button" onClick={() => setSub('mothers')} className={`min-h-[40px] rounded-xl px-4 text-xs font-semibold ${sub === 'mothers' ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}>
          Mothers of the Believers (11)
        </button>
      </div>

      <div className="space-y-2.5">
        {sub === 'seerah'
          ? SEERAH_MILESTONES.map((m) => {
              const isOpen = openKey === m.title;
              return (
                <div key={m.title} className="card-surface p-4">
                  <button type="button" onClick={() => setOpenKey(isOpen ? null : m.title)} className="flex w-full items-center justify-between text-left">
                    <div>
                      <span className="text-[11px] font-semibold text-[var(--accent-gold-deep)]">{m.year}</span>
                      <h3 className="text-sm font-semibold text-[var(--ink)]">{m.title}</h3>
                    </div>
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  {isOpen && <p className="mt-2 text-xs text-[var(--ink-muted)]">{m.detail}</p>}
                </div>
              );
            })
          : MOTHERS_OF_BELIEVERS.map((m) => {
              const isOpen = openKey === m.name;
              return (
                <div key={m.name} className="card-surface p-4">
                  <button type="button" onClick={() => setOpenKey(isOpen ? null : m.name)} className="flex w-full items-center justify-between text-left">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{m.name}</h3>
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  {isOpen && <p className="mt-2 text-xs text-[var(--ink-muted)]">{m.note}</p>}
                </div>
              );
            })}
      </div>
    </div>
  );
};

export const CaliphsView: React.FC = () => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {FOUR_CALIPHS.map((c) => (
        <article key={c.name} className="card-surface p-5">
          <p className="text-[11px] font-semibold text-[var(--accent-gold-deep)]">{c.tenure}</p>
          <h3 className="mt-0.5 text-sm font-semibold text-[var(--ink)]">{c.name}</h3>
          <p className="text-xs font-medium text-[var(--accent-sage-deep)]">{c.title}</p>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">{c.note}</p>
        </article>
      ))}
    </div>
    <p className="card-soft p-4 text-xs text-[var(--ink-muted)]">
      <strong>Citation:</strong> Honor the Companions and hold fast to the Sunnah of the Rightly-Guided Caliphs (Jami‘ at-Tirmidhi 2676 &amp; virtues in Tirmidhi 3747).
    </p>
  </div>
);

export const SourcesView: React.FC = () => (
  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
    {SOURCES_LIST.map((s) => (
      <div key={s.name} className="card-surface p-5">
        <h3 className="text-sm font-semibold text-[var(--ink)]">{s.name}</h3>
        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">{s.role}</p>
        <a href={s.url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs font-semibold text-[var(--accent-sage-deep)] hover:underline">
          {s.url}
        </a>
      </div>
    ))}
  </div>
);

export const PrivacyView: React.FC = () => (
  <article className="card-surface space-y-4 p-6 text-sm leading-relaxed text-[var(--ink)]">
    <h2 className="text-xl font-bold">Privacy Policy — Al Hikmah App</h2>
    <p className="text-xs text-[var(--ink-muted)]">100% Privacy-First · Zero Ads · Zero Tracking · Children &amp; Family Safe</p>
    <p className="text-xs text-[var(--ink-muted)]">
      All personal reflections, tasbih counts, daily streaks, Khatam Juz progress, prayer settings, Hijri offsets, and Dua Vision Board designs are saved exclusively on your device inside <code>localStorage</code> under <code>alq_*</code> keys. We do not operate user accounts or collect personal telemetry.
    </p>
    <p className="text-xs text-[var(--ink-muted)]">
      Our Kids &amp; Family games run completely offline with zero chat, zero tracking, and zero ads. You may erase all locally saved data anytime from Profile → Clear All Local App Data.
    </p>
    <a href="./privacy-policy/index.html" target="_blank" rel="noreferrer" className="inline-block text-xs font-semibold text-[var(--accent-sage-deep)] hover:underline">
      Open standalone /privacy-policy/ page →
    </a>
  </article>
);
