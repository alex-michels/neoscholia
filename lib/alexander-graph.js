// Calculate the map at build time. Keep stable positions when the reader
// filters the graph and give related traditions adjoining parts of the sheet.
const centers = {
  root: [0, 0],
  greek: [-48, -182], latin: [-313, -183], west: [-434, 29],
  manuscripts: [-259, 189], motifs: [-66, 177], folk: [153, 206],
  islam: [400, 117], orient: [388, -147], slavic: [196, -197],
};

// A fixed starting spiral and a fixed number of passes avoid randomness and
// dependence on the screen, frame rate or order in which the site is visited.
export function positionGraph(nodes) {
  const groups = new Map(Object.entries(centers));
  const others = nodes.filter(n => n.parent === 'root' && !groups.has(n.id));
  others.forEach((n, i) => groups.set(n.id, [600, 240 * i - (others.length - 1) * 120]));
  const order = new Map();
  const points = nodes.map(node => {
    const [cx, cy] = groups.get(node.branch);
    const fixed = node.id === node.branch;
    const i = order.get(node.branch) || 0;
    order.set(node.branch, i + 1);
    const radius = 23 * Math.sqrt(i), angle = i * 2.399963;
    return { node, fixed, cx, cy, dx: 0, dy: 0,
      x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
  });
  const byId = new Map(points.map(p => [p.node.id, p]));
  const springs = [];
  for (const p of points) {
    if (!p.fixed) springs.push([p, byId.get(p.node.parent), .095]);
    for (const link of p.node.links) {
      if (p.node.id < link.id) {
        const q = byId.get(link.id);
        springs.push([p, q, p.node.branch === q.node.branch ? .045 : .003]);
      }
    }
  }

  for (let step = 0; step < 220; step++) {
    // Attract nodes to the correct branch and to their neighbours.
    for (const p of points) {
      p.dx = (p.cx - p.x) * .032;
      p.dy = (p.cy - p.y) * .032;
    }
    for (const [p,q,k] of springs) {
      const dx = (p.x - q.x) * k, dy = (p.y - q.y) * k;
      p.dx -= dx; p.dy -= dy;
      q.dx += dx; q.dy += dy;
    }
    // Local repulsion keeps neighbouring subtrees distinct. The portrait and
    // branch headings need extra space, even around the most connected hubs.
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      for (let j = 0; j < i; j++) {
        const q = points[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d2 = dx*dx + dy*dy;
        if (d2 > 140*140) continue;
        const d = Math.sqrt(d2) || .01;
        const gap = q.node.id === 'root' ? 82 : q.fixed || p.fixed ? 55 :
          p.node.branch === q.node.branch ? 34 : 65;
        const f = (5100 / (d2 + 60) + Math.max(0, gap - d) * (step < 190 ? .78 : 1.65)) / d;
        p.dx += dx * f; p.dy += dy * f;
        q.dx -= dx * f; q.dy -= dy * f;
      }
    }
    const rate = .42 - step * .0016;
    for (const p of points) {
      if (p.fixed) continue;
      const k = Math.min(rate, 9 / Math.hypot(p.dx, p.dy));
      p.x += k * p.dx;
      p.y += k * p.dy;
    }
  }
  for (const p of points) {
    p.node.x = Math.round(p.x);
    p.node.y = Math.round(p.y);
  }
}
