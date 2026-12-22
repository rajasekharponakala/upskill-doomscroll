// Drives one visual through its steps, with a caption for each.
(function () {
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  // Time to read a caption, never faster than the animation itself.
  const readTime = (text) => Math.max(1900, 900 + text.split(/\s+/).length * 260);

  window.createPlayer = function (card, { onEnd } = {}) {
    const stage = el('div', 'stage');
    const story = el('div', 'story');
    const caption = el('button', 'caption');
    caption.type = 'button';
    caption.setAttribute('aria-live', 'polite');
    const count = el('small');
    const text = el('span');
    caption.append(count, text);
    const dots = el('div', 'dots');
    story.append(caption, dots);

    let viz;
    let at = 0;
    let timer;
    let running = false; // the card is on screen
    let paused = false;
    const last = () => viz.steps - 1;

    function show(i) {
      at = i;
      viz.go(i);
      count.textContent = `Step ${i + 1} of ${viz.steps}`;
      text.textContent = card.steps[i] || '';
      text.classList.remove('in');
      void text.offsetWidth; // restart the caption's entrance
      text.classList.add('in');
      [...dots.children].forEach((d, k) => d.classList.toggle('done', k <= i));
    }

    function schedule() {
      clearTimeout(timer);
      if (!running || paused) return;
      timer = setTimeout(() => {
        if (at < last()) {
          show(at + 1);
          schedule();
        } else {
          onEnd?.();
        }
      }, readTime(card.steps[at] || ''));
    }

    function draw() {
      viz = window.Viz.render(card.pattern, card.items);
      stage.replaceChildren(viz.node);
      dots.replaceChildren(...Array.from({ length: viz.steps }, (_, i) => {
        const d = el('button');
        d.type = 'button';
        d.setAttribute('aria-label', `Go to step ${i + 1}`);
        d.addEventListener('click', () => { show(i); schedule(); });
        return d;
      }));
    }

    // Tapping the caption moves on by hand.
    caption.addEventListener('click', () => { show(at < last() ? at + 1 : 0); schedule(); });
    draw();
    show(0);

    return {
      stage,
      story,
      // Restart from the first step each time the card arrives on screen.
      start() {
        running = true;
        paused = false;
        show(0);
        // Positions can only be measured once the card is laid out.
        requestAnimationFrame(() => viz.go(at));
        schedule();
      },
      stop() {
        running = false;
        clearTimeout(timer);
      },
      replay() {
        paused = false;
        show(0);
        schedule();
      },
      toggle() {
        paused = !paused;
        if (paused) clearTimeout(timer);
        else schedule();
        return paused;
      },
    };
  };
})();
