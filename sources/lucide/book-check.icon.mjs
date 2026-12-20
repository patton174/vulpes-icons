// book-check: animated from Lucide "book-check" (ISC).
// Story — write it into the book: the tick on the cover is taken off, a line of text drops in from above and the book sinks
// under the weight; once it lands, the line folds into a new tick, with a bounce.
import { svg } from 'vulpes-icons/kit'

// the same scale both ways
const S = (v) => [v, v]
// A line of text (three points, flat) that folds into a tick
const LINE_FLAT = 'M8.5 9.5L11.5 9.5L15.5 9.5'
const LINE_TICK = 'M9 9.5L11 11.5L15 7.5'

export default {
  name: 'book-check',
  source: { library: 'lucide', name: 'book-check' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  handoff: true,
  impact: [18],
  svg: svg([
    {
      p: 'book',
      o: [4, 22],
      el: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
      kids: [
        { p: 'tick', path: 'M9 9.5L11 11.5L15 7.5', len: true },
        { p: 'drop', o: [12, 9.5], hidden: true, kids: [{ p: 'linep', path: LINE_FLAT }] }
      ]
    }
  ]),
  hover: [{ p: 'book', prop: 'rotate', k: [[0, 0], [8, -7], [15, 2.5], [21, 0]] }],
  // hand-off: the tick folded from the line ends where the old tick was, and the old tick stays drawn back; every track
  // ends on frame 42
  click: [
    { p: 'tick', prop: 'draw', k: [[0, 100], [7, 0], [42, 0]] },
    { p: 'drop', prop: 'opacity', k: [[0, 0], [5, 0], [9, 1], [42, 1]] },
    { p: 'drop', prop: 'y', k: [[0, -11], [6, -11, 'in'], [18, 0], [21, -0.7], [24, 0], [42, 0]] },
    { p: 'drop', prop: 'scale', k: [[0, S(1)], [25, S(1)], [31, S(1.2)], [37, S(0.97)], [42, S(1)]] },
    { p: 'linep', prop: 'd', k: [[0, LINE_FLAT], [23, LINE_FLAT], [31, LINE_TICK], [42, LINE_TICK]] },
    { p: 'book', prop: 'y', k: [[0, 0], [18, 0, 'out'], [21, 0.8], [28, 0], [42, 0]] }
  ],
  optical: { s: 0.837, dx: 0, dy: 0 }
}
