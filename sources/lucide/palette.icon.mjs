// palette: animated from Lucide "palette" (ISC).
// Story — mix the colours: the four dots slide one by one to the middle of the palette and crowd into one blob (one colour
// now, and the blob swells), then burst back to their places; the palette gives a stir along with them.
import { svg, r3 } from 'vulpes-icons/kit'

// the same scale both ways
const S = (v) => [v, v]

export default {
  name: 'palette',
  source: { library: 'lucide', name: 'palette' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'board',
      o: [12, 12],
      el: '<path d="M12 22a1 1 0 0 1 0-20a10 9 0 0 1 10 9a5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/>',
      kids: [
        { p: 'd1', o: [13.5, 6.5], el: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>' },
        { p: 'd2', o: [17.5, 10.5], el: '<circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>' },
        { p: 'd3', o: [6.5, 12.5], el: '<circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>' },
        { p: 'd4', o: [8.5, 7.5], el: '<circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>' }
      ]
    }
  ]),
  hover: [
    ...[['d4', 8.5, 7.5], ['d1', 13.5, 6.5], ['d2', 17.5, 10.5], ['d3', 6.5, 12.5]].map(([p, x, y], i) => ({ p, prop: 'move', k: [[0, [0, 0]], [9, [r3((11.5 - x) * 0.45), r3((9.5 - y) * 0.45)]], [17, [0, 0]]], delay: i * 2 })),
    { p: 'board', prop: 'rotate', k: [[0, 0], [10, -5], [18, 1.5], [24, 0]] }
  ],
  click: [
    ...[['d4', 8.5, 7.5], ['d1', 13.5, 6.5], ['d2', 17.5, 10.5], ['d3', 6.5, 12.5]].flatMap(([p, x, y], i) => {
      const to = [r3(11.5 - x), r3(9.5 - y)], over = [r3((x - 11.5) * 0.12), r3((y - 9.5) * 0.12)]
      return [
        { p, prop: 'move', k: [[0, [0, 0]], [8 + i * 3, to], [22, to, 'out'], [30, over], [36, [0, 0]]] },
        { p, prop: 'scale', k: [[0, S(1)], [8 + i * 3, S(1.4)], [19, S(1.4)], [23, S(2)], [28, S(1.2)], [34, S(1)]] }
      ]
    }),
    { p: 'board', prop: 'rotate', k: [[0, 0], [10, -9], [22, -9], [30, 5], [37, -1.5], [42, 0]] }
  ],
  optical: { s: 0.95, dx: 0, dy: 0 }
}
