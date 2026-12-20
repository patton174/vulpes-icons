// tags: animated from Lucide "tags" (ISC).
// Story — flick the tags: the front tag draws back and is set swinging on its hole, to and fro a few times until it settles;
// the tag behind follows half a beat late and swings less.
import { svg, herm } from 'vulpes-icons/kit'

export default {
  name: 'tags',
  source: { library: 'lucide', name: 'tags' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'front',
      o: [10.5, 6.5],
      el: '<path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z"/>'
    },
    { p: 'back', o: [6.5, 10.5], el: '<path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"/>' },
    { p: 'hole', o: [10.5, 6.5], el: '<circle cx="10.5" cy="6.5" r=".5" fill="currentColor"/>' }
  ]),
  hover: [
    { p: 'front', prop: 'rotate', k: herm([[0, 0, 0], [8, 14, 0], [15, -6, 0], [21, 2, 0], [25, 0, 0]]) },
    { p: 'back', prop: 'rotate', k: herm([[0, 0, 0], [5, 0, 0], [12, 6, 0], [19, -2, 0], [24, 0, 0]]) }
  ],
  click: [
    { p: 'front', prop: 'rotate', k: herm([[0, 0, 0], [6, -6, 0], [14, 30, 0], [22, -16, 0], [30, 9, 0], [37, -4, 0], [43, 1.5, 0], [48, 0, 0]]) },
    { p: 'back', prop: 'rotate', k: herm([[0, 0, 0], [8, 0, 0], [16, 14, 0], [24, -9, 0], [32, 5, 0], [40, -2, 0], [47, 0, 0]]) }
  ],
  optical: { s: 0.96, dx: 0, dy: 1.23 }
}
