// book-copy: animated from Lucide "book-copy" (ISC).
// Story — knock a stack of books straight: the stack tips up on its left (the back book slides out a little, the front one goes
// askew), is knocked down on the table and both books fall into line; one lighter knock to finish.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'book-copy',
  source: { library: 'lucide', name: 'book-copy' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  impact: [19, 41],
  svg: svg([
    {
      p: 'stack',
      o: [15, 22],
      kids: [
        { p: 'back', o: [9, 15], el: '<path d="M5 7a2 2 0 0 0-2 2v11"/><path d="M5.803 18H5a2 2 0 0 0 0 4h9.5a.5.5 0 0 0 .5-.5V21"/>' },
        { p: 'front', o: [15, 9], el: '<path d="M9 15V4a2 2 0 0 1 2-2h9.5a.5.5 0 0 1 .5.5v14a.5.5 0 0 1-.5.5H11a2 2 0 0 1 0-4h10"/>' }
      ]
    }
  ]),
  hover: [
    { p: 'stack', prop: 'rotate', k: [[0, 0], [9, 9], [16, -1.2], [22, 0]] },
    { p: 'back', prop: 'move', k: [[0, [0, 0]], [9, [-0.8, 0.4]], [16, [0.2, 0]], [22, [0, 0]]] }
  ],
  click: [
    { p: 'stack', prop: 'rotate', k: [[0, 0], [10, 18], [14, 18, 'in'], [19, 0], [22, 1.2], [26, 0], [30, 0], [34, 6], [37, 6, 'in'], [41, 0], [44, 0.5], [48, 0]] },
    { p: 'stack', prop: 'y', k: [[0, 0], [10, -1.5], [14, -1.5, 'in'], [19, 0], [30, 0], [34, -0.6], [37, -0.6, 'in'], [41, 0], [48, 0]] },
    { p: 'back', prop: 'move', k: [[0, [0, 0]], [12, [-1.3, 0.7]], [19, [-1.3, 0.7]], [23, [0.3, -0.15]], [27, [0, 0]], [34, [-0.5, 0.3]], [41, [-0.5, 0.3]], [44, [0.1, 0]], [48, [0, 0]]] },
    { p: 'front', prop: 'rotate', k: [[0, 0], [12, -3], [19, -3], [23, 1], [27, 0], [34, -1.5], [41, -1.5], [44, 0.4], [48, 0]] }
  ],
  optical: { s: 0.837, dx: 0, dy: 0 }
}
