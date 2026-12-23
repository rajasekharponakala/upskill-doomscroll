// Drives one card: a spoken hook, then each step of the visual with a voiced, word-lit caption.
(function () {
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  // Used when there is no voice: time to read, never faster than the animation itself.
  const readTime = (text) => Math.max(1900, 900 + text.split(/\s+/).length * 260);
  const clip = (text) => window.VOICE?.[text];

  // One audio element, shared, so two cards can never talk over each other.
  const voice = typeof Audio === 'function' ? new Audio() : null;
  let owner;
  window.Voice = { muted: false, stop: () => { voice?.pause(); owner = null; } };

  window.createPlayer = function (card, { onEnd } = {}) {
    const stage = el('div', 'stage');
    const hook = el('div', 'hook', card.hook);
    const story = el('div', 'story');
    const caption = el('button', 'caption');
    caption.type = 'button';
    const count = el('small');
    const text = el('span');
    caption.append(count, text);
    const dots = el('div', 'dots');
    story.append(caption, dots);

    const lead = card.hook ? -1 : 0; // step -1 is the hook
    let viz;
    let at = lead;
    let timer;
    let frame;
    let words = [];
    let began = 0; // when the current line started, for word lighting without audio
    let length = 0;
    let running = false;
    let paused = false;
    let speaking = false;
    const last = () => viz.steps - 1;
    const line = () => (at < 0 ? card.hook : card.steps[at] || '');

    function show(i) {
      at = i;
      viz.go(Math.max(i, 0));
      stage.classList.toggle('hooked', i < 0);
      count.textContent = i < 0 ? 'Wait for it…' : `${card.scene ? card.items[i] + ' ·' : 'Step'} ${i + 1} of ${viz.steps}`;
      words = line().split(/\s+/).map((w) => el('b', '', w + ' '));
      text.replaceChildren(...words);
      text.classList.remove('in');
      void text.offsetWidth; // restart the caption's entrance
      text.classList.add('in');
      [...dots.children].forEach((d, k) => d.classList.toggle('done', k <= i));
    }

    // Light the words in time with the voice (or with the reading timer).
    function light() {
      cancelAnimationFrame(frame);
      const done = speaking ? voice.currentTime * 1000 : performance.now() - began;
      const lit = Math.ceil((done / (length * 0.92)) * words.length);
      words.forEach((w, k) => w.classList.toggle('lit', k < lit));
      if (running && !paused && lit < words.length) frame = requestAnimationFrame(light);
    }

    function next() {
      if (!running || paused) return;
      if (at < last()) {
        show(at + 1);
        window.Sfx.play('pop');
        const layer = stage.closest('.slide');
        const active = stage.querySelector('[data-s="now"]');
        if (layer && active) setTimeout(() => window.Sfx.burst(layer, active), 300);
        schedule();
      } else {
        onEnd?.();
      }
    }

    // Speak the current line if possible; otherwise wait long enough to read it.
    function schedule() {
      clearTimeout(timer);
      if (voice && owner === api) voice.pause();
      speaking = false;
      if (!running || paused) return;
      motion(true);
      const recorded = clip(line());
      began = performance.now();
      length = recorded ? recorded[1] : readTime(line());
      const silent = () => {
        speaking = false;
        began = performance.now();
        length = readTime(line());
        timer = setTimeout(next, length);
        light();
      };
      if (!voice || !recorded || window.Voice.muted) return silent();
      owner = api;
      speaking = true;
      const step = at;
      voice.src = `audio/${recorded[0]}.ogg`;
      voice.onended = () => { if (owner === api && at === step) timer = setTimeout(next, 260); };
      voice.onerror = () => { if (owner === api && at === step) silent(); };
      // Browsers block sound until the first tap; fall back to captions until then.
      voice.play().then(light, (e) => { if (e.name !== 'AbortError' && owner === api && at === step) silent(); });
    }

    function draw() {
      viz = window.Viz.render(card.pattern, card.items, card.scene);
      stage.replaceChildren(viz.node);
      if (card.hook) stage.append(hook);
      dots.replaceChildren(...Array.from({ length: viz.steps }, (_, i) => {
        const d = el('button');
        d.type = 'button';
        d.setAttribute('aria-label', `Go to step ${i + 1}`);
        d.addEventListener('click', () => { show(i); schedule(); });
        return d;
      }));
    }

    // Looping packets freeze with the story.
    const motion = (play) => stage.getAnimations?.({ subtree: true }).forEach((a) => (play ? a.play() : a.pause()));

    function halt() {
      motion(false);
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      if (voice && owner === api) voice.pause();
      speaking = false;
    }

    // Tapping the caption moves on by hand.
    caption.addEventListener('click', () => { show(at < last() ? at + 1 : lead); schedule(); });
    draw();
    show(lead);

    const api = {
      stage,
      story,
      // Restart from the top each time the card arrives on screen.
      start() {
        running = true;
        paused = false;
        show(lead);
        // Positions can only be measured once the card is laid out.
        requestAnimationFrame(() => viz.go(Math.max(at, 0)));
        schedule();
      },
      stop() {
        running = false;
        halt();
      },
      replay() {
        paused = false;
        show(lead);
        schedule();
      },
      // Mute was toggled: redo the current line the new way.
      refresh() { schedule(); },
      toggle() {
        paused = !paused;
        if (paused) halt();
        else schedule();
        return paused;
      },
    };
    return api;
  };
})();
