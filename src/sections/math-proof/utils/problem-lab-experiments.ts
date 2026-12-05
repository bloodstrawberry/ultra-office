import type { MathProblemId } from '../data/problem-lab';
import type { Observation, ObservationFactory } from './problem-lab-math';
import type { AdditionalMathProblemId } from '../data/problem-lab-additions';

import { MATH_PROBLEMS } from '../data/problem-lab';
import { makePairSums, makePrimeSieve } from './problem-lab-math';
import { primeExperiments } from './problem-lab-prime-experiments';
import { integerExperiments } from './problem-lab-integer-experiments';
import { geometryExperiments } from './problem-lab-geometry-experiments';

export const MAX_CASES = 500;
export const COLLATZ_STEP_LIMIT = 2000;

const additionalExperiments: Record<AdditionalMathProblemId, ObservationFactory> = {
  ...primeExperiments,
  ...integerExperiments,
  ...geometryExperiments,
};

function isAdditionalProblem(problem: MathProblemId): problem is AdditionalMathProblemId {
  return Object.hasOwn(additionalExperiments, problem);
}

type CollatzResult = {
  kind: 'collatz';
  value: number;
  matched: boolean;
  sequence: bigint[];
  peak: bigint;
};

type GoldbachResult = {
  kind: 'goldbach';
  value: number;
  matched: boolean;
  pairs: [number, number][];
};

type ErdosStrausResult = {
  kind: 'erdosStraus';
  value: number;
  matched: boolean;
  denominators: [number, number, number] | null;
};

type PrimeIntervalResult = {
  kind: 'primeInterval';
  value: number;
  matched: boolean;
  lower: number;
  upper: number;
  primes: number[];
};

type FourSquaresResult = {
  kind: 'fourSquares';
  value: number;
  matched: boolean;
  roots: number[] | null;
};

export type ExperimentCase =
  | CollatzResult
  | GoldbachResult
  | ErdosStrausResult
  | PrimeIntervalResult
  | FourSquaresResult
  | Observation;

export function runExperiment(
  problem: MathProblemId,
  start: number,
  end = start
): ExperimentCase[] {
  const { min, max, stride } = MATH_PROBLEMS[problem];
  if (
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < min ||
    end > max ||
    start > end ||
    (start - min) % stride !== 0 ||
    (end - min) % stride !== 0 ||
    (end - start) / stride >= MAX_CASES
  ) {
    throw new RangeError('Invalid experiment range');
  }

  if (isAdditionalProblem(problem)) {
    const check = additionalExperiments[problem](end);
    return Array.from({ length: (end - start) / stride + 1 }, (_, index) =>
      check(start + index * stride)
    );
  }

  const sieveLimit = {
    collatz: 0,
    goldbach: end,
    erdosStraus: 0,
    legendre: (end + 1) ** 2,
    bertrand: 2 * end,
    fourSquares: 0,
  }[problem];
  const primes = makePrimeSieve(sieveLimit);
  const squarePairs =
    problem === 'fourSquares'
      ? makePairSums(
          Array.from({ length: Math.floor(Math.sqrt(end)) + 1 }, (_, root) => root ** 2),
          end
        )
      : [];
  const single = start === end;
  const results: ExperimentCase[] = [];

  for (let value = start; value <= end; value += stride) {
    switch (problem) {
      case 'collatz':
        results.push(traceCollatz(value));
        break;
      case 'goldbach': {
        const pairs = findGoldbachPairs(value, primes, single);
        results.push({ kind: 'goldbach', value, matched: pairs.length > 0, pairs });
        break;
      }
      case 'erdosStraus': {
        const denominators = findUnitFractions(value);
        results.push({ kind: 'erdosStraus', value, matched: denominators !== null, denominators });
        break;
      }
      case 'legendre':
        results.push(checkPrimeInterval(value, value ** 2, (value + 1) ** 2, primes, single));
        break;
      case 'bertrand':
        results.push(checkPrimeInterval(value, value, 2 * value, primes, single));
        break;
      case 'fourSquares': {
        const roots = findFourSquares(value, squarePairs);
        results.push({ kind: 'fourSquares', value, matched: roots !== null, roots });
        break;
      }
      default:
        throw new RangeError('Unknown math problem');
    }
  }

  return results;
}

function traceCollatz(value: number): CollatzResult {
  let term = BigInt(value);
  let peak = term;
  const sequence = [term];

  for (let step = 0; term !== 1n && step < COLLATZ_STEP_LIMIT; step += 1) {
    term = term % 2n === 0n ? term / 2n : 3n * term + 1n;
    sequence.push(term);
    if (term > peak) peak = term;
  }

  return { kind: 'collatz', value, matched: term === 1n, sequence, peak };
}

function findGoldbachPairs(value: number, primes: Uint8Array, findAll: boolean) {
  const pairs: [number, number][] = [];
  for (let first = 2; first <= value / 2; first += 1) {
    const second = value - first;
    if (primes[first] && primes[second]) {
      pairs.push([first, second]);
      if (!findAll) break;
    }
  }
  return pairs;
}

function findUnitFractions(n: number): [number, number, number] | null {
  // With x ≤ y ≤ z, 1/x < 4/n ≤ 3/x. The remaining two terms are positive.
  for (let x = Math.floor(n / 4) + 1; x <= Math.floor((3 * n) / 4); x += 1) {
    const numerator = 4 * x - n;
    const denominator = n * x;
    const firstY = Math.max(x, Math.floor(denominator / numerator) + 1);
    const lastY = Math.floor((2 * denominator) / numerator);

    for (let y = firstY; y <= lastY; y += 1) {
      // For n ≤ 10,000, both products stay below Number.MAX_SAFE_INTEGER.
      const zNumerator = denominator * y;
      const zDenominator = numerator * y - denominator;
      if (zNumerator % zDenominator === 0) return [x, y, zNumerator / zDenominator];
    }
  }

  return null;
}

function checkPrimeInterval(
  value: number,
  lower: number,
  upper: number,
  sieve: Uint8Array,
  findAll: boolean
): PrimeIntervalResult {
  const primes = [];
  for (let candidate = lower + 1; candidate < upper; candidate += 1) {
    if (sieve[candidate]) {
      primes.push(candidate);
      if (!findAll) break;
    }
  }
  return { kind: 'primeInterval', value, matched: primes.length > 0, lower, upper, primes };
}

function findFourSquares(value: number, pairs: ([number, number] | undefined)[]) {
  for (let sum = 0; sum <= value / 2; sum += 1) {
    const left = pairs[sum];
    const right = pairs[value - sum];
    if (left && right) return [...left, ...right].sort((a, b) => b - a);
  }
  return null;
}
