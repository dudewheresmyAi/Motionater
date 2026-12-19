/**
 * Procedural audio generator (Mode B placeholders) — fully deterministic.
 * Synthesises the original score, the three-note brand mnemonic and every
 * SFX referenced in src/audio/AudioCueSheet.ts as 48 kHz / 24-bit stereo WAV.
 *
 *   node scripts/generate-audio.ts
 *
 * Replace with licensed score / sound design for broadcast.
 */
import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { CUES } from "../src/audio/AudioCueSheet.ts";

const SR = 48000;
const OUT = join(import.meta.dirname, "..", "public", "audio");
const SFX = join(OUT, "sfx");
mkdirSync(SFX, { recursive: true });

type Stereo = [Float32Array, Float32Array];
const TAU = Math.PI * 2;

// ── deterministic noise ──
const rng = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return (((t ^ (t >>> 14)) >>> 0) / 4294967296) * 2 - 1;
  };
};

const buf = (sec: number): Stereo => [new Float32Array(Math.ceil(sec * SR)), new Float32Array(Math.ceil(sec * SR))];
const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/** RBJ biquad, coefficients may be updated per block. */
class Biquad {
  b0 = 1; b1 = 0; b2 = 0; a1 = 0; a2 = 0; x1 = 0; x2 = 0; y1 = 0; y2 = 0;
  set(type: "lp" | "hp" | "bp", f: number, q: number) {
    const w = (TAU * Math.min(f, SR * 0.45)) / SR;
    const c = Math.cos(w), s = Math.sin(w), al = s / (2 * q);
    let b0, b1, b2;
    if (type === "lp") { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; }
    else if (type === "hp") { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; }
    else { b0 = al; b1 = 0; b2 = -al; }
    const a0 = 1 + al;
    this.b0 = b0 / a0; this.b1 = b1 / a0; this.b2 = b2 / a0; this.a1 = (-2 * c) / a0; this.a2 = (1 - al) / a0;
    return this;
  }
  p(x: number) {
    const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2;
    this.x2 = this.x1; this.x1 = x; this.y2 = this.y1; this.y1 = y;
    return y;
  }
}

/** Schroeder/Freeverb-style stereo reverb. */
const reverb = (src: Stereo, mix = 0.3, size = 1, damp = 0.4): Stereo => {
  const tail = 2.5 * size;
  const out = buf(src[0].length / SR + tail);
  const combs = [1557, 1617, 1491, 1422, 1277, 1356, 1188, 1116];
  const aps = [556, 441, 341, 225];
  for (let ch = 0; ch < 2; ch++) {
    const spread = ch * 23;
    const cb = combs.map((d) => ({ b: new Float32Array(Math.round((d + spread) * size * (SR / 44100))), i: 0, f: 0 }));
    const ab = aps.map((d) => ({ b: new Float32Array(Math.round((d + spread) * (SR / 44100))), i: 0 }));
    const fb = 0.84;
    const N = out[ch].length;
    for (let n = 0; n < N; n++) {
      const x = n < src[ch].length ? src[ch][n] * 0.015 : 0;
      let y = 0;
      for (const c of cb) {
        const o = c.b[c.i];
        c.f = o * (1 - damp) + c.f * damp;
        c.b[c.i] = x + c.f * fb;
        c.i = (c.i + 1) % c.b.length;
        y += o;
      }
      for (const a of ab) {
        const o = a.b[a.i];
        const v = y + o * 0.5;
        a.b[a.i] = v;
        a.i = (a.i + 1) % a.b.length;
        y = o - v * 0.5;
      }
      const dry = n < src[ch].length ? src[ch][n] : 0;
      out[ch][n] = dry * (1 - mix * 0.5) + y * mix;
    }
  }
  return out;
};

const env = (t: number, a: number, d: number) => (t < 0 ? 0 : t < a ? t / a : Math.exp(-(t - a) / d));
const add = (dst: Stereo, src: Stereo, at = 0, gain = 1, pan = 0) => {
  const o = Math.round(at * SR);
  const gl = gain * Math.cos(((pan + 1) * Math.PI) / 4) * Math.SQRT2;
  const gr = gain * Math.sin(((pan + 1) * Math.PI) / 4) * Math.SQRT2;
  for (let i = 0; i < src[0].length && i + o < dst[0].length; i++) {
    if (i + o < 0) continue;
    dst[0][i + o] += src[0][i] * gl;
    dst[1][i + o] += src[1][i] * gr;
  }
};

