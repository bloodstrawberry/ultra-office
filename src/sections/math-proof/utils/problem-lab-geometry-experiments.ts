import type { GraphPreview, ObservationFactory } from './problem-lab-math';

import { observe, isSquare } from './problem-lab-math';

const CUBOID_EDGE_LIMIT = 300;

function perfectCuboid(n: number) {
  const otherEdges = [];
  for (let b = n; b <= CUBOID_EDGE_LIMIT; b += 1) {
    if (isSquare(n * n + b * b)) otherEdges.push(b);
  }
  let candidates = 0;
  const samples = [];
  for (const [index, b] of otherEdges.entries()) {
    for (const c of otherEdges.slice(index)) {
      if (!isSquare(b * b + c * c)) continue;
      candidates += 1;
      const diagonals = [
        Math.sqrt(n * n + b * b),
        Math.sqrt(n * n + c * c),
        Math.sqrt(b * b + c * c),
      ];
      const spaceSquared = n * n + b * b + c * c;
      samples.push(
        `${n} × ${b} × ${c} · 면 대각선 ${diagonals.join(', ')} · 공간 대각선 √${spaceSquared}`
      );
      if (isSquare(spaceSquared)) {
        return observe(n, true, `모서리 ${n}, ${b}, ${c}인 완전 직육면체 발견`, samples);
      }
    }
  }
  return observe(
    n,
    false,
    `면 대각선이 정수인 후보 ${candidates}개 · 공간 대각선까지 정수인 후보 0개`,
    samples.slice(0, 12)
  );
}

function pick(n: number) {
  const height = n + 2;
  const twiceArea = n * height;
  let boundary = 0;
  let inside = 0;
  for (let x = 0; x <= n; x += 1) {
    for (let y = 0; y <= height; y += 1) {
      const diagonal = x * height + y * n;
      if (diagonal > twiceArea) continue;
      if (x === 0 || y === 0 || diagonal === twiceArea) boundary += 1;
      else inside += 1;
    }
  }
  const computed = 2 * inside + boundary - 2;
  return observe(
    n,
    twiceArea === computed,
    `내부 ${inside}개 · 경계 ${boundary}개 · 넓이 ${twiceArea / 2}`,
    [
      `꼭짓점 (0, 0), (${n}, 0), (0, ${height})`,
      `밑변 × 높이 ÷ 2 = ${n} × ${height} ÷ 2 = ${twiceArea / 2}`,
      `픽의 공식 · ${inside} + ${boundary}/2 − 1 = ${computed / 2}`,
    ]
  );
}

function eulerPolyhedron(n: number) {
  const pyramid = n + 1 - 2 * n + (n + 1);
  const prism = 2 * n - 3 * n + (n + 2);
  return observe(n, pyramid === 2 && prism === 2, `${n}각뿔과 ${n}각기둥 모두 V − E + F = 2`, [
    `${n}각뿔 · 꼭짓점 ${n + 1}개 − 모서리 ${2 * n}개 + 면 ${n + 1}개 = ${pyramid}`,
    `${n}각기둥 · 꼭짓점 ${2 * n}개 − 모서리 ${3 * n}개 + 면 ${n + 2}개 = ${prism}`,
  ]);
}

type Edge = [number, number];
const vertexNames = ['A', 'B', 'C', 'D', 'E', 'F'];

function pruferTree(n: number, code: number) {
  const sequence = [];
  const degrees = Array<number>(n).fill(1);
  for (let place = 0; place < n - 2; place += 1) {
    const vertex = code % n;
    code = Math.floor(code / n);
    sequence.push(vertex);
    degrees[vertex] += 1;
  }
  const edges: Edge[] = [];
  for (const to of sequence) {
    const from = degrees.indexOf(1);
    edges.push([from, to]);
    degrees[from] = 0;
    degrees[to] -= 1;
  }
  edges.push([degrees.indexOf(1), degrees.lastIndexOf(1)]);
  return edges;
}

function gracefulLabels(n: number, edges: Edge[]) {
  const labels = Array<number>(n).fill(-1);
  const used = Array<boolean>(n).fill(false);
  const neighbors = Array.from({ length: n }, () => [] as number[]);
  for (const [a, b] of edges) {
    neighbors[Math.max(a, b)].push(Math.min(a, b));
  }
  function place(vertex: number, usedDifferences: Set<number>): boolean {
    if (vertex === n) return true;
    for (let label = 0; label < n; label += 1) {
      if (used[label]) continue;
      const added = neighbors[vertex].map((neighbor) => Math.abs(label - labels[neighbor]));
      const differences = new Set([...usedDifferences, ...added]);
      if (differences.size !== usedDifferences.size + added.length) continue;
      used[label] = true;
      labels[vertex] = label;
      if (place(vertex + 1, differences)) return true;
      used[label] = false;
    }
    return false;
  }
  return place(0, new Set()) ? labels : null;
}

function binaryDigit(value: number, place: number) {
  return Math.floor(value / 2 ** place) % 2;
}

