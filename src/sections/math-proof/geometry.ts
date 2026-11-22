export type Point = readonly [number, number];
export type Edge = readonly [number, number];
export type Hex = readonly [number, number];

export const SOURCE = {
  five: 'https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/paper.pdf',
  lean: 'https://github.com/openai/math/blob/main/lean/docs/158.md',
  deGrey: 'https://arxiv.org/abs/1804.02385',
  heule: 'https://arxiv.org/abs/1907.00929',
  heuleData: 'https://github.com/marijnheule/CNP-SAT/tree/bb414955a6ef5f49f7df2b245b1e778aa67c068a',
};

export const COLORS = ['#d44a63', '#187faa', '#258557', '#7e52bf', '#ad690d', '#177f80', '#555fc9'];
export const UNCOLORED = -1;
export const HEX_RADIUS = 0.4;

export const TRIANGLE: Point[] = [
  [0, 0],
  [1, 0],
  [0.5, Math.sqrt(3) / 2],
];

function multiply([a, b]: Point, [x, y]: Point): Point {
  return [a * x - b * y, a * y + b * x];
}

const moserRotation: Point = [5 / 6, Math.sqrt(11) / 6];
const diamond: Point[] = [
  [Math.sqrt(3) / 2, 0.5],
  [Math.sqrt(3) / 2, -0.5],
  [Math.sqrt(3), 0],
];

export const MOSER: Point[] = [
  [0, 0],
  ...diamond,
  ...diamond.map((point) => multiply(moserRotation, point)),
];
export const MOSER_LABELS = ['O', 'A', 'B', 'T', 'uA', 'uB', 'uT'];

export const PLACED_MOSER = MOSER.map(([x, y]) =>
  multiply([35 / 37, 12 / 37], [x - 290 / 250, y + 149 / 250])
);

export function threeLabelRegion([x, y]: Point) {
  const squaredRadius = x * x + y * y;
  const left = y * y * (3 * x * x - y * y) ** 2;
  const right = squaredRadius ** 3 * (1 - squaredRadius / 4) * (squaredRadius - 1) ** 2;
  return { left, right, inside: squaredRadius > 0 && squaredRadius < 4 && left < right };
}

export function unitEdges(points: readonly Point[]): Edge[] {
  const edges: Edge[] = [];
  points.forEach(([x, y], a) => {
    for (let b = 0; b < a; b++) {
      const [otherX, otherY] = points[b];
      if (Math.abs(Math.hypot(x - otherX, y - otherY) - 1) < 1e-8) edges.push([b, a]);
    }
  });
  return edges;
}

export function conflictEdges(edges: readonly Edge[], colors: readonly number[]) {
  return edges.filter(([a, b]) => colors[a] !== UNCOLORED && colors[a] === colors[b]);
}

export function mod(value: number, period: number) {
  return ((value % period) + period) % period;
}

export function sevenColor([q, r]: Hex) {
  return mod(q + 3 * r, 7);
}

export function hexCenter([q, r]: Hex): Point {
  return [Math.sqrt(3) * HEX_RADIUS * (q + r / 2), (3 * HEX_RADIUS * r) / 2];
}

export function hexPatch(min: number, max: number): Hex[] {
  const cells: Hex[] = [];
  for (let r = min; r <= max; r++) {
    for (let q = min; q <= max; q++) cells.push([q, r]);
  }
  return cells;
}

export function periodIndex([q, r]: Hex, size: number) {
  return mod(q, size) + mod(r, size) * size;
}

export type HexConflict = { from: Hex; to: Hex; color: number };

// Outside these offsets the center distance is at least √21 × radius.
// For each retained offset, two interior points on the center line are one unit apart.
const conflictOffsets = hexPatch(-2, 2).filter(
  ([q, r]) => (q > 0 || (q === 0 && r > 0)) && q * q + q * r + r * r <= 4
);

export function periodicConflicts(size: number, colors: readonly number[]): HexConflict[] {
  const conflicts: HexConflict[] = [];
  hexPatch(0, size - 1).forEach((from) => {
    const color = colors[periodIndex(from, size)];
    if (color === UNCOLORED) return;
    for (const [dq, dr] of conflictOffsets) {
      const to: Hex = [from[0] + dq, from[1] + dr];
      if (colors[periodIndex(to, size)] === color) conflicts.push({ from, to, color });
    }
  });
  return conflicts;
}

export function unitWitness(from: Hex, to: Hex): [Point, Point] {
  const a = hexCenter(from);
  const b = hexCenter(to);
  const distance = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const middle: Point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const halfX = (b[0] - a[0]) / (2 * distance);
  const halfY = (b[1] - a[1]) / (2 * distance);
  return [
    [middle[0] - halfX, middle[1] - halfY],
    [middle[0] + halfX, middle[1] + halfY],
  ];
}
