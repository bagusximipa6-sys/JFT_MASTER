// Lightweight Web Audio API arcade feedback sound synthesizer (no external audio assets required)

class GameSoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  private getCtx(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.12,
    delaySec = 0,
    endFreq?: number
  ) {
    const ctx = this.getCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + durationSec);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  playHit(isCrit = false) {
    if (isCrit) {
      this.playTone(523.25, 0.1, 'triangle', 0.14, 0);
      this.playTone(659.25, 0.1, 'triangle', 0.14, 0.06);
      this.playTone(880, 0.18, 'sine', 0.16, 0.12);
    } else {
      this.playTone(440, 0.09, 'triangle', 0.11, 0);
      this.playTone(659.25, 0.14, 'sine', 0.12, 0.05);
    }
  }

  playBlock() {
    this.playTone(320, 0.12, 'square', 0.07, 0, 520);
    this.playTone(784, 0.18, 'sine', 0.11, 0.06);
  }

  playDamage() {
    this.playTone(210, 0.18, 'sawtooth', 0.09, 0, 95);
    this.playTone(140, 0.22, 'triangle', 0.08, 0.08, 70);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, i === 3 ? 0.34 : 0.12, 'triangle', 0.14, i * 0.09);
    });
  }

  playDefeat() {
    const notes = [349.23, 311.13, 277.18, 220];
    notes.forEach((n, i) => {
      this.playTone(n, i === 3 ? 0.35 : 0.15, 'sine', 0.11, i * 0.12);
    });
  }
}

export const gameAudio = new GameSoundEngine();
