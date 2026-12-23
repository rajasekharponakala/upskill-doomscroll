// Parses the compact card format and holds the pure logic (feed building, spaced repetition).
// Card line:  title ~ pattern ~ a;b;c ~ explanation ~ question ~ right ~ wrong
// A title starting with "!" marks a 2026-27 update.
(function (g) {
  const tracks = [];

  function T(group, text) {
    let track;
    for (const raw of text.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      // "+id" adds cards to a track that already exists.
      if (line[0] === '+') {
        track = tracks.find((t) => t.id === line.slice(1));
        continue;
      }
      if (line[0] === '@') {
        const [id, name, local] = line.slice(1).split('|');
        track = { id, name, group, local: local === 'local', cards: [] };
        tracks.push(track);
        continue;
      }
      const f = line.split(' ~ ').map((s) => s.trim());
      const fresh = f[0][0] === '!';
      track.cards.push({
        id: track.id + ':' + track.cards.length,
        track: track.id,
        title: fresh ? f[0].slice(1) : f[0],
        fresh,
        pattern: f[1],
        items: f[2].split(';').map((s) => s.trim()),
        steps: f[7] ? f[7].split('|').map((s) => s.trim()) : [],
        hook: f[8] || '',
        text: f[3],
        q: f[4],
        right: f[5],
        wrong: f[6],
        fields: f.length,
      });
    }
  }

  // Narration for a track: one line per card, in order, with one caption per step.
  function S(id, text) {
    const track = tracks.find((t) => t.id === id);
    text.trim().split('\n').forEach((line, i) => {
      track.cards[i].steps = line.split('|').map((s) => s.trim());
    });
  }

  // Spoken openers for a track, one per card, separated by "|".
  function H(id, text) {
    const track = tracks.find((t) => t.id === id);
    text.split('|').forEach((hook, i) => { track.cards[i].hook = hook.trim(); });
  }

  // Turns a card into a walkthrough on an animated architecture map (format in data/walk.js).
  const list = (s, by = ',') => (s ? s.split(by).map((x) => x.trim()).filter(Boolean) : []);
  function W(id, index, nodes, script) {
    const card = tracks.find((t) => t.id === id).cards[index];
    const scene = {
      nodes: list(nodes, ';').map((n) => {
        const [key, icon, label, col, row] = n.split(',').map((x) => x.trim());
        return { key, icon, label, col: Number(col), row: Number(row) };
      }),
      steps: script.trim().split('\n').map((line) => {
        const [phase, say, add, flows, down, tags, board] = line.split('~').map((x) => x.trim());
        return { phase, say, add: list(add), flows: list(flows).map((f) => f.split('>')), down: list(down), tags: list(tags).map((t) => t.split('=')), board: list(board, '|') };
      }),
    };
    Object.assign(card, { pattern: 'arch', scene, items: scene.steps.map((s) => s.phase), steps: scene.steps.map((s) => s.say) });
  }

  const DAY = 86400000;
  const GAPS = [0, 1, 3, 7, 21]; // days until a card in box n is due again

  // Leitner boxes: a right answer promotes the card, a wrong one sends it back.
  function grade(state, correct, now) {
    const box = correct ? Math.min((state ? state.box : 0) + 1, GAPS.length - 1) : 0;
    return { box, due: now + GAPS[box] * DAY };
  }

  // A finite set: up to 3 due reviews, then new cards in order from one track at a time.
  function buildSet({ trackIds, seen, srs, now, size = 8 }) {
    const all = new Map();
    tracks.forEach((t) => t.cards.forEach((c) => all.set(c.id, c)));
    const chosen = tracks.filter((t) => trackIds.includes(t.id));
    const due = Object.entries(srs)
      .filter(([id, s]) => s.due <= now && all.has(id))
      .sort((a, b) => a[1].due - b[1].due)
      .slice(0, 3)
      .map(([id]) => ({ type: 'quiz', card: all.get(id), review: true }));
    const out = [...due];
    const taken = new Set(due.map((d) => d.card.id));
    // Least-started track first, so picked topics rotate between sets.
    const progress = (t) => t.cards.filter((c) => seen[c.id]).length / t.cards.length;
    for (const t of [...chosen].sort((a, b) => progress(a) - progress(b))) {
      let run = [];
      for (const c of t.cards) {
        if (out.length >= size) break;
        if (seen[c.id] || taken.has(c.id)) continue;
        out.push({ type: 'concept', card: c });
        taken.add(c.id);
        run.push(c);
        if (run.length === 3) {
          out.push({ type: 'quiz', card: run[0] });
          run = [];
        }
      }
      if (run.length) out.push({ type: 'quiz', card: run[0] });
      if (out.length >= size) break;
    }
    // Everything chosen has been seen: replay the oldest-seen cards.
    if (!out.length) {
      chosen
        .flatMap((t) => t.cards)
        .sort((a, b) => seen[a.id] - seen[b.id])
        .slice(0, size)
        .forEach((card) => out.push({ type: 'concept', card }));
    }
    return out;
  }

  // ---------- game rules ----------
  const GOAL = 100; // daily XP goal
  const dayKey = (ms) => {
    const d = new Date(ms);
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  };
  // Calendar arithmetic, so daylight saving never skips or repeats a day.
  const dayBefore = (ms) => {
    const d = new Date(ms);
    d.setDate(d.getDate() - 1);
    return dayKey(d);
  };
  const fresh = { xp: 0, day: '', dayXp: 0, streak: 0, combo: 0, bestCombo: 0 };

  // The streak counts consecutive days with any XP.
  function earn(game, amount, now) {
    const g = { ...fresh, ...game };
    const today = dayKey(now);
    if (g.day !== today) {
      g.streak = g.day === dayBefore(now) ? g.streak + 1 : 1;
      g.day = today;
      g.dayXp = 0;
    }
    g.xp += amount;
    g.dayXp += amount;
    return g;
  }
  const liveStreak = (game, now) =>
    game.day === dayKey(now) || game.day === dayBefore(now) ? game.streak : 0;

  // Level n starts at 50 * n * (n - 1) XP: each level is 100 XP longer than the last.
  function level(xp) {
    let n = 1;
    while (xp >= 50 * n * (n + 1)) n++;
    const start = 50 * n * (n - 1);
    return { n, into: xp - start, size: 100 * n };
  }

  // Right answers build a combo worth up to 3x; a miss resets it.
  function answer(game, correct, now) {
    const combo = correct ? (game.combo || 0) + 1 : 0;
    const points = correct ? 20 * Math.min(3, 1 + Math.floor((combo - 1) / 2)) : 5;
    const g = earn(game, points, now);
    g.combo = combo;
    g.bestCombo = Math.max(g.bestCombo, combo);
    return { game: g, points };
  }

  const api = { T, S, H, W, tracks, grade, buildSet, DAY, GOAL, dayKey, earn, answer, level, liveStreak };
  g.Core = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
