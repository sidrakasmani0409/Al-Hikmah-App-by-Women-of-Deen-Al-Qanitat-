import React, { useEffect, useRef, useState } from 'react';
import { Download, Plus, Trash2, X } from 'lucide-react';
import type { VisionPin, WallpaperItem } from '../../types';
import { WALLPAPERS, WALLPAPER_QUOTES } from '../../data/exploreData';
import { readStorage, STORAGE_KEYS, writeStorage } from '../../lib/storage';

const BOARD_THEMES = [
  { id: 'coquette', name: 'Pinterest Coquette Blush', bg: '#F8DCE4', card: '#FFFFFF', ink: '#403B3D', accent: '#C48A9D' },
  { id: 'sage', name: 'Sage & Olive', bg: '#E6EFE9', card: '#FFFFFF', ink: '#2F4036', accent: '#5A7564' },
  { id: 'linen', name: 'Warm Linen Parchment', bg: '#F6EFE3', card: '#FFFDF8', ink: '#443828', accent: '#B9924B' },
  { id: 'lavender', name: 'Dreamy Lavender Sky', bg: '#E8E2F4', card: '#FFFFFF', ink: '#3B344A', accent: '#7D6BA6' },
];

const ARABIC_HEADERS = [
  'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
  'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
  'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
  'رَبِّ اشْرَحْ لِي صَدْرِي',
  'رَبِّ زِدْنِي عِلْمًا',
  'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي',
  'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ',
];

const STICKERS = [
  'Bow', 'Blossom', 'Butterfly', 'Sparkles', 'Blush Heart', 'Cozy Tea',
  'Crescent', 'Masjid Dome', 'Ka‘bah', 'Lantern', 'Tasbih Beads', 'Olive Leaves',
];

const INSPIRATION_CHIPS = [
  'Daily Fajr consistency',
  'Complete 30 Juz gently',
  'Soft heart & patience',
  'Visit Makkah & Madinah',
  'Healthy peaceful home',
  'Honoring parents with ihsan',
  'Consistent Sadaqah',
  'Trusting Allah’s timing',
];

interface WallpapersViewProps {
  onToast: (msg: string) => void;
}

