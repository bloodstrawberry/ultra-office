import type { MathProblem } from './problem-lab-additions';

import { ADDITIONAL_MATH_PROBLEMS } from './problem-lab-additions';

export const MATH_PROBLEMS = {
  collatz: {
    title: '콜라츠 추측',
    category: '정수와 수열',
    question:
      '어떤 양의 정수에서 시작해도 짝수는 2로 나누고 홀수는 3을 곱해 1을 더하는 일을 반복하면 결국 1에 도달할까요?',
    rule: '짝수 → n ÷ 2 · 홀수 → 3n + 1',
    inputLabel: '시작값 n',
    examples: [27, 97, 871],
    range: [1, 100],
    min: 1,
    max: 100_000,
    stride: 1,
    source: 'https://mathworld.wolfram.com/CollatzConjecture.html',
  },
  goldbach: {
    title: '골드바흐 추측',
    category: '소수',
    question:
      '4 이상의 모든 짝수를 두 소수의 합으로 나타낼 수 있을까요? 같은 소수를 두 번 써도 됩니다.',
    rule: 'n = p + q (p, q는 소수)',
    inputLabel: '짝수 n',
    examples: [28, 100, 1000],
    range: [4, 200],
    min: 4,
    max: 100_000,
    stride: 2,
    source: 'https://mathworld.wolfram.com/GoldbachConjecture.html',
  },
  erdosStraus: {
    title: '에르되시–스트라우스 추측',
    category: '정수와 수열',
    question:
      '2 이상의 모든 정수 n에 대해 4/n을 분자가 1인 양의 분수 세 개의 합으로 나타낼 수 있을까요?',
    rule: '4/n = 1/x + 1/y + 1/z (x, y, z는 양의 정수)',
    inputLabel: '분모 n',
    examples: [17, 97, 193],
    range: [2, 100],
    min: 2,
    max: 10_000,
    stride: 1,
    source: 'https://mathworld.wolfram.com/Erdos-StrausConjecture.html',
  },
  legendre: {
    title: '르장드르 추측',
    category: '소수',
    question: '서로 이웃한 두 제곱수 사이에는 항상 소수가 있을까요?',
    rule: 'n² < p < (n + 1)² (p는 소수)',
    inputLabel: '제곱할 정수 n',
    examples: [10, 50, 100],
    range: [1, 50],
    min: 1,
    max: 1000,
    stride: 1,
    source: 'https://mathworld.wolfram.com/LegendresConjecture.html',
  },
  bertrand: {
    title: '베르트랑 공준',
    category: '소수',
    question:
      '2 이상의 정수와 그 두 배 사이에는 항상 소수가 있을까요? 체비쇼프가 이를 증명했습니다.',
    rule: 'n < p < 2n (p는 소수)',
    inputLabel: '구간의 시작 n',
    examples: [10, 30, 100],
    range: [2, 50],
    min: 2,
    max: 100_000,
    stride: 1,
    proof:
      '에르되시는 중앙 이항계수의 크기와 그 소인수의 범위를 비교해, n과 2n 사이에 소수가 없다고 가정하면 모순이 생김을 보였습니다.',
    source: 'https://math.stanford.edu/~ksound/Math152A10/Bertrand.pdf',
  },
  fourSquares: {
    title: '라그랑주의 네 제곱수 정리',
    category: '정수와 수열',
    question:
      '모든 자연수를 네 제곱수의 합으로 쓸 수 있을까요? 라그랑주는 0의 제곱을 포함하면 항상 가능함을 증명했습니다.',
    rule: 'n = a² + b² + c² + d² (a, b, c, d는 0 이상의 정수)',
    inputLabel: '분해할 정수 n',
    examples: [7, 23, 2026],
    range: [1, 100],
    min: 1,
    max: 100_000,
    stride: 1,
    proof:
      '오일러의 항등식에 따르면 네 제곱수의 합 두 개를 곱한 값도 네 제곱수의 합입니다. 따라서 각 소수에서 네 제곱수 분해가 가능함을 보이면 소인수분해로 모든 자연수에 적용할 수 있습니다.',
    source: 'https://mathworld.wolfram.com/LagrangesFour-SquareTheorem.html',
  },
  ...ADDITIONAL_MATH_PROBLEMS,
} satisfies Record<string, MathProblem>;

export type MathProblemId = keyof typeof MATH_PROBLEMS;

export type ProvedProblemId = {
  [Id in MathProblemId]: (typeof MATH_PROBLEMS)[Id] extends { proof: string } ? Id : never;
}[MathProblemId];

export type OpenProblemId = Exclude<MathProblemId, ProvedProblemId>;

export const OPEN_PROBLEM_IDS = (Object.keys(MATH_PROBLEMS) as MathProblemId[]).filter(
  (id): id is OpenProblemId => !('proof' in MATH_PROBLEMS[id])
);
