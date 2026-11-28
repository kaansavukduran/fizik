import type { CharacterId, MusicTrack } from '../types/game';

type OscType = OscillatorType;

interface TrackPattern {
  tempoMs: number;
  melodyWave: OscType;
  bassWave: OscType;
  melody: number[]; // MIDI note numbers, 0 = rest
  bass: number[];
  volume: number;
}

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const TRACKS: Record<Exclude<MusicTrack, 'none'>, TrackPattern> = {
  menu: {
    tempoMs: 240,
    melodyWave: 'triangle',
    bassWave: 'sine',
    melody: [64, 0, 67, 71, 72, 0, 71, 67, 69, 0, 72, 76, 74, 71, 67, 0],
    bass: [48, 0, 48, 0, 45, 0, 45, 0, 41, 0, 41, 0, 43, 0, 47, 0],
    volume: 0.08,
  },
  school: {
    tempoMs: 185,
    melodyWave: 'square',
    bassWave: 'triangle',
    melody: [72, 74, 76, 0, 79, 76, 74, 72, 74, 76, 79, 81, 79, 0, 76, 0],
    bass: [48, 55, 48, 55, 50, 57, 50, 57, 53, 60, 53, 60, 55, 59, 55, 43],
    volume: 0.055,
  },
  dojo: {
    // Japanese pentatonic shamisen-synth Sensei theme!
    tempoMs: 210,
    melodyWave: 'sawtooth',
    bassWave: 'triangle',
    melody: [64, 65, 69, 0, 71, 69, 65, 64, 69, 71, 76, 0, 71, 69, 65, 0],
    bass: [45, 0, 52, 0, 45, 0, 52, 48, 45, 0, 52, 0, 47, 0, 45, 0],
    volume: 0.05,
  },
  lab: {
    tempoMs: 175,
    melodyWave: 'triangle',
    bassWave: 'square',
    melody: [67, 71, 74, 79, 76, 74, 71, 0, 69, 72, 76, 81, 79, 76, 74, 0],
    bass: [43, 0, 50, 0, 48, 0, 52, 0, 45, 0, 52, 0, 50, 0, 47, 0],
    volume: 0.06,
  },
  boss: {
    tempoMs: 145,
    melodyWave: 'sawtooth',
    bassWave: 'square',
    melody: [64, 64, 67, 71, 70, 67, 64, 0, 76, 75, 76, 79, 76, 71, 70, 67],
    bass: [40, 40, 43, 40, 45, 45, 43, 42, 40, 40, 47, 45, 43, 42, 40, 38],
    volume: 0.06,
  },
  twist: {
    tempoMs: 260,
    melodyWave: 'sine',
    bassWave: 'sawtooth',
    melody: [60, 0, 63, 0, 66, 0, 63, 0, 67, 0, 66, 0, 63, 60, 59, 0],
    bass: [36, 0, 36, 0, 39, 0, 39, 0, 42, 0, 41, 0, 39, 0, 35, 0],
    volume: 0.065,
  },
};

const VOICE_PITCH: Record<CharacterId, { freq: number; wave: OscType }> = {
  efe: { freq: 340, wave: 'triangle' },
  sensei: { freq: 215, wave: 'square' },
  pisi: { freq: 640, wave: 'sine' },
  zeynep: { freq: 440, wave: 'triangle' },
  nuri: { freq: 185, wave: 'sawtooth' },
  sabri: { freq: 490, wave: 'sawtooth' },
  termo: { freq: 260, wave: 'sawtooth' },
  sakir: { freq: 520, wave: 'square' },
  amper: { freq: 580, wave: 'square' },
  girdap: { freq: 170, wave: 'sawtooth' },
  desibel: { freq: 420, wave: 'sawtooth' },
  kont: { freq: 310, wave: 'triangle' },
  general: { freq: 155, wave: 'square' },
  induksiyon: { freq: 390, wave: 'sawtooth' },
  baron_shadow: { freq: 120, wave: 'sawtooth' },
  baron_true: { freq: 295, wave: 'triangle' },
  narrator: { freq: 290, wave: 'sine' },
};

class AudioEngine {
  private ctx: AudioContext | null = null;
  private soundEnabled = true;
  private musicEnabled = true;
  private currentTrack: MusicTrack = 'none';
  private loopTimer: number | null = null;
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public unlock(): void {
    this.ensureContext();
    if (this.musicEnabled && this.currentTrack !== 'none' && this.loopTimer === null) {
      this.startLoop();
    }
  }

  public setSettings(soundEnabled: boolean, musicEnabled: boolean): void {
    this.soundEnabled = soundEnabled;
    this.musicEnabled = musicEnabled;
    if (!musicEnabled) {
      this.stopLoop();
    } else if (this.currentTrack !== 'none' && this.loopTimer === null) {
      this.startLoop();
    }
  }

  public playMusic(track: MusicTrack): void {
    if (this.currentTrack === track && this.loopTimer !== null) return;
    this.currentTrack = track;
    this.step = 0;
    this.stopLoop();
    if (track !== 'none' && this.musicEnabled) {
      this.startLoop();
    }
  }

