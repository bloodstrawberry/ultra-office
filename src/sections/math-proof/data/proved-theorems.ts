import type { ProvedProblemId } from './problem-lab';

import { MATH_PROBLEMS } from './problem-lab';

export type TheoremStudyId = ProvedProblemId | 'fourColor';

export const THEOREM_SLUGS = {
  euclidPrimes: 'euclid-infinitude-of-primes',
  fermatLittle: 'fermats-little-theorem',
  wilson: 'wilsons-theorem',
  twoSquares: 'fermats-two-square-theorem',
  bertrand: 'bertrands-postulate',
  weakGoldbach: 'weak-goldbach-theorem',
  euclidEuler: 'euclid-euler-theorem',
  threeSquares: 'legendres-three-square-theorem',
  fourSquares: 'lagranges-four-square-theorem',
  triangularNumbers: 'gauss-triangular-number-theorem',
  catalan: 'mihailescus-theorem',
  coinProblem: 'frobenius-coin-theorem',
  eulerPolyhedron: 'euler-polyhedron-formula',
  pick: 'picks-theorem',
  ramsey: 'friends-and-strangers-theorem',
  hallMarriage: 'halls-marriage-theorem',
  fourColor: 'four-color-theorem',
} satisfies Record<TheoremStudyId, string>;

export const THEOREM_STUDY_IDS = Object.keys(THEOREM_SLUGS) as TheoremStudyId[];

export function findTheoremStudyId(slug: string) {
  return THEOREM_STUDY_IDS.find((id) => THEOREM_SLUGS[id] === slug);
}

export function getTheoremStudy(id: TheoremStudyId) {
  if (id === 'fourColor') {
    return {
      title: '4색 정리',
      category: '그래프와 조합',
      question:
        '서로 경계를 공유하는 영역을 다른 색으로 칠할 때, 네 가지 색으로 충분한 이유를 살펴봅니다.',
      source: 'https://thomas.math.gatech.edu/FC/fourcolor.html',
    };
  }
  return MATH_PROBLEMS[id];
}
