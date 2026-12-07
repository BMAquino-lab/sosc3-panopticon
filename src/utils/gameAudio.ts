import type { SceneMood } from '../types';

export type GameSfx = 'choiceHover' | 'choice' | 'codex' | 'step' | 'ui';

export interface VoiceProgressEvent {
  playing: boolean;
  progress: number;
  ended: boolean;
}

type WebkitWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

class GameAudioEngine {
  private ctx: AudioContext | null = null;
  private musicMaster: GainNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private musicEnabled = true;
  private voiceEnabled = true;
  private voiceEl: HTMLAudioElement | null = null;
  private voiceStateListeners = new Set<(playing: boolean) => void>();
  private voiceProgressListeners = new Set<(ev: VoiceProgressEvent) => void>();

  public isMusicEnabled(): boolean {
    return this.musicEnabled;
  }

  public isVoiceEnabled(): boolean {
    return this.voiceEnabled;
  }

  public subscribeVoiceState(cb: (playing: boolean) => void): () => void {
    this.voiceStateListeners.add(cb);
    return () => this.voiceStateListeners.delete(cb);
  }

  public subscribeVoiceProgress(cb: (ev: VoiceProgressEvent) => void): () => void {
    this.voiceProgressListeners.add(cb);
    return () => this.voiceProgressListeners.delete(cb);
  }

  private emitVoiceState(playing: boolean): void {
    this.voiceStateListeners.forEach((cb) => cb(playing));
  }

  private emitVoiceProgress(ev: VoiceProgressEvent): void {
    this.voiceProgressListeners.forEach((cb) => cb(ev));
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;
    try {
      const AudioCtor = window.AudioContext || (window as WebkitWindow).webkitAudioContext;
      if (!AudioCtor) return null;
      const ctx = new AudioCtor();
      const master = ctx.createGain();
      master.gain.value = this.musicEnabled ? 0.08 : 0.0001;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 390;

      // Soft warm acoustic-piano-like pad fifth (F2 + C3)
      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = 87.31;

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.value = 130.81;

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(master);
      master.connect(ctx.destination);

      osc1.start();
      osc2.start();

      this.ctx = ctx;
      this.musicMaster = master;
      this.osc1 = osc1;
      this.osc2 = osc2;
      this.filter = filter;
      return ctx;
    } catch {
      return null;
    }
  }

  public unlockFromGesture(): void {
    const ctx = this.ensureAudioContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
  }

  public setMusicEnabled(next: boolean): boolean {
    this.musicEnabled = Boolean(next);
    const ctx = this.ensureAudioContext();
    if (ctx && this.musicMaster) {
      if (this.musicEnabled && ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
      this.musicMaster.gain.setTargetAtTime(
        this.musicEnabled ? 0.08 : 0.0001,
        ctx.currentTime,
        0.16
      );
    }
    return this.musicEnabled;
  }

  public setVoiceEnabled(next: boolean): boolean {
    this.voiceEnabled = Boolean(next);
    if (!this.voiceEnabled) {
      this.stopVoice();
    }
    return this.voiceEnabled;
  }

  public setMood(mood: SceneMood): void {
    if (!this.ctx || !this.osc1 || !this.osc2 || !this.filter) return;
    const t = this.ctx.currentTime;
    const moodMap: Record<SceneMood, [number, number, number]> = {
      morning: [98.0, 146.83, 440],
      campus: [110.0, 164.81, 470],
      tension: [82.41, 123.47, 320],
      night: [73.42, 110.0, 310],
      dawn: [130.81, 196.0, 560],
      overcast: [92.5, 138.59, 360],
      trapped: [65.41, 98.0, 270],
    };
    const [f1, f2, cutoff] = moodMap[mood];
    try {
      this.osc1.frequency.setTargetAtTime(f1, t, 0.75);
      this.osc2.frequency.setTargetAtTime(f2, t, 0.75);
      this.filter.frequency.setTargetAtTime(cutoff, t, 0.75);
    } catch {
      // Ignore audio transitions if context not ready
    }
  }

  public playSfx(sfx: GameSfx): void {
    if (!this.musicEnabled) return;
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;

      if (sfx === 'choiceHover') {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.045);
        g.gain.setValueAtTime(0.018, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.065);
      } else if (sfx === 'choice' || sfx === 'step' || sfx === 'ui') {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(sfx === 'choice' ? 440 : 392, now);
        osc.frequency.exponentialRampToValueAtTime(sfx === 'choice' ? 587 : 494, now + 0.08);
        g.gain.setValueAtTime(0.045, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (sfx === 'codex') {
        [440, 554.37, 659.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const cg = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.045);
          cg.gain.setValueAtTime(0.04, now + i * 0.045);
          cg.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.045 + 0.24);
          osc.connect(cg);
          cg.connect(ctx.destination);
          osc.start(now + i * 0.045);
          osc.stop(now + i * 0.045 + 0.26);
        });
      }
    } catch {
      // Ignore Web Audio runtime issues
    }
  }

  public stopVoice(): void {
    if (this.voiceEl) {
      try {
        this.voiceEl.pause();
        this.voiceEl.currentTime = 0;
        this.voiceEl.src = '';
      } catch {
        // Ignore
      }
      this.voiceEl = null;
    }
    this.emitVoiceState(false);
    this.emitVoiceProgress({ playing: false, progress: 0, ended: false });
  }

  public playVoice(voiceFile?: string): void {
    this.stopVoice();
    if (!this.voiceEnabled || !voiceFile || typeof Audio === 'undefined') return;
    try {
      const audio = new Audio(`./media/vn_voice/${voiceFile}`);
      audio.volume = 0.98;
      this.voiceEl = audio;

      const handleTimeUpdate = () => {
        if (this.voiceEl !== audio) return;
        const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 12;
        const progress = Math.min(1, Math.max(0, audio.currentTime / dur));
        this.emitVoiceProgress({ playing: !audio.paused, progress, ended: false });
      };

      const handleEnded = () => {
        if (this.voiceEl !== audio) return;
        this.emitVoiceState(false);
        this.emitVoiceProgress({ playing: false, progress: 1, ended: true });
      };

      audio.addEventListener('play', () => {
        if (this.voiceEl !== audio) return;
        this.emitVoiceState(true);
        this.emitVoiceProgress({ playing: true, progress: 0, ended: false });
      });
      audio.addEventListener('timeupdate', handleTimeUpdate);
      audio.addEventListener('ended', handleEnded);
      audio.addEventListener('pause', () => {
        if (this.voiceEl !== audio) return;
        this.emitVoiceState(false);
      });
      audio.addEventListener('error', () => {
        if (this.voiceEl !== audio) return;
        this.emitVoiceState(false);
        this.emitVoiceProgress({ playing: false, progress: 0, ended: false });
      });

      if (this.ctx && this.musicMaster && this.musicEnabled) {
        this.musicMaster.gain.setTargetAtTime(0.032, this.ctx.currentTime, 0.22);
        const restore = () => {
          if (this.ctx && this.musicMaster && this.musicEnabled) {
            this.musicMaster.gain.setTargetAtTime(0.08, this.ctx.currentTime, 0.35);
          }
        };
        audio.addEventListener('ended', restore, { once: true });
        audio.addEventListener('pause', restore, { once: true });
      }

      void audio.play().catch(() => {
        if (this.voiceEl !== audio) return;
        this.emitVoiceState(false);
        this.emitVoiceProgress({ playing: false, progress: 0, ended: false });
      });
    } catch {
      this.emitVoiceState(false);
    }
  }
}

export const gameAudio = new GameAudioEngine();