const normalize = (s: Stereo, peakDb = -3) => {
  let m = 0;
  for (const ch of s) for (const v of ch) m = Math.max(m, Math.abs(v));
  const g = m > 0 ? Math.pow(10, peakDb / 20) / m : 1;
  for (const ch of s) for (let i = 0; i < ch.length; i++) ch[i] *= g;
  return s;
};

/** Soft-knee limiter to control true peaks. */
const limit = (s: Stereo, ceiling = 0.89) => {
  for (const ch of s) for (let i = 0; i < ch.length; i++) ch[i] = ceiling * Math.tanh(ch[i] / ceiling);
  return s;
};

const fadeEdges = (s: Stereo, fin = 0.004, fout = 0.05) => {
  const N = s[0].length, a = Math.round(fin * SR), b = Math.round(fout * SR);
  for (const ch of s) {
    for (let i = 0; i < a && i < N; i++) ch[i] *= i / a;
    for (let i = 0; i < b && i < N; i++) ch[N - 1 - i] *= i / b;
  }
  return s;
};

const writeWav = (path: string, s: Stereo) => {
  const N = s[0].length;
  const data = Buffer.alloc(N * 6);
  for (let i = 0; i < N; i++) {
    for (let ch = 0; ch < 2; ch++) {
      const v = Math.max(-1, Math.min(1, s[ch][i]));
      const q = Math.round(v * 8388607);
      data.writeIntLE(q, i * 6 + ch * 3, 3);
    }
  }
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + data.length, 4); h.write("WAVE", 8);
  h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22);
  h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 6, 28); h.writeUInt16LE(6, 32); h.writeUInt16LE(24, 34);
  h.write("data", 36); h.writeUInt32LE(data.length, 40);
  writeFileSync(path, Buffer.concat([h, data]));
};

// ── voices ──
const tone = (sec: number, f: number | ((t: number) => number), amp: (t: number) => number, partials: Array<[number, number]> = [[1, 1]], detune = 0): Stereo => {
  const o = buf(sec);
  const ph = partials.map(() => [0, 0]);
  for (let i = 0; i < o[0].length; i++) {
    const t = i / SR;
    const base = typeof f === "number" ? f : f(t);
    const a = amp(t);
    for (let ch = 0; ch < 2; ch++) {
      const d = 1 + (ch === 0 ? -detune : detune);
      let v = 0;
      partials.forEach(([r, g], k) => {
        ph[k][ch] += (TAU * base * r * d) / SR;
        v += Math.sin(ph[k][ch]) * g;
      });
      o[ch][i] = v * a;
    }
  }
  return o;
};

const noise = (sec: number, seed: number, type: "lp" | "hp" | "bp", f: (t: number) => number, q: number, amp: (t: number) => number): Stereo => {
  const o = buf(sec);
  for (let ch = 0; ch < 2; ch++) {
    const r = rng(seed + ch * 97);
    const bq = new Biquad();
    for (let i = 0; i < o[ch].length; i++) {
      const t = i / SR;
      if (i % 64 === 0) bq.set(type, f(t), q);
      o[ch][i] = bq.p(r()) * amp(t);
    }
  }
  return o;
};

const fmBell = (sec: number, f: number, ratio = 3.5, index = 2.2, decay = 1.4): Stereo => {
  const o = buf(sec);
  for (let i = 0; i < o[0].length; i++) {
    const t = i / SR;
    const e = env(t, 0.004, decay);
    const m = Math.sin(TAU * f * ratio * t) * index * Math.exp(-t / (decay * 0.35));
    const v = Math.sin(TAU * f * t + m) * e + 0.25 * Math.sin(TAU * f * 2.001 * t) * env(t, 0.004, decay * 0.5);
    o[0][i] = v;
    o[1][i] = v;
  }
  return o;
};

