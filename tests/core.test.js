// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const core = require('../js/core.js');
global.Core = core;
global.window = global;
for (const f of ['web', 'languages', 'cloud', 'ai-data', 'cs-roles', 'paths']) require(`../js/data/${f}.js`);
require('../js/viz.js');
const { tracks, buildSet, grade, DAY } = core;
const cards = tracks.flatMap((t) => t.cards);

test('every card is complete and renderable', () => {
  for (const c of cards) {
    assert.strictEqual(c.fields, 7, c.id + ' has the wrong number of fields');
    assert.ok(window.Viz.patterns.includes(c.pattern), c.id + ' uses unknown pattern ' + c.pattern);
    assert.ok(c.title && c.text && c.q && c.right && c.wrong, c.id);
    assert.notStrictEqual(c.right, c.wrong, c.id);
    assert.ok(c.items.every(Boolean), c.id + ' has an empty visual label');
    if (c.pattern === 'bars') for (const i of c.items) assert.ok(Number(i.split(':').pop()) >= 0, c.id);
    if (c.pattern === 'queue') assert.strictEqual(c.items.length, 3, c.id);
    if (c.pattern === 'compare') assert.strictEqual(c.items.length, 2, c.id);
  }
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
