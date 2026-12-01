// Synthesized Web Audio API architectural room tone & realistic door open/close foley.
// Disabled by default and activated only on explicit user toggle.

class ArchitecturalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = false;
  private droneOscA: OscillatorNode | null = null;
  private droneOscB: OscillatorNode | null = null;
  private lastDoorSoundTime = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.disable();
    } else {
      this.enable();
    }
    return this.enabled;
  }

  private ensureNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer) return this.noiseBuffer;
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * 1.2);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    // Warm pink-ish noise
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.16;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  public enable(): void {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      if (!this.masterGain) {
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(280, this.ctx.currentTime);

        this.masterGain.connect(filter);
        filter.connect(this.ctx.destination);

        this.droneOscA = this.ctx.createOscillator();
        this.droneOscA.type = 'sine';
        this.droneOscA.frequency.setValueAtTime(110, this.ctx.currentTime);

        this.droneOscB = this.ctx.createOscillator();
        this.droneOscB.type = 'triangle';
        this.droneOscB.frequency.setValueAtTime(164.81, this.ctx.currentTime);

        const droneGainB = this.ctx.createGain();
        droneGainB.gain.setValueAtTime(0.2, this.ctx.currentTime);

        this.droneOscA.connect(this.masterGain);
        this.droneOscB.connect(droneGainB);
        droneGainB.connect(this.masterGain);

        this.droneOscA.start();
        this.droneOscB.start();
      }

      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(
        0.022,
        this.ctx.currentTime + 0.8
      );
      this.enabled = true;
    } catch {
      this.enabled = false;
    }
  }

  public disable(): void {
    this.enabled = false;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(
        0.0001,
        this.ctx.currentTime + 0.35
      );
    }
  }

  /** Realistic brass latch unclick + warm wooden door swing open */
  public playDoorOpen(): void {
    if (!this.enabled || !this.ctx) return;
    const perfNow = performance.now();
    if (perfNow - this.lastDoorSoundTime < 350) return;
    this.lastDoorSoundTime = perfNow;

    try {
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const noiseBuf = this.ensureNoiseBuffer(ctx);

      // 1. Metallic brass latch handle click
      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      clickOsc.type = 'triangle';
      clickOsc.frequency.setValueAtTime(1650, now);
      clickOsc.frequency.exponentialRampToValueAtTime(420, now + 0.038);
      clickGain.gain.setValueAtTime(0.08, now);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
      clickOsc.connect(clickGain);
      clickGain.connect(ctx.destination);
      clickOsc.start(now);
      clickOsc.stop(now + 0.05);

      // 2. Smooth wooden swing & room air rush
      const swingSrc = ctx.createBufferSource();
      swingSrc.buffer = noiseBuf;
      const swingFilter = ctx.createBiquadFilter();
      swingFilter.type = 'bandpass';
      swingFilter.Q.setValueAtTime(1.4, now);
      swingFilter.frequency.setValueAtTime(150, now + 0.04);
      swingFilter.frequency.exponentialRampToValueAtTime(420, now + 0.24);
      swingFilter.frequency.exponentialRampToValueAtTime(140, now + 0.62);

      const swingGain = ctx.createGain();
      swingGain.gain.setValueAtTime(0.0001, now + 0.04);
      swingGain.gain.linearRampToValueAtTime(0.11, now + 0.16);
      swingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.66);

      swingSrc.connect(swingFilter);
      swingFilter.connect(swingGain);
      swingGain.connect(ctx.destination);
      swingSrc.start(now + 0.04);
      swingSrc.stop(now + 0.7);
    } catch {
      // Ignore audio scheduling errors
    }
  }

  /** Realistic soft door swing + solid walnut frame thud & brass latch close */
  public playDoorClose(): void {
    if (!this.enabled || !this.ctx) return;
    const perfNow = performance.now();
    if (perfNow - this.lastDoorSoundTime < 350) return;
    this.lastDoorSoundTime = perfNow;

    try {
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const noiseBuf = this.ensureNoiseBuffer(ctx);

      // 1. Closing air whoosh
      const whooshSrc = ctx.createBufferSource();
      whooshSrc.buffer = noiseBuf;
      const whooshFilter = ctx.createBiquadFilter();
      whooshFilter.type = 'lowpass';
      whooshFilter.frequency.setValueAtTime(360, now);
      whooshFilter.frequency.exponentialRampToValueAtTime(110, now + 0.24);

      const whooshGain = ctx.createGain();
      whooshGain.gain.setValueAtTime(0.0001, now);
      whooshGain.gain.linearRampToValueAtTime(0.075, now + 0.08);
      whooshGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

      whooshSrc.connect(whooshFilter);
      whooshFilter.connect(whooshGain);
      whooshGain.connect(ctx.destination);
      whooshSrc.start(now);
      whooshSrc.stop(now + 0.28);

      // 2. Solid walnut door frame thud at t = 0.22s
      const thudOsc = ctx.createOscillator();
      const thudGain = ctx.createGain();
      thudOsc.type = 'sine';
      thudOsc.frequency.setValueAtTime(92, now + 0.22);
      thudOsc.frequency.exponentialRampToValueAtTime(42, now + 0.34);
      thudGain.gain.setValueAtTime(0.14, now + 0.22);
      thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
      thudOsc.connect(thudGain);
      thudGain.connect(ctx.destination);
      thudOsc.start(now + 0.22);
      thudOsc.stop(now + 0.38);

      // 3. Crisp brass latch click at t = 0.25s
      const latchOsc = ctx.createOscillator();
      const latchGain = ctx.createGain();
      latchOsc.type = 'triangle';
      latchOsc.frequency.setValueAtTime(1250, now + 0.25);
      latchOsc.frequency.exponentialRampToValueAtTime(340, now + 0.285);
      latchGain.gain.setValueAtTime(0.06, now + 0.25);
      latchGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.295);
      latchOsc.connect(latchGain);
      latchGain.connect(ctx.destination);
      latchOsc.start(now + 0.25);
      latchOsc.stop(now + 0.31);
    } catch {
      // Ignore audio scheduling errors
    }
  }

  public playThresholdChime(): void {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(293.66, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.25);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.018, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.65);
    } catch {
      // Ignore audio scheduling errors
    }
  }
}

export const ambientAudio = new ArchitecturalAudioEngine();
