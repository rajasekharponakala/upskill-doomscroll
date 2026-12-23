// Every line the app speaks: one hook and one caption per step for each card.
global.window = global;
const core = require('../js/core.js');
global.Core = core;
for (const f of ['web', 'languages', 'cloud', 'ai-data', 'cs-roles', 'steps', 'more', 'hooks', 'deep', 'walk']) require(`../js/data/${f}.js`);
const crypto = require('node:crypto');

const clipId = (text) => crypto.createHash('sha1').update(text).digest('hex').slice(0, 12);
const lines = [...new Set(core.tracks.flatMap((t) => t.cards).flatMap((c) => [c.hook, ...c.steps]).filter(Boolean))];
module.exports = { core, lines, clipId };
