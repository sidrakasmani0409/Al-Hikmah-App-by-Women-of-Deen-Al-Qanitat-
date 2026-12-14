import React from 'react';
import {
  BookHeart,
  BookOpen,
  Compass,
  Crown,
  Gamepad2,
  HeartHandshake,
  Image as ImageIcon,
  Library,
  MoonStar,
  ScrollText,
  Sparkles,
  Users,
} from 'lucide-react';
import type { ExploreSubpage, LangCode } from '../types';
import { t } from '../lib/i18n';

interface ExploreCard {
  id: ExploreSubpage;
  title: string;
  desc: string;
  icon: React.FC<{ className?: string }>;
  image?: string;
}

const FEATURED: ExploreCard[] = [
  {
    id: 'healing',
    title: 'Mental Healing & Peace',
    desc: '4-4-6 breathing orb, Ruqyah duas, Islamic psychology & therapist support.',
    icon: HeartHandshake,
    image: '/src/assets/images/wallpaper_blush_flowers_1797193358855.jpg',
  },
  {
    id: 'games',
    title: 'Islamic & Deen Games',
    desc: '16 interactive Kids & Adults games including Sacred Cities, Asma & Trivia.',
    icon: Gamepad2,
    image: '/src/assets/images/wallpaper_olive_arch_1797193358734.jpg',
  },
];

const GUIDES: ExploreCard[] = [
  { id: 'wuduSalah', title: 'Wudu, Salah & Prayer Times', desc: 'Offline Mumbai timings, Qiblah compass & step-by-step guide.', icon: Compass },
  { id: 'names', title: 'Asma ul Husna (99 Names)', desc: 'Searchable 99 Names with English & Roman Urdu personal Duas.', icon: Sparkles },
  { id: 'duas', title: 'Duas & 40 Rabbana', desc: 'Daily, Prophets, all 40 Rabbana & Isal-e-Sawab.', icon: BookHeart },
  { id: 'durood', title: 'Durood Sharif', desc: 'Jummah Salawat counter, Durood-e-Ibrahimi & lifetime tally.', icon: MoonStar },
  { id: 'surahs', title: 'Al-Fatihah & Short Surahs', desc: '7 Short Surahs, Tafsir & 30-Juz Khatam tracker.', icon: BookOpen },
  { id: 'jannah', title: 'Jannah & Everyday Sunnah', desc: 'Women of Jannah, afterlife duas & 12 daily Sunnahs.', icon: Crown },
  { id: 'seerah', title: 'Seerah & Mothers (RA)', desc: '12 milestones & 11 Mothers of the Believers.', icon: ScrollText },
  { id: 'caliphs', title: 'Four Caliphs (RA)', desc: 'Biographies & honorific titles of Khulafa ar-Rashidun.', icon: Users },
  { id: 'wallpapers', title: 'Wallpapers & Vision Board', desc: 'Face-free pastel wallpapers & Dua Vision Board designer.', icon: ImageIcon },
  { id: 'sources', title: 'Authentic Sources', desc: 'Complete API, Tafsir, Hadith & book attributions.', icon: Library },
];

interface ExploreTabProps {
  lang: LangCode;
  onOpenSubpage: (s: ExploreSubpage) => void;
}

export const ExploreTab: React.FC<ExploreTabProps> = ({ lang, onOpenSubpage }) => {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-base font-semibold text-[var(--ink)]">{t('featuredSpaces', lang)}</h2>
        <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
          {FEATURED.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onOpenSubpage(card.id)}
                className="card-surface group overflow-hidden text-left transition hover:-translate-y-0.5"
              >
                <div className="relative h-40 w-full overflow-hidden bg-[var(--bg-blush)]">
                  {card.image && (
                    <img
                      src={card.image}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2 text-white">
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="text-base font-semibold">{card.title}</span>
                  </div>
                </div>
                <p className="p-4 text-xs text-[var(--ink-muted)]">{card.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-base font-semibold text-[var(--ink)]">{t('allGuides', lang)}</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => {
            const Icon = g.icon;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onOpenSubpage(g.id)}
                className="card-surface flex items-start gap-3.5 p-4 text-left transition hover:bg-[var(--bg-card-soft)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-sage-soft)] text-[var(--accent-sage-deep)]">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[var(--ink)]">{g.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">{g.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
