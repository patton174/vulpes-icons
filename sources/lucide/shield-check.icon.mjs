// shield-check: animated from Lucide "shield-check" (ISC).
// Story — check it again: the old tick is taken off, a scan line sweeps the shield from top to bottom (its ends hug the inside
// of the shield), the shield pushes forward and the tick is drawn again in one stroke, with a bounce.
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
// The scan line: its ends hug the inside of the shield (below y = 13 the width follows the bezier of the lower edge, 2.4 in)
const bez = (t, a, b, c, d) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d
const shieldX = (y) => {
  if (y <= 13) return 20
  let best = 20, gap = 1e9
  for (let i = 0; i <= 200; i++) {
    const t = i / 200, by = bez(t, 13, 18, 20.5, 21.95)
    if (Math.abs(by - y) < gap) { gap = Math.abs(by - y); best = bez(t, 20, 20, 16.5, 12.34) }
  }
  return best
}
const scanD = (y) => { const r = r3(shieldX(y) - 2.4); return `M${r3(24 - r)} ${r3(y)}L${r} ${r3(y)}` }
const SCAN_REST = scanD(6.5)

export default {
  name: 'shield-check',
  source: { library: 'lucide', name: 'shield-check' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'body',
      o: [12, 22],
      kids: [
        { p: 'shield', o: [12, 12], el: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>' },
        { p: 'tk', o: [12, 12], kids: [{ p: 'tick', path: 'M9 12L11 14L15 10', len: true }] },
        { p: 'scan', o: [12, 12], hidden: true, kids: [{ p: 'scanp', path: SCAN_REST }] }
      ]
    }
  ]),
  hover: [
    { p: 'body', prop: 'rotate', k: [[0, 0], [7, -9], [14, 5], [20, -2], [24, 0]] },
    { p: 'tk', prop: 'scale', k: [[0, S(1)], [8, S(1.18)], [16, S(1)]] }
  ],
  click: [
    { p: 'tick', prop: 'draw', k: [[0, 100], [6, 0], [27, 0], [34, 100]] },
    { p: 'scan', prop: 'opacity', k: [[0, 0], [5, 0], [8, 1], [22, 1], [26, 0]] },
    { p: 'scanp', prop: 'd', k: [[0, SCAN_REST], [6, SCAN_REST, 'lin'], ...frames(7, 25, (f) => scanD(6.5 + 11 * prog(f, 6, 25))), [26, SCAN_REST]] },
    { p: 'shield', prop: 'scale', k: [[0, S(1)], [23, S(1)], [28, S(1.1)], [34, S(0.97)], [40, S(1)]] },
    { p: 'tk', prop: 'scale', k: [[0, S(1)], [27, S(1)], [33, S(1.25)], [40, S(1)]] }
  ],
  optical: { s: 0.98, dx: 0, dy: 0 }
}
