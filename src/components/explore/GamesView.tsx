import React, { useMemo, useState } from 'react';
import { Flame, RotateCcw } from 'lucide-react';
import { readStorage, STORAGE_KEYS, writeStorage } from '../../lib/storage';

type GameMode = 'kids' | 'adults';
type GameId =
  | 'cities'
  | 'citymatch'
  | 'cityscramble'
  | 'cityquiz'
  | 'asma'
  | 'sahabah'
  | 'memory'
  | 'quiz'
  | 'scramble'
  | 'truefalse'
  | 'riddle'
  | 'dhikr'
  | 'timeline'
  | 'titles'
  | 'pillars'
  | 'animals';

const SACRED_CITIES = [
  { id: 'makkah', name: 'Makkah', landmark: 'Masjid al-Haram & Ka‘bah', fact: 'The Qiblah of all Muslims and birthplace of the Prophet ﷺ.' },
  { id: 'madinah', name: 'Madinah', landmark: 'Al-Masjid an-Nabawi', fact: 'City of the Prophet ﷺ, resting place and sanctuary of peace.' },
  { id: 'alaqsa', name: 'Al-Aqsa', landmark: 'Dome of the Rock & Al-Quds', fact: 'The first Qiblah and site of Al-Isra wal-Mi‘raj.' },
  { id: 'baghdad', name: 'Baghdad', landmark: 'House of Wisdom (Bayt al-Hikmah)', fact: 'Historic center of Islamic scholarship, science, and poetry.' },
  { id: 'karbala', name: 'Karbala', landmark: 'Historic Plains of Sacrifice', fact: 'Remembered for the steadfastness and sacrifice of Imam Husayn (RA).' },
];

const GAME_CATALOG: Array<{ id: GameId; label: string; scope: 'both' | 'kids' | 'adults' }> = [
  { id: 'cities', label: 'Sacred Cities', scope: 'both' },
  { id: 'citymatch', label: 'City Match', scope: 'both' },
  { id: 'cityscramble', label: 'City Scramble', scope: 'both' },
  { id: 'cityquiz', label: 'Cities Quiz', scope: 'both' },
  { id: 'asma', label: 'Asma ul Husna', scope: 'both' },
  { id: 'sahabah', label: 'Sahabah & Sahabiyat', scope: 'both' },
  { id: 'memory', label: 'Match the Legacy', scope: 'both' },
  { id: 'quiz', label: 'Trivia Quiz', scope: 'both' },
  { id: 'scramble', label: 'Word Scramble', scope: 'both' },
  { id: 'truefalse', label: 'True / False', scope: 'both' },
  { id: 'riddle', label: 'Deen Riddles', scope: 'both' },
  { id: 'dhikr', label: 'Dhikr Sprint', scope: 'both' },
  { id: 'timeline', label: 'Seerah Timeline', scope: 'adults' },
  { id: 'titles', label: 'Name the Title', scope: 'adults' },
  { id: 'pillars', label: 'Pillar Builder', scope: 'kids' },
  { id: 'animals', label: 'Animals of Qur’an', scope: 'kids' },
];

const SUNNAH_WORDS = [
  { word: 'SALAM', hint: 'Peaceful greeting taught by the Prophet ﷺ' },
  { word: 'WUDU', hint: 'Purification before prayer' },
  { word: 'MISWAK', hint: 'Natural tooth-cleaning stick from Sunnah' },
  { word: 'DUA', hint: 'Calling upon Allah with your heart' },
  { word: 'SADAQAH', hint: 'Voluntary charity or even a gentle smile' },
];

const TF_ITEMS = [
  { stmt: 'Ayat al-Kursi is verse 255 of Surah Al-Baqarah.', ans: true, exp: 'Yes — Qur’an 2:255.' },
  { stmt: 'There are 4 daily obligatory (Fard) prayers.', ans: false, exp: 'There are 5 daily obligatory prayers.' },
  { stmt: 'A smile in the face of another is considered Sadaqah.', ans: true, exp: 'Tirmidhi 1956.' },
  { stmt: 'Surah Al-Ikhlas equals half of the Qur’an in reward.', ans: false, exp: 'It equals one-third of the Qur’an.' },
  { stmt: 'Khadijah (RA) was the first person to accept Islam.', ans: true, exp: 'Yes, Mother of the Believers.' },
];

