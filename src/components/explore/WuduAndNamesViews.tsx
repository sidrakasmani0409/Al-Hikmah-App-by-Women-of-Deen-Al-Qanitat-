import React, { useMemo, useState } from 'react';
import { Bell, Compass, Search } from 'lucide-react';
import type { AsrMadhab, LangCode, RouteView, VoiceGender } from '../../types';
import { calculateMumbaiPrayerTimes, getMumbaiQiblahBearing, getNextPrayerCountdown } from '../../lib/calendar';
import { RAKAAT_CHART, SALAH_STEPS, WUDU_STEPS } from '../../data/exploreData';
import { NAMES_FOUNDATION_VERSES, NAMES_OF_ALLAH } from '../../data/namesOfAllah';
import { AudioBar } from '../AudioBar';

interface WuduSalahViewProps {
  lang: LangCode;
  voice: VoiceGender;
  onVoiceChange: (v: VoiceGender) => void;
  asrMadhab: AsrMadhab;
  onAsrMadhabChange: (m: AsrMadhab) => void;
  onNavigate: (v: RouteView) => void;
  onToast: (msg: string) => void;
}

export const WuduSalahView: React.FC<WuduSalahViewProps> = ({
  lang,
  voice,
  onVoiceChange,
  asrMadhab,
  onAsrMadhabChange,
  onNavigate,
  onToast,
}) => {
  const [subTab, setSubTab] = useState<'wudu' | 'salah' | 'prayers' | 'tayammum'>('wudu');
  const prayers = useMemo(() => calculateMumbaiPrayerTimes(new Date(), asrMadhab), [asrMadhab]);
  const nextPrayer = useMemo(() => getNextPrayerCountdown(prayers), [prayers]);
  const qiblahDeg = useMemo(() => getMumbaiQiblahBearing(), []);

  return (
    <div className="space-y-5">
      {/* Offline Mumbai Prayer Times & Qiblah Compass */}
      <section className="hero-surface p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[var(--accent-sage-deep)]">100% Offline Mumbai Prayer Times (IST)</p>
            <h2 className="mt-0.5 text-lg font-bold text-[var(--ink)]">
              Next: {nextPrayer.name} at {nextPrayer.time} <span className="text-sm font-medium text-[var(--ink-muted)] tabular-nums">({nextPrayer.countdown})</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl border border-[var(--border-soft)] bg-white/80 p-0.5">
              <button
                type="button"
                onClick={() => onAsrMadhabChange('hanafi')}
                className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold ${asrMadhab === 'hanafi' ? 'bg-[var(--accent-sage-deep)] text-white' : 'text-[var(--ink-muted)]'}`}
              >
                Hanafi
              </button>
              <button
                type="button"
                onClick={() => onAsrMadhabChange('shafi')}
                className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold ${asrMadhab === 'shafi' ? 'bg-[var(--accent-sage-deep)] text-white' : 'text-[var(--ink-muted)]'}`}
              >
                Shafi‘i
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'tab', tab: 'profile' })}
              className="btn-soft inline-flex min-h-[36px] items-center gap-1 rounded-xl px-3 text-xs font-semibold"
            >
              <Bell className="h-3.5 w-3.5" /> Salah Alerts
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {prayers.map((p) => (
            <div key={p.name} className={`rounded-xl border p-2.5 text-center ${p.name === nextPrayer.name ? 'border-[var(--accent-sage-deep)] bg-[var(--bg-sage-soft)]' : 'border-[var(--border-hairline)] bg-white/85'}`}>
              <span className="block text-[11px] font-medium text-[var(--ink-muted)]">{p.name}</span>
              <span className="block text-xs font-bold tabular-nums text-[var(--ink)]">{p.formatted}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/85 px-4 py-3 border border-[var(--border-hairline)]">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[var(--accent-gold)] bg-[var(--bg-card-soft)]">
            <Compass
              className="h-6 w-6 text-[var(--accent-sage-deep)]"
              style={{ transform: `rotate(${qiblahDeg - 270}deg)` }}
            />
          </div>
          <div className="text-xs">
            <strong className="text-[var(--ink)]">Qiblah Direction from Mumbai: {qiblahDeg}° WNW</strong>
            <p className="text-[var(--ink-muted)]">Calculated offline using great-circle coordinates to the Ka‘bah.</p>
          </div>
        </div>
      </section>

      {/* 4 Interactive Sub-Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            { id: 'wudu', label: 'Wudu' },
            { id: 'salah', label: 'Salah' },
            { id: 'prayers', label: '5 Prayers & Istikhara' },
            { id: 'tayammum', label: 'Tayammum & Ghusl' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`min-h-[40px] rounded-xl px-4 text-xs font-semibold ${subTab === tab.id ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subTab === 'wudu' && (
        <section className="card-surface space-y-3 p-5">
          {WUDU_STEPS.map((s) => (
            <div key={s.step} className="card-soft p-3.5 text-xs">
              <strong className="text-[var(--ink)]">{s.step}. {s.title}</strong>
              <p className="mt-1 text-[var(--ink-muted)]">{s.detail}</p>
            </div>
          ))}
          <div className="rounded-2xl bg-[var(--bg-blush)]/55 p-4 text-xs text-[var(--ink)]">
            <strong>Things That Break Wudu:</strong> Natural discharges, deep sleep lying down, loss of consciousness, or heavy bleeding (per madhab).
          </div>
          <div className="card-soft p-4">
            <p className="text-xs font-semibold text-[var(--accent-sage-deep)]">Post-Wudu Dua (Sahih Muslim 234)</p>
            <p className="font-arabic mt-2 text-right text-xl text-[var(--ink)]">أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ</p>
            <AudioBar id="post-wudu-dua" arabicText="أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ" voice={voice} onVoiceChange={onVoiceChange} lang={lang} onToast={onToast} />
          </div>
        </section>
      )}

      {subTab === 'salah' && (
        <section className="card-surface space-y-3 p-5">
          <p className="text-xs text-[var(--ink-muted)]"><strong>Prerequisites:</strong> Purity of body/clothes/place, Wudu, covering Awrah, facing Qiblah, prayer time entered, sincere Niyyah.</p>
          {SALAH_STEPS.map((s) => (
            <div key={s.step} className="card-soft p-4">
              <strong className="text-xs text-[var(--ink)]">{s.step}. {s.title}</strong>
              <p className="font-arabic mt-2 text-right text-xl text-[var(--ink)]">{s.arabic}</p>
              <p className="mt-1 text-xs italic text-[var(--ink-muted)]">{s.translit}</p>
              <p className="mt-1 text-xs text-[var(--ink)]">{s.meaning}</p>
              <AudioBar id={`salah-step-${s.step}`} arabicText={s.arabic} voice={voice} onVoiceChange={onVoiceChange} lang={lang} onToast={onToast} />
            </div>
          ))}
        </section>
      )}

      {subTab === 'prayers' && (
        <section className="card-surface space-y-4 p-5">
          <h3 className="text-sm font-semibold text-[var(--ink)]">Daily Raka‘at Chart</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs tabular-nums">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-[var(--ink-muted)]">
                  <th className="py-2 pr-3">Prayer</th>
                  <th className="py-2 pr-3">Sunnah Before</th>
                  <th className="py-2 pr-3">Fard</th>
                  <th className="py-2 pr-3">Sunnah After</th>
                  <th className="py-2">Witr</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {RAKAAT_CHART.map((r) => (
                  <tr key={r.prayer}>
                    <td className="py-2.5 pr-3 font-semibold text-[var(--ink)]">{r.prayer}</td>
                    <td className="py-2.5 pr-3">{r.sunnahBefore}</td>
                    <td className="py-2.5 pr-3 font-semibold text-[var(--accent-sage-deep)]">{r.fard}</td>
                    <td className="py-2.5 pr-3">{r.sunnahAfter}</td>
                    <td className="py-2.5">{r.witr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card-soft p-4">
            <h4 className="text-xs font-semibold text-[var(--accent-sage-deep)]">Salah & Dua al-Istikhara (Sahih al-Bukhari 1166)</h4>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">Pray two voluntary rak‘ats, praise Allah, send Durood upon the Prophet ﷺ, and recite:</p>
            <p className="font-arabic mt-2 text-right text-lg text-[var(--ink)]">اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ</p>
            <AudioBar id="istikhara-dua" arabicText="اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ" voice={voice} onVoiceChange={onVoiceChange} lang={lang} onToast={onToast} />
          </div>
        </section>
      )}

      {subTab === 'tayammum' && (
        <section className="card-surface grid grid-cols-1 gap-4 p-5 md:grid-cols-2">
          <div className="card-soft p-4 text-xs">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Tayammum (Dry Ablution)</h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-[var(--ink-muted)]">
              <li>Make intention for purification when water is absent or harmful.</li>
              <li>Say Bismillah and gently strike clean earth, sand, or stone with both palms.</li>
              <li>Blow off excess dust and wipe the entire face once.</li>
              <li>Strike again (per Hanafi) and wipe right arm to elbow, then left arm to elbow.</li>
            </ol>
          </div>
          <div className="card-soft p-4 text-xs">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Ghusl (Obligatory Bath)</h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-[var(--ink-muted)]">
              <li>Make intention (Niyyah) for purification and say Bismillah.</li>
              <li>Wash hands and private parts cleanly.</li>
              <li>Perform a complete Wudu.</li>
              <li>Rinse mouth and nose thoroughly, then pour water over the head and entire body so no dry spot remains.</li>
            </ol>
          </div>
        </section>
      )}
    </div>
  );
};

interface NamesViewProps {
  lang: LangCode;
  voice: VoiceGender;
  onVoiceChange: (v: VoiceGender) => void;
  onToast: (msg: string) => void;
}

export const NamesView: React.FC<NamesViewProps> = ({ lang, voice, onVoiceChange, onToast }) => {
  const [verseFilter, setVerseFilter] = useState<'all' | string>('all');
  const [query, setQuery] = useState('');

  const filteredVerses =
    verseFilter === 'all' ? NAMES_FOUNDATION_VERSES : NAMES_FOUNDATION_VERSES.filter((v) => v.id === verseFilter);

  const filteredNames = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NAMES_OF_ALLAH;
    return NAMES_OF_ALLAH.filter(
      (n) =>
        String(n.num).includes(q) ||
        n.arabic.includes(q) ||
        n.transliteration.toLowerCase().includes(q) ||
        n.en.toLowerCase().includes(q) ||
        n.ro.toLowerCase().includes(q) ||
        n.duaEn.toLowerCase().includes(q) ||
        n.duaRo.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-5">
      {/* Qur'anic Foundation Box */}
      <section className="hero-surface p-5">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setVerseFilter('all')}
            className={`min-h-[34px] rounded-xl px-3 text-xs font-semibold ${verseFilter === 'all' ? 'bg-[var(--accent-sage-deep)] text-white' : 'bg-white/80 text-[var(--ink)]'}`}
          >
            All (4)
          </button>
          {NAMES_FOUNDATION_VERSES.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setVerseFilter(v.id)}
              className={`min-h-[34px] rounded-xl px-3 text-xs font-semibold ${verseFilter === v.id ? 'bg-[var(--accent-sage-deep)] text-white' : 'bg-white/80 text-[var(--ink)]'}`}
            >
              {v.id}
            </button>
          ))}
        </div>

        <div className="mt-3 space-y-2.5">
          {filteredVerses.map((v) => (
            <div key={v.id} className="rounded-2xl bg-white/90 p-3.5 border border-[var(--border-hairline)]">
              <p className="text-[11px] font-semibold text-[var(--accent-gold-deep)]">{v.surah} · {v.ref}</p>
              <p className="font-arabic mt-1 text-right text-lg text-[var(--ink)]">{v.arabic}</p>
              <p className="mt-1 text-xs text-[var(--ink)]">{v.en}</p>
              <AudioBar id={`name-verse-${v.id}`} arabicText={v.arabic} ayahCode={v.ayahCode} voice={voice} onVoiceChange={onVoiceChange} lang={lang} shareText={`${v.arabic}\n"${v.en}" — ${v.ref}`} onToast={onToast} />
            </div>
          ))}
        </div>

        <p className="mt-3 rounded-xl bg-white/75 p-3 text-xs text-[var(--ink-muted)]">
          <strong>Sahih al-Bukhari 2736 / 7392:</strong> Allah has ninety-nine Names; whoever learns, understands, reflects upon, and calls upon Him by them will enter Paradise.
        </p>
      </section>

      {/* Live Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-subtle)]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by number (01–99), Arabic, transliteration, meaning, or Dua..."
          className="min-h-[46px] w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-card)] pl-10 pr-4 text-xs text-[var(--ink)] shadow-xs"
        />
      </div>

      {/* 99 Name Cards */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filteredNames.map((n) => (
          <article key={n.num} className="card-surface p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-bold tabular-nums text-[var(--accent-gold-deep)]">
                  {String(n.num).padStart(2, '0')}
                </span>
                <p className="font-arabic text-2xl text-[var(--ink)]">{n.arabic}</p>
              </div>
              <h3 className="mt-1 text-sm font-semibold text-[var(--ink)]">{n.transliteration}</h3>
              <p className="text-xs text-[var(--accent-sage-deep)]">{n.en} · {n.ro}</p>
              <p className="mt-2 text-[11px] leading-relaxed text-[var(--ink-muted)]">{n.reflection}</p>
            </div>

            <div className="card-soft mt-3 p-3 text-[11px]">
              <strong className="block text-[var(--ink)]">Dua by this Name</strong>
              <p className="mt-1 text-[var(--ink-muted)]">{n.duaEn}</p>
              <p className="mt-1 italic text-[var(--ink-subtle)]">{n.duaRo}</p>
              <AudioBar
                id={`asma-name-${n.num}`}
                arabicText={n.arabic}
                voice={voice}
                onVoiceChange={onVoiceChange}
                lang={lang}
                shareText={`${n.num}. ${n.arabic} (${n.transliteration} — ${n.en})\n\nDua: ${n.duaEn}`}
                onToast={onToast}
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
