// anchor: animated from Lucide "anchor" (ISC).
// Story — drop anchor: the anchor sinks, hits the bottom and tips over to one side; a pause, then it is hauled up, a little
// too far, and hangs swinging left and right until it settles.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'anchor',
  source: { library: 'lucide', name: 'anchor' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  impact: [12],
  svg: svg([{ p: 'anchor', o: [12, 4], el: '<path d="M12 6v16m7-9l2-1a9 9 0 0 1-18 0l2 1m4-2h6"/><circle cx="12" cy="4" r="2"/>' }]),
  hover: [
    { p: 'anchor', prop: 'y', k: [[0, 0], [8, 2.6], [16, -0.6], [22, 0]] },
    { p: 'anchor', prop: 'rotate', k: [[0, 0], [8, 3], [16, -2], [22, 0]] }
  ],
  click: [
    { p: 'anchor', prop: 'y', k: [[0, 0, 'in'], [12, 3.8], [15, 3.4], [18, 3.8], [24, 3.8], [34, -1.4], [40, 0.3], [46, 0]] },
    { p: 'anchor', prop: 'rotate', k: [[0, 0], [12, 0], [18, 14], [24, 12], [34, -16], [40, 9], [45, -3.5], [50, 1], [54, 0]] }
  ],
  optical: { s: 1, dx: 0, dy: 0 }
}
