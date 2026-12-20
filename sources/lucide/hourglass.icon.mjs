// hourglass: animated from Lucide "hourglass" (ISC).
// Story — turn the hourglass: a twist back, then the glass flips over, a little too far, and lands; sand runs down through the
// waist in a thin line, a small heap builds in the bottom bulb, and when the sand has run out the heap fades.
import { svg } from 'vulpes-icons/kit'

export default {
  name: 'hourglass',
  source: { library: 'lucide', name: 'hourglass' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  sym: { glass: 180 },
  svg: svg([
    { p: 'glass', o: [12, 12], el: '<path d="M5 22h14M5 2h14m-2 20v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>' },
    // the sand line sits in a group that is invisible at rest (like the pile): every track must start and end at its rest
    // value, except on parts nobody sees at rest
    { p: 'sandBox', o: [12, 16.5], hidden: true, kids: [{ p: 'sand', path: 'M12 13L12 20', len: true, rest0: true }] },
    { p: 'pile', o: [12, 21], hidden: true, el: '<path d="M9.6 21Q12 18.6 14.4 21"/>' }
  ]),
  hover: [{ p: 'glass', prop: 'rotate', k: [[0, 0], [9, -22], [17, 7], [23, 0]] }],
  click: [
    { p: 'glass', prop: 'rotate', k: [[0, 0], [6, -14], [20, 190], [26, 180]] },
    { p: 'sand', prop: 'draw', k: [[0, 0], [24, 0], [31, 100], [46, 100], [47, 0]] },
    { p: 'sand', prop: 'd', k: [[0, 'M12 13L12 20'], [36, 'M12 13L12 20'], [46, 'M12 19.8L12 20'], [47, 'M12 19.8L12 20']] },
    // the group stays hidden from when the sand has run out to the end: when its d track ends the line snaps back to
    // full length, and that must happen out of sight
    { p: 'sandBox', prop: 'opacity', k: [[0, 0], [24, 0], [25, 1], [46, 1], [47, 0], [50, 0]] },
    { p: 'pile', prop: 'opacity', k: [[0, 0], [29, 0], [31, 1], [44, 1], [50, 0]] },
    { p: 'pile', prop: 'scale', k: [[0, [0.5, 0.1]], [29, [0.5, 0.1]], [44, [1, 1]], [50, [1, 1]]] }
  ],
  optical: { s: 0.837, dx: 0, dy: 0 }
}
