// history: animated from Lucide "history" (ISC).
// Story — turn back time: the ring with its arrow turns a full circle backwards, the minute hand spins faster (two turns
// back) and the hour hand half a beat later (one turn), each overshooting a little and springing back.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'history',
  source: { library: 'lucide', name: 'history' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  sym: { ring: 360, min: 360, hr: 360 },
  // A stroke that is a single straight segment gets a midpoint (M12 4v8v8): on its own, Chrome antialiases a one-segment line
  // differently from the same line inside the original path.
  svg: svg([
    { p: 'ring', o: [12, 12], el: '<path d="M3 12a9 9 0 1 0 9-9a9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>' },
    { p: 'min', o: [12, 12], el: '<path d="M12 7L12 9.5L12 12"/>' },
    { p: 'hr', o: [12, 12], el: '<path d="M12 12L14 13L16 14"/>' }
  ]),
  hover: [
    { p: 'ring', prop: 'rotate', k: [[0, 0], [10, -28], [18, 4], [24, 0]] },
    { p: 'min', prop: 'rotate', k: [[0, 0], [11, -70], [19, 8], [25, 0]] }
  ],
  click: [
    { p: 'ring', prop: 'rotate', k: [[0, 0], [32, -372], [40, -360]] },
    { p: 'min', prop: 'rotate', k: [[0, 0], [34, -732], [42, -720]] },
    { p: 'hr', prop: 'rotate', k: [[0, 0], [4, 0], [36, -366], [44, -360]] }
  ],
  optical: { s: 0.97, dx: 0, dy: 0 }
}
