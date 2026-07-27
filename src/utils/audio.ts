// Web Audio API Synthesizer for instant game sound effects
class SoundEngine {
  private ctx: AudioContext | null = null;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  play(type: 'correct' | 'wrong' | 'flip' | 'win' | 'level-up' | 'badge') {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      switch (type) {
        case 'correct': {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(523.25, now); // C5
          osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.1); // E5
          osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.2); // G5
          gain.gain.setValueAtTime(0.15, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.35);
          break;
        }
        case 'wrong': {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(220, now); // A3
          osc.frequency.exponentialRampToValueAtTime(146.83, now + 0.2); // D3
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.25);
          break;
        }
        case 'flip': {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(400, now);
          osc.frequency.exponentialRampToValueAtTime(200, now + 0.05);
          gain.gain.setValueAtTime(0.1, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.06);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.06);
          break;
        }
        case 'win':
        case 'level-up': {
          const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
          notes.forEach((freq, idx) => {
            if (!this.ctx) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.08);
            gain.gain.setValueAtTime(0.2, now + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.08 + 0.25);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + idx * 0.08);
            osc.stop(now + idx * 0.08 + 0.25);
          });
          break;
        }
        case 'badge': {
          const notes = [440, 554.37, 659.25, 880]; // A4, C#5, E5, A5
          notes.forEach((freq, idx) => {
            if (!this.ctx) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + idx * 0.1);
            gain.gain.setValueAtTime(0.18, now + idx * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.1 + 0.3);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + idx * 0.1);
            osc.stop(now + idx * 0.1 + 0.3);
          });
          break;
        }
      }
    } catch (e) {
      console.warn('Audio playback error:', e);
    }
  }
}

export const soundFx = new SoundEngine();

// Web Speech Synthesis with natural native voice selection
let cachedVoices: SpeechSynthesisVoice[] = [];

function loadVoices() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    cachedVoices = window.speechSynthesis.getVoices();
  }
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

export function getNativeEnglishVoice(accent: 'en-US' | 'en-GB' = 'en-US'): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const targetLang = accent === 'en-GB' ? 'en-GB' : 'en-US';

  // Priority 1: High quality Google / Neural / Natural voices matching exact target lang
  const googleVoice = voices.find(
    (v) =>
      v.lang.replace('_', '-') === targetLang &&
      (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Neural') || v.name.includes('Enhanced') || v.name.includes('Premium'))
  );
  if (googleVoice) return googleVoice;

  // Priority 2: Famous natural voices (Samantha, Karen, Daniel, Serena, Alex, Victoria)
  const premiumNamedVoice = voices.find(
    (v) =>
      v.lang.startsWith('en') &&
      ['Samantha', 'Karen', 'Daniel', 'Serena', 'Victoria', 'Alex', 'Moira', 'Fiona', 'Oliver'].some((name) =>
        v.name.includes(name)
      )
  );
  if (premiumNamedVoice) return premiumNamedVoice;

  // Priority 3: Any voice matching exact target lang
  const exactLangVoice = voices.find((v) => v.lang.replace('_', '-') === targetLang);
  if (exactLangVoice) return exactLangVoice;

  // Priority 4: Any English voice
  return voices.find((v) => v.lang.startsWith('en')) || null;
}

export function speakText(
  text: string,
  accent: 'en-US' | 'en-GB' = 'en-US',
  speed: number = 0.9,
  onStart?: () => void,
  onEnd?: () => void
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported in this browser.');
    return;
  }

  // Sanitize text: remove IPA brackets or phonetic notations like [bɔɪl]
  const cleanText = text.replace(/\[.*?\]/g, '').trim();
  if (!cleanText) return;

  window.speechSynthesis.cancel(); // Stop current speech if any

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = accent;
  utterance.rate = Math.min(Math.max(speed, 0.6), 1.2);
  utterance.pitch = 1.0;

  const selectedVoice = getNativeEnglishVoice(accent);
  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  if (onStart) utterance.onstart = onStart;
  if (onEnd) utterance.onend = onEnd;
  utterance.onerror = (e) => {
    console.warn('Speech synthesis utterance error:', e);
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utterance);
}
