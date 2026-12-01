// Utilitas Web Audio ringan untuk pratinjau progresi akor akustik karya lagu Surya Ramadan

type TrackId = 'biru-dongker' | 'surat-perangko';

class AcousticPreviewPlayer {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private currentTrack: TrackId | null = null;
  private onStateChange: ((playingTrack: TrackId | null) => void) | null = null;

  public subscribe(cb: (playingTrack: TrackId | null) => void) {
    this.onStateChange = cb;
  }

  public getPlayingTrack(): TrackId | null {
    return this.currentTrack;
  }

  public stop() {
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.currentTrack = null;
    this.onStateChange?.(null);
  }

  public toggle(track: TrackId) {
    if (this.currentTrack === track) {
      this.stop();
      return;
    }
    this.play(track);
  }

  public play(track: TrackId) {
    this.stop();

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;
    this.currentTrack = track;
    this.onStateChange?.(track);

    // Progresi akor hangat (Hz): Dmaj7 - Bm7 - Gmaj7 - A6 atau Am9 - Fmaj7 - Cmaj7 - E7
    const progressions: Record<TrackId, number[][]> = {
      'biru-dongker': [
        [146.83, 220.0, 277.18, 369.99], // Dmaj7
        [123.47, 185.0, 220.0, 293.66],  // Bm7
        [98.0, 146.83, 196.0, 246.94],   // Gmaj7
        [110.0, 164.81, 220.0, 277.18],  // A
      ],
      'surat-perangko': [
        [110.0, 164.81, 246.94, 261.63], // Am9
        [87.31, 130.81, 164.81, 220.0],  // Fmaj7
        [130.81, 196.0, 246.94, 329.63], // Cmaj7
        [82.41, 123.47, 164.81, 207.65], // E
      ],
    };

    const chords = progressions[track];
    const now = ctx.currentTime;
    const stepSeconds = 0.36;
    const barSeconds = stepSeconds * 4;

    chords.forEach((chord, barIndex) => {
      chord.forEach((freq, noteIndex) => {
        const startTime = now + barIndex * barSeconds + noteIndex * stepSeconds;
        this.pluckString(ctx, freq, startTime, 1.55);
      });
    });

    const totalMs = Math.ceil((chords.length * barSeconds + 1.6) * 1000);
    this.timerId = window.setTimeout(() => {
      this.stop();
    }, totalMs);
  }

  private pluckString(ctx: AudioContext, freq: number, startTime: number, duration: number) {
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, startTime);
    filter.frequency.exponentialRampToValueAtTime(420, startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.09, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.022, startTime);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.65);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + duration + 0.05);
    harmonic.stop(startTime + duration + 0.05);
  }
}

export const acousticPlayer = new AcousticPreviewPlayer();
