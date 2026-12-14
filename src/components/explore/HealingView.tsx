import React, { useEffect, useState } from 'react';
import { ExternalLink, Instagram, MapPin, Pause, Phone, Play } from 'lucide-react';
import type { LangCode, VoiceGender } from '../../types';
import { RUQYAH_DUAS } from '../../data/duasAndAdhkar';
import { pickText } from '../../lib/i18n';
import { AudioBar } from '../AudioBar';

const BREATH_PHASES = [
  { label: 'Inhale gently', dhikr: 'SubhanAllah', seconds: 4, scale: 'scale-110' },
  { label: 'Hold softly', dhikr: 'Alhamdulillah', seconds: 4, scale: 'scale-110' },
  { label: 'Exhale slowly', dhikr: 'HasbunAllah', seconds: 6, scale: 'scale-90' },
] as const;

const PRACTICAL_STEPS = [
  {
    title: '1. 5-4-3-2-1 Sensory Grounding with Dhikr',
    detail: 'Name 5 things you see, 4 you can touch, 3 sounds you hear, 2 scents, and 1 gratitude you whisper to Allah.',
  },
  {
    title: '2. Tiny Sunnah Steps',
    detail: 'When the day feels overwhelming, choose one gentle act: cool Wudu, two short rak‘ats, drinking water seated, or stepping into morning sunlight.',
  },
  {
    title: '3. Cognitive Reframing with Tawakkul',
    detail: 'Write down the anxious thought, then pair it with truth: "This feeling is temporary; Allah does not burden me beyond my capacity (2:286)."',
  },
  {
    title: '4. Unburden Your Heart in Sujud',
    detail: 'Speak plainly to Allah in the language of your heart. You do not need eloquent words; even silent tears are heard.',
  },
];

const MOTIVATIONS = [
  'You are allowed to rest; even Prophet Muhammad ﷺ reminded us that our bodies and souls have rights over us.',
  'A slow healing day is still a day moving toward ease. "With hardship comes ease" (Qur’an 94:6).',
  'Allah loves consistency even in the smallest whispered SubhanAllah.',
];

interface HealingViewProps {
  lang: LangCode;
  voice: VoiceGender;
  onVoiceChange: (v: VoiceGender) => void;
  onToast: (msg: string) => void;
}

