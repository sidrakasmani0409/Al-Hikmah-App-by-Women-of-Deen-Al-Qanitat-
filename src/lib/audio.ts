import type { VoiceGender } from '../types';

let activeAudio: HTMLAudioElement | null = null;
let activeId: string | null = null;
let listeners = new Set<(id: string | null) => void>();

function notify(id: string | null) {
  activeId = id;
  listeners.forEach((fn) => fn(id));
}

export function subscribeAudioState(fn: (id: string | null) => void): () => void {
  listeners.add(fn);
  fn(activeId);
  return () => {
    listeners.delete(fn);
  };
}

export function stopRecitation() {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  notify(null);
}

function speakArabic(text: string, id: string, voice: VoiceGender) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    notify(null);
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ar-SA';
    const voices = window.speechSynthesis.getVoices();
    const arVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ar'));

    if (voice === 'female') {
      const femaleMatch = arVoices.find((v) => /female|woman|laila|mariam|hoda|zainab|naayf|salma|sara|fatima/i.test(v.name));
      if (femaleMatch) utter.voice = femaleMatch;
      else if (arVoices[0]) utter.voice = arVoices[0];
      utter.pitch = 1.18;
      utter.rate = 0.88;
    } else {
      const maleMatch = arVoices.find((v) => /male|man|maged|tarik|ahmed|ali|hamid/i.test(v.name));
      if (maleMatch) utter.voice = maleMatch;
      else if (arVoices[0]) utter.voice = arVoices[0];
      utter.pitch = 0.96;
      utter.rate = 0.9;
    }

    utter.onend = () => {
      if (activeId === id) notify(null);
    };
    utter.onerror = () => {
      if (activeId === id) notify(null);
    };

    notify(id);
    window.speechSynthesis.speak(utter);
  } catch {
    notify(null);
  }
}

export function playRecitation(opts: {
  id: string;
  arabicText: string;
  voice: VoiceGender;
  ayahCode?: string;
  surahNum?: number;
}) {
  const { id, arabicText, voice, ayahCode, surahNum } = opts;
  if (activeId === id) {
    stopRecitation();
    return;
  }
  stopRecitation();

  // Female mode uses tuned Web Speech API ar-SA
  if (voice === 'female') {
    speakArabic(arabicText, id, 'female');
    return;
  }

  // Male mode streams EveryAyah or Islamic Network MP3 with SpeechSynthesis fallback
  const mp3Url = ayahCode
    ? `https://everyayah.com/data/Alafasy_128kbps/${ayahCode}.mp3`
    : surahNum
    ? `https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${surahNum}.mp3`
    : null;

  if (!mp3Url || !navigator.onLine) {
    speakArabic(arabicText, id, 'male');
    return;
  }

  try {
    const audio = new Audio(mp3Url);
    audio.crossOrigin = 'anonymous';
    activeAudio = audio;
    notify(id);

    audio.onended = () => {
      if (activeId === id) {
        activeAudio = null;
        notify(null);
      }
    };
    audio.onerror = () => {
      if (activeId === id) {
        activeAudio = null;
        speakArabic(arabicText, id, 'male');
      }
    };
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (activeId === id) {
          activeAudio = null;
          speakArabic(arabicText, id, 'male');
        }
      });
    }
  } catch {
    speakArabic(arabicText, id, 'male');
  }
}
