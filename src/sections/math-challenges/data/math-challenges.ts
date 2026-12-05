import type { OpenProblemId } from 'src/sections/math-proof/data/problem-lab';

import { paths } from 'src/routes/paths';

import { MATH_PROBLEMS, OPEN_PROBLEM_IDS } from 'src/sections/math-proof/data/problem-lab';

type MathChallengeId = OpenProblemId | 'hadwigerNelson';

const slugs = {
  collatz: 'collatz',
  goldbach: 'goldbach',
  erdosStraus: 'erdos-straus',
  legendre: 'legendre',
  twinPrimes: 'twin-primes',
  sophieGermain: 'sophie-germain',
  brocardPrimes: 'brocard-primes',
  oppermann: 'oppermann',
  andrica: 'andrica',
  lemoine: 'lemoine',
  oddPerfect: 'odd-perfect-number',
  perfectCuboid: 'perfect-cuboid',
  brocardFactorial: 'brocard-factorial',
  lychrel196: '196-reverse-and-add',
  gilbreath: 'gilbreath',
  gracefulTree: 'graceful-tree',
  erdosMoser: 'erdos-moser',
  hadwigerNelson: 'hadwiger-nelson',
} satisfies Record<MathChallengeId, string>;

export const HADWIGER_NELSON_PATH = paths.mathChallenges.problem(slugs.hadwigerNelson);

const hadwigerNelson = {
  title: 'Hadwiger–Nelson problem',
  category: '그래프와 조합',
  question: '평면에서 거리가 1인 두 점을 항상 다른 색으로 칠하려면 몇 가지 색이 필요할까요?',
  rule: '하드비거 넬슨 평면 색칠 단위 거리 그래프',
} as const;

const challengeIds: MathChallengeId[] = [...OPEN_PROBLEM_IDS, 'hadwigerNelson'];

export const MATH_CHALLENGES = challengeIds.map((id) => {
  const { title, category, question, rule } =
    id === 'hadwigerNelson' ? hadwigerNelson : MATH_PROBLEMS[id];
  const slug = slugs[id];
  return {
    id,
    slug,
    path: paths.mathChallenges.problem(slug),
    title,
    category,
    question,
    rule,
  };
});
