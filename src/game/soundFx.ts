import type { VfxEvent } from './types';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private getCtx(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public playMove() {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.065);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  public playCapture() {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  public playCheck() {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [587.33, 880].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.16, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.19);
    });
  }

  public playAbility(type: VfxEvent['vfxType']) {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'za_warudo') {
      // Heavy time-stop bass drop + ticking pulse
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(32, now + 0.55);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.62);

      // Clock ticks
      for (let i = 0; i < 3; i++) {
        const t = ctx.createOscillator();
        const tg = ctx.createGain();
        t.type = 'square';
        t.frequency.setValueAtTime(1100 - i * 160, now + 0.14 + i * 0.14);
        tg.gain.setValueAtTime(0.08, now + 0.14 + i * 0.14);
        tg.gain.exponentialRampToValueAtTime(0.001, now + 0.18 + i * 0.14);
        t.connect(tg);
        tg.connect(ctx.destination);
        t.start(now + 0.14 + i * 0.14);
        t.stop(now + 0.19 + i * 0.14);
      }
      return;
    }

    if (type === 'sniper_shot') {
      // Crisp supersonic rifle crack + metallic bolt click
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1800, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.16);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);

      const bolt = ctx.createOscillator();
      const bg = ctx.createGain();
      bolt.type = 'triangle';
      bolt.frequency.setValueAtTime(520, now + 0.18);
      bolt.frequency.exponentialRampToValueAtTime(920, now + 0.24);
      bg.gain.setValueAtTime(0.11, now + 0.18);
      bg.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      bolt.connect(bg);
      bg.connect(ctx.destination);
      bolt.start(now + 0.18);
      bolt.stop(now + 0.26);
      return;
    }

    if (type === 'lightning_storm') {
      [1650, 920, 1480].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.055);
        osc.frequency.exponentialRampToValueAtTime(110, now + idx * 0.055 + 0.14);
        gain.gain.setValueAtTime(0.22, now + idx * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.055);
        osc.stop(now + idx * 0.055 + 0.16);
      });
      return;
    }

    if (type === 'black_hole' || type === 'crimson_portal') {
      const sub = ctx.createOscillator();
      const sub2 = ctx.createOscillator();
      const gain = ctx.createGain();
      sub.type = 'sine';
      sub2.type = 'sawtooth';
      sub.frequency.setValueAtTime(180, now);
      sub.frequency.exponentialRampToValueAtTime(34, now + 0.58);
      sub2.frequency.setValueAtTime(95, now);
      sub2.frequency.exponentialRampToValueAtTime(220, now + 0.42);
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
      sub.connect(gain);
      sub2.connect(gain);
      gain.connect(ctx.destination);
      sub.start(now);
      sub2.start(now);
      sub.stop(now + 0.64);
      sub2.stop(now + 0.64);
      return;
    }

    if (type === 'frost_blizzard' || type === 'shield_dome' || type === 'arcane_runes') {
      [740, 987.77, 1318.5].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type === 'frost_blizzard' ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.045);
        osc.frequency.exponentialRampToValueAtTime(f * 1.18, now + idx * 0.045 + 0.24);
        gain.gain.setValueAtTime(0.15, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.26);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.27);
      });
      return;
    }

    if (type === 'phantom_slash' || type === 'anime_speedlines') {
      [1580, 1180, 1820].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, now + idx * 0.05);
        osc.frequency.exponentialRampToValueAtTime(160, now + idx * 0.05 + 0.11);
        gain.gain.setValueAtTime(0.19, now + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.13);
      });
      return;
    }

    if (type === 'omega_device') {
      const sub = ctx.createOscillator();
      const beam = ctx.createOscillator();
      const gain = ctx.createGain();
      sub.type = 'sawtooth';
      beam.type = 'sine';
      sub.frequency.setValueAtTime(160, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + 0.65);
      beam.frequency.setValueAtTime(880, now);
      beam.frequency.exponentialRampToValueAtTime(140, now + 0.55);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
      sub.connect(gain);
      beam.connect(gain);
      gain.connect(ctx.destination);
      sub.start(now);
      beam.start(now);
      sub.stop(now + 0.7);
      beam.stop(now + 0.7);
      return;
    }

    if (type === 'hologram_clone') {
      [520, 780, 1040, 1560].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.12, now + idx * 0.045 + 0.14);
        gain.gain.setValueAtTime(0.13, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.17);
      });
      return;
    }

    if (type === 'portal_laser_barrage') {
      [1420, 1180, 1680].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.065);
        osc.frequency.exponentialRampToValueAtTime(190, now + idx * 0.065 + 0.12);
        gain.gain.setValueAtTime(0.22, now + idx * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.065 + 0.13);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.065);
        osc.stop(now + idx * 0.065 + 0.14);
      });
      return;
    }

    if (type === 'cyber_glitch_hack') {
      [880, 1320, 620, 1760].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now + idx * 0.042);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.45, now + idx * 0.042 + 0.08);
        gain.gain.setValueAtTime(0.14, now + idx * 0.042);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.042 + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.042);
        osc.stop(now + idx * 0.042 + 0.1);
      });
      return;
    }

    if (type === 'celestial_meteor') {
      const sub = ctx.createOscillator();
      const roar = ctx.createOscillator();
      const gain = ctx.createGain();
      sub.type = 'triangle';
      roar.type = 'sawtooth';
      sub.frequency.setValueAtTime(260, now);
      sub.frequency.exponentialRampToValueAtTime(36, now + 0.52);
      roar.frequency.setValueAtTime(140, now);
      roar.frequency.exponentialRampToValueAtTime(42, now + 0.48);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      sub.connect(gain);
      roar.connect(gain);
      gain.connect(ctx.destination);
      sub.start(now);
      roar.start(now);
      sub.stop(now + 0.57);
      roar.stop(now + 0.57);
      return;
    }

    if (type === 'shadow_domain_slash') {
      [1740, 1280, 1980].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);
        osc.frequency.exponentialRampToValueAtTime(150, now + idx * 0.05 + 0.14);
        gain.gain.setValueAtTime(0.21, now + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.16);
      });
      return;
    }

    if (type === 'infernal_chains') {
      [920, 640, 1180].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.055);
        osc.frequency.exponentialRampToValueAtTime(95, now + idx * 0.055 + 0.14);
        gain.gain.setValueAtTime(0.22, now + idx * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.055);
        osc.stop(now + idx * 0.055 + 0.16);
      });
      return;
    }

    if (type === 'galactic_supernova') {
      const sub = ctx.createOscillator();
      const chime = ctx.createOscillator();
      const gain = ctx.createGain();
      sub.type = 'sine';
      chime.type = 'triangle';
      sub.frequency.setValueAtTime(140, now);
      sub.frequency.exponentialRampToValueAtTime(34, now + 0.62);
      chime.frequency.setValueAtTime(420, now);
      chime.frequency.exponentialRampToValueAtTime(1240, now + 0.34);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      sub.connect(gain);
      chime.connect(gain);
      gain.connect(ctx.destination);
      sub.start(now);
      chime.start(now);
      sub.stop(now + 0.66);
      chime.stop(now + 0.66);
      return;
    }

    if (type === 'chronos_shatter') {
      [1480, 1108.73, 880, 587.33].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.048);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.55, now + idx * 0.048 + 0.16);
        gain.gain.setValueAtTime(0.18, now + idx * 0.048);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.048 + 0.17);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.048);
        osc.stop(now + idx * 0.048 + 0.18);
      });
      return;
    }

    if (type === 'golden_requiem') {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);
        gain.gain.setValueAtTime(0.16, now + idx * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.04);
        osc.stop(now + idx * 0.04 + 0.3);
      });
      return;
    }

    if (type === 'tremor_quake') {
      const sub = ctx.createOscillator();
      const crack = ctx.createOscillator();
      const gain = ctx.createGain();
      sub.type = 'sine';
      crack.type = 'sawtooth';
      sub.frequency.setValueAtTime(110, now);
      sub.frequency.exponentialRampToValueAtTime(24, now + 0.55);
      crack.frequency.setValueAtTime(920, now);
      crack.frequency.exponentialRampToValueAtTime(95, now + 0.22);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
      sub.connect(gain);
      crack.connect(gain);
      gain.connect(ctx.destination);
      sub.start(now);
      crack.start(now);
      sub.stop(now + 0.6);
      crack.stop(now + 0.25);
      return;
    }

    if (type === 'sun_breathing') {
      const roar = ctx.createOscillator();
      const ring = ctx.createOscillator();
      const gain = ctx.createGain();
      roar.type = 'sawtooth';
      ring.type = 'triangle';
      roar.frequency.setValueAtTime(190, now);
      roar.frequency.exponentialRampToValueAtTime(52, now + 0.45);
      ring.frequency.setValueAtTime(660, now);
      ring.frequency.exponentialRampToValueAtTime(1180, now + 0.3);
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      roar.connect(gain);
      ring.connect(gain);
      gain.connect(ctx.destination);
      roar.start(now);
      ring.start(now);
      roar.stop(now + 0.5);
      ring.stop(now + 0.5);
      return;
    }

    if (type === 'thunder_godspeed') {
      [1820, 1440, 2100].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        osc.frequency.exponentialRampToValueAtTime(140, now + idx * 0.045 + 0.13);
        gain.gain.setValueAtTime(0.22, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.15);
      });
      return;
    }

    if (type === 'alchemy_transmute') {
      [440, 554.37, 659.25, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.045);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + idx * 0.045 + 0.18);
        gain.gain.setValueAtTime(0.16, now + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.045);
        osc.stop(now + idx * 0.045 + 0.24);
      });
      return;
    }

    if (type === 'cosmic_eclipse') {
      const sub = ctx.createOscillator();
      const shimmer = ctx.createOscillator();
      const gain = ctx.createGain();
      sub.type = 'sine';
      shimmer.type = 'sawtooth';
      sub.frequency.setValueAtTime(130, now);
      sub.frequency.exponentialRampToValueAtTime(26, now + 0.62);
      shimmer.frequency.setValueAtTime(360, now);
      shimmer.frequency.exponentialRampToValueAtTime(920, now + 0.36);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.64);
      sub.connect(gain);
      shimmer.connect(gain);
      gain.connect(ctx.destination);
      sub.start(now);
      shimmer.start(now);
      sub.stop(now + 0.66);
      shimmer.stop(now + 0.66);
      return;
    }

    if (type === 'ope_room') {
      [587.33, 880, 1174.66].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.45, now + idx * 0.05 + 0.24);
        gain.gain.setValueAtTime(0.15, now + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.3);
      });
      return;
    }

    if (type === 'adolla_burst') {
      const sub = ctx.createOscillator();
      const whoosh = ctx.createOscillator();
      const gain = ctx.createGain();
      sub.type = 'sawtooth';
      whoosh.type = 'triangle';
      sub.frequency.setValueAtTime(160, now);
      sub.frequency.exponentialRampToValueAtTime(38, now + 0.44);
      whoosh.frequency.setValueAtTime(420, now);
      whoosh.frequency.exponentialRampToValueAtTime(1260, now + 0.24);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      sub.connect(gain);
      whoosh.connect(gain);
      gain.connect(ctx.destination);
      sub.start(now);
      whoosh.start(now);
      sub.stop(now + 0.5);
      whoosh.stop(now + 0.5);
      return;
    }

    if (type === 'big_shot_beam') {
      [520, 780, 1040, 1560].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.65, now + idx * 0.04 + 0.12);
        gain.gain.setValueAtTime(0.14, now + idx * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.04);
        osc.stop(now + idx * 0.04 + 0.15);
      });
      return;
    }

    if (type === 'cosmic_judgment') {
      [261.63, 392.0, 523.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.035);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.5, now + idx * 0.035 + 0.52);
        gain.gain.setValueAtTime(0.18, now + idx * 0.035);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.035 + 0.56);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.035);
        osc.stop(now + idx * 0.035 + 0.58);
      });
      return;
    }

    if (type === 'dimensional_rift') {
      const sub = ctx.createOscillator();
      const warp = ctx.createOscillator();
      const gain = ctx.createGain();
      sub.type = 'sawtooth';
      warp.type = 'sine';
      sub.frequency.setValueAtTime(175, now);
      sub.frequency.exponentialRampToValueAtTime(32, now + 0.56);
      warp.frequency.setValueAtTime(640, now);
      warp.frequency.exponentialRampToValueAtTime(190, now + 0.42);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
      sub.connect(gain);
      warp.connect(gain);
      gain.connect(ctx.destination);
      sub.start(now);
      warp.start(now);
      sub.stop(now + 0.6);
      warp.stop(now + 0.6);
      return;
    }

    if (type === 'divine_judgement_slash') {
      [1680, 1240, 2120].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.048);
        osc.frequency.exponentialRampToValueAtTime(185, now + idx * 0.048 + 0.16);
        gain.gain.setValueAtTime(0.21, now + idx * 0.048);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.048 + 0.17);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.048);
        osc.stop(now + idx * 0.048 + 0.18);
      });
      return;
    }

    if (type === 'eldritch_storm') {
      const rumble = ctx.createOscillator();
      const shriek = ctx.createOscillator();
      const gain = ctx.createGain();
      rumble.type = 'triangle';
      shriek.type = 'sawtooth';
      rumble.frequency.setValueAtTime(135, now);
      rumble.frequency.exponentialRampToValueAtTime(28, now + 0.6);
      shriek.frequency.setValueAtTime(920, now);
      shriek.frequency.exponentialRampToValueAtTime(260, now + 0.45);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
      rumble.connect(gain);
      shriek.connect(gain);
      gain.connect(ctx.destination);
      rumble.start(now);
      shriek.start(now);
      rumble.stop(now + 0.64);
      shriek.stop(now + 0.64);
      return;
    }

    if (type === 'astral_nova') {
      [523.25, 783.99, 1046.5, 1567.98].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.042);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.15, now + idx * 0.042 + 0.28);
        gain.gain.setValueAtTime(0.16, now + idx * 0.042);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.042 + 0.32);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.042);
        osc.stop(now + idx * 0.042 + 0.34);
      });
      return;
    }

    if (type === 'doom_mystic_sigil') {
      [220, 329.63, 440, 659.25].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.035);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + idx * 0.035 + 0.34);
        gain.gain.setValueAtTime(0.14, now + idx * 0.035);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.035 + 0.38);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.035);
        osc.stop(now + idx * 0.035 + 0.4);
      });
      return;
    }

    if (type === 'battleworld_decree') {
      const boom = ctx.createOscillator();
      const chime = ctx.createOscillator();
      const gain = ctx.createGain();
      boom.type = 'sawtooth';
      chime.type = 'sine';
      boom.frequency.setValueAtTime(110, now);
      boom.frequency.exponentialRampToValueAtTime(36, now + 0.52);
      chime.frequency.setValueAtTime(880, now);
      chime.frequency.exponentialRampToValueAtTime(440, now + 0.55);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
      boom.connect(gain);
      chime.connect(gain);
      gain.connect(ctx.destination);
      boom.start(now);
      chime.start(now);
      boom.stop(now + 0.6);
      chime.stop(now + 0.6);
      return;
    }

    if (type === 'multiverse_portal_army') {
      [180, 270, 405, 540, 720].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.04);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.4, now + idx * 0.04 + 0.25);
        gain.gain.setValueAtTime(0.09, now + idx * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.04);
        osc.stop(now + idx * 0.04 + 0.3);
      });
      return;
    }

    if (type === 'chaos_reality_crush') {
      const sub = ctx.createOscillator();
      const grind = ctx.createOscillator();
      const gain = ctx.createGain();
      sub.type = 'triangle';
      grind.type = 'square';
      sub.frequency.setValueAtTime(92, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + 0.62);
      grind.frequency.setValueAtTime(240, now);
      grind.frequency.exponentialRampToValueAtTime(58, now + 0.55);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.64);
      sub.connect(gain);
      grind.connect(gain);
      gain.connect(ctx.destination);
      sub.start(now);
      grind.start(now);
      sub.stop(now + 0.66);
      grind.stop(now + 0.66);
      return;
    }

    if (type === 'reality_fracture_wave' || type === 'quantum_collapse') {
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === 'quantum_collapse' ? 'sine' : 'sawtooth';
      sub.type = 'triangle';
      osc.frequency.setValueAtTime(type === 'quantum_collapse' ? 980 : 420, now);
      osc.frequency.exponentialRampToValueAtTime(type === 'quantum_collapse' ? 110 : 75, now + 0.56);
      sub.frequency.setValueAtTime(115, now);
      sub.frequency.exponentialRampToValueAtTime(34, now + 0.58);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      osc.connect(gain);
      sub.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      sub.start(now);
      osc.stop(now + 0.62);
      sub.stop(now + 0.62);
      return;
    }

    if (type === 'celestial_judgment_beam' || type === 'entropy_nova') {
      const chord = type === 'celestial_judgment_beam' ? [261.6, 392, 523.2] : [130.8, 196, 293.7];
      for (const freq of chord) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type === 'celestial_judgment_beam' ? 'triangle' : 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * (type === 'celestial_judgment_beam' ? 1.5 : 0.48), now + 0.62);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.67);
      }
      return;
    }

    if (
      type === 'omniversal_ascension' ||
      type === 'oblivion_cross_blast' ||
      type === 'astral_obelisk_pulse' ||
      type === 'outer_god_collapse' ||
      type === 'eclipse_x_blast' ||
      type === 'chrono_nexus_wave' ||
      type === 'chain_lightning_arc' ||
      type === 'scp_reality_tear' ||
      type === 'supernova_starburst' ||
      type === 'prism_kaleidoscope' ||
      type === 'quantum_implosion' ||
      type === 'hydra_maelstrom' ||
      type === 'galaxia_vortex' ||
      type === 'aegis_sanctum_pulse' ||
      type === 'rift_cataclysm' ||
      type === 'mirror_dimension_fold' ||
      type === 'imperial_star_nova' ||
      type === 'chrono_sanctum_dome' ||
      type === 'singularity_collapse' ||
      type === 'star_blink_arc' ||
      type === 'eternity_star_burst' ||
      type === 'omega_sanctuary_aura' ||
      type === 'oblivion_cascade_wave' ||
      type === 'phase_ascension_flash' ||
      type === 'infinity_nova_burst' ||
      type === 'apex_dome_pulse' ||
      type === 'eclipse_rift_wave' ||
      type === 'transcend_warp_arc' ||
      type === 'singularity_nova_wave' ||
      type === 'sovereign_bastion_pulse' ||
      type === 'chrono_abyss_burst' ||
      type === 'omega_horizon_flash' ||
      type === 'omni_eclipse_wave' ||
      type === 'astral_bulwark_dome' ||
      type === 'reality_fracture_burst' ||
      type === 'zenith_rift_flash' ||
      type === 'celestial_horizon_wave' ||
      type === 'eternity_bastion_dome' ||
      type === 'chronos_fracture_burst' ||
      type === 'transcendent_apex_flash'
    ) {
      const freqs =
        type === 'omniversal_ascension' ||
        type === 'supernova_starburst' ||
        type === 'galaxia_vortex' ||
        type === 'imperial_star_nova' ||
        type === 'eternity_star_burst' ||
        type === 'infinity_nova_burst' ||
        type === 'singularity_nova_wave' ||
        type === 'omni_eclipse_wave' ||
        type === 'celestial_horizon_wave'
          ? [293.7, 440, 587.3, 880]
          : type === 'astral_obelisk_pulse' ||
              type === 'chrono_nexus_wave' ||
              type === 'prism_kaleidoscope' ||
              type === 'aegis_sanctum_pulse' ||
              type === 'mirror_dimension_fold' ||
              type === 'chrono_sanctum_dome' ||
              type === 'star_blink_arc' ||
              type === 'omega_sanctuary_aura' ||
              type === 'phase_ascension_flash' ||
              type === 'apex_dome_pulse' ||
              type === 'transcend_warp_arc' ||
              type === 'sovereign_bastion_pulse' ||
              type === 'omega_horizon_flash' ||
              type === 'astral_bulwark_dome' ||
              type === 'zenith_rift_flash' ||
              type === 'eternity_bastion_dome' ||
              type === 'transcendent_apex_flash'
            ? [329.6, 493.9, 659.3, 987.7]
            : type === 'chain_lightning_arc'
              ? [523.3, 698.5, 1046.5]
              : type === 'oblivion_cross_blast' ||
                  type === 'eclipse_x_blast' ||
                  type === 'rift_cataclysm' ||
                  type === 'singularity_collapse' ||
                  type === 'oblivion_cascade_wave' ||
                  type === 'eclipse_rift_wave' ||
                  type === 'chrono_abyss_burst' ||
                  type === 'reality_fracture_burst' ||
                  type === 'chronos_fracture_burst'
                ? [110, 164.8, 220]
                : type === 'hydra_maelstrom'
                  ? [92.5, 138.6, 185, 277.2]
                  : [82.4, 123.5, 185];
      const isRising =
        type === 'omniversal_ascension' ||
        type === 'astral_obelisk_pulse' ||
        type === 'chrono_nexus_wave' ||
        type === 'chain_lightning_arc' ||
        type === 'supernova_starburst' ||
        type === 'prism_kaleidoscope' ||
        type === 'galaxia_vortex' ||
        type === 'aegis_sanctum_pulse' ||
        type === 'mirror_dimension_fold' ||
        type === 'imperial_star_nova' ||
        type === 'chrono_sanctum_dome' ||
        type === 'star_blink_arc' ||
        type === 'eternity_star_burst' ||
        type === 'omega_sanctuary_aura' ||
        type === 'phase_ascension_flash' ||
        type === 'infinity_nova_burst' ||
        type === 'apex_dome_pulse' ||
        type === 'transcend_warp_arc' ||
        type === 'singularity_nova_wave' ||
        type === 'sovereign_bastion_pulse' ||
        type === 'omega_horizon_flash' ||
        type === 'omni_eclipse_wave' ||
        type === 'astral_bulwark_dome' ||
        type === 'zenith_rift_flash' ||
        type === 'celestial_horizon_wave' ||
        type === 'eternity_bastion_dome' ||
        type === 'transcendent_apex_flash';
      for (const freq of freqs) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = isRising ? 'triangle' : 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(
          freq * (isRising ? 1.48 : 0.4),
          now + 0.68
        );
        gain.gain.setValueAtTime(0.085, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.74);
      }
      return;
    }

    if (
      type === 'dragon_breath' ||
      type === 'tsunami_wave' ||
      type === 'solar_supernova' ||
      type === 'orbital_laser'
    ) {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = type === 'orbital_laser' ? 'sawtooth' : 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(type === 'orbital_laser' ? 680 : 210, now);
      osc1.frequency.exponentialRampToValueAtTime(46, now + 0.48);
      osc2.frequency.setValueAtTime(120, now);
      osc2.frequency.exponentialRampToValueAtTime(380, now + 0.28);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.54);
      osc2.stop(now + 0.54);
      return;
    }

    if (
      type === 'cleave' ||
      type === 'knives' ||
      type === 'slash' ||
      type === 'roaring_slash' ||
      type === 'rage_slash' ||
      type === 'beast_slash' ||
      type === 'reaper_scythe' ||
      type === 'rider_charge' ||
      type === 'silk_needle'
    ) {
      // Crisp metallic blade slice
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(type === 'reaper_scythe' ? 980 : 1350, now);
      osc.frequency.exponentialRampToValueAtTime(type === 'reaper_scythe' ? 140 : 220, now + 0.16);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
      return;
    }

    if (
      type === 'hollow_purple' ||
      type === 'infinite_void' ||
      type === 'kamehameha' ||
      type === 'plasma_beam' ||
      type === 'void_flood' ||
      type === 'dark_fountain' ||
      type === 'unibeam' ||
      type === 'gaster_blaster' ||
      type === 'chaos_magic' ||
      type === 'infinity_snap' ||
      type === 'angel_sword' ||
      type === 'reverse_time' ||
      type === 'orb_erase' ||
      type === 'red_laser' ||
      type === 'ufo_beam' ||
      type === 'vira_spikes' ||
      type === 'cerberus_charge' ||
      type === 'phoenix_fire' ||
      type === 'necro_ritual' ||
      type === 'scp_cure' ||
      type === 'hex_magic' ||
      type === 'soul_void' ||
      type === 'radiance_light' ||
      type === 'scarlet_flame' ||
      type === 'force_choke' ||
      type === 'arcade_volt'
    ) {
      // Deep resonant energy surge
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(90, now);
      osc1.frequency.exponentialRampToValueAtTime(340, now + 0.38);
      osc2.frequency.setValueAtTime(180, now);
      osc2.frequency.exponentialRampToValueAtTime(60, now + 0.48);
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.54);
      osc2.stop(now + 0.54);
      return;
    }

    if (type === 'checkmate_da') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.08);
        gain.gain.setValueAtTime(0.22, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.36);
      });
      return;
    }

    // Heavy impact (Road Roller, Serious Punch, Table Flip, Meteor, Malevolent Shrine)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(28, now + 0.34);
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  public playRelicProc() {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);
      gain.gain.setValueAtTime(0.14, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.17);
    });
  }

  public playArenaEvent() {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.18);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.36);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  public playMissionComplete() {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [587.33, 739.99, 880, 1174.66].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.065);
      gain.gain.setValueAtTime(0.18, now + idx * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.065 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.25);
    });
  }

  public playAchievementUnlock() {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [440, 554.37, 659.25, 880, 1108.73].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.17, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.33);
    });
  }
}

export const soundFx = new SoundEngine();