function gracefulTree(n: number) {
  const total = n ** (n - 2);
  let matched = 0;
  let example: GraphPreview | undefined;
  let detail = '';
  for (let code = 0; code < total; code += 1) {
    const edges = pruferTree(n, code);
    const labels = gracefulLabels(n, edges);
    if (labels) matched += 1;
    if (code !== Math.floor(total / 2)) continue;
    example = {
      labels: vertexNames
        .slice(0, n)
        .map((letter, index) => (labels ? `${letter} (${labels[index]})` : letter)),
      edges: edges.map(([from, to]) => ({ from, to })),
    };
    detail = labels
      ? `그림의 간선 번호 차이 · ${edges
          .map(([a, b]) => Math.abs(labels[a] - labels[b]))
          .sort((a, b) => a - b)
          .join(', ')}`
      : '그림의 트리에서 번호 붙이기에 실패했습니다.';
  }
  return observe(
    n,
    matched === total,
    `정점 ${n}개인 라벨 있는 트리 ${total}개 중 ${matched}개에서 번호 붙이기 성공`,
    [detail],
    example
  );
}

function ramsey(n: number) {
  const edges: Edge[] = [];
  const indices = Array.from({ length: n }, () => Array<number>(n));
  for (let a = 0; a < n; a += 1) {
    for (let b = a + 1; b < n; b += 1) {
      indices[a][b] = edges.length;
      edges.push([a, b]);
    }
  }
  const triangles: [number, number, number][] = [];
  for (let a = 0; a < n; a += 1) {
    for (let b = a + 1; b < n; b += 1) {
      for (let c = b + 1; c < n; c += 1) {
        triangles.push([indices[a][b], indices[a][c], indices[b][c]]);
      }
    }
  }
  const total = 2 ** edges.length;
  let counterexamples = 0;
  let exampleColoring = Math.floor(total / 3);
  for (let coloring = 0; coloring < total; coloring += 1) {
    const colors = edges.map((_, index) => binaryDigit(coloring, index));
    if (triangles.some(([a, b, c]) => colors[a] === colors[b] && colors[b] === colors[c])) continue;
    if (!counterexamples) exampleColoring = coloring;
    counterexamples += 1;
  }
  return observe(
    n,
    counterexamples === 0,
    `${total}가지 관계 배치 중 같은 색 삼각형이 없는 경우 ${counterexamples}가지`,
    [
      counterexamples
        ? '아래 그림은 같은 색 삼각형을 피한 배치입니다.'
        : '아래 그림은 두 색을 섞어도 같은 색 삼각형이 생기는 한 예입니다.',
    ],
    {
      labels: vertexNames.slice(0, n),
      edges: edges.map(([from, to], index) => ({
        from,
        to,
        alternate: binaryDigit(exampleColoring, index) === 1,
      })),
    }
  );
}

function hallMarriage(n: number) {
  const indices = [0, 1, 2];
  const wishes = indices.map((person) =>
    indices.filter((seat) => binaryDigit(n, 3 * person + seat))
  );
  let failingGroup: number[] = [];
  let available: number[] = [];
  for (let group = 1; group < 8; group += 1) {
    const members = indices.filter((person) => binaryDigit(group, person));
    const options = new Set(members.flatMap((person) => wishes[person]));
    if (options.size < members.length) {
      failingGroup = members;
      available = [...options];
      break;
    }
  }
  const assignments = [
    [0, 1, 2],
    [0, 2, 1],
    [1, 0, 2],
    [1, 2, 0],
    [2, 0, 1],
    [2, 1, 0],
  ];
  const assignment = assignments.find((seats) =>
    seats.every((seat, person) => wishes[person].includes(seat))
  );
  const asList = (list: number[], names: string[]) =>
    list.map((index) => names[index]).join(', ') || '없음';
  const people = vertexNames.slice(0, 3);
  const seats = ['1', '2', '3'];
  const details = wishes.map(
    (wish, person) => `${people[person]} → 희망 자리 ${asList(wish, seats)}`
  );
  if (assignment)
    details.push(
      `가능한 배정 · ${assignment.map((seat, person) => `${people[person]} → ${seats[seat]}`).join(', ')}`
    );
  if (failingGroup.length)
    details.push(
      `자리 부족 · 사람 ${asList(failingGroup, people)} / 희망 자리 합집합 ${asList(available, seats)}`
    );
  return observe(
    n,
    Boolean(assignment) === (failingGroup.length === 0),
    assignment ? '홀 조건 충족 · 세 사람 모두 배정 가능' : '홀 조건 미충족 · 완전 배정 없음',
    details
  );
}

export const geometryExperiments = {
  perfectCuboid: () => perfectCuboid,
  pick: () => pick,
  eulerPolyhedron: () => eulerPolyhedron,
  gracefulTree: () => gracefulTree,
  ramsey: () => ramsey,
  hallMarriage: () => hallMarriage,
} satisfies Record<string, ObservationFactory>;
