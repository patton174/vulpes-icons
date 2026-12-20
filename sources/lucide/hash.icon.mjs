// hash: animated from Lucide "hash" (ISC).
// Story — the count goes up: the two bars roll down one notch like a counter (the lower one rolls out and fades, a new one
// rolls in from above), click into place, and roll one more; the slanted strokes dip with each notch and spring back.
import { svg } from 'vulpes-icons/kit'

// one key per frame from f0 to f1, straight lines in between
const frames = (f0, f1, fn) => {
  const out = []
  for (let f = f0; f <= f1; f++) out.push([f, fn(f), 'lin'])
  return out
}

export default {
  name: 'hash',
  source: { library: 'lucide', name: 'hash' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  handoff: true,
  // A stroke that is a single straight segment gets a midpoint (M12 4v8v8): on its own, Chrome antialiases a one-segment line
  // differently from the same line inside the original path.
  svg: svg([
    { p: 'h1', o: [12, 9], el: '<path d="M4 9h8h8"/>' },
    { p: 'h2', o: [12, 15], el: '<path d="M4 15h8h8"/>' },
    { p: 's1', o: [9, 12], el: '<path d="M10 3L9 12L8 21"/>' },
    { p: 's2', o: [15, 12], el: '<path d="M16 3L15 12L14 21"/>' },
    { p: 'h3', o: [12, 9], hidden: true, el: '<path d="M4 9h8h8"/>' },
    { p: 'h4', o: [12, 9], hidden: true, el: '<path d="M4 9h8h8"/>' }
  ]),
  hover: [
    { p: 'h1', prop: 'y', k: [[0, 0], [9, 3], [16, -0.4], [22, 0]] },
    { p: 'h2', prop: 'y', k: [[0, 0], [9, 3], [16, -0.4], [22, 0]] },
    { p: 's1', prop: 'y', k: [[0, 0], [10, 0.6], [17, -0.15], [22, 0]] },
    { p: 's2', prop: 'y', k: [[0, 0], [10, 0.6], [17, -0.15], [22, 0]] }
  ],
  // two notches: frames 2–14 and 22–32, each overshooting by 0.6 and clicking back. At the end h3 and h4 rest where the
  // two bars were (hand-off): every click track ends on frame 42
  click: [
    { p: 'h1', prop: 'y', k: [[0, 0], [14, 6.6], [18, 6], [22, 6], [32, 12.6], [36, 12], [42, 12]] },
    { p: 'h1', prop: 'opacity', k: [[0, 1], [25, 1], [32, 0], [42, 0]] },
    { p: 'h2', prop: 'y', k: [[0, 0], [14, 6.6], [18, 6], [42, 6]] },
    { p: 'h2', prop: 'opacity', k: [[0, 1], [5, 1], [12, 0], [42, 0]] },
    { p: 'h3', prop: 'y', k: [[0, -6], [14, 0.6], [18, 0], [22, 0], [32, 6.6], [36, 6], [42, 6]] },
    { p: 'h3', prop: 'opacity', k: [[0, 0], [3, 0], [9, 1], [42, 1]] },
    { p: 'h4', prop: 'y', k: [[0, -6], [22, -6], [32, 0.6], [36, 0], [42, 0]] },
    { p: 'h4', prop: 'opacity', k: [[0, 0], [24, 0], [30, 1], [42, 1]] },
    { p: 's1', prop: 'y', k: [[0, 0], [8, 0.9], [18, -0.25], [22, 0], [28, 0.9], [36, -0.25], [42, 0]] },
    { p: 's2', prop: 'y', k: [[0, 0], [8, 0.9], [18, -0.25], [22, 0], [28, 0.9], [36, -0.25], [42, 0]] }
  ],
  optical: { s: 1.01, dx: 0, dy: 0 }
}
