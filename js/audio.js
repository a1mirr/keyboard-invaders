/* Tiny WebAudio synth — every sound is generated, no files needed. */
(function (KI) {
  'use strict';
  let ctx = null;
  let master = null;
  let noiseBuf = null;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }

  function tone(freq, dur, o) {
    o = o || {};
    const t0 = ctx.currentTime + (o.delay || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (o.end) osc.frequency.exponentialRampToValueAtTime(o.end, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(o.vol || 0.1, t0 + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  function noise(dur, o) {
    o = o || {};
    const t0 = ctx.currentTime + (o.delay || 0);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(o.freq || 1200, t0);
    if (o.endFreq) f.frequency.exponentialRampToValueAtTime(o.endFreq, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(o.vol || 0.2, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(master);
    src.start(t0);
    src.stop(t0 + dur + 0.03);
  }

  const SOUNDS = {
    key: () => tone(1300 + Math.random() * 300, 0.03, { type: 'triangle', vol: 0.045 }),
    wrong: () => tone(150, 0.16, { type: 'square', vol: 0.06, end: 90 }),
    word: () => {
      tone(660, 0.08, { type: 'triangle', vol: 0.06 });
      tone(990, 0.1, { type: 'triangle', vol: 0.06, delay: 0.06 });
    },
    perfect: () => [660, 880, 1320].forEach((f, i) => tone(f, 0.1, { type: 'triangle', vol: 0.06, delay: i * 0.055 })),
    shoot: () => tone(880, 0.05, { type: 'square', vol: 0.01, end: 440 }),
    missile: () => noise(0.35, { vol: 0.05, freq: 3000, endFreq: 700 }),
    explode: () => noise(0.35, { vol: 0.16, freq: 1400, endFreq: 200 }),
    bigExplode: () => {
      noise(1.1, { vol: 0.32, freq: 900, endFreq: 70 });
      tone(80, 0.8, { type: 'sine', vol: 0.18, end: 30 });
    },
    hit: () => {
      noise(0.22, { vol: 0.22, freq: 600, endFreq: 150 });
      tone(110, 0.2, { type: 'sawtooth', vol: 0.05, end: 60 });
    },
    levelup: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16, { type: 'triangle', vol: 0.07, delay: i * 0.08 })),
    nofuel: () => {
      tone(330, 0.18, { type: 'sawtooth', vol: 0.04, end: 160 });
      tone(330, 0.18, { type: 'sawtooth', vol: 0.04, end: 160, delay: 0.22 });
    },
    refuel: () => tone(440, 0.15, { type: 'sine', vol: 0.05, end: 880 }),
    alarm: () => {
      for (let i = 0; i < 3; i++) tone(440, 0.22, { type: 'square', vol: 0.035, end: 660, delay: i * 0.3 });
    },
  };

  KI.audio = {
    enabled: true,
    unlock() {
      if (!ensure()) return;
      if (ctx.state === 'suspended') ctx.resume();
    },
    play(name) {
      if (!this.enabled || !ctx || ctx.state !== 'running') return;
      const fn = SOUNDS[name];
      if (!fn) return;
      try {
        fn();
      } catch (e) {
        /* ignore audio glitches */
      }
    },
  };
})(window.KI);
