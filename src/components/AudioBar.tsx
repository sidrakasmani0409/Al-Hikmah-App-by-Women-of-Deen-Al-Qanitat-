import React, { useEffect, useState } from 'react';
import { Copy, Check, Play, Share2, Square } from 'lucide-react';
import type { LangCode, VoiceGender } from '../types';
import { playRecitation, stopRecitation, subscribeAudioState } from '../lib/audio';
import { t } from '../lib/i18n';

interface AudioBarProps {
  id: string;
  arabicText: string;
  voice: VoiceGender;
  onVoiceChange: (v: VoiceGender) => void;
  lang: LangCode;
  ayahCode?: string;
  surahNum?: number;
  shareText?: string;
  onToast?: (msg: string) => void;
}

export const AudioBar: React.FC<AudioBarProps> = ({
  id,
  arabicText,
  voice,
  onVoiceChange,
  lang,
  ayahCode,
  surahNum,
  shareText,
  onToast,
}) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => subscribeAudioState(setPlayingId), []);
  const isPlaying = playingId === id;

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopRecitation();
    } else {
      playRecitation({ id, arabicText, voice, ayahCode, surahNum });
    }
  };

  const handleCopy = async () => {
    const text = shareText || arabicText;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onToast?.(t('copied', lang));
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onToast?.('Unable to copy text.');
    }
  };

  const handleShare = async () => {
    const text = shareText || arabicText;
    if (navigator.share) {
      try {
        await navigator.share({ text, title: 'Al Hikmah App' });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await handleCopy();
  };

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--border-hairline)] pt-3">
      <button
        type="button"
        onClick={handleTogglePlay}
        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
          isPlaying ? 'bg-[var(--accent-blush-deep)] text-white' : 'btn-primary'
        }`}
      >
        {isPlaying ? <Square className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
        <span>{isPlaying ? t('stop', lang) : t('listen', lang)}</span>
      </button>

      <div className="inline-flex rounded-xl border border-[var(--border-soft)] bg-[var(--bg-card-soft)] p-0.5">
        <button
          type="button"
          onClick={() => onVoiceChange('male')}
          className={`min-h-[34px] rounded-lg px-2.5 text-[11px] font-semibold transition whitespace-nowrap ${
            voice === 'male' ? 'bg-[var(--bg-card)] text-[var(--accent-sage-deep)] shadow-xs' : 'text-[var(--ink-muted)]'
          }`}
        >
          {t('maleVoice', lang)}
        </button>
        <button
          type="button"
          onClick={() => onVoiceChange('female')}
          className={`min-h-[34px] rounded-lg px-2.5 text-[11px] font-semibold transition whitespace-nowrap ${
            voice === 'female' ? 'bg-[var(--bg-card)] text-[var(--accent-blush-deep)] shadow-xs' : 'text-[var(--ink-muted)]'
          }`}
        >
          {t('femaleVoice', lang)}
        </button>
      </div>

      {shareText && (
        <div className="ms-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            className="btn-soft inline-flex min-h-[38px] items-center gap-1 rounded-xl px-2.5 text-xs font-medium whitespace-nowrap"
            aria-label="Copy"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? t('copied', lang) : t('copy', lang)}</span>
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="btn-soft inline-flex min-h-[38px] items-center gap-1 rounded-xl px-2.5 text-xs font-medium whitespace-nowrap"
            aria-label="Share"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{t('share', lang)}</span>
          </button>
        </div>
      )}
    </div>
  );
};
