// Every effect is generated in the browser, so there are no audio files to download.
let ctx;
let noise;

export function unlock() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  if (!ctx) {
    ctx = new Ctx();
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  ctx.resume();
}

const envelope = (at, length, level) => {
  const g = ctx.createGain();
  const t = ctx.currentTime + at;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(level, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + length);
  g.connect(ctx.destination);
  return g;
};
const tone = (at, from, to, length, level = 0.12, type = 'sine') => {
  const o = ctx.createOscillator();
  const t = ctx.currentTime + at;
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + length);
  o.connect(envelope(at, length, level));
  o.start(t); o.stop(t + length);
};
const hiss = (at, freq, length, level = 0.2, q = 1) => {
  const s = ctx.createBufferSource();
  const f = ctx.createBiquadFilter();
  const t = ctx.currentTime + at;
  s.buffer = noise; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
  s.connect(f).connect(envelope(at, length, level));
  s.start(t); s.stop(t + length);
};

const effects = {
  camera: () => { hiss(0.25, 3200, 0.05, 0.5); hiss(0.33, 1800, 0.07, 0.4); tone(0.9, 1200, 1200, 0.09, 0.07); tone(1.7, 1200, 1200, 0.09, 0.05); },
  opencv: () => { for (let i = 0; i < 9; i++) tone(0.1 + i * 0.15, 500 + i * 70, 520 + i * 70, 0.05, 0.05, 'triangle'); },
  yolo: () => { tone(0.55, 660, 660, 0.12, 0.12); tone(0.72, 990, 990, 0.22, 0.12); },
  telegram: () => { hiss(0.1, 1400, 0.3, 0.12, 0.7); tone(0.55, 880, 1320, 0.12, 0.13); tone(0.7, 1320, 1760, 0.2, 0.1); },
  ultrasonic: () => { [0.05, 0.42, 0.79].forEach((t) => tone(t, 2100, 1500, 0.2, 0.08)); },
  tof: () => { tone(0.1, 1500, 1500, 0.04, 0.1, 'square'); tone(0.6, 1900, 1900, 0.04, 0.08, 'square'); },
  gps: () => { tone(0.3, 784, 784, 0.18, 0.1); tone(0.45, 1175, 1175, 0.3, 0.1); },
  motion: () => { hiss(0.05, 700, 0.35, 0.25); hiss(0.5, 1000, 0.35, 0.2); },
  pi: () => { [523, 659, 784].forEach((f, i) => tone(0.2 + i * 0.16, f, f, 0.12, 0.08, 'triangle')); },
  audio: () => {
    if (!window.speechSynthesis) return;
    const say = new SpeechSynthesisUtterance('Obstacle ahead');
    say.lang = 'en-IN'; say.rate = 1;
    speechSynthesis.speak(say);
  },
  vibration: () => { [0.05, 0.5, 0.95].forEach((t) => tone(t, 95, 90, 0.32, 0.22, 'sawtooth')); navigator.vibrate?.([300, 150, 300, 150, 300]); },
};

export const play = (name) => { if (ctx) effects[name]?.(); };
export const hush = () => { window.speechSynthesis?.cancel(); if (ctx) navigator.vibrate?.(0); };
