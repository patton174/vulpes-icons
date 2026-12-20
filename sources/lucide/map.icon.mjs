// map: animated from Lucide "map" (ISC).
// Story — open the map of the whole book: both side panels fold in over the middle one and the map is lifted; then it shakes
// open one fold at a time, the right first, the left after it, each opening a little too far before it settles.
import { svg } from 'vulpes-icons/kit'

// The outline is cut along the two fold lines into left, middle and right panels; the small arcs at the folds are split
// between them (same circle, one piece each). The bottom right arc is split at x = 15.3: split in the middle (x = 15),
// the corner next to it antialiases one or two pixels differently from the original; 0.3 past the fold line is lost in the stroke.
const MAP_MID =
  '<path d="M9 3.236A2 2 0 0 1 9.894 3.447L14.106 5.553A2 2 0 0 0 15 5.764"/><path d="M15.3 20.7423A2 2 0 0 1 14.106 20.554L9.894 18.448A2 2 0 0 0 9 18.236"/><path d="M15 5.764L15 20.764M9 3.236L9 18.236"/>'
const MAP_LEFT = '<path d="M9 18.236A2 2 0 0 0 8.106 18.448L4.447 20.278A1 1 0 0 1 3 19.381L3 6.618A1 1 0 0 1 3.553 5.724L8.106 3.447A2 2 0 0 1 9 3.236"/>'
const MAP_RIGHT = '<path d="M15 5.764A2 2 0 0 0 15.894 5.553L19.553 3.723A1 1 0 0 1 21 4.619L21 17.383A1 1 0 0 1 20.447 18.277L15.894 20.554A2 2 0 0 1 15.3 20.7423"/>'

export default {
  name: 'map',
  source: { library: 'lucide', name: 'map' },
  credit: { github: 'patton174', agent: 'Claude Code' },
  svg: svg([
    {
      p: 'map',
      o: [12, 12],
      kids: [
        { p: 'mid', o: [12, 12], el: MAP_MID },
        { p: 'left', o: [9, 12], el: MAP_LEFT },
        { p: 'right', o: [15, 12], el: MAP_RIGHT }
      ]
    }
  ]),
  hover: [{ p: 'right', prop: 'scale', k: [[0, [1, 1]], [9, [0.45, 1]], [17, [1.05, 1]], [23, [1, 1]]] }],
  click: [
    { p: 'left', prop: 'scale', k: [[0, [1, 1]], [12, [-0.9, 1]], [22, [-0.9, 1]], [34, [1.06, 1]], [40, [1, 1]]] },
    { p: 'right', prop: 'scale', k: [[0, [1, 1]], [4, [1, 1]], [16, [-0.9, 1]], [19, [-0.9, 1]], [30, [1.06, 1]], [36, [1, 1]]] },
    { p: 'map', prop: 'y', k: [[0, 0], [14, -1.2], [24, -1.2], [32, 0.4], [38, 0]] }
  ],
  optical: { s: 0.95, dx: 0, dy: 0 }
}
