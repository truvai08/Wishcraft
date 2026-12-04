import type { BuiltinTrackId } from '../types/surprise.ts';

class BirthdayAudioEngine {
  private ctx: AudioContext | null = null;
  private loopTimer: number | null = null;
  private isPlayingTrack = false;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    volume: number,
    type: OscillatorType = 'sine',
    delaySec = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.03);
  }

  startBuiltinTrack(trackId: BuiltinTrackId): void {
    this.stopBuiltinTrack();
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isPlayingTrack = true;
    this.stepIndex = 0;

    // Gentle Happy Birthday / celebratory music box & waltz progressions (Hz)
    const sequences: Record<BuiltinTrackId, { notes: number[]; stepMs: number; wave: OscillatorType }> = {
      'starlight-box': {
        // Music box celebratory motif
        notes: [
          261.63, 261.63, 293.66, 261.63, 349.23, 329.63, 0,
          261.63, 261.63, 293.66, 261.63, 392.0, 349.23, 0,
          261.63, 261.63, 523.25, 440.0, 349.23, 329.63, 293.66, 0,
          466.16, 466.16, 440.0, 349.23, 392.0, 349.23, 0, 0,
        ],
        stepMs: 420,
        wave: 'triangle',
      },
      'midnight-waltz': {
        // Warm slow arpeggiated piano waltz (Cmaj7 - Am7 - Fmaj7 - G6)
        notes: [
          261.63, 329.63, 392.0, 493.88, 392.0, 329.63,
          220.0, 261.63, 329.63, 392.0, 329.63, 261.63,
          174.61, 261.63, 349.23, 440.0, 349.23, 261.63,
          196.0, 293.66, 392.0, 493.88, 392.0, 293.66,
        ],
        stepMs: 460,
        wave: 'sine',
      },
      'golden-acoustic': {
        // Bright warm celebratory chords
        notes: [
          329.63, 392.0, 493.88, 587.33, 493.88, 392.0,
          293.66, 369.99, 440.0, 587.33, 440.0, 369.99,
          261.63, 329.63, 392.0, 523.25, 392.0, 329.63,
          293.66, 392.0, 493.88, 587.33, 0, 0,
        ],
        stepMs: 380,
        wave: 'triangle',
      },
    };

    const seq = sequences[trackId] ?? sequences['starlight-box'];

    const tick = () => {
      if (!this.isPlayingTrack) return;
      const freq = seq.notes[this.stepIndex % seq.notes.length];
      if (freq > 0) {
        this.playTone(freq, 0.75, 0.055, seq.wave);
        // Subtle octave shimmer
        this.playTone(freq * 2, 0.45, 0.015, 'sine', 0.02);
      }
      this.stepIndex += 1;
    };

    tick();
    this.loopTimer = window.setInterval(tick, seq.stepMs);
  }

  stopBuiltinTrack(): void {
    this.isPlayingTrack = false;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  playBalloonPop(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);

    // Sparkle overtone
    this.playTone(880, 0.18, 0.04, 'triangle', 0.04);
  }

  playCandleBlow(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    // Soft breathy noise burst + gentle chime
    const bufferSize = ctx.sampleRate * 0.28;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.11));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 650;

    const gain = ctx.createGain();
    gain.gain.value = 0.12;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start();
  }

  playCelebrationChime(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, 0.55, 0.07, 'triangle', idx * 0.08);
    });
  }

  playEnvelopeOpen(): void {
    this.playTone(440, 0.25, 0.04, 'sine', 0);
    this.playTone(659.25, 0.35, 0.05, 'triangle', 0.07);
  }
}

export const audioEngine = new BirthdayAudioEngine();
