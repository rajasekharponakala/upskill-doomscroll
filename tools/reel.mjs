// Renders a topic as a vertical video with HyperFrames, narrated by the Kokoro clips.
//   node reel.mjs docker [cards=3]     ->  tools/reels/docker.mp4
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { core, clipId } = require('./lines.js');
const here = new URL('.', import.meta.url).pathname;
const [id, limit = '3'] = process.argv.slice(2);
const track = core.tracks.find((t) => t.id === id);
if (!track) {
  console.error(`Unknown topic "${id}". Try: docker, kubernetes, javascript, python, sql.`);
  process.exit(1);
}

const dir = `${here}reels/${id}`;
mkdirSync(`${dir}/audio`, { recursive: true });
copyFileSync(require.resolve('gsap/dist/gsap.min.js'), `${dir}/gsap.min.js`);

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const round = (n) => Math.round(n * 1000) / 1000;
const clips = [];
const scenes = [];
const motion = [];
let now = 0;

// Copies a voiced line into the project and returns how long it lasts.
function say(text) {
  const source = `${here}../audio/${clipId(text)}.ogg`;
  if (!existsSync(source)) throw new Error(`No voice for "${text}". Run: node voice.mjs`);
  copyFileSync(source, `${dir}/audio/${clipId(text)}.ogg`);
  const seconds = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', source]));
  clips.push(`<audio id="a${clips.length}" src="audio/${clipId(text)}.ogg" data-start="${round(now)}" data-duration="${round(seconds)}" data-track-index="10"></audio>`);
  return seconds;
}

// Words light up across the length of the line.
function captions(selector, text, start, seconds) {
  const words = text.split(/\s+/);
  motion.push(`tl.to("${selector} b", {opacity: 1, duration: 0.12, stagger: ${round((seconds * 0.9) / words.length)}}, ${round(start)});`);
  return words.map((w) => `<b>${esc(w)} </b>`).join('');
}

if (track.cards.slice(0, Number(limit)).some((c) => c.scene)) {
  console.error('Reels do not draw walkthrough maps yet. Pick another topic.');
  process.exit(1);
}

track.cards.slice(0, Number(limit)).forEach((card, n) => {
  const start = now;
  const s = `#s${n}`;
  const hookSeconds = say(card.hook);
  const hook = captions(`${s} .hook`, card.hook, now, hookSeconds);
  motion.push(`tl.fromTo("${s} .hook", {scale: 0.6, rotation: -4}, {scale: 1, rotation: 0, duration: 0.5, ease: "back.out(2)"}, ${round(start)});`);
  now += hookSeconds + 0.3;
  motion.push(`tl.to("${s} .hook", {autoAlpha: 0, scale: 1.3, duration: 0.25}, ${round(now - 0.25)});`);
  motion.push(`tl.fromTo("${s} .title", {autoAlpha: 0, y: 60}, {autoAlpha: 1, y: 0, duration: 0.35}, ${round(now)});`);

  // Compare columns arrive whole; everything else arrives one item per step.
  const parts = card.pattern === 'compare'
    ? card.items.map((i) => i.split(',').join(' · '))
    : card.items.map((i) => i.replace(/^[+]/, '✓ ').replace(/^-/, '✕ ').replace(/:(\d+)$/, ''));
  const lines = card.steps.map((text, i) => {
    const from = now;
    const seconds = say(text);
    const node = `${s} .node${i}`;
    motion.push(`tl.fromTo("${node}", {autoAlpha: 0, x: ${i % 2 ? 500 : -500}, scale: 0.7}, {autoAlpha: 1, x: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)"}, ${round(from)});`);
    if (i) motion.push(`tl.to("${s} .node${i - 1}", {opacity: 0.45, scale: 0.94, duration: 0.3}, ${round(from)});`);
    motion.push(`tl.fromTo("${s} .cap${i}", {autoAlpha: 0, y: 40}, {autoAlpha: 1, y: 0, duration: 0.2}, ${round(from)});`);
    const words = captions(`${s} .cap${i}`, text, from, seconds);
    now += seconds + 0.3;
    motion.push(`tl.set("${s} .cap${i}", {autoAlpha: 0}, ${round(now - 0.02)});`);
    return `<div class="cap cap${i}">${words}</div>`;
  });
  now += 0.5;
  scenes.push(`<section id="s${n}" class="clip" data-start="${round(start)}" data-duration="${round(now - start)}" data-track-index="0">
  <div class="hook">${hook}</div>
  <div class="title"><small>${esc(track.name)} · ${n + 1}</small>${esc(card.title)}</div>
  <div class="nodes">${parts.map((p, i) => `<div class="node node${i}">${esc(p)}</div>`).join('')}</div>
  ${lines.join('\n  ')}
</section>`);
});

const total = round(now + 0.4);
writeFileSync(`${dir}/index.html`, `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920">
<script src="gsap.min.js"></script>
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1080px; height: 1920px; overflow: hidden; background: #0b0b12; color: #fff; font-family: sans-serif; }
#root { width: 100%; height: 100%; position: relative; overflow: hidden; }
#blob { position: absolute; width: 1400px; height: 1400px; left: -200px; top: -300px; border-radius: 50%; background: radial-gradient(circle, rgba(139,124,255,.45), rgba(255,95,162,.18) 45%, transparent 70%); }
section { position: absolute; inset: 0; }
b { opacity: .25; font-weight: inherit; }
.hook { position: absolute; top: 720px; left: 70px; right: 70px; text-align: center; font-size: 104px; line-height: 1.1; font-weight: 900; }
.title { position: absolute; top: 150px; left: 70px; right: 70px; font-size: 68px; line-height: 1.15; font-weight: 900; visibility: hidden; }
.title small { display: block; font-size: 36px; color: #35d69b; margin-bottom: 14px; }
.nodes { position: absolute; top: 450px; left: 90px; right: 90px; display: flex; flex-direction: column; gap: 30px; }
.node { visibility: hidden; padding: 34px 40px; border-radius: 40px; border: 5px solid #8b7cff; background: #171723; font-size: 46px; font-weight: 800; text-align: center; }
.cap { visibility: hidden; position: absolute; bottom: 220px; left: 70px; right: 70px; text-align: center; font-size: 58px; line-height: 1.3; font-weight: 800; }
#progress { position: absolute; left: 0; bottom: 0; height: 16px; width: 100%; background: linear-gradient(90deg, #8b7cff, #ff5fa2); transform-origin: left; }
</style></head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1080" data-height="1920">
<div id="blob"></div>
${scenes.join('\n')}
<div id="progress"></div>
${clips.join('\n')}
</div>
<script>
const tl = gsap.timeline({ paused: true });
tl.fromTo("#progress", {scaleX: 0}, {scaleX: 1, duration: ${total}, ease: "none"}, 0);
tl.fromTo("#blob", {x: 0, y: 0, rotation: 0}, {x: 260, y: 520, rotation: 90, duration: ${total}, ease: "sine.inOut"}, 0);
${motion.join('\n')}
window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
tl.seek(0);
</script>
</body></html>
`);

const env = { ...process.env, HYPERFRAMES_NO_TELEMETRY: '1', DO_NOT_TRACK: '1', HYPERFRAMES_SKIP_SKILLS: '1' };
execFileSync(`${here}node_modules/.bin/hyperframes`, ['render', '--output', `${here}reels/${id}.mp4`], { cwd: dir, stdio: 'inherit', env });
console.log(`tools/reels/${id}.mp4 (${total}s)`);
