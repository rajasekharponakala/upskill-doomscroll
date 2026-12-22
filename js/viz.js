// Animated concept visuals. Each pattern takes a list of labels and returns a DOM node.
// Animations are pure CSS and only run while the card has the .on class.
(function () {
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const node = (label, i, cls = 'n') => {
    const n = el('div', cls, label);
    n.style.setProperty('--i', i);
    return n;
  };
  const box = (name, count) => {
    const b = el('div', 'viz v-' + name);
    b.style.setProperty('--count', count);
    return b;
  };
  const list = (name, items, cls) => {
    const b = box(name, items.length);
    items.forEach((t, i) => b.append(node(t, i, cls)));
    return b;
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
  const svg = (lines) => {
    const ns = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '0 0 100 100');
    s.setAttribute('preserveAspectRatio', 'none');
    lines.forEach(([a, b], i) => {
      const l = document.createElementNS(ns, 'line');
      l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]);
      l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]);
      l.style.setProperty('--i', i);
      s.append(l);
    });
    return s;
  };

  const patterns = {
    // A packet travelling down a pipeline.
    flow(items) {
      const b = list('flow', items);
      b.append(el('i', 'packet'));
      return b;
    },
    // A loop.
    cycle(items) {
      const b = box('cycle', items.length);
      b.append(el('i', 'ring'), el('i', 'orbiter'));
      items.forEach((t, i) => b.append(place(node(t, i), around(i, items.length))));
      return b;
    },
    // Stacked abstraction layers, top first.
    layers: (items) => list('layers', items),
    // First item is the parent, the rest are children.
    tree([root, ...kids]) {
      const b = box('tree', kids.length);
      b.append(node(root, 0, 'n root'));
      const row = el('div', 'kids');
      kids.forEach((t, i) => row.append(node(t, i + 1)));
      b.append(row);
      return b;
    },
    // First item is the hub, the rest talk to it.
    hub([center, ...spokes]) {
      const b = box('hub', spokes.length);
      const pts = spokes.map((_, i) => around(i, spokes.length));
      b.append(svg(pts.map((p) => [[50, 50], p])));
      b.append(place(node(center, 0, 'n core'), [50, 50]));
      spokes.forEach((t, i) => b.append(place(node(t, i + 1), pts[i])));
      return b;
    },
    // Two columns. Items are "Heading,point,point".
    compare(items) {
      const b = box('compare', items.length);
      items.slice(0, 2).forEach((col, c) => {
        const d = el('div', 'col');
        col.split(',').forEach((t, i) => d.append(node(t.trim(), i * 2 + c, i ? 'n' : 'n head')));
        b.append(d);
      });
      return b;
    },
    timeline: (items) => list('timeline', items),
    // Messages move from producer through a queue to consumer.
    queue([from, mid, to]) {
      const b = box('queue', 3);
      const pipe = el('div', 'pipe');
      pipe.append(el('span', 'label', mid));
      for (let i = 0; i < 4; i++) {
        const m = el('i', 'msg');
        m.style.setProperty('--i', i);
        pipe.append(m);
      }
      b.append(node(from, 0), pipe, node(to, 1));
      return b;
    },
    funnel: (items) => list('funnel', items),
    // Items are "label:number".
    bars(items) {
      const b = box('bars', items.length);
      const rows = items.map((t) => {
        const at = t.lastIndexOf(':');
        return [t.slice(0, at), Number(t.slice(at + 1))];
      });
      const max = Math.max(...rows.map((r) => r[1]), 1);
      rows.forEach(([label, v], i) => {
        const row = el('div', 'bar');
        row.style.setProperty('--i', i);
        const fill = el('i');
        fill.style.setProperty('--w', (v / max) * 100 + '%');
        const track = el('div', 'track');
        track.append(fill);
        row.append(el('span', '', label), track);
        b.append(row);
      });
      return b;
    },
    // A terminal typing lines.
    code(items) {
      const b = box('code', items.length);
      items.forEach((t, i) => {
        const line = el('code', '', t);
        line.style.setProperty('--i', i);
        line.style.setProperty('--ch', Math.max(t.length, 1));
        b.append(line);
      });
      return b;
    },
    // First item is the checkpoint; "+x" passes, "-x" is blocked.
    gate([name, ...reqs]) {
      const b = box('gate', reqs.length);
      reqs.forEach((t, i) => {
        const pass = t[0] === '+';
        const lane = el('div', 'lane ' + (pass ? 'pass' : 'block'));
        lane.style.setProperty('--i', i);
        lane.append(el('span', 'req', (pass ? '✓ ' : '✕ ') + t.slice(1)));
        b.append(lane);
      });
      b.append(el('div', 'wall', name));
      return b;
    },
    // Tiles lighting up in turn.
    grid: (items) => list('grid', items),
    // Push and pop: first item is the bottom.
    stack: (items) => list('stack', items),
  };

  window.Viz = {
    patterns: Object.keys(patterns),
    render(name, items) {
      return (patterns[name] || patterns.flow)(items);
    },
  };
})();
