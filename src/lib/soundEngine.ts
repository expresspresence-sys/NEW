// Lightweight Web Audio API ambient music + celebratory chime engine
// Falls back gracefully if no custom MP3 is provided in giftConfig.ts

class SoundEngine {
  private ctx: AudioContext | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private intervalId: number | null = null;
  private isPlaying = false;
  private customUrl = "";

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public startBackground(customTrackUrl?: string) {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.customUrl = customTrackUrl || "";

    if (this.customUrl) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(this.customUrl);
          this.audioEl.loop = true;
          this.audioEl.volume = 0.45;
        }
        this.audioEl.play().catch(() => {
          // Fallback to synth if custom file missing/blocked
          this.startSynthLoop();
        });
        return;
      } catch {
        this.startSynthLoop();
        return;
      }
    }

    this.startSynthLoop();
  }

  private startSynthLoop() {
    const ctx = this.getContext();
    if (!ctx) return;

    // Warm dreamy lofi/music-box chord progression (Cmaj7 -> Am7 -> Fmaj7 -> G6)
    const chords = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 329.63],
    ];
    let step = 0;

    const playChord = () => {
      if (!this.isPlaying || !this.ctx) return;
      const chord = chords[step % chords.length];
      step++;
      const now = this.ctx.currentTime;

      chord.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx === 3 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.028, now + idx * 0.12 + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 2.8);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 2.9);
      });
    };

    playChord();
    this.intervalId = window.setInterval(playChord, 3000);
  }

  public stopBackground() {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  public toggleBackground(customTrackUrl?: string): boolean {
    if (this.isPlaying) {
      this.stopBackground();
      return false;
    } else {
      this.startBackground(customTrackUrl);
      return true;
    }
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  public playChime(type: "unlock" | "pop" | "celebrate" = "unlock") {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes =
      type === "pop"
        ? [523.25, 659.25]
        : type === "celebrate"
        ? [523.25, 659.25, 783.99, 1046.5]
        : [440, 554.37, 659.25, 880];

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      gain.gain.setValueAtTime(0.001, now + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.07, now + i * 0.07 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.5);
    });
  }
}

export const soundEngine = new SoundEngine();
