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
      if (line[0] === '@') {
        const [id, name] = line.slice(1).split('|');
        track = { id, name, group, cards: [] };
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
        text: f[3],
        q: f[4],
        right: f[5],
        wrong: f[6],
        fields: f.length,
      });
    }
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

  const api = { T, tracks, grade, buildSet, DAY };
  g.Core = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
