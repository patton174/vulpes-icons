// circle-dot: animated from Lucide "circle-dot" (ISC).
// Story — go once round: the dot in the middle runs out to the ring and takes the ring up with it; then it runs all the way
// round, drawing the ring again as it goes, and back in the middle it pops.
import { svg, r3 } from 'vulpes-icons/kit'

// the same scale both ways
const S = (v) => [v, v]
// slow at both ends
const io = (t) => t * t * (3 - 2 * t)
// one key per frame from f0 to f1, straight lines in between
const frames = (f0, f1, fn) => {
  const out = []
  for (let f = f0; f <= f1; f++) out.push([f, fn(f), 'lin'])
  return out
}
// 0 → 1 between frames f0 and f1, slow at both ends
const prog = (f, f0, f1) => io(Math.min(1, Math.max(0, (f - f0) / (f1 - f0))))
// The ring stays a <circle> (as a path of two arcs its edge differs from the original's), with pathLength="1" so it can be
// drawn by fraction; a circle's stroke starts at three o'clock and runs clockwise.
const RING = '<circle data-p="ring" cx="12" cy="12" r="10" pathLength="1"/>'

export default {
  name: 'circle-dot',
  source: { library: 'lucide', name: 'circle-dot' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([{ p: 'dot', o: [12, 12], el: '<circle cx="12" cy="12" r="1"/>' }]) + RING,
  hover: [
    { p: 'dot', prop: 'move', k: [[0, [0, 0]], [9, [4, 0]], [17, [-0.4, 0]], [22, [0, 0]]] },
    { p: 'ring', prop: 'draw', k: [[0, 100], [9, 94], [18, 100]] }
  ],
  click: [
    { p: 'dot', prop: 'move', k: [[0, [0, 0]], [9, [10, 0]], ...frames(10, 36, (f) => { const a = 2 * Math.PI * prog(f, 9, 36); return [r3(10 * Math.cos(a)), r3(10 * Math.sin(a))] }), [46, [0, 0]]] },
    { p: 'ring', prop: 'draw', k: [[0, 100], [9, 0], ...frames(10, 36, (f) => r3(100 * prog(f, 9, 36)))] },
    { p: 'dot', prop: 'scale', k: [[0, S(1)], [40, S(1)], [46, S(2.2)], [52, S(1)]] }
  ],
  optical: { s: 0.94, dx: 0, dy: 0 }
}