const RIDDLES = [
  { q: 'I open every unit of Salah and am called Mother of the Book. Who am I?', opts: ['Al-Fatihah', 'Al-Asr', 'Al-Falaq'], ans: 'Al-Fatihah' },
  { q: 'I have no legs yet I carry hearts to Allah every night when you whisper me.', opts: ['Dua', 'Wudu', 'Zakat'], ans: 'Dua' },
  { q: 'I am a night better than a thousand months.', opts: ['Laylatul Qadr', 'Day of Arafah', 'Eid'], ans: 'Laylatul Qadr' },
];

const TITLES = [
  { title: 'Dhun-Nurayn (Possessor of Two Lights)', ans: 'Uthman ibn Affan (RA)', opts: ['Uthman ibn Affan (RA)', 'Abu Bakr (RA)', 'Ali (RA)'] },
  { title: 'Al-Faruq (Distinguisher of Truth)', ans: 'Umar ibn al-Khattab (RA)', opts: ['Umar ibn al-Khattab (RA)', 'Khalid ibn Walid (RA)', 'Zayd (RA)'] },
  { title: 'As-Siddiq (The Truthful)', ans: 'Abu Bakr (RA)', opts: ['Abu Bakr (RA)', 'Uthman (RA)', 'Abu Ubaydah (RA)'] },
  { title: 'Abu Turab (Father of Dust)', ans: 'Ali ibn Abi Talib (RA)', opts: ['Ali ibn Abi Talib (RA)', 'Bilal (RA)', 'Salman (RA)'] },
  { title: 'Saifullah (Sword of Allah)', ans: 'Khalid ibn al-Walid (RA)', opts: ['Khalid ibn al-Walid (RA)', 'Umar (RA)', 'Hamzah (RA)'] },
  { title: 'Amin al-Ummah (Trustworthy of the Ummah)', ans: 'Abu Ubaydah ibn al-Jarrah (RA)', opts: ['Abu Ubaydah ibn al-Jarrah (RA)', 'Uthman (RA)', 'Mu‘adh (RA)'] },
];

const PILLARS = ['Shahadah', 'Salah', 'Zakat', 'Sawm', 'Hajj'];

const ANIMALS = [
  { q: 'Which Surah is named after the Ant?', opts: ['An-Naml', 'An-Nahl', 'Al-Fil'], ans: 'An-Naml' },
  { q: 'Which Surah is named after the Bee?', opts: ['An-Nahl', 'Al-Ankabut', 'Al-Baqarah'], ans: 'An-Nahl' },
  { q: 'Which creature sheltered Prophet Yunus (AS) at sea?', opts: ['A great whale/fish', 'An elephant', 'A camel'], ans: 'A great whale/fish' },
  { q: 'Which Surah is named after the Spider?', opts: ['Al-Ankabut', 'Al-Fil', 'An-Naml'], ans: 'Al-Ankabut' },
];

const SEERAH_ORDER = [
  'Birth in Year of the Elephant',
  'Marriage to Khadijah (RA)',
  'First Revelation in Hira',
  'Public Call in Makkah',
  'Migration to Abyssinia',
  'Year of Sorrow',
  'Al-Isra wal-Mi‘raj',
  'Hijrah to Madinah',
  'Treaty of Hudaybiyyah',
  'Peaceful Conquest of Makkah',
];

const ASMA_QUIZ = [
  { name: 'Al-Wadud', meaning: 'The Most Loving', opts: ['The Most Loving', 'The First', 'The Reckoner'] },
  { name: 'As-Salam', meaning: 'The Source of Peace', opts: ['The Source of Peace', 'The Watchful', 'The Opener'] },
  { name: 'Al-Jabbar', meaning: 'The Mender of Broken Hearts', opts: ['The Mender of Broken Hearts', 'The Last', 'The Subtle'] },
  { name: 'Al-Lateef', meaning: 'The Subtle and Gentle', opts: ['The Subtle and Gentle', 'The Supreme', 'The Sovereign'] },
];