const sfx: Record<string, () => Stereo> = {
  "sub-swell": () => {
    const a = tone(4.2, (t) => 38 + 2 * t, (t) => Math.sin(Math.min(1, t / 2.6) * Math.PI * 0.5) * Math.exp(-Math.max(0, t - 2.8) / 0.6), [[1, 1], [2, 0.25]]);
    add(a, noise(4.2, 3, "lp", () => 120, 0.7, (t) => 0.25 * env(t, 1.8, 1.2)));
    return a;
  },
  shimmer: () => {
    const r = rng(11);
    const parts: Array<[number, number]> = Array.from({ length: 12 }, () => [1 + Math.abs(r()) * 2.6, 0.08 + Math.abs(r()) * 0.08]);
    const a = tone(2.4, 2400, (t) => env(t, 0.35, 0.7) * (0.8 + 0.2 * Math.sin(TAU * 7 * t)), parts, 0.002);
    add(a, noise(2.4, 5, "bp", (t) => 7000 + 2000 * t, 4, (t) => 0.5 * env(t, 0.25, 0.5)));
    return reverb(a, 0.45, 1.2);
  },
  "glass-resonance": () => reverb(tone(2.6, 1180, (t) => env(t, 0.01, 0.9), [[1, 0.6], [2.76, 0.3], [5.4, 0.12]], 0.001), 0.4),
  "logo-tone": () => reverb(tone(2.4, midi(76), (t) => env(t, 0.03, 0.8), [[1, 0.7], [2, 0.25], [3, 0.08]], 0.0015), 0.5, 1.3),
  "mech-separate": () => {
    const a = noise(0.8, 21, "bp", () => 3800, 2, (t) => env(t, 0.0008, 0.008));
    add(a, tone(0.8, 120, (t) => 0.6 * env(t, 0.002, 0.06)));
    add(a, noise(0.8, 22, "bp", () => 5200, 3, (t) => env(t - 0.17, 0.0008, 0.01)), 0);
    add(a, noise(0.8, 23, "lp", (t) => 600 + 3000 * t, 0.7, (t) => 0.25 * Math.sin(Math.min(1, t / 0.7) * Math.PI)));
    return reverb(a, 0.25, 0.6);
  },
  ...Object.fromEntries(
    Array.from({ length: 6 }, (_, i) => [
      `led-tick-${i + 1}`,
      () => {
        const a = tone(0.5, 2900 + i * 220, (t) => env(t, 0.001, 0.035), [[1, 1], [2, 0.2]]);
        add(a, noise(0.5, 40 + i, "hp", () => 6000, 0.7, (t) => 0.3 * env(t, 0.0005, 0.004)));
        return reverb(a, 0.35, 0.7);
      },
    ]),
  ),
  "led-uv": () => reverb(tone(1.6, midi(83), (t) => env(t, 0.05, 0.4), [[1, 0.5], [1.5, 0.3], [2, 0.2]], 0.004), 0.5),
  "spectral-sweep": () => noise(1.3, 51, "bp", (t) => 400 * Math.pow(15, t / 1.1), 3, (t) => Math.sin(Math.min(1, t / 1.2) * Math.PI) * 0.9),
  "lens-rise": () => {
    const a = tone(0.9, (t) => 180 + 700 * Math.pow(t / 0.9, 2), (t) => 0.35 * Math.pow(t / 0.9, 1.5), [[1, 1], [2, 0.3]]);
    add(a, noise(0.9, 61, "bp", (t) => 800 + 6000 * (t / 0.9), 1.2, (t) => 0.6 * Math.pow(t / 0.9, 2)));
    return a;
  },
  "lens-impact": () => {
    const a = tone(2, (t) => 62 * Math.exp(-t * 1.5) + 34, (t) => env(t, 0.004, 0.45), [[1, 1], [2, 0.2]]);
    add(a, noise(2, 71, "lp", () => 900, 0.7, (t) => 0.35 * env(t, 0.002, 0.05)));
    return reverb(a, 0.3, 1.4);
  },
  "connect-pulse": () => reverb(tone(1.4, 880, (t) => env(t, 0.08, 0.25) * (0.6 + 0.4 * Math.cos(TAU * 2 * t)), [[1, 1], [2, 0.15]]), 0.5),
  transmission: () => reverb(noise(1.4, 81, "bp", (t) => 1800 + 4500 * t, 2.5, (t) => Math.sin(Math.min(1, t / 1.3) * Math.PI) * 0.7), 0.4),
  "connect-confirm": () => {
    const a = fmBell(1.8, midi(88), 2, 0.8, 0.6);
    add(a, fmBell(1.8, midi(95), 2, 0.6, 0.6), 0.12, 0.7);
    return reverb(a, 0.45);
  },
  "whoosh-push": () => noise(1.0, 91, "lp", (t) => 300 + 4000 * Math.min(1, t / 0.6), 0.9, (t) => Math.sin(Math.min(1, t / 0.9) * Math.PI) * 0.9),
  scan: () => {
    const a = noise(1.4, 101, "bp", () => 3200, 4, (t) => (0.5 + 0.5 * Math.sign(Math.sin(TAU * 28 * t))) * Math.sin(Math.min(1, t / 1.3) * Math.PI) * 0.6);
    add(a, tone(1.4, 1500, (t) => 0.06 * Math.sin(Math.min(1, t / 1.3) * Math.PI)));
    return reverb(a, 0.3);
  },
  "analysis-tone": () => reverb(tone(1.0, midi(93), (t) => env(t, 0.004, 0.12), [[1, 1], [3, 0.1]]), 0.45),
  "data-morph": () => reverb(tone(1.2, (t) => 1500 + 2500 * t, (t) => 0.4 * env(t, 0.2, 0.3), [[1, 0.6], [1.5, 0.3]], 0.003), 0.5),
  "ui-place": () => reverb(tone(0.5, 2600, (t) => env(t, 0.001, 0.045), [[1, 1], [2.02, 0.4]]), 0.3, 0.6),
  ...Object.fromEntries(
    [76, 80, 83, 85, 88].map((m, i) => [
      `data-note-${i + 1}`,
      () => reverb(tone(1.8, midi(m), (t) => env(t, 0.01, 0.5), [[1, 0.8], [2, 0.18], [3, 0.06]], 0.0012), 0.5),
    ]),
  ),
  "summary-resolve": () => {
    const a = buf(3);
    [76, 80, 83, 88].forEach((m, i) => add(a, fmBell(3, midi(m), 1.5, 0.6, 1.2), i * 0.04, 0.35));
    return reverb(a, 0.5, 1.3);
  },
  "whoosh-soft": () => noise(1.0, 111, "lp", (t) => 400 + 2200 * Math.min(1, t / 0.5), 0.7, (t) => Math.sin(Math.min(1, t / 0.9) * Math.PI) * 0.6),
  "air-move": () => noise(1.6, 121, "lp", (t) => 500 + 500 * Math.sin(Math.min(1, t / 1.5) * Math.PI), 0.7, (t) => Math.sin(Math.min(1, t / 1.5) * Math.PI) * 0.7),
  "tactile-click": () => {
    const a = noise(0.4, 131, "bp", () => 2500, 2, (t) => env(t, 0.0005, 0.006));
    add(a, tone(0.4, 180, (t) => 0.4 * env(t, 0.001, 0.03)));
    return reverb(a, 0.2, 0.5);
  },
  "acrylic-contact": () => {
    const a = noise(1.2, 141, "bp", () => 2600, 1.5, (t) => env(t, 0.0005, 0.01));
    add(a, tone(1.2, 1820, (t) => 0.25 * env(t, 0.001, 0.18), [[1, 1], [1.87, 0.5], [3.1, 0.2]]));
    add(a, tone(1.2, 92, (t) => 0.5 * env(t, 0.002, 0.08)));
    return reverb(a, 0.3, 0.8);
  },
  "transition-tone": () => reverb(tone(2.6, midi(52), (t) => Math.sin(Math.min(1, t / 2.4) * Math.PI) * 0.6, [[1, 1], [1.5, 0.5], [2, 0.2]], 0.002), 0.5, 1.3),
  "brand-signature": () => {
    // B4 → E5 → G#5: an ascending major resolution, the ELiTE mnemonic.
    const a = buf(4.5);
    [71, 76, 80].forEach((m, i) => add(a, fmBell(4.2 - i * 0.22, midi(m), 3.5, 1.6, 1.6), i * 0.22, 0.42, -0.25 + i * 0.25));
    add(a, tone(4.5, midi(40), (t) => 0.32 * env(t - 0.44, 0.3, 1.3), [[1, 1], [2, 0.3]]), 0);
    add(a, tone(4.5, midi(88), (t) => 0.06 * env(t - 0.44, 0.6, 1.2), [[1, 1]], 0.002), 0);
    return reverb(a, 0.5, 1.5);
  },
};

