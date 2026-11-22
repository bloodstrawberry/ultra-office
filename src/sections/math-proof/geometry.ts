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

export type ColorAvailabilityStatus = 'available' | 'blocked' | 'excluded';

export interface ColorAvailabilityItem {
  color: number;
  status: ColorAvailabilityStatus;
  blockers: string[];
}

export interface ColorAvailabilitySummary {
  items: ColorAvailabilityItem[];
  availableColors: number[];
  blockedColors: ReadonlySet<number>;
  excludedColors: ReadonlySet<number>;
}

/**
 * 한 육각형 타일(반지름 0.4)과 거리 1인 점 쌍을 가질 수 있는 모든 방향의 상대 좌표(18개).
 * q^2 + qr + r^2 <= 4 범위의 1~2링 이웃 타일이 정확히 거리 1 영역에 걸려요.
 */
export const HEX_UNIT_NEIGHBOR_OFFSETS: readonly Hex[] = hexPatch(-2, 2).filter(
  ([q, r]) => (q !== 0 || r !== 0) && q * q + q * r + r * r <= 4
);

/**
 * 7색 정육각형 타일링에서 가장 가까운 같은 색 타일의 상대 좌표(중심 거리 √21 × 0.4 ≈ 1.833).
 */
export const SEVEN_COLOR_NEAREST_OFFSET: Hex = [1, 2];

// Outside these offsets the center distance is at least √21 × radius.
// For each retained offset, two interior points on the center line are one unit apart.
const conflictOffsets = HEX_UNIT_NEIGHBOR_OFFSETS.filter(([q, r]) => q > 0 || (q === 0 && r > 0));

export function isUnitDistanceHexPair(a: Hex, b: Hex): boolean {
  const dq = b[0] - a[0];
  const dr = b[1] - a[1];
  const norm = dq * dq + dq * dr + dr * dr;
  return norm >= 1 && norm <= 4;
}

export function unitDistanceHexNeighbors([q, r]: Hex): Hex[] {
  return HEX_UNIT_NEIGHBOR_OFFSETS.map(([dq, dr]): Hex => [q + dq, r + dr]);
}

/**
 * 정육각형 타일 H(반지름 HEX_RADIUS)에서 거리가 정확히 1인 평면 영역 U_1(H) = H ⊕ S^1의
 * 정확한 SVG 경로를 계산해요. (fillRule="evenodd" 기준: 바깥 둥근 육각형 - 안쪽 6호 렌즈)
 * SVG 좌표계(y축 아래 방향)에 맞춰 center의 y 부호를 반전해 반환해요.
 */
export function hexDistanceOneRegionPath([cx, cy]: Point = [0, 0]): string {
  const tx = cx;
  const ty = -cy;
  const radius = HEX_RADIUS;
  const fmt = (value: number) => value.toFixed(5);

  const outerParts: string[] = [];
  for (let i = 0; i < 6; i += 1) {
    const vertexAngle = Math.PI / 6 + (i * Math.PI) / 3;
    const vx = tx + radius * Math.cos(vertexAngle);
    const vy = ty + radius * Math.sin(vertexAngle);
    const startAngle = vertexAngle - Math.PI / 6;
    const endAngle = vertexAngle + Math.PI / 6;
    const sx = vx + Math.cos(startAngle);
    const sy = vy + Math.sin(startAngle);
    const ex = vx + Math.cos(endAngle);
    const ey = vy + Math.sin(endAngle);
    outerParts.push(
      i === 0 ? `M${fmt(sx)},${fmt(sy)}` : `L${fmt(sx)},${fmt(sy)}`,
      `A1,1 0 0,1 ${fmt(ex)},${fmt(ey)}`
    );
  }
  outerParts.push('Z');

  // 안쪽 경계(최대 거리가 1보다 작은 영역)의 6개 꼭짓점 반지름:
  // ρ^2 + √3 R ρ + (R^2 - 1) = 0 의 양의 해
  const innerCornerRadius = (-Math.sqrt(3) * radius + Math.sqrt(4 - radius * radius)) / 2;
  const innerCorners = Array.from({ length: 6 }, (_, i) => {
    const cornerAngle = (i * Math.PI) / 3;
    return [
      tx + innerCornerRadius * Math.cos(cornerAngle),
      ty + innerCornerRadius * Math.sin(cornerAngle),
    ] as const;
  });

  const innerParts: string[] = [`M${fmt(innerCorners[0][0])},${fmt(innerCorners[0][1])}`];
  for (let i = 0; i < 6; i += 1) {
    const [nx, ny] = innerCorners[(i + 1) % 6];
    innerParts.push(`A1,1 0 0,1 ${fmt(nx)},${fmt(ny)}`);
  }
  innerParts.push('Z');

  return `${outerParts.join(' ')} ${innerParts.join(' ')}`;
}

export function neighborIndices(edges: readonly Edge[], index: number): number[] {
  const result: number[] = [];
  edges.forEach(([a, b]) => {
    if (a === index) result.push(b);
    else if (b === index) result.push(a);
  });
  return result;
}

export function summarizeColorAvailability({
  colorCount,
  neighbors,
  excludedColors = [],
}: {
  colorCount: number;
  neighbors: readonly { label: string; color: number }[];
  excludedColors?: readonly number[];
}): ColorAvailabilitySummary {
  const excludedSet = new Set(excludedColors);
  const blockersByColor = Array.from({ length: colorCount }, () => [] as string[]);

  neighbors.forEach(({ label, color }) => {
    if (color >= 0 && color < colorCount) {
      blockersByColor[color].push(label);
    }
  });

  const blockedSet = new Set<number>();
  const availableColors: number[] = [];
  const items: ColorAvailabilityItem[] = Array.from({ length: colorCount }, (_, color) => {
    if (excludedSet.has(color)) {
      return { color, status: 'excluded', blockers: [] };
    }
    const blockers = blockersByColor[color];
    if (blockers.length > 0) {
      blockedSet.add(color);
      return { color, status: 'blocked', blockers };
    }
    availableColors.push(color);
    return { color, status: 'available', blockers: [] };
  });

  return {
    items,
    availableColors,
    blockedColors: blockedSet,
    excludedColors: excludedSet,
  };
}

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
