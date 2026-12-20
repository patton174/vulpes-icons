// type: animated from Lucide "type" (ISC).
// Story — set the type: the T drops a size, its foot slides left and then right as if trying the alignments, then the
// letter steps back up size by size, overshooting on the last step while the crossbar stretches out.
import { svg } from 'vulpes-icons/kit'

// the same scale both ways
const S = (v) => [v, v]

export default {
  name: 'type',
  source: { library: 'lucide', name: 'type' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  // A stroke that is a single straight segment gets a midpoint (M12 4v8v8): on its own, Chrome antialiases a one-segment line
  // differently from the same line inside the original path.
  svg: svg([
    {
      p: 'T',
      o: [12, 20],
      el: '<path d="M12 4v8v8"/>',
      kids: [
        { p: 'bar', o: [12, 5], el: '<path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/>' },
        { p: 'foot', o: [12, 20], el: '<path d="M9 20h3h3"/>' }
      ]
    }
  ]),
  hover: [
    { p: 'T', prop: 'scale', k: [[0, S(1)], [8, S(0.82)], [16, S(1.04)], [22, S(1)]] },
    { p: 'foot', prop: 'x', k: [[0, 0], [9, -1.8], [17, 0.5], [23, 0]] }
  ],
  click: [
    { p: 'T', prop: 'scale', k: [[0, S(1)], [10, S(0.62)], [26, S(0.62)], [32, S(0.82)], [35, S(0.82)], [42, S(1.1)], [48, S(0.98)], [53, S(1)]] },
    { p: 'foot', prop: 'x', k: [[0, 0], [11, 0], [16, -2.6], [19, -2.6], [24, 2.6], [27, 2.6], [33, 0]] },
    { p: 'bar', prop: 'scale', k: [[0, [1, 1]], [37, [1, 1]], [43, [1.12, 1]], [49, [0.98, 1]], [53, [1, 1]]] }
  ],
  optical: { s: 1.046, dx: 0, dy: 0 }
}
