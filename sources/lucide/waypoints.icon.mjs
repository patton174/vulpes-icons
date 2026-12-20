// waypoints: animated from Lucide "waypoints" (ISC).
// Story — walk the beat: the links draw back, a small dot sets off from the start and hops from stop to stop along the route,
// drawing the line behind it; each circle thumps as the dot arrives, the beats come quicker, and the last one thumps biggest.
import { svg } from 'vulpes-icons/kit'

// the same scale both ways
const S = (v) => [v, v]

export default {
  name: 'waypoints',
  source: { library: 'lucide', name: 'waypoints' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // A stroke that is a single straight segment gets a midpoint (M12 4v8v8): on its own, Chrome antialiases a one-segment line
  // differently from the same line inside the original path.
  svg: svg([
    { p: 'l1', path: 'M10.586 5.414L8 8L5.414 10.586', len: true },
    { p: 'l3', path: 'M18.586 13.414L16 16L13.414 18.586', len: true },
    { p: 'l2', path: 'M6 12h6h6', len: true },
    { p: 'nB', o: [12, 20], el: '<circle cx="12" cy="20" r="2"/>' },
    { p: 'nT', o: [12, 4], el: '<circle cx="12" cy="4" r="2"/>' },
    { p: 'nR', o: [20, 12], el: '<circle cx="20" cy="12" r="2"/>' },
    { p: 'nL', o: [4, 12], el: '<circle cx="4" cy="12" r="2"/>' },
    { p: 'spark', o: [12, 4], hidden: true, el: '<circle cx="12" cy="4" r="1" fill="currentColor"/>' },
    { p: 'dot', o: [12, 4], hidden: true, el: '<circle cx="12" cy="4" r="1" fill="currentColor"/>' }
  ]),
  // hover: the start thumps and a spark walks to the first stop. The click uses its own dot; on a click mid-hover the spark
  // finishes its walk to the first stop and fades instead of being pulled back
  hover: [
    { p: 'nT', prop: 'scale', k: [[0, S(1)], [4, S(1.35)], [10, S(1)]] },
    { p: 'spark', prop: 'opacity', k: [[0, 0], [3, 1], [13, 1], [19, 0]] },
    { p: 'spark', prop: 'move', k: [[0, [0, 0]], [3, [0, 0]], [14, [-8, 8]], [19, [-8, 8]]] },
    { p: 'nL', prop: 'scale', k: [[0, S(1)], [13, S(1)], [16, S(1.35)], [22, S(1)]] }
  ],
  click: [
    { p: 'spark', prop: 'move', k: [[0, [-8, 8]], [10, [-8, 8]]] },
    { p: 'spark', prop: 'opacity', k: [[0, 0], [10, 0]] },
    ...['l1', 'l2', 'l3'].map((p) => ({ p, prop: 'draw', k: [[0, 100], [6, 0], ...{ l1: [[8, 0], [16, 100]], l2: [[18, 0], [28, 100]], l3: [[30, 0], [37, 100]] }[p]] })),
    { p: 'dot', prop: 'opacity', k: [[0, 0], [4, 0], [7, 1], [39, 1], [45, 0]] },
    { p: 'dot', prop: 'move', k: [[0, [0, 0]], [8, [0, 0]], [16, [-8, 8]], [18, [-8, 8]], [28, [8, 8]], [30, [8, 8]], [37, [0, 16]], [45, [0, 16]]] },
    { p: 'dot', prop: 'scale', k: [[0, S(1)], [37, S(1)], [41, S(1.6)], [45, S(0.4)]] },
    { p: 'nT', prop: 'scale', k: [[0, S(1)], [4, S(1.3)], [10, S(1)]] },
    { p: 'nL', prop: 'scale', k: [[0, S(1)], [15, S(1)], [18, S(1.35)], [24, S(1)]] },
    { p: 'nR', prop: 'scale', k: [[0, S(1)], [27, S(1)], [30, S(1.35)], [36, S(1)]] },
    { p: 'nB', prop: 'scale', k: [[0, S(1)], [36, S(1)], [39, S(1.5)], [44, S(0.94)], [48, S(1)]] }
  ],
  optical: { s: 1, dx: 0, dy: 0 }
}
