// Tiny synthesized sound effects and particle bursts. No audio files, no libraries.
(function () {
  let ctx;
  let muted = false;
  function tone(freq, at, length, type = 'sine', volume = 0.08) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, ctx.currentTime + at);
    g.gain.setValueAtTime(volume, ctx.currentTime + at);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + length);
    o.connect(g).connect(ctx.destination);
    o.start(ctx.currentTime + at);
    o.stop(ctx.currentTime + at + length);
  }
  const sounds = {
    pop: () => tone(520, 0, 0.08, 'triangle', 0.05),
    right: () => [660, 880, 1320].forEach((f, i) => tone(f, i * 0.07, 0.18, 'triangle')),
    wrong: () => [220, 160].forEach((f, i) => tone(f, i * 0.12, 0.18, 'sawtooth', 0.05)),
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.25, 'square', 0.05)),
  };

  window.Sfx = {
    set muted(v) { muted = v; },
    play(name) {
      if (muted) return;
      try {
        ctx ||= new AudioContext();
        ctx.resume();
        sounds[name]();
      } catch { /* no audio device */ }
    },
    // A ring of sparks from the middle of `target`, drawn inside `layer`.
    burst(layer, target, count = 10) {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || !target.isConnected) return;
      const a = target.getBoundingClientRect();
      const b = layer.getBoundingClientRect();
      for (let i = 0; i < count; i++) {
        const s = document.createElement('i');
        s.className = 'spark';
        const angle = (i / count) * Math.PI * 2;
        const reach = 30 + Math.random() * 40;
        s.style.left = `${a.left - b.left + a.width / 2 + Math.cos(angle) * a.width / 2}px`;
        s.style.top = `${a.top - b.top + a.height / 2 + Math.sin(angle) * a.height / 2}px`;
        s.style.setProperty('--dx', `${Math.cos(angle) * reach}px`);
        s.style.setProperty('--dy', `${Math.sin(angle) * reach}px`);
        layer.append(s);
        setTimeout(() => s.remove(), 700);
      }
    },
  };
})();
