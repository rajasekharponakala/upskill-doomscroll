// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const core = require('../js/core.js');
global.Core = core;
global.window = global;
for (const f of ['web', 'languages', 'cloud', 'ai-data', 'cs-roles', 'paths', 'steps', 'more', 'hooks', 'deep', 'walk']) require(`../js/data/${f}.js`);
require('../js/viz.js');
const { tracks, buildSet, grade, DAY } = core;
const cards = tracks.flatMap((t) => t.cards);

test('every card is complete and renderable', () => {
  for (const c of cards) {
    assert.ok(c.fields === 7 || c.fields === 9, c.id + ' has the wrong number of fields');
    assert.ok(window.Viz.patterns.includes(c.pattern), c.id + ' uses unknown pattern ' + c.pattern);
    assert.ok(c.title && c.text && c.q && c.right && c.wrong, c.id);
    assert.notStrictEqual(c.right, c.wrong, c.id);
    assert.ok(c.items.every(Boolean), c.id + ' has an empty visual label');
    if (c.pattern === 'bars') for (const i of c.items) assert.ok(Number(i.split(':').pop()) >= 0, c.id);
    if (c.pattern === 'queue') assert.strictEqual(c.items.length, 3, c.id);
    if (c.pattern === 'compare') assert.strictEqual(c.items.length, 2, c.id);
  }
});

test('every card is narrated, one caption per step', () => {
  const wrong = cards
    .map((c) => [c.id, c.pattern === 'compare' ? 2 : c.items.length, c.steps.length])
    .filter(([, want, got]) => want !== got);
  assert.deepStrictEqual(wrong, []);
  for (const c of cards) assert.ok(c.steps.every((s) => s.length >= 5), c.id);
});

test('walkthrough maps only use parts they have shown', () => {
  for (const c of cards.filter((x) => x.scene)) {
    const keys = new Set(c.scene.nodes.map((n) => n.key));
    assert.strictEqual(new Set(c.scene.nodes.map((n) => n.col + ',' + n.row)).size, keys.size, c.id + ' has overlapping parts');
    const shown = new Set();
    for (const s of c.scene.steps) {
      s.add.forEach((k) => { assert.ok(keys.has(k), c.id + ' ' + k); shown.add(k); });
      for (const k of [...s.flows.flat(), ...s.down, ...s.tags.map((t) => t[0])]) assert.ok(shown.has(k), `${c.id} "${s.say}" uses hidden ${k}`);
    }
  }
});

test('every card has a hook and every spoken line has a clip', () => {
  assert.deepStrictEqual(cards.filter((c) => !c.hook).map((c) => c.id), []);
  require('../js/data/voice.js');
  const missing = cards.flatMap((c) => [c.hook, ...c.steps]).filter((s) => {
    const clip = window.VOICE[s];
    return !clip || !fs.existsSync(path.join(__dirname, '..', 'audio', clip[0] + '.ogg'));
  });
  assert.deepStrictEqual(missing, []);
});

test('every roadmap.sh roadmap in the snapshot has a track', () => {
  const notRoadmaps = ['about', 'advertise', 'ai', 'get-started', 'guides', 'login', 'newsletters', 'packs', 'premium', 'privacy', 'projects', 'roadmaps', 'signup', 'teams', 'terms', 'videos'];
  const slugs = fs.readFileSync(path.join(__dirname, 'roadmap-slugs.txt'), 'utf8')
    .split('\n').map((s) => s.trim().slice(1)).filter((s) => s && !notRoadmaps.includes(s));
  const have = new Set(tracks.map((t) => t.id));
  assert.deepStrictEqual(slugs.filter((s) => !have.has(s)), []);
  assert.strictEqual(have.size, tracks.length, 'duplicate track id');
});

test('paths only reference real tracks', () => {
  const have = new Set(tracks.map((t) => t.id));
  for (const p of window.PATHS) for (const id of p.tracks) assert.ok(have.has(id), p.name + ': ' + id);
});

test('sets are finite, ordered and resurface due reviews', () => {
  const now = 1e12;
  const first = buildSet({ trackIds: tracks.map((t) => t.id), seen: {}, srs: {}, now });
  assert.ok(first.length > 0 && first.length <= 12);
  assert.strictEqual(first[0].type, 'concept');
  const due = buildSet({ trackIds: ['git-github'], seen: {}, srs: { 'docker:0': { box: 1, due: now - 1 } }, now });
  assert.deepStrictEqual([due[0].type, due[0].card.id, due[0].review], ['quiz', 'docker:0', true]);
  const seen = Object.fromEntries(cards.map((c) => [c.id, 1]));
  assert.ok(buildSet({ trackIds: ['sql'], seen, srs: {}, now }).length > 0);
});

test('spaced repetition promotes and resets', () => {
  const a = grade(undefined, true, 0);
  assert.deepStrictEqual(a, { box: 1, due: DAY });
  assert.strictEqual(grade(a, true, 0).due, 3 * DAY);
  assert.deepStrictEqual(grade(a, false, 5), { box: 0, due: 5 });
});

test('XP, streaks, levels and combos', () => {
  const { earn, answer, level, liveStreak } = core;
  const noon = new Date(2027, 0, 10, 12).getTime();
  let g = earn({}, 10, noon);
  assert.deepStrictEqual([g.xp, g.dayXp, g.streak], [10, 10, 1]);
  g = earn(g, 10, noon + DAY);
  assert.deepStrictEqual([g.xp, g.dayXp, g.streak], [20, 10, 2]);
  assert.strictEqual(liveStreak(g, noon + 2 * DAY), 2);
  assert.strictEqual(liveStreak(g, noon + 3 * DAY), 0);
  assert.strictEqual(earn(g, 1, noon + 4 * DAY).streak, 1);
  assert.deepStrictEqual(level(0), { n: 1, into: 0, size: 100 });
  assert.deepStrictEqual(level(300), { n: 3, into: 0, size: 300 });
  let combo = {};
  const points = [true, true, true, true, true, false].map((ok) => {
    const r = answer(combo, ok, noon);
    combo = r.game;
    return r.points;
  });
  assert.deepStrictEqual(points, [20, 20, 40, 40, 60, 5]);
  assert.deepStrictEqual([combo.combo, combo.bestCombo], [0, 5]);
});