export const WallpapersView: React.FC<WallpapersViewProps> = ({ onToast }) => {
  const [subTab, setSubTab] = useState<'gallery' | 'board'>('gallery');
  const [cat, setCat] = useState<'all' | 'sanctuaries' | 'flowers' | 'quotes'>('all');
  const [quoteId, setQuoteId] = useState('none');
  const [previewItem, setPreviewItem] = useState<WallpaperItem | null>(null);

  // Vision board state
  const savedBoard = readStorage(STORAGE_KEYS.visionBoard, {
    owner: 'My Peaceful Year',
    title: 'Dua Vision Board',
    subtitle: 'With Tawakkul & Gratitude',
    themeId: 'coquette',
    arabicHeader: ARABIC_HEADERS[0],
    stickers: ['Crescent', 'Olive Leaves', 'Blossom'],
    pins: [
      { id: '1', text: 'Complete 30 Juz gently', tag: 'Qur’an' },
      { id: '2', text: 'Visit Makkah & Madinah', tag: 'Dua' },
    ] as VisionPin[],
  });

  const [owner, setOwner] = useState(savedBoard.owner);
  const [title, setTitle] = useState(savedBoard.title);
  const [subtitle, setSubtitle] = useState(savedBoard.subtitle);
  const [themeId, setThemeId] = useState(savedBoard.themeId);
  const [arabicHeader, setArabicHeader] = useState(savedBoard.arabicHeader);
  const [stickers, setStickers] = useState<string[]>(savedBoard.stickers);
  const [pins, setPins] = useState<VisionPin[]>(savedBoard.pins);
  const [newPin, setNewPin] = useState('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const selectedQuote = WALLPAPER_QUOTES.find((q) => q.id === quoteId) || WALLPAPER_QUOTES[0];
  const boardTheme = BOARD_THEMES.find((t) => t.id === themeId) || BOARD_THEMES[0];

  useEffect(() => {
    writeStorage(STORAGE_KEYS.visionBoard, {
      owner,
      title,
      subtitle,
      themeId,
      arabicHeader,
      stickers,
      pins,
    });
  }, [owner, title, subtitle, themeId, arabicHeader, stickers, pins]);

  useEffect(() => {
    if (subTab !== 'board') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = boardTheme.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = boardTheme.accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

    ctx.fillStyle = boardTheme.ink;
    ctx.textAlign = 'center';
    ctx.font = 'bold 54px Amiri, Georgia, serif';
    ctx.fillText(arabicHeader, canvas.width / 2, 160);

    ctx.font = 'bold 64px "DM Sans", sans-serif';
    ctx.fillText(title || 'Dua Vision Board', canvas.width / 2, 260);

    ctx.fillStyle = boardTheme.accent;
    ctx.font = '500 32px "DM Sans", sans-serif';
    ctx.fillText(`${owner} · ${subtitle}`, canvas.width / 2, 320);

    // Stickers row
    if (stickers.length > 0) {
      ctx.font = '500 24px "DM Sans", sans-serif';
      ctx.fillText(stickers.join('  ·  '), canvas.width / 2, 390);
    }

    // Pin cards grid
    const startY = 460;
    const colW = 460;
    const gap = 40;
    pins.slice(0, 8).forEach((pin, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 60 + col * (colW + gap);
      const y = startY + row * 225;
      ctx.fillStyle = boardTheme.card;
      ctx.fillRect(x, y, colW, 185);
      ctx.strokeStyle = boardTheme.accent;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, colW, 185);

      ctx.fillStyle = boardTheme.accent;
      ctx.textAlign = 'left';
      ctx.font = '600 22px "DM Sans", sans-serif';
      ctx.fillText(pin.tag || 'Dua', x + 28, y + 48);

      ctx.fillStyle = boardTheme.ink;
      ctx.font = '500 28px "DM Sans", sans-serif';
      ctx.fillText(pin.text.slice(0, 32), x + 28, y + 108);
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = boardTheme.ink;
    ctx.font = '500 24px "DM Sans", sans-serif';
    ctx.fillText('Al Hikmah App | Women Of Deen — Al Qanitat', canvas.width / 2, canvas.height - 80);
  }, [subTab, owner, title, subtitle, boardTheme, arabicHeader, stickers, pins]);

  const downloadWallpaper = (item: WallpaperItem) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const scale = Math.max(1080 / img.width, 1920 / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (1080 - dw) / 2, (1920 - dh) / 2, dw, dh);

      if (selectedQuote.id !== 'none') {
        const grad = ctx.createLinearGradient(0, 1200, 0, 1920);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(30,24,26,0.78)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 1200, 1080, 720);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px Amiri, Georgia, serif';
        ctx.fillText(selectedQuote.arabic, 540, 1520);
        ctx.font = '500 36px "DM Sans", sans-serif';
        ctx.fillText(selectedQuote.en, 540, 1600);
        ctx.font = '400 28px "DM Sans", sans-serif';
        ctx.fillText(selectedQuote.ref, 540, 1660);
      }

      const a = document.createElement('a');
      a.download = `${item.id}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
      onToast('Wallpaper downloaded (1080×1920)');
    };
    img.src = item.src;
  };

  const downloadVisionBoard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement('a');
    a.download = 'al-hikmah-dua-vision-board.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
    onToast('Vision Board PNG downloaded!');
  };

  const filtered = cat === 'all' ? WALLPAPERS : WALLPAPERS.filter((w) => w.category === cat);

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] p-1">
        <button
          type="button"
          onClick={() => setSubTab('gallery')}
          className={`min-h-[38px] rounded-lg px-4 text-xs font-semibold ${subTab === 'gallery' ? 'bg-[var(--accent-sage-deep)] text-white' : 'text-[var(--ink-muted)]'}`}
        >
          Wallpapers Gallery
        </button>
        <button
          type="button"
          onClick={() => setSubTab('board')}
          className={`min-h-[38px] rounded-lg px-4 text-xs font-semibold ${subTab === 'board' ? 'bg-[var(--accent-sage-deep)] text-white' : 'text-[var(--ink-muted)]'}`}
        >
          Dua Vision Board
        </button>
      </div>

      {subTab === 'gallery' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'sanctuaries', label: 'Sacred Sanctuaries' },
                  { id: 'flowers', label: 'Flowers & Pastels' },
                  { id: 'quotes', label: 'Sabr, Shukr & Tawakkul' },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  className={`min-h-[38px] rounded-xl px-3 text-xs font-semibold ${cat === c.id ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <select
              value={quoteId}
              onChange={(e) => setQuoteId(e.target.value)}
              className="min-h-[38px] rounded-xl border border-[var(--border-soft)] bg-white px-3 text-xs font-medium text-[var(--ink)]"
            >
              {WALLPAPER_QUOTES.map((q) => (
                <option key={q.id} value={q.id}>{q.label}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <div key={item.id} className="card-surface overflow-hidden">
                <div className="relative aspect-[3/4] bg-[var(--bg-blush)]">
                  <img
                    src={item.src}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    onClick={() => setPreviewItem(item)}
                    className="h-full w-full cursor-pointer object-cover"
                  />
                  {selectedQuote.id !== 'none' && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent p-4 text-center text-white">
                      <p className="font-arabic text-base">{selectedQuote.arabic}</p>
                      <p className="text-[11px]">{selectedQuote.en}</p>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 p-3.5">
                  <div className="min-w-0">
                    <h3 className="truncate text-xs font-semibold text-[var(--ink)]">{item.title}</h3>
                    <p className="truncate text-[11px] text-[var(--ink-muted)]">{item.note}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadWallpaper(item)}
                    className="btn-primary inline-flex min-h-[36px] items-center gap-1 rounded-xl px-3 text-xs font-semibold shrink-0"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Save
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="card-surface space-y-4 p-5">
            <h3 className="text-base font-semibold text-[var(--ink)]">Design Your Dua Vision Board</h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input value={owner} onChange={(e) => setOwner(e.target.value)} placeholder="Owner Name" className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] px-3 py-2 text-xs text-[var(--ink)]" />
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Board Title" className="rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] px-3 py-2 text-xs text-[var(--ink)]" />
            </div>
            <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Subtitle" className="w-full rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] px-3 py-2 text-xs text-[var(--ink)]" />

            <div>
              <span className="text-xs font-semibold text-[var(--ink-muted)]">Aesthetic Theme</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {BOARD_THEMES.map((th) => (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setThemeId(th.id)}
                    className={`min-h-[36px] rounded-xl px-3 text-xs font-semibold ${themeId === th.id ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}
                  >
                    {th.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-[var(--ink-muted)]">Arabic Calligraphy Header</span>
              <select
                value={arabicHeader}
                onChange={(e) => setArabicHeader(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[var(--border-soft)] bg-white px-3 py-2 text-xs text-[var(--ink)]"
              >
                {ARABIC_HEADERS.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </div>

            <div>
              <span className="text-xs font-semibold text-[var(--ink-muted)]">Stickers (12)</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {STICKERS.map((s) => {
                  const active = stickers.includes(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStickers((prev) => (active ? prev.filter((x) => x !== s) : [...prev, s]))}
                      className={`min-h-[32px] rounded-lg px-2.5 text-[11px] font-medium ${active ? 'bg-[var(--accent-sage-deep)] text-white' : 'btn-soft'}`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-[var(--ink-muted)]">Inspiration Chips</span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {INSPIRATION_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      if (pins.length >= 8) {
                        onToast('Maximum 8 pin cards reached.');
                        return;
                      }
                      setPins((prev) => [...prev, { id: `${Date.now()}`, text: chip, tag: 'Dua' }]);
                    }}
                    className="btn-soft min-h-[32px] rounded-lg px-2.5 text-[11px]"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <input
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                placeholder="Add custom Dua pin (up to 8)..."
                className="flex-1 rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] px-3 py-2 text-xs text-[var(--ink)]"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newPin.trim() || pins.length >= 8) return;
                  setPins((p) => [...p, { id: `${Date.now()}`, text: newPin.trim(), tag: 'Intention' }]);
                  setNewPin('');
                }}
                className="btn-primary inline-flex items-center gap-1 rounded-xl px-4 text-xs font-semibold"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>

            <div className="space-y-1.5">
              {pins.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl bg-[var(--bg-card-soft)] px-3 py-2 text-xs">
                  <span className="truncate">{p.text}</span>
                  <button type="button" onClick={() => setPins((arr) => arr.filter((x) => x.id !== p.id))} aria-label="Remove pin">
                    <Trash2 className="h-3.5 w-3.5 text-rose-700" />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={downloadVisionBoard}
              className="btn-primary inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl text-xs font-semibold"
            >
              <Download className="h-4 w-4" />
              Export Vision Board PNG (1080×1480)
            </button>
          </div>

          <div className="card-surface p-4 flex flex-col items-center">
            <canvas
              ref={canvasRef}
              width={1080}
              height={1480}
              className="w-full max-w-sm rounded-2xl border border-[var(--border-hairline)] shadow-sm"
            />
          </div>
        </div>
      )}

      {/* Full-screen modal preview */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="relative max-h-[90vh] max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white"
              aria-label="Close preview"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={previewItem.src} alt={previewItem.title} className="max-h-[82vh] w-full object-cover" />
            <div className="flex items-center justify-between p-3.5">
              <span className="text-xs font-semibold text-[#403B3D]">{previewItem.title}</span>
              <button
                type="button"
                onClick={() => downloadWallpaper(previewItem)}
                className="btn-primary rounded-xl px-4 py-2 text-xs font-semibold"
              >
                Download 1080×1920
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
