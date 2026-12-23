(function () {
  const { tracks, grade, buildSet, GOAL, dayKey, earn, answer, level, liveStreak } = window.Core;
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
  const blank = { picked: [], seen: {}, srs: {}, saved: {}, muted: false, auto: true, game: { xp: 0, day: '', dayXp: 0, streak: 0, combo: 0, bestCombo: 0 }, chests: 0 };
  let state = blank;
  try { state = { ...blank, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* storage off or bad */ }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode */ }
  };

  const swipeNext = (s) => {
    if (s.classList.contains('on') && !$('#break').open) s.nextElementSibling?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
  };

  function sound() {
    window.Voice.muted = window.Sfx.muted = state.muted;
    $('#mute').textContent = state.muted ? '🔇' : '🔊';
    $('#mute').setAttribute('aria-label', state.muted ? 'Turn sound on' : 'Turn sound off');
    $('#auto').setAttribute('aria-pressed', state.auto);
  }

  const hue = (id) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  const feed = $('#feed');
  let watcher;

  // ---------- rewards ----------
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const buzz = (pattern) => { try { navigator.vibrate?.(pattern); } catch { /* unsupported */ } };

  function hud() {
    const g = state.game;
    const l = level(g.xp);
    const today = g.day === dayKey(Date.now()) ? g.dayXp : 0;
    $('#streak').textContent = `🔥 ${liveStreak(g, Date.now())}`;
    $('#level').textContent = `Lv ${l.n}`;
    $('#xpbar').style.setProperty('--p', l.into / l.size);
    $('#goal').style.setProperty('--p', Math.min(today / GOAL, 1));
    $('#goal').setAttribute('aria-label', `Daily goal: ${today} of ${GOAL} XP`);
  }

  function pop(text, cls = '') {
    const p = el('div', 'pop ' + cls, text);
    $('#fx').append(p);
    setTimeout(() => p.remove(), 1200);
  }

  function confetti() {
    if (still) return;
    for (let i = 0; i < 36; i++) {
      const c = el('i', 'confetti');
      c.style.setProperty('--x', `${Math.random() * 100}%`);
      c.style.setProperty('--dx', `${(Math.random() - 0.5) * 160}px`);
      c.style.setProperty('--d', `${Math.random() * 250}ms`);
      c.style.setProperty('--c', `hsl(${Math.random() * 360} 90% 62%)`);
      $('#fx').append(c);
      setTimeout(() => c.remove(), 1800);
    }
  }

  // Apply a change to the game state and celebrate any milestone it crossed.
  function reward(next, points, label) {
    const before = { level: level(state.game.xp).n, met: state.game.day === dayKey(Date.now()) && state.game.dayXp >= GOAL };
    state.game = next;
    save();
    hud();
    pop(label || `+${points} XP`);
    if (level(next.xp).n > before.level) { pop(`LEVEL ${level(next.xp).n} 🚀`, 'huge'); window.Sfx.play('win'); confetti(); buzz([30, 40, 60]); }
    else if (!before.met && next.dayXp >= GOAL) { pop('Daily goal. Ate. 🔥', 'huge'); confetti(); buzz([30, 40, 30]); }
  }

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
    if (on) buzz(15);
    save();
  }

  // In a walkthrough, `chapter` is "2 of 4" and each card moves on by itself when it ends.
  function conceptSlide({ card }, { chapter } = {}) {
    const t = byId.get(card.track);
    const s = slide('concept', t.id);
    if (card.scene) s.classList.add('deep');
    s.dataset.card = card.id;
    const head = el('header');
    head.append(button('chip', `${t.name} ▸`, () => watchTopic(t)));
    head.firstChild.setAttribute('aria-label', `Watch the whole ${t.name} topic`);
    if (chapter) head.append(el('span', 'chip', chapter));
    if (card.fresh) head.append(el('span', 'chip new', '2027 update'));
    const player = window.createPlayer(card, {
      // Autoplay: move on when the story ends, like the next reel.
      onEnd: () => { if (chapter || state.auto) setTimeout(() => swipeNext(s), 1100); },
    });
    s.player = player;
    const body = el('div', 'body');
    body.append(el('h2', '', card.title), el('p', '', card.text));
    // Our own topics have no roadmap.sh page to link to.
    if (!t.local) body.append(link('https://roadmap.sh/' + t.id, 'Full roadmap ↗'));
    const rail = el('div', 'rail');
    const heart = button(state.saved[card.id] ? 'active' : '', '♥', () => toggleSave(card, heart));
    heart.setAttribute('aria-label', 'Save card');
    heart.setAttribute('aria-pressed', !!state.saved[card.id]);
    const pause = button('', '❚❚', () => {
      const p = player.toggle();
      pause.textContent = p ? '▶' : '❚❚';
    });
    pause.setAttribute('aria-label', 'Pause or play');
    const again = button('', '↻', () => { pause.textContent = '❚❚'; player.replay(); });
    again.setAttribute('aria-label', 'Replay animation');
    rail.append(heart, again, pause);
    s.addEventListener('shown', () => { pause.textContent = '❚❚'; });
    player.stage.addEventListener('dblclick', () => {
      toggleSave(card, heart, true);
      pop('♥', 'heart');
    });
    const foot = el('div', 'foot');
    foot.append(body, rail);
    s.append(head, player.stage, player.story, foot);
    return s;
  }

  // The whole topic as one story: every concept in order, then a recap you can tap.
  function watchTopic(t) {
    const set = t.cards.map((card, i) => conceptSlide({ card }, { chapter: `${i + 1} of ${t.cards.length}` }));
    const recap = slide('recap', t.id);
    const map = el('ol');
    t.cards.forEach((c, i) => {
      const li = el('li');
      li.append(button('row', c.title, () => set[i].scrollIntoView()), el('p', 'note', c.text));
      map.append(li);
    });
    recap.append(el('h2', '', `${t.name}: the whole picture`), map,
      button('primary', 'Quiz me on this', () => startSet([t.id])),
      button('ghost', 'Choose another topic', () => show('explore')));
    set.push(recap);
    mount(set);
    show('feed');
  }

  function quizSlide({ card, review }, score) {
    const s = slide('quiz', card.track);
    s.append(el('span', 'chip', review ? 'Review · ' + byId.get(card.track).name : 'Quick recall'));
    s.append(el('h2', '', card.q));
    // Answer inside 8 seconds for a speed bonus. Running out costs nothing.
    const clock = el('div', 'clock');
    clock.append(el('i'));
    s.append(clock, el('small', 'hint-bonus', '⚡ fast answer = +10 XP'));
    let shownAt = 0;
    s.addEventListener('shown', () => { shownAt ||= performance.now(); });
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
      const result = answer(state.game, ok, Date.now());
      const combo = result.game.combo;
      const quick = ok && shownAt && performance.now() - shownAt < 8000;
      clock.classList.add('stop');
      if (quick) { result.game = earn(result.game, 10, Date.now()); result.points += 10; }
      window.Sfx.play(ok ? 'right' : 'wrong');
      reward(result.game, result.points, combo > 1 ? `+${result.points} XP · ${combo}× combo` : undefined);
      if (ok) { confetti(); buzz(25); } else { s.classList.add('shake'); buzz([60, 40, 60]); }
      buttons.forEach((b) => {
        b.disabled = true;
        if (b.textContent === card.right) b.classList.add('right');
        else if (b.textContent === o) b.classList.add('wrong');
      });
      note.textContent = ok ? (quick ? 'Speed bonus. You ate that. 🔥' : 'W. It’ll come back later so it sticks.') : 'Not it. Here’s the tea: ' + card.text;
    }));
    s.append(...buttons, note);
    return s;
  }

  // A checkpoint between sets: open the chest for a surprise, then keep swiping.
  function checkpointSlide(score) {
    const s = slide('end', 'checkpoint');
    const result = el('p', 'note');
    const chest = button('chest', '🎁', () => {
      chest.disabled = true;
      chest.textContent = '✨';
      const points = [15, 20, 25, 30, 50, 100][Math.floor(Math.random() * 6)];
      state.chests++;
      reward(earn(state.game, points, Date.now()), points, `Chest: +${points} XP`);
      window.Sfx.play('win');
      confetti();
      buzz([20, 30, 20, 30, 80]);
    });
    chest.setAttribute('aria-label', 'Open reward chest');
    s.append(el('h2', '', 'Set cleared. Huge W.'), chest, result, el('p', 'hint', 'Swipe up for more ↑'), button('ghost', 'Done for now', () => show('me')));
    s.addEventListener('shown', () => {
      result.textContent = score.total ? `Recall: ${score.right} of ${score.total}` : 'Tap the chest';
    });
    return s;
  }

  let dwell;
  let slides = [];

  function makeSet(trackIds) {
    const score = { right: 0, total: 0 };
    const items = buildSet({ trackIds, seen: state.seen, srs: state.srs, now: Date.now() });
    const set = [...items.map((i) => (i.type === 'quiz' ? quizSlide(i, score) : conceptSlide(i))), checkpointSlide(score)];
    set.forEach((n) => { n.set = set; n.trackIds = trackIds; });
    return set;
  }

  function watch(set) {
    slides.push(...set);
    set.forEach((n) => watcher.observe(n));
  }

  function mount(set) {
    if (watcher) watcher.disconnect();
    slides.forEach((n) => n.player?.stop());
    slides = [];
    feed.replaceChildren(...set);
    watcher = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const s = e.target;
        s.classList.toggle('on', e.isIntersecting);
        s.inert = !e.isIntersecting;
        if (!e.isIntersecting) { s.player?.stop(); continue; }
        s.player?.start();
        const group = s.set || [s];
        const bar = $('#progress');
        bar.replaceChildren(...group.map((n, i) => el('i', i <= group.indexOf(s) ? 'done' : '')));
        // A card counts only after a moment on screen, so fast swiping earns nothing.
        clearTimeout(dwell);
        const id = s.dataset.card;
        if (id && !state.seen[id]) {
          dwell = setTimeout(() => {
            if (!s.classList.contains('on') || document.body.dataset.view !== 'feed') return;
            state.seen[id] = Date.now();
            // One card in six is a surprise double.
            const lucky = Math.random() < 1 / 6;
            const points = lucky ? 20 : 10;
            reward(earn(state.game, points, Date.now()), points, lucky ? `Lucky! +${points} XP` : undefined);
          }, 1200);
        }
        // Reaching a checkpoint loads the next set, so the feed never runs out.
        if (s.classList.contains('end') && s.trackIds && s === slides[slides.length - 1]) {
          const next = makeSet(s.trackIds);
          feed.append(...next);
          watch(next);
        }
        s.dispatchEvent(new Event('shown'));
      }
    }, { root: feed, threshold: 0.6 });
    watch(set);
    feed.scrollTop = 0;
  }

  function startSet(trackIds = state.picked) {
    if (!trackIds.length) return show('explore');
    mount(makeSet(trackIds));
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
      tiles.append(...list.map((t) => {
        const cell = el('div', 'cell');
        const watchIt = button('watch', '▶ Watch', () => watchTopic(t));
        watchIt.setAttribute('aria-label', `Watch the whole ${t.name} topic`);
        cell.append(trackTile(t), watchIt);
        return cell;
      }));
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
    const stats = [[state.game.xp, 'total XP'], [state.game.bestCombo, 'best combo'], [state.chests, 'chests'], [`${seen}/${total}`, 'concepts seen'], [due, 'reviews due'], [Object.values(state.srs).filter((s) => s.box >= 3).length, 'mastered']];
    $('#stats').replaceChildren(...stats.map(([v, k]) => {
      const d = el('div', 'stat');
      d.append(el('b', '', v), el('small', '', k));
      return d;
    }));
    const saved = tracks.flatMap((t) => t.cards).filter((c) => state.saved[c.id]);
    const g = state.game;
    const badges = [
      ['🌱', 'First card', seen >= 1], ['🔥', '3-day streak', liveStreak(g, Date.now()) >= 3],
      ['⚡', '5× combo', g.bestCombo >= 5], ['📚', '50 concepts', seen >= 50],
      ['🎁', '10 chests', state.chests >= 10], ['🏆', 'Level 10', level(g.xp).n >= 10],
    ];
    $('#badges').replaceChildren(...badges.map(([icon, name, got]) => {
      const d = el('div', 'badge' + (got ? ' got' : ''));
      d.append(el('b', '', icon), el('small', '', name));
      d.setAttribute('aria-label', `${name}: ${got ? 'earned' : 'locked'}`);
      return d;
    }));
    $('#saved').replaceChildren(...(saved.length
      ? saved.map((c) => button('row', `${c.title} · ${byId.get(c.track).name}`, () => {
        mount([conceptSlide({ card: c })]);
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
    // Animations only run while the feed is visible.
    const current = feed.querySelector('.slide.on');
    if (view !== 'feed') current?.player?.stop();
    else if (document.body.dataset.view !== 'feed') current?.player?.start();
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
  $('#mute').addEventListener('click', () => {
    state.muted = !state.muted;
    save();
    sound();
    feed.querySelector('.slide.on')?.player?.refresh();
  });
  $('#auto').addEventListener('click', () => {
    state.auto = !state.auto;
    save();
    sound();
    pop(state.auto ? 'Autoplay on' : 'Autoplay off');
  });
  document.addEventListener('visibilitychange', () => {
    const player = feed.querySelector('.slide.on')?.player;
    if (document.body.dataset.view !== 'feed') return;
    if (document.hidden) player?.stop();
    else player?.start();
  });

  // Android's back button: leave a sub-page before leaving the app.
  window.goBack = () => {
    if ($('#break').open) { $('#break').close(); return true; }
    if (document.body.dataset.view === 'feed') return false;
    if (!state.picked.length) return false;
    show('feed');
    return true;
  };

  hud();
  sound();
  if (state.picked.filter((id) => byId.has(id)).length) startSet();
  else show('explore');
})();