// ── score ──
const score = (): Stereo => {
  const D = 30.5;
  const out = buf(D);
  // Sub drone (E1), with act swells.
  add(out, tone(D, midi(28), (t) => {
    const intro = Math.min(1, t / 3.5);
    const swell = 0.75 + 0.25 * Math.sin(Math.min(1, t / 30) * Math.PI);
    return 0.42 * intro * swell * (t > 29.2 ? Math.max(0, (30.4 - t) / 1.2) : 1);
  }, [[1, 1], [2, 0.18]]));
  // Pads
  const chords: Array<[number, number, number[], number]> = [
    [0, 4.4, [40, 47], 0.05],
    [4, 9.4, [52, 55, 59, 66], 0.06],
    [9, 15.4, [48, 52, 55, 59, 64], 0.065],
    [15, 18.8, [55, 59, 62, 66], 0.07],
    [18.5, 22.4, [45, 60, 64, 67, 71], 0.07],
    [22, 27.4, [48, 55, 62, 64, 71], 0.065],
    [27, 30.5, [40, 47, 56, 59, 66, 64], 0.06],
  ];
  const r = rng(7);
  for (const [s, e, notes, g] of chords) {
    const len = e - s + 1.6;
    for (const n of notes) {
      const v = tone(len, midi(n), (t) => g * Math.min(1, t / 1.4) * Math.min(1, Math.max(0, (e - s + 1.5 - t) / 1.5)), [[1, 1], [2, 0.28], [3, 0.1], [4, 0.05]], 0.0018);
      const lp = new Biquad().set("lp", 1600 + (n - 40) * 40, 0.7);
      const lp2 = new Biquad().set("lp", 1600 + (n - 40) * 40, 0.7);
      for (let i = 0; i < v[0].length; i++) { v[0][i] = lp.p(v[0][i]); v[1][i] = lp2.p(v[1][i]); }
      add(out, v, s, 1, r() * 0.5);
    }
  }
  // Precise arpeggio (analytical acts), eighths at 120 bpm.
  const arpTones: Array<[number, number, number[]]> = [
    [4, 9, [64, 71, 67, 74, 66, 71]],
    [9, 15, [60, 67, 64, 71, 76, 71]],
    [15, 18.5, [67, 71, 74, 78]],
    [18.5, 22, [69, 72, 76, 79, 83, 79]],
  ];
  for (const [s, e, seq] of arpTones) {
    let k = 0;
    for (let t = s; t < e; t += 0.25, k++) {
      const m = seq[k % seq.length];
      const actGain = t < 9 ? 0.035 : t < 15 ? 0.045 : 0.04;
      const pl = tone(0.9, midi(m), (x) => actGain * env(x, 0.003, 0.17), [[1, 1], [2, 0.3], [3, 0.05]]);
      add(out, pl, t, 1, k % 2 === 0 ? -0.35 : 0.35);
    }
  }
  // Glass harmonics (Act I mystery)
  for (let i = 0; i < 7; i++) {
    const t = 0.8 + i * 1.15 + Math.abs(r()) * 0.4;
    add(out, tone(2.5, midi(88 + [0, 3, 7, 12, 5, 10, 15][i]), (x) => 0.018 * env(x, 0.02, 0.9)), t, 1, r() * 0.8);
  }
  // Air bed (Act V lift)
  add(out, noise(D, 9, "bp", () => 5000, 0.6, (t) => 0.035 * Math.max(0, Math.sin(Math.min(1, Math.max(0, (t - 21) / 7)) * Math.PI))));
  return reverb(out, 0.35, 1.6);
};

// ── render ──
const written = new Set<string>();
for (const c of CUES) {
  if (written.has(c.file)) continue;
  const gen = sfx[c.file];
  if (!gen) throw new Error(`No generator for cue "${c.file}"`);
  const s = fadeEdges(limit(normalize(gen(), -3)));
  writeWav(join(SFX, `${c.file}.wav`), s);
  written.add(c.file);
}
copyFileSync(join(SFX, "brand-signature.wav"), join(OUT, "brand-signature.wav"));
const sc = score();
writeWav(join(OUT, "cinematic-score.wav"), fadeEdges(limit(normalize(sc, -4), 0.85), 0.01, 0.6));
console.log(`Wrote ${written.size} SFX + score + brand signature to ${OUT}`);
