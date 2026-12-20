// flag: animated from Lucide "flag" (ISC).
// Story — plant the flag: the cloth furls onto the pole and the whole flag is pulled up, then driven down; the cloth snaps
// open and waves twice in the wind before it hangs still.
import { svg, r3 } from 'vulpes-icons/kit'

// one key per frame from f0 to f1, straight lines in between
const frames = (f0, f1, fn) => {
  const out = []
  for (let f = f0; f <= f1; f++) out.push([f, fn(f), 'lin'])
  return out
}
// The cloth: Lucide's outline in absolute coordinates (V written as L, the same shape)
const CLOTH = [
  ['M', 4, 4],
  ['A', 1, 1, 0, 0, 1, 4.4, 3.2],
  ['A', 6, 6, 0, 0, 1, 8, 2],
  ['C', 11, 2, 13, 4, 15.333, 4],
  ['Q', 17.333, 4, 18.4, 3.2],
  ['A', 1, 1, 0, 0, 1, 20, 4],
  ['L', 20, 14],
  ['A', 1, 1, 0, 0, 1, 19.6, 14.8],
  ['A', 6, 6, 0, 0, 1, 16, 16],
  ['C', 13, 16, 11, 14, 8, 14],
  ['A', 6, 6, 0, 0, 0, 4, 15.528]
]
// every point of the cloth moves up and down on a wave that grows with its distance from the pole
const cloth = (a, ph) =>
  CLOTH.map(([c, ...n]) => {
    const dy = (x) => a * ((x - 4) / 16) * Math.sin((2 * Math.PI * (x - 4)) / 13 - ph)
    const m = n.slice()
    const pairs = c === 'A' ? [5] : n.map((_, i) => i).filter((i) => i % 2 === 0)
    for (const i of pairs) m[i + 1] = r3(m[i + 1] + dy(m[i]))
    return c + m.map((v) => String(r3(v))).join(' ')
  }).join('')
const CLOTH_REST = cloth(0, 0)

export default {
  name: 'flag',
  source: { library: 'lucide', name: 'flag' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  impact: [17],
  // A stroke that is a single straight segment gets a midpoint (M12 4v8v8): on its own, Chrome antialiases a one-segment line
  // differently from the same line inside the original path.
  svg: svg([
    {
      p: 'flag',
      o: [4, 22],
      el: '<path d="M4 22V13V4"/>',
      kids: [{ p: 'cloth', o: [4, 9], kids: [{ p: 'clothp', path: CLOTH_REST }] }]
    }
  ]),
  hover: [
    { p: 'cloth', prop: 'scale', k: [[0, [1, 1]], [8, [0.84, 1]], [16, [1.02, 1]], [22, [1, 1]]] },
    { p: 'clothp', prop: 'd', k: [...frames(0, 23, (f) => cloth(1.3 * Math.sin((Math.PI * f) / 24), (2 * Math.PI * f) / 12)), [24, CLOTH_REST]] }
  ],
  click: [
    { p: 'cloth', prop: 'scale', k: [[0, [1, 1]], [9, [0.3, 1]], [18, [0.3, 1]], [26, [1.07, 1]], [31, [0.98, 1]], [35, [1, 1]]] },
    { p: 'flag', prop: 'y', k: [[0, 0], [9, -2.6], [13, -2.6, 'in'], [17, 0.4], [21, 0]] },
    { p: 'clothp', prop: 'd', k: [[0, CLOTH_REST], [18, CLOTH_REST, 'lin'], ...frames(19, 45, (f) => cloth(1.5 * Math.sin((Math.PI * (f - 18)) / 28), (2 * Math.PI * (f - 18)) / 13)), [46, CLOTH_REST]] }
  ],
  optical: { s: 0.98, dx: 0, dy: 0 }
}
