// Step-by-step concept visuals. render() returns { node, steps, go(i) }: go(i) shows step i.
// Every part of a diagram is always laid out; its data-s says where it is in the story:
// "next" (dimmed), "now" (highlighted) or "done". Movement is CSS transitions, so pausing and
// jumping between steps never leaves anything half drawn.
(function () {
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const box = (name, count) => {
    const b = el('div', 'viz v-' + name);
    b.style.setProperty('--count', count);
    return b;
  };
  const nodes = (items, cls = 'n') => items.map((t) => el('div', cls, t));
  const list = (name, items) => {
    const node = box(name, items.length);
    const parts = nodes(items);
    node.append(...parts);
    return { node, parts };
  };
  // Positions on an ellipse, in percent of the box.
  const around = (i, n) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [50 + 36 * Math.cos(a), 50 + 40 * Math.sin(a)];
  };
  const place = (n, [x, y]) => {
    n.style.left = x + '%';
    n.style.top = y + '%';
    return n;
  };
  const NS = 'http://www.w3.org/2000/svg';
  const line = (a, b) => {
    const l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]);
    l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]);
    return l;
  };
  const svg = (lines) => {
    const s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 100 100');
    s.setAttribute('preserveAspectRatio', 'none');
    s.append(...lines);
    return s;
  };

  const patterns = {
    // A packet hops down a pipeline and sits on the edge of the active stage.
    flow(items) {
      const v = list('flow', items);
      const packet = el('i', 'token');
      v.node.append(packet);
      v.after = (i) => { packet.style.top = v.parts[i].offsetTop + v.parts[i].offsetHeight / 2 + 'px'; };
      return v;
    },
    // A token travels round a loop.
    cycle(items) {
      const node = box('cycle', items.length);
      const token = el('i', 'token');
      node.append(el('i', 'ring'), token);
      const parts = nodes(items).map((n, i) => place(n, around(i, items.length)));
      node.append(...parts);
      return { node, parts, after: (i) => place(token, around(i, items.length)) };
    },
    // Abstraction layers, top first.
    layers: (items) => list('layers', items),
    // First item is the parent, the rest are children.
    tree([root, ...kids]) {
      const node = box('tree', kids.length);
      const top = el('div', 'n root', root);
      const row = el('div', 'kids');
      const rest = nodes(kids);
      row.append(...rest);
      node.append(top, row);
      return { node, parts: [top, ...rest] };
    },
    // First item is the hub; a message goes out to each spoke in turn.
    hub([center, ...spokes]) {
      const node = box('hub', spokes.length);
      const pts = spokes.map((_, i) => around(i, spokes.length));
      const lines = pts.map((p) => line([50, 50], p));
      const token = place(el('i', 'token'), [50, 50]);
      const core = place(el('div', 'n core', center), [50, 50]);
      const rest = nodes(spokes).map((n, i) => place(n, pts[i]));
      node.append(svg(lines), token, core, ...rest);
      return {
        node,
        parts: [core, ...rest],
        after(i) {
          lines.forEach((l, k) => { l.dataset.s = k < i - 1 ? 'done' : k === i - 1 ? 'now' : 'next'; });
          place(token, i ? pts[i - 1] : [50, 50]);
        },
      };
    },
    // Two columns. Items are "Heading,point,point". One step per column.
    compare(items) {
      const node = box('compare', items.length);
      const parts = items.map((col) => {
        const d = el('div', 'col');
        col.split(',').forEach((t, i) => {
          const n = el('div', i ? 'n' : 'n head', t.trim());
          n.style.setProperty('--i', i);
          d.append(n);
        });
        return d;
      });
      node.append(...parts);
      return { node, parts };
    },
    // The spine fills down to the current event.
    timeline(items) {
      const v = list('timeline', items);
      const spine = el('i', 'spine');
      v.node.prepend(spine);
      v.after = (i) => { spine.style.height = v.parts[i].offsetTop + v.parts[i].offsetHeight / 2 + 'px'; };
      return v;
    },
    // Items are producer, queue name, consumer: messages fill the queue, then drain.
    queue([from, mid, to]) {
      const node = box('queue', 3);
      const pipe = el('div', 'pipe');
      pipe.append(el('span', 'label', mid));
      for (let i = 0; i < 4; i++) {
        const m = el('i', 'msg');
        m.style.setProperty('--i', i);
        pipe.append(m);
      }
      const parts = [el('div', 'n', from), pipe, el('div', 'n', to)];
      node.append(...parts);
      return { node, parts, after: (i) => { node.dataset.phase = i; } };
    },
    funnel: (items) => list('funnel', items),
    // Items are "label:number". Bars grow one at a time.
    bars(items) {
      const rows = items.map((t) => {
        const at = t.lastIndexOf(':');
        return [t.slice(0, at), Number(t.slice(at + 1))];
      });
      const max = Math.max(...rows.map((r) => r[1]), 1);
      const node = box('bars', items.length);
      const parts = rows.map(([label, v]) => {
        const row = el('div', 'bar');
        const fill = el('i');
        fill.style.setProperty('--w', Math.max((v / max) * 100, 1.5) + '%');
        const track = el('div', 'track');
        track.append(fill);
        row.append(el('span', '', label), track);
        return row;
      });
      node.append(...parts);
      return { node, parts };
    },
    // A terminal that types one line per step.
    code(items) {
      const node = box('code', items.length);
      const parts = items.map((t) => {
        const c = el('code', '', t);
        c.style.setProperty('--ch', Math.max(t.length, 1));
        return c;
      });
      node.append(...parts);
      return { node, parts };
    },
    // First item is the checkpoint; "+x" passes through, "-x" is turned back.
    gate([name, ...reqs]) {
      const node = box('gate', reqs.length);
      const wall = el('div', 'wall', name);
      const lanes = reqs.map((t) => {
        const lane = el('div', 'lane ' + (t[0] === '+' ? 'pass' : 'block'));
        lane.append(el('span', 'req', t.slice(1)));
        return lane;
      });
      node.append(wall, ...lanes);
      return { node, parts: [wall, ...lanes] };
    },
    grid: (items) => list('grid', items),
    // Chat bubbles, "who:message". The first speaker sits on the right.
    chat(items) {
      const node = box('chat', items.length);
      const me = items[0].split(':')[0];
      const parts = items.map((t) => {
        const at = t.indexOf(':');
        const who = t.slice(0, at);
        const b = el('div', 'n bubble' + (who === me ? ' mine' : ''));
        b.append(el('small', '', who), el('span', '', t.slice(at + 1)));
        return b;
      });
      node.append(...parts);
      return { node, parts };
    },
    // "label:time". Runners take that long (relatively) to reach the flag.
    race(items) {
      const node = box('race', items.length);
      const times = items.map((t) => Number(t.slice(t.lastIndexOf(':') + 1)));
      const max = Math.max(...times, 1);
      const parts = items.map((t, i) => {
        const lane = el('div', 'runner');
        lane.style.setProperty('--time', Math.max((times[i] / max) * 2.6, 0.45) + 's');
        const track = el('div', 'course');
        track.append(el('i', 'car', i ? '🐢' : '🚀'), el('i', 'flag', '🏁'));
        lane.append(el('span', '', t.slice(0, t.lastIndexOf(':'))), track);
        return lane;
      });
      node.append(...parts);
      return { node, parts };
    },
    // Pushed one at a time, first item at the bottom.
    stack: (items) => list('stack', items),
  };

  // A system map that builds up: parts appear, packets travel the routes, things break.
  patterns.arch = (items, scene) => {
    const node = box('arch', items.length);
    const board = el('div', 'board');
    const map = el('div', 'map');
    const COLS = [17, 50, 83];
    const rows = Math.max(...scene.nodes.map((n) => n.row)) + 1;
    const at = Object.fromEntries(scene.nodes.map((n) => [n.key, [COLS[n.col], ((n.row + 0.5) / rows) * 100]]));
    const pairs = new Map();
    for (const s of scene.steps) for (const f of s.flows) f.slice(1).forEach((to, k) => pairs.set([f[k], to].sort().join('|'), [f[k], to]));
    const edges = [...pairs].map(([key, [a, b]]) => ({ key, a, b, line: line(at[a], at[b]) }));
    const cards = scene.nodes.map((n) => {
      const card = place(el('div', 'n'), at[n.key]);
      card.append(el('i', 'icon', n.icon), el('span', '', n.label), el('b', 'tag'));
      return card;
    });
    const packets = el('div', 'packets');
    map.append(svg(edges.map((e) => e.line)), ...cards, packets);
    node.append(board, map);

    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    function send(route, delay) {
      const dot = place(el('i', 'token'), at[route[route.length - 1]]);
      packets.append(dot);
      if (still || !dot.animate) return;
      const frames = route.map((key) => ({ left: at[key][0] + '%', top: at[key][1] + '%' }));
      dot.animate(frames, { duration: 650 * (route.length - 1), delay, iterations: Infinity, easing: 'ease-in-out', fill: 'backwards' });
    }

    function go(i) {
      const step = scene.steps[i];
      const shown = new Set(scene.steps.slice(0, i + 1).flatMap((s) => s.add));
      const active = new Set(step.flows.flat());
      const tags = Object.fromEntries(step.tags);
      scene.nodes.forEach((n, k) => {
        const card = cards[k];
        card.dataset.s = !shown.has(n.key) ? 'next' : step.add.includes(n.key) || active.has(n.key) ? 'now' : 'done';
        card.classList.toggle('down', step.down.includes(n.key));
        card.querySelector('.tag').textContent = tags[n.key] || '';
      });
      const busy = new Set(step.flows.flatMap((f) => f.slice(1).map((to, k) => [f[k], to].sort().join('|'))));
      for (const e of edges) e.line.dataset.s = !shown.has(e.a) || !shown.has(e.b) ? 'next' : busy.has(e.key) ? 'now' : 'done';
      board.replaceChildren(el('strong', '', step.phase), ...step.board.map((t, k) => {
        const chip = el('span', '', t);
        chip.style.animationDelay = k * 0.35 + 's';
        return chip;
      }));
      node.classList.toggle('talk', !shown.size); // nothing on the map yet: the board takes the stage
      node.dataset.phase = step.phase.toLowerCase().replace(/\W+/g, '-');
      packets.replaceChildren();
      step.flows.forEach((route, k) => send(route, k * 280));
    }
    go(0);
    return { node, steps: scene.steps.length, go };
  };

  window.Viz = {
    patterns: Object.keys(patterns),
    render(name, items, scene) {
      const v = (patterns[name] || patterns.flow)(items, scene);
      // The map manages its own parts; the other patterns share one rule.
      if (!v.parts) return v;
      const go = (i) => {
        v.parts.forEach((p, k) => { p.dataset.s = k < i ? 'done' : k === i ? 'now' : 'next'; });
        v.after?.(i);
      };
      go(0);
      return { node: v.node, steps: v.parts.length, go };
    },
  };
})();