const SAHABAH_QUIZ = [
  { q: 'Who was known as the Scholar of the Ummah among the Mothers of the Believers?', opts: ['Aishah (RA)', 'Sawdah (RA)', 'Hafsah (RA)'], ans: 'Aishah (RA)' },
  { q: 'Who was nicknamed Umm al-Masakin (Mother of the Poor)?', opts: ['Zaynab bint Khuzaymah (RA)', 'Safiyyah (RA)', 'Maymunah (RA)'], ans: 'Zaynab bint Khuzaymah (RA)' },
  { q: 'Who gave the blessed first call to prayer (Adhan)?', opts: ['Bilal ibn Rabah (RA)', 'Abu Hurayrah (RA)', 'Zayd (RA)'], ans: 'Bilal ibn Rabah (RA)' },
];

const MEMORY_BASE = ['Sabr', 'Shukr', 'Tawakkul', 'Salah', 'Dua', 'Sadaqah', 'Hikmah', 'Rahmah'];

interface GamesViewProps {
  onRecordGame: () => void;
  onToast: (msg: string) => void;
}

export const GamesView: React.FC<GamesViewProps> = ({ onRecordGame, onToast }) => {
  const [mode, setMode] = useState<GameMode>('kids');
  const [activeGame, setActiveGame] = useState<GameId>('cities');
  const [gamesStreak, setGamesStreak] = useState<number>(() => readStorage(STORAGE_KEYS.gamesStreak, 1));
  const [score, setScore] = useState(0);

  // Interactive states
  const [cityMatchPick, setCityMatchPick] = useState<string>('');
  const [scrambleInput, setScrambleInput] = useState('');
  const [scrambleIdx, setScrambleIdx] = useState(0);
  const [cityScrambleIdx, setCityScrambleIdx] = useState(0);
  const [cityScrambleInput, setCityScrambleInput] = useState('');
  const [quizIdx, setQuizIdx] = useState(0);
  const [tfIdx, setTfIdx] = useState(0);
  const [tfFeedback, setTfFeedback] = useState<string | null>(null);
  const [riddleIdx, setRiddleIdx] = useState(0);
  const [dhikrCount, setDhikrCount] = useState(0);
  const [asmaMode, setAsmaMode] = useState<'quiz' | 'match'>('quiz');
  const [asmaIdx, setAsmaIdx] = useState(0);
  const [sahabahMode, setSahabahMode] = useState<'trivia' | 'match'>('trivia');
  const [sahabahIdx, setSahabahIdx] = useState(0);
  const [titleIdx, setTitleIdx] = useState(0);
  const [animalIdx, setAnimalIdx] = useState(0);
  const [pillarPicked, setPillarPicked] = useState<string[]>([]);
  const [timelinePicked, setTimelinePicked] = useState<string[]>([]);

  // Memory board
  const pairCount = mode === 'kids' ? 6 : 8;
  const memoryDeck = useMemo(() => {
    const items = MEMORY_BASE.slice(0, pairCount);
    return [...items, ...items]
      .map((label, i) => ({ id: i, label, sort: (i * 37) % 19 }))
      .sort((a, b) => a.sort - b.sort);
  }, [pairCount]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);

  const awardPoint = (msg = 'MashaAllah! Correct.') => {
    setScore((s) => s + 1);
    onRecordGame();
    const nextStreak = Math.max(gamesStreak, 1);
    setGamesStreak(nextStreak);
    writeStorage(STORAGE_KEYS.gamesStreak, nextStreak);
    onToast(msg);
  };

  const visibleGames = GAME_CATALOG.filter((g) => g.scope === 'both' || g.scope === mode);

  const handleMemoryFlip = (idx: number, label: string) => {
    if (flipped.includes(idx) || matched.includes(label) || flipped.length >= 2) return;
    const next = [...flipped, idx];
    setFlipped(next);
    if (next.length === 2) {
      const firstLabel = memoryDeck[next[0]].label;
      if (firstLabel === label) {
        setMatched((m) => [...m, label]);
        awardPoint(`Matched ${label}!`);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  const scrambledWord = (w: string) => w.split('').reverse().join('');

  return (
    <div className="space-y-4">
      {/* Daily Games Streak & Mode Selector */}
      <section className="hero-surface p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Flame className="h-5 w-5 text-[var(--accent-gold-deep)]" />
          <div>
            <p className="text-xs font-semibold text-[var(--ink)]">Daily Games Streak: <span className="tabular-nums">{gamesStreak}</span> · Score: <span className="tabular-nums">{score}</span></p>
            <p className="text-[11px] text-[var(--ink-muted)]">16 offline family-friendly Islamic games</p>
          </div>
        </div>
        <div className="inline-flex rounded-xl border border-[var(--border-soft)] bg-white/80 p-1">
          <button
            type="button"
            onClick={() => setMode('kids')}
            className={`min-h-[36px] rounded-lg px-3.5 text-xs font-semibold ${mode === 'kids' ? 'bg-[var(--accent-sage-deep)] text-white' : 'text-[var(--ink-muted)]'}`}
          >
            Kids
          </button>
          <button
            type="button"
            onClick={() => setMode('adults')}
            className={`min-h-[36px] rounded-lg px-3.5 text-xs font-semibold ${mode === 'adults' ? 'bg-[var(--accent-sage-deep)] text-white' : 'text-[var(--ink-muted)]'}`}
          >
            Adults / Family
          </button>
        </div>
      </section>

      {/* Horizontal / Wrapped Game Selector */}
      <div className="flex flex-wrap gap-1.5">
        {visibleGames.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActiveGame(g.id)}
            className={`min-h-[38px] rounded-xl px-3 text-xs font-semibold transition whitespace-nowrap ${
              activeGame === g.id
                ? 'bg-[var(--accent-sage-deep)] text-white'
                : 'bg-[var(--bg-card)] text-[var(--ink)] border border-[var(--border-soft)] hover:bg-[var(--bg-lavender)]'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Active Game Panel */}
      <section className="card-surface p-5">
        {activeGame === 'cities' && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SACRED_CITIES.map((c) => (
              <div key={c.id} className="card-soft p-4">
                <h3 className="text-sm font-semibold text-[var(--ink)]">{c.name}</h3>
                <p className="text-xs font-medium text-[var(--accent-sage-deep)]">{c.landmark}</p>
                <p className="mt-1.5 text-xs text-[var(--ink-muted)]">{c.fact}</p>
              </div>
            ))}
          </div>
        )}

        {activeGame === 'citymatch' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Match the Landmark to its Sacred City</h3>
            <div className="flex flex-wrap gap-2">
              {SACRED_CITIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCityMatchPick(c.id)}
                  className={`min-h-[40px] rounded-xl px-3.5 text-xs font-semibold ${
                    cityMatchPick === c.id ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'
                  }`}
                >
                  {c.landmark}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {SACRED_CITIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    if (cityMatchPick === c.id) {
                      awardPoint(`${c.name} matched!`);
                      setCityMatchPick('');
                    } else {
                      onToast('Try pairing the matching city and landmark.');
                    }
                  }}
                  className="btn-soft min-h-[40px] rounded-xl px-4 text-xs font-semibold"
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeGame === 'cityscramble' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Unscramble the Sacred City</h3>
            <p className="text-2xl font-bold tracking-widest text-[var(--accent-sage-deep)]">
              {scrambledWord(SACRED_CITIES[cityScrambleIdx].name).toUpperCase()}
            </p>
            <p className="text-xs text-[var(--ink-muted)]">Clue: {SACRED_CITIES[cityScrambleIdx].landmark}</p>
            <div className="flex gap-2">
              <input
                value={cityScrambleInput}
                onChange={(e) => setCityScrambleInput(e.target.value)}
                placeholder="Type city name..."
                className="flex-1 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] px-3 py-2 text-xs text-[var(--ink)]"
              />
              <button
                type="button"
                onClick={() => {
                  if (cityScrambleInput.trim().toLowerCase() === SACRED_CITIES[cityScrambleIdx].name.toLowerCase()) {
                    awardPoint('Correct city!');
                    setCityScrambleIdx((i) => (i + 1) % SACRED_CITIES.length);
                    setCityScrambleInput('');
                  } else {
                    onToast('Not quite — check the clue and try again.');
                  }
                }}
                className="btn-primary rounded-xl px-4 text-xs font-semibold"
              >
                Check
              </button>
            </div>
          </div>
        )}

        {activeGame === 'cityquiz' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Which city is home to {SACRED_CITIES[quizIdx % SACRED_CITIES.length].landmark}?</h3>
            <div className="flex flex-wrap gap-2">
              {SACRED_CITIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    if (c.id === SACRED_CITIES[quizIdx % SACRED_CITIES.length].id) {
                      awardPoint();
                      setQuizIdx((i) => i + 1);
                    } else onToast('Try again!');
                  }}
                  className="btn-soft min-h-[40px] rounded-xl px-4 text-xs font-semibold"
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeGame === 'asma' && (
          <div className="space-y-3">
            <div className="flex gap-2">
              <button type="button" onClick={() => setAsmaMode('quiz')} className={`min-h-[36px] rounded-xl px-3 text-xs font-semibold ${asmaMode === 'quiz' ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}>Meaning Quiz</button>
              <button type="button" onClick={() => setAsmaMode('match')} className={`min-h-[36px] rounded-xl px-3 text-xs font-semibold ${asmaMode === 'match' ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}>Match the Names</button>
            </div>
            {asmaMode === 'quiz' ? (
              <div>
                <p className="text-sm font-semibold text-[var(--ink)]">What is the meaning of {ASMA_QUIZ[asmaIdx % ASMA_QUIZ.length].name}?</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ASMA_QUIZ[asmaIdx % ASMA_QUIZ.length].opts.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        if (opt === ASMA_QUIZ[asmaIdx % ASMA_QUIZ.length].meaning) {
                          awardPoint();
                          setAsmaIdx((i) => i + 1);
                        } else onToast('Try another meaning.');
                      }}
                      className="btn-soft min-h-[40px] rounded-xl px-4 text-xs font-semibold"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ASMA_QUIZ.map((a) => (
                  <div key={a.name} className="card-soft p-3 text-xs">
                    <strong className="text-[var(--ink)]">{a.name}</strong> — {a.meaning}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeGame === 'sahabah' && (
          <div className="space-y-3">
            <div className="flex gap-2">
              <button type="button" onClick={() => setSahabahMode('trivia')} className={`min-h-[36px] rounded-xl px-3 text-xs font-semibold ${sahabahMode === 'trivia' ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}>Companions Trivia</button>
              <button type="button" onClick={() => setSahabahMode('match')} className={`min-h-[36px] rounded-xl px-3 text-xs font-semibold ${sahabahMode === 'match' ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}>Virtue Cards</button>
            </div>
            {sahabahMode === 'trivia' ? (
              <div>
                <p className="text-sm font-semibold text-[var(--ink)]">{SAHABAH_QUIZ[sahabahIdx % SAHABAH_QUIZ.length].q}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SAHABAH_QUIZ[sahabahIdx % SAHABAH_QUIZ.length].opts.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        if (opt === SAHABAH_QUIZ[sahabahIdx % SAHABAH_QUIZ.length].ans) {
                          awardPoint();
                          setSahabahIdx((i) => i + 1);
                        } else onToast('Try again!');
                      }}
                      className="btn-soft min-h-[40px] rounded-xl px-4 text-xs font-semibold"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs">
                <div className="card-soft p-3"><strong>Aishah (RA)</strong><p className="text-[var(--ink-muted)]">Hadith scholar & teacher</p></div>
                <div className="card-soft p-3"><strong>Khadijah (RA)</strong><p className="text-[var(--ink-muted)]">First believer & comforter</p></div>
                <div className="card-soft p-3"><strong>Bilal (RA)</strong><p className="text-[var(--ink-muted)]">First Mu’adhdhin of Islam</p></div>
              </div>
            )}
          </div>
        )}

        {activeGame === 'memory' && (
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[var(--ink)]">Match the Legacy ({matched.length}/{pairCount} pairs)</h3>
              <button type="button" onClick={() => { setMatched([]); setFlipped([]); }} className="btn-soft inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs">
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {memoryDeck.map((card, i) => {
                const open = flipped.includes(i) || matched.includes(card.label);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleMemoryFlip(i, card.label)}
                    className={`min-h-[60px] rounded-xl border text-xs font-semibold transition ${
                      open
                        ? 'border-[var(--accent-sage-deep)] bg-[var(--bg-sage-soft)] text-[var(--ink)]'
                        : 'border-[var(--border-soft)] bg-[var(--bg-lavender)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {open ? card.label : '✦'}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeGame === 'quiz' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">
              {mode === 'kids' ? 'Kids Trivia: Which month do Muslims fast during?' : 'Adults Trivia: Which Surah is called the Heart of the Qur’an in classic reflections?'}
            </h3>
            <div className="flex flex-wrap gap-2">
              {(mode === 'kids' ? ['Ramadan', 'Safar', 'Rajab'] : ['Ya-Sin', 'Al-Kawthar', 'Al-Masad']).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (opt === 'Ramadan' || opt === 'Ya-Sin') awardPoint();
                    else onToast('Try another choice.');
                  }}
                  className="btn-soft min-h-[40px] rounded-xl px-4 text-xs font-semibold"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeGame === 'scramble' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Word Scramble (Sunnah Words)</h3>
            <p className="text-2xl font-bold tracking-widest text-[var(--accent-sage-deep)]">
              {scrambledWord(SUNNAH_WORDS[scrambleIdx].word)}
            </p>
            <p className="text-xs text-[var(--ink-muted)]">Hint: {SUNNAH_WORDS[scrambleIdx].hint}</p>
            <div className="flex gap-2">
              <input
                value={scrambleInput}
                onChange={(e) => setScrambleInput(e.target.value)}
                placeholder="Type your guess..."
                className="flex-1 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] px-3 py-2 text-xs text-[var(--ink)]"
              />
              <button
                type="button"
                onClick={() => {
                  if (scrambleInput.trim().toUpperCase() === SUNNAH_WORDS[scrambleIdx].word) {
                    awardPoint();
                    setScrambleIdx((i) => (i + 1) % SUNNAH_WORDS.length);
                    setScrambleInput('');
                  } else onToast('Try again!');
                }}
                className="btn-primary rounded-xl px-4 text-xs font-semibold"
              >
                Check
              </button>
            </div>
          </div>
        )}

        {activeGame === 'truefalse' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">{TF_ITEMS[tfIdx % TF_ITEMS.length].stmt}</h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const item = TF_ITEMS[tfIdx % TF_ITEMS.length];
                  if (item.ans === true) awardPoint(item.exp);
                  setTfFeedback(item.exp);
                  setTfIdx((i) => i + 1);
                }}
                className="btn-primary min-h-[40px] rounded-xl px-5 text-xs font-semibold"
              >
                True
              </button>
              <button
                type="button"
                onClick={() => {
                  const item = TF_ITEMS[tfIdx % TF_ITEMS.length];
                  if (item.ans === false) awardPoint(item.exp);
                  setTfFeedback(item.exp);
                  setTfIdx((i) => i + 1);
                }}
                className="btn-soft min-h-[40px] rounded-xl px-5 text-xs font-semibold"
              >
                False
              </button>
            </div>
            {tfFeedback && <p className="text-xs text-[var(--accent-sage-deep)]">{tfFeedback}</p>}
          </div>
        )}

        {activeGame === 'riddle' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">{RIDDLES[riddleIdx % RIDDLES.length].q}</h3>
            <div className="flex flex-wrap gap-2">
              {RIDDLES[riddleIdx % RIDDLES.length].opts.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (opt === RIDDLES[riddleIdx % RIDDLES.length].ans) {
                      awardPoint();
                      setRiddleIdx((i) => i + 1);
                    } else onToast('Try another answer.');
                  }}
                  className="btn-soft min-h-[40px] rounded-xl px-4 text-xs font-semibold"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeGame === 'dhikr' && (
          <div className="text-center space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Dhikr Sprint — Mindful Tapping</h3>
            <button
              type="button"
              onClick={() => {
                const next = dhikrCount + 1;
                setDhikrCount(next);
                onRecordGame();
                if (next === 10) onToast('MashaAllah! 10 calm remembrances.');
                if (next === 33) onToast('SubhanAllah! 33× complete.');
              }}
              className="mx-auto flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[var(--accent-sage-deep)] text-white shadow-md active:scale-95"
            >
              <span className="text-2xl font-bold tabular-nums">{dhikrCount}</span>
              <span className="text-[11px]">Tap</span>
            </button>
            <button type="button" onClick={() => setDhikrCount(0)} className="btn-soft rounded-xl px-4 py-1.5 text-xs">Reset</button>
          </div>
        )}

        {activeGame === 'timeline' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Seerah Timeline ({timelinePicked.length}/10 ordered)</h3>
            <p className="text-xs text-[var(--ink-muted)]">Tap milestones in chronological order:</p>
            <div className="flex flex-wrap gap-2">
              {[...SEERAH_ORDER].sort().map((item) => {
                const done = timelinePicked.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    disabled={done}
                    onClick={() => {
                      const expected = SEERAH_ORDER[timelinePicked.length];
                      if (item === expected) {
                        setTimelinePicked((p) => [...p, item]);
                        awardPoint(`Placed #${timelinePicked.length + 1}`);
                      } else {
                        onToast(`Hint: next event starts with "${expected.split(' ')[0]}"`);
                      }
                    }}
                    className={`min-h-[38px] rounded-xl px-3 text-xs font-medium ${done ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}
                  >
                    {done ? `✓ ${item}` : item}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeGame === 'titles' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Who holds the title: {TITLES[titleIdx % TITLES.length].title}?</h3>
            <div className="flex flex-wrap gap-2">
              {TITLES[titleIdx % TITLES.length].opts.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (opt === TITLES[titleIdx % TITLES.length].ans) {
                      awardPoint();
                      setTitleIdx((i) => i + 1);
                    } else onToast('Try another companion.');
                  }}
                  className="btn-soft min-h-[40px] rounded-xl px-4 text-xs font-semibold"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeGame === 'pillars' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">Pillar Builder — Arrange the 5 Pillars in Order</h3>
            <div className="flex flex-wrap gap-2">
              {['Hajj', 'Salah', 'Shahadah', 'Sawm', 'Zakat'].map((p) => {
                const done = pillarPicked.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    disabled={done}
                    onClick={() => {
                      const expected = PILLARS[pillarPicked.length];
                      if (p === expected) {
                        setPillarPicked((arr) => [...arr, p]);
                        awardPoint(`${p} placed!`);
                      } else onToast(`Next pillar is ${expected}`);
                    }}
                    className={`min-h-[40px] rounded-xl px-4 text-xs font-semibold ${done ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}
                  >
                    {done ? `${pillarPicked.indexOf(p) + 1}. ${p}` : p}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeGame === 'animals' && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--ink)]">{ANIMALS[animalIdx % ANIMALS.length].q}</h3>
            <div className="flex flex-wrap gap-2">
              {ANIMALS[animalIdx % ANIMALS.length].opts.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (opt === ANIMALS[animalIdx % ANIMALS.length].ans) {
                      awardPoint();
                      setAnimalIdx((i) => i + 1);
                    } else onToast('Try again!');
                  }}
                  className="btn-soft min-h-[40px] rounded-xl px-4 text-xs font-semibold"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