export const HealingView: React.FC<HealingViewProps> = ({ lang, voice, onVoiceChange, onToast }) => {
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secLeft, setSecLeft] = useState<number>(BREATH_PHASES[0].seconds);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecLeft((prev) => {
        if (prev <= 1) {
          const nextIdx = (phaseIdx + 1) % BREATH_PHASES.length;
          setPhaseIdx(nextIdx);
          return BREATH_PHASES[nextIdx].seconds;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, phaseIdx]);

  const phase = BREATH_PHASES[phaseIdx];

  return (
    <div className="space-y-5">
      {/* Interactive 4-4-6 Breathing Orb */}
      <section className="hero-surface p-6 text-center">
        <p className="text-xs font-semibold text-[var(--accent-sage-deep)]">4-4-6 Calming Breathing with Dhikr</p>
        <h2 className="mt-1 text-lg font-semibold text-[var(--ink)]">Slow down, soften your shoulders, breathe with remembrance</h2>

        <div className="my-7 flex justify-center">
          <div
            className={`flex h-44 w-44 flex-col items-center justify-center rounded-full border border-[var(--border-soft)] bg-white/85 shadow-md transition-transform duration-1000 ease-in-out ${
              running ? phase.scale : 'scale-100'
            }`}
          >
            <span className="text-xs font-semibold text-[var(--accent-sage-deep)]">{phase.label}</span>
            <span className="mt-1 text-lg font-bold text-[var(--ink)]">{phase.dhikr}</span>
            <span className="mt-1 text-2xl font-bold tabular-nums text-[var(--accent-gold-deep)]">{secLeft}s</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!running) {
              setPhaseIdx(0);
              setSecLeft(BREATH_PHASES[0].seconds);
            }
            setRunning((r) => !r);
          }}
          className="btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 text-xs font-semibold"
        >
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {running ? 'Pause Breathing' : 'Start 4-4-6 Breathing'}
        </button>
      </section>

      {/* Islamic Psychology & Gentle Understanding */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="card-surface p-5">
          <h3 className="text-base font-semibold text-[var(--ink)]">Islamic Psychology & Gentle Understanding</h3>
          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
            Experiencing anxiety or sadness is not a sign of weak iman. Even Prophet Ya‘qub (AS) wept from grief, and our beloved Prophet ﷺ felt sorrow in the Year of Grief. In Islamic tradition, emotional care walks hand in hand with faith, community, and seeking qualified professional support when needed.
          </p>
        </section>

        <section className="card-surface p-5">
          <h3 className="text-base font-semibold text-[var(--ink)]">Gentle Reminders for Heavy Days</h3>
          <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[var(--ink-muted)]">
            {MOTIVATIONS.map((m) => (
              <li key={m}>• {m}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* 4 Practical Steps */}
      <section className="card-surface p-5">
        <h3 className="text-base font-semibold text-[var(--ink)]">4 Practical Steps for Overcoming Anxiety & Heaviness</h3>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PRACTICAL_STEPS.map((s) => (
            <div key={s.title} className="card-soft p-4">
              <strong className="block text-xs text-[var(--ink)]">{s.title}</strong>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Prophetic Ruqyah & Relief Duas */}
      <section className="card-surface p-5">
        <h3 className="text-base font-semibold text-[var(--ink)]">4 Prophetic Ruqyah & Relief Duas</h3>
        <div className="mt-3 space-y-3">
          {RUQYAH_DUAS.map((dua) => (
            <div key={dua.id} className="card-soft p-4">
              <p className="text-xs font-semibold text-[var(--accent-sage-deep)]">{pickText(dua.title, lang)}</p>
              <p className="font-arabic mt-2 text-right text-xl leading-loose text-[var(--ink)]">{dua.arabic}</p>
              <p className="mt-1 text-xs italic text-[var(--ink-muted)]">{dua.transliteration}</p>
              <p className="mt-1 text-xs text-[var(--ink)]">{pickText(dua.meaning, lang)}</p>
              <p className="mt-1 text-[11px] text-[var(--ink-subtle)]">{dua.reference}</p>
              <AudioBar
                id={dua.id}
                arabicText={dua.arabic}
                ayahCode={dua.ayahCode}
                voice={voice}
                onVoiceChange={onVoiceChange}
                lang={lang}
                shareText={`${dua.arabic}\n\n"${dua.meaning.en}"\n— ${dua.reference}`}
                onToast={onToast}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Muslim Therapist Support Card */}
      <section className="card-surface p-5">
        <p className="text-xs font-medium text-[var(--accent-blush-deep)]">Professional Muslim Mental Health Support</p>
        <h3 className="mt-1 text-base font-semibold text-[var(--ink)]">Tahoor Shamim Gubitra</h3>
        <p className="text-xs text-[var(--ink-muted)]">@calmer.houseofpeace · Mumbai</p>
        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
          Seeking therapy alongside spiritual grounding is a wise and supported step. Reach out directly for compassionate counseling.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="https://wa.me/919000000000"
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold"
          >
            <Phone className="h-3.5 w-3.5" />
            Phone / WhatsApp
          </a>
          <a
            href="https://www.instagram.com/calmer.houseofpeace/"
            target="_blank"
            rel="noreferrer"
            className="btn-soft inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold"
          >
            <Instagram className="h-3.5 w-3.5" />
            Instagram
            <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="https://maps.google.com/?q=Mumbai"
            target="_blank"
            rel="noreferrer"
            className="btn-soft inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-semibold"
          >
            <MapPin className="h-3.5 w-3.5" />
            Clinic Directions
          </a>
        </div>
      </section>
    </div>
  );
};
