(function () {
  const { tracks, grade, buildSet } = window.Core;
  const PATHS = window.PATHS;
  const byId = new Map(tracks.map((t) => [t.id, t]));
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const button = (cls, text, onClick) => {
    const b = el('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  };
  const link = (href, text) => {
    const a = el('a', 'src', text);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  };

  // ---------- saved state ----------
  const KEY = 'upskill-v1';
  const blank = { picked: [], seen: {}, srs: {}, saved: {} };
  let state = blank;
  try { state = { ...blank, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* storage off or bad */ }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ }
  };

  const hue = (id) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  const feed = $('#feed');
  let watcher;

  // ---------- slides ----------
  function slide(cls, trackId) {
    const s = el('section', 'slide ' + cls);
    if (trackId) s.style.setProperty('--h', hue(trackId));
    s.tabIndex = -1;
    return s;
  }

  function toggleSave(card, btn, force) {
    if (state.saved[card.id] && !force) delete state.saved[card.id];
    else state.saved[card.id] = 1;
    const on = !!state.saved[card.id];
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', on);
    save();
  }

  function conceptSlide({ card }) {
    const t = byId.get(card.track);
    const s = slide('concept', t.id);
    s.dataset.card = card.id;
    const head = el('header');
    head.append(el('span', 'chip', t.name));
    if (card.fresh) head.append(el('span', 'chip new', '2027 update'));
    const stage = el('div', 'stage');
    const draw = () => stage.replaceChildren(window.Viz.render(card.pattern, card.items));
    draw();
    const body = el('div', 'body');
    body.append(el('h2', '', card.title), el('p', '', card.text), link('https://roadmap.sh/' + t.id, 'Full roadmap ↗'));
    const rail = el('div', 'rail');
    const heart = button(state.saved[card.id] ? 'active' : '', '♥', () => toggleSave(card, heart));
    heart.setAttribute('aria-label', 'Save card');
    heart.setAttribute('aria-pressed', !!state.saved[card.id]);
    const again = button('', '↻', draw);
    again.setAttribute('aria-label', 'Replay animation');
    const pause = button('', '❚❚', () => {
      const p = s.classList.toggle('paused');
      pause.textContent = p ? '▶' : '❚❚';
    });
    pause.setAttribute('aria-label', 'Pause or play');
    rail.append(heart, again, pause);
    stage.addEventListener('dblclick', () => toggleSave(card, heart, true));
    s.append(head, stage, body, rail);
    return s;
  }

  function quizSlide({ card, review }, score) {
    const s = slide('quiz', card.track);
    s.append(el('span', 'chip', review ? 'Review · ' + byId.get(card.track).name : 'Quick recall'));
    s.append(el('h2', '', card.q));
    const note = el('p', 'note');
    note.setAttribute('role', 'status');
    const opts = [card.right, card.wrong];
    if (Math.random() < 0.5) opts.reverse();
    const buttons = opts.map((o) => button('opt', o, () => {
      const ok = o === card.right;
      state.srs[card.id] = grade(state.srs[card.id], ok, Date.now());
      save();
      score.total++;
      if (ok) score.right++;
      buttons.forEach((b) => {
        b.disabled = true;
        if (b.textContent === card.right) b.classList.add('right');
        else if (b.textContent === o) b.classList.add('wrong');
      });
      note.textContent = ok ? 'Yes. It will come back later to make it stick.' : 'Not quite. ' + card.text;
    }));
    s.append(...buttons, note);
    return s;
  }

  function endSlide(score) {
    const s = slide('end', 'end');
    const result = el('p', 'note');
    s.append(el('div', 'big', '✓'), el('h2', '', 'You’re caught up'), el('p', '', 'That was a full set. Stopping here is a good choice: spacing beats cramming.'), result);
    s.addEventListener('shown', () => {
      result.textContent = score.total ? `Recall: ${score.right} of ${score.total}` : '';
    });
    s.append(
      button('primary', 'Done for now', () => show('me')),
      button('ghost', 'One more set', () => startSet()),
    );
    return s;
  }

  function mount(slides) {
    if (watcher) watcher.disconnect();
    feed.replaceChildren(...slides);
    const bar = $('#progress');
    bar.replaceChildren(...slides.map(() => el('i')));
    watcher = new IntersectionObserver((entries) => {
      for (const e of entries) {
        e.target.classList.toggle('on', e.isIntersecting);
        e.target.inert = !e.isIntersecting;
        if (!e.isIntersecting) continue;
        const at = slides.indexOf(e.target);
        [...bar.children].forEach((d, i) => d.classList.toggle('done', i <= at));
        if (e.target.dataset.card) {
          state.seen[e.target.dataset.card] = Date.now();
          save();
        }
        e.target.dispatchEvent(new Event('shown'));
      }
    }, { root: feed, threshold: 0.6 });
    slides.forEach((s) => watcher.observe(s));
    feed.scrollTop = 0;
  }

  function startSet(trackIds = state.picked) {
    if (!trackIds.length) return show('explore');
    const score = { right: 0, total: 0 };
    const items = buildSet({ trackIds, seen: state.seen, srs: state.srs, now: Date.now() });
    mount([...items.map((i) => (i.type === 'quiz' ? quizSlide(i, score) : conceptSlide(i))), endSlide(score)]);
    show('feed');
  }

  // ---------- explore ----------
  function trackTile(t) {
    const done = t.cards.filter((c) => state.seen[c.id]).length;
    const b = button('tile' + (state.picked.includes(t.id) ? ' picked' : ''), '', () => {
      const i = state.picked.indexOf(t.id);
      if (i < 0) state.picked.push(t.id); else state.picked.splice(i, 1);
      save();
      b.classList.toggle('picked', i < 0);
      b.setAttribute('aria-pressed', i < 0);
      updatePickBar();
    });
    b.setAttribute('aria-pressed', state.picked.includes(t.id));
    b.style.setProperty('--h', hue(t.id));
    b.style.setProperty('--p', (done / t.cards.length) * 100 + '%');
    b.append(el('b', '', t.name), el('small', '', `${done}/${t.cards.length}`));
    return b;
  }

  function updatePickBar() {
    const n = state.picked.length;
    $('#go').textContent = n ? `Start scrolling · ${n} topic${n > 1 ? 's' : ''}` : 'Pick at least one topic';
    $('#go').disabled = !n;
    $('#all').textContent = n === tracks.length ? 'Clear all' : 'Pick everything';
  }

  function renderExplore(filter = '') {
    const q = filter.trim().toLowerCase();
    const groups = new Map();
    tracks
      .filter((t) => !q || (t.name + ' ' + t.cards.map((c) => c.title).join(' ')).toLowerCase().includes(q))
      .forEach((t) => groups.set(t.group, [...(groups.get(t.group) || []), t]));
    const out = [...groups].map(([name, list]) => {
      const sec = el('div', 'group');
      const tiles = el('div', 'tiles');
      tiles.append(...list.map(trackTile));
      sec.append(el('h3', '', name), tiles);
      return sec;
    });
    $('#groups').replaceChildren(...(out.length ? out : [el('p', 'note', 'No topic matches that.')]));
    updatePickBar();
  }

  function renderPaths() {
    $('#paths').replaceChildren(...PATHS.map((p) => {
      const d = el('article', 'path');
      const names = p.tracks.map((id) => byId.get(id).name);
      d.append(
        el('h3', '', p.name),
        el('p', '', names.join(' → ')),
        button('primary', 'Scroll this path', () => {
          state.picked = [...p.tracks];
          save();
          // Paths are ordered, so feed the first unfinished step.
          const next = p.tracks.find((id) => byId.get(id).cards.some((c) => !state.seen[c.id]));
          startSet(next ? [next] : p.tracks);
        }),
      );
      if (p.url) d.append(link(p.url, 'KodeKloud’s hands-on path ↗'));
      return d;
    }));
  }

  function renderMe() {
    const seen = Object.keys(state.seen).length;
    const total = tracks.reduce((n, t) => n + t.cards.length, 0);
    const due = Object.values(state.srs).filter((s) => s.due <= Date.now()).length;
    const stats = [[`${seen}/${total}`, 'concepts seen'], [due, 'reviews due'], [Object.values(state.srs).filter((s) => s.box >= 3).length, 'mastered']];
    $('#stats').replaceChildren(...stats.map(([v, k]) => {
      const d = el('div', 'stat');
      d.append(el('b', '', v), el('small', '', k));
      return d;
    }));
    const saved = tracks.flatMap((t) => t.cards).filter((c) => state.saved[c.id]);
    $('#saved').replaceChildren(...(saved.length
      ? saved.map((c) => button('row', `${c.title} · ${byId.get(c.track).name}`, () => {
        mount([conceptSlide({ card: c }), endSlide({ right: 0, total: 0 })]);
        show('feed');
      }))
      : [el('p', 'note', 'Double-tap a visual, or press ♥, to keep a card here.')]));
  }

  // ---------- navigation ----------
  function show(view) {
    if (view === 'feed' && !feed.children.length) return startSet();
    if (view === 'explore') renderExplore($('#search').value);
    if (view === 'paths') renderPaths();
    if (view === 'me') renderMe();
    document.body.dataset.view = view;
    document.querySelectorAll('nav button').forEach((b) => b.setAttribute('aria-current', b.dataset.to === view));
  }

  document.querySelectorAll('nav button').forEach((b) => b.addEventListener('click', () => show(b.dataset.to)));
  $('#search').addEventListener('input', (e) => renderExplore(e.target.value));
  $('#go').addEventListener('click', () => startSet());
  $('#all').addEventListener('click', () => {
    state.picked = state.picked.length === tracks.length ? [] : tracks.map((t) => t.id);
    save();
    renderExplore($('#search').value);
  });
  document.addEventListener('keydown', (e) => {
    if (document.body.dataset.view !== 'feed' || $('#break').open) return;
    const dir = { ArrowDown: 1, j: 1, ArrowUp: -1, k: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    feed.scrollBy({ top: dir * feed.clientHeight });
  });

  // ---------- stopping cues ----------
  // Only visible time counts. A nudge at 15 minutes, then stronger ones at 60 and 90.
  const nudges = {
    15: ['15 minutes in', 'Good run. Stand up, look far away, and say one idea back from memory.'],
    60: ['An hour in', 'Recall drops when you binge. Consider closing the app and reviewing tomorrow.'],
    90: ['90 minutes in', 'Time to close the app. Your reviews will be waiting.'],
  };
  let seconds = 0;
  setInterval(() => {
    if (document.hidden) return;
    seconds += 1;
    const n = nudges[seconds / 60];
    if (!n) return;
    $('#break h2').textContent = n[0];
    $('#break p').textContent = n[1];
    $('#break').showModal();
  }, 1000);
  $('#break-stop').addEventListener('click', () => { $('#break').close(); show('me'); });
  $('#break-more').addEventListener('click', () => $('#break').close());

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  if (state.picked.filter((id) => byId.has(id)).length) startSet();
  else show('explore');
})();