  private stopLoop(): void {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  private startLoop(): void {
    if (this.currentTrack === 'none') return;
    const pattern = TRACKS[this.currentTrack];
    this.stopLoop();
    this.loopTimer = window.setInterval(() => {
      if (!this.musicEnabled || this.currentTrack === 'none') return;
      const ctx = this.ctx;
      if (!ctx || ctx.state !== 'running') return;

      const idx = this.step % pattern.melody.length;
      const melNote = pattern.melody[idx];
      const bassNote = pattern.bass[idx];
      const dur = (pattern.tempoMs / 1000) * 0.82;

      if (melNote > 0) {
        this.scheduleTone(ctx, midiToHz(melNote), pattern.melodyWave, dur, pattern.volume);
      }
      if (bassNote > 0) {
        this.scheduleTone(ctx, midiToHz(bassNote), pattern.bassWave, dur * 0.9, pattern.volume * 0.75);
      }
      this.step += 1;
    }, pattern.tempoMs);
  }

  private scheduleTone(
    ctx: AudioContext,
    freq: number,
    wave: OscType,
    duration: number,
    volume: number,
    endFreq?: number,
    delay = 0
  ): void {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playHz(freq: number, duration = 0.25): void {
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.scheduleTone(ctx, Math.max(60, Math.min(2000, freq)), 'sine', duration, 0.14);
  }

  public playVoiceBlip(speaker: CharacterId): void {
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const v = VOICE_PITCH[speaker] ?? VOICE_PITCH.narrator;
    const jitter = 0.92 + Math.random() * 0.16;
    this.scheduleTone(ctx, v.freq * jitter, v.wave, 0.055, 0.055);
  }

  public playSfx(
    name:
      | 'click'
      | 'confirm'
      | 'correct'
      | 'wrong'
      | 'hit'
      | 'shield'
      | 'zap'
      | 'splash'
      | 'bonk'
      | 'meow'
      | 'cow'
      | 'fanfare'
      | 'glitch'
      | 'easter'
  ): void {
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    switch (name) {
      case 'click':
        this.scheduleTone(ctx, 560, 'triangle', 0.05, 0.09, 720);
        break;
      case 'confirm':
        this.scheduleTone(ctx, 440, 'triangle', 0.08, 0.1);
        this.scheduleTone(ctx, 660, 'triangle', 0.1, 0.1, undefined, 0.06);
        break;
      case 'correct':
        this.scheduleTone(ctx, 523.25, 'triangle', 0.12, 0.14);
        this.scheduleTone(ctx, 659.25, 'triangle', 0.12, 0.14, undefined, 0.09);
        this.scheduleTone(ctx, 783.99, 'triangle', 0.22, 0.16, undefined, 0.18);
        break;
      case 'wrong':
        this.scheduleTone(ctx, 310, 'sawtooth', 0.18, 0.11, 240);
        this.scheduleTone(ctx, 230, 'sawtooth', 0.28, 0.11, 145, 0.16);
        break;
      case 'hit':
        this.scheduleTone(ctx, 220, 'sawtooth', 0.16, 0.16, 60);
        break;
      case 'shield':
        this.scheduleTone(ctx, 360, 'square', 0.08, 0.1, 880);
        this.scheduleTone(ctx, 880, 'triangle', 0.18, 0.12, 1180, 0.07);
        break;
      case 'zap':
        this.scheduleTone(ctx, 980, 'sawtooth', 0.07, 0.12, 220);
        this.scheduleTone(ctx, 1340, 'square', 0.08, 0.1, 320, 0.05);
        break;
      case 'splash':
        this.scheduleTone(ctx, 240, 'sine', 0.18, 0.12, 620);
        this.scheduleTone(ctx, 520, 'triangle', 0.14, 0.09, 190, 0.08);
        break;
      case 'bonk':
        this.scheduleTone(ctx, 280, 'sine', 0.12, 0.18, 120);
        this.scheduleTone(ctx, 420, 'triangle', 0.08, 0.1, 190, 0.05);
        break;
      case 'meow':
        this.scheduleTone(ctx, 580, 'sine', 0.14, 0.13, 860);
        this.scheduleTone(ctx, 860, 'sine', 0.22, 0.12, 510, 0.13);
        break;
      case 'cow':
        this.scheduleTone(ctx, 175, 'sawtooth', 0.55, 0.12, 132);
        break;
      case 'glitch':
        this.scheduleTone(ctx, 820, 'square', 0.05, 0.1, 190);
        this.scheduleTone(ctx, 140, 'sawtooth', 0.08, 0.1, 960, 0.05);
        this.scheduleTone(ctx, 640, 'square', 0.07, 0.09, 260, 0.12);
        break;
      case 'easter':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          this.scheduleTone(ctx, f, 'triangle', 0.16, 0.14, undefined, i * 0.08);
        });
        break;
      case 'fanfare':
        [523.25, 523.25, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          const delays = [0, 0.11, 0.22, 0.34, 0.48, 0.64];
          const durs = [0.09, 0.09, 0.09, 0.12, 0.14, 0.36];
          this.scheduleTone(ctx, f, 'square', durs[i], 0.1, undefined, delays[i]);
        });
        break;
    }
  }
}

export const audioEngine = new AudioEngine();
