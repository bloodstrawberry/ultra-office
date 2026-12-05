import type { ObservationFactory } from './problem-lab-math';

import { isPrime, observe, makePairSums, properDivisorSum } from './problem-lab-math';

function oddPerfect(n: number) {
  const sum = properDivisorSum(n);
  return observe(n, n === sum, `진약수의 합 ${sum}${sum === n ? ' = ' : ' ≠ '}${n}`);
}

function integerRoot(value: bigint) {
  let estimate = 2n ** BigInt(Math.ceil(value.toString(2).length / 2));
  let next = (estimate + value / estimate) / 2n;
  while (next < estimate) {
    estimate = next;
    next = (estimate + value / estimate) / 2n;
  }
  return estimate;
}

function brocardFactorial(limit: number) {
  const factorials = [1n];
  for (let n = 1; n <= limit; n += 1) {
    factorials.push(BigInt(n) * factorials[n - 1]);
  }
  return (n: number) => {
    const value = factorials[n] + 1n;
    const root = integerRoot(value);
    const matched = root * root === value;
    return observe(n, matched, matched ? `${n}! + 1 = ${root}²` : `${n}! + 1은 제곱수가 아님`, [
      `${n}! + 1 = ${value}`,
      matched ? `정수 제곱근 = ${root}` : `${root}² < ${n}! + 1 < ${root + 1n}²`,
    ]);
  };
}

function lychrel196(n: number) {
  const stepLimit = 100;
  let text = String(n);
  const firstTerms = [text];
  for (let step = 0; step <= stepLimit; step += 1) {
    const reversed = Array.from(text).reverse().join('');
    if (text === reversed) {
      return observe(n, true, `${step}단계에서 회문 ${text}`, [firstTerms.join(' → ')]);
    }
    if (step < stepLimit) {
      text = String(BigInt(text) + BigInt(reversed));
      if (step < 6) firstTerms.push(text);
    }
  }
  return observe(n, false, `${stepLimit}단계까지 회문 미도달`, [
    `처음 ${firstTerms.length}개 값 · ${firstTerms.join(' → ')}`,
    `${stepLimit}단계 값 · ${text}`,
  ]);
}

function erdosMoser(limit: number) {
  const solutions: number[][] = Array.from({ length: limit + 1 }, () => []);
  for (let exponent = 2; exponent <= 20; exponent += 1) {
    let sum = 0n;
    for (let base = 1; base <= limit; base += 1) {
      const power = BigInt(base) ** BigInt(exponent);
      if (power === sum) solutions[base].push(exponent);
      sum += power;
    }
  }
  return (n: number) => {
    const sampleSum = ((n - 1) * n * (2 * n - 1)) / 6;
    const found = solutions[n];
    return observe(
      n,
      found.length > 0,
      found.length ? `일치 지수 k = ${found.join(', ')}` : '지수 2~20에서 일치 없음',
      [`k = 2일 때 왼쪽 합은 ${sampleSum}, 오른쪽은 ${n * n}입니다.`]
    );
  };
}

function euclidEuler(exponent: number) {
  const mersenne = 2 ** exponent - 1;
  const candidate = 2 ** (exponent - 1) * mersenne;
  const prime = isPrime(mersenne);
  const sum = properDivisorSum(candidate);
  return observe(
    exponent,
    (candidate === sum) === prime,
    `${candidate} · ${candidate === sum ? '완전수' : '완전수가 아님'}`,
    [
      `2^${exponent} − 1 = ${mersenne} → ${prime ? '소수' : '합성수'}`,
      `후보 수의 진약수 합 = ${sum}`,
    ]
  );
}

function makeTripleDecomposition(terms: number[], limit: number) {
  const pairs = makePairSums(terms, limit);
  return (n: number) => {
    for (let first = 0; first < terms.length && terms[first] <= n; first += 1) {
      const pair = pairs[n - terms[first]];
      if (pair) return [first, ...pair].sort((a, b) => b - a);
    }
    return null;
  };
}

function threeSquares(limit: number) {
  const squares = Array.from({ length: Math.floor(Math.sqrt(limit)) + 1 }, (_, root) => root ** 2);
  const decompose = makeTripleDecomposition(squares, limit);
  return (n: number) => {
    let reduced = n;
    let factor = 0;
    while (reduced % 4 === 0) {
      reduced /= 4;
      factor += 1;
    }
    const expected = reduced % 8 !== 7;
    const roots = decompose(n);
    const reason = `${n} = 4^${factor} × ${reduced}, ${reduced} ≡ ${reduced % 8} (mod 8)`;
    return observe(
      n,
      Boolean(roots) === expected,
      roots ? `${n} = ${roots.map((root) => `${root}²`).join(' + ')}` : '세 제곱수 분해 없음',
      [reason]
    );
  };
}

function triangularNumbers(limit: number) {
  const terms = [0];
  for (let k = 1; terms[k - 1] + k <= limit; k += 1) {
    terms.push(terms[k - 1] + k);
  }
  const decompose = makeTripleDecomposition(terms, limit);
  return (n: number) => {
    const indices = decompose(n);
    return observe(
      n,
      Boolean(indices),
      indices ? `${n} = ${indices.map((i) => terms[i]).join(' + ')}` : '세 삼각수 분해 없음',
      indices?.map((i) => `T(${i}) = ${i} × ${i + 1} ÷ 2 = ${terms[i]}`)
    );
  };
}

function catalan(limit: number) {
  const powers = new Map<number, string>();
  for (let base = 2; base * base <= limit + 1; base += 1) {
    for (let power = base * base, exponent = 2; power <= limit + 1; power *= base, exponent += 1) {
      if (!powers.has(power)) powers.set(power, `${base}^${exponent}`);
    }
  }
  return (n: number) => {
    const first = powers.get(n);
    const next = powers.get(n + 1);
    return observe(
      n,
      Boolean(first && next) === (n === 8),
      first && next ? `${n} = ${first}, ${n + 1} = ${next}` : '연속한 두 거듭제곱에 해당하지 않음',
      [`${n} · ${first ?? '거듭제곱 아님'}`, `${n + 1} · ${next ?? '거듭제곱 아님'}`]
    );
  };
}

function coinProblem(n: number) {
  const other = n + 1;
  const expected = n * other - n - other;
  const stop = expected + n;
  const reachable = new Uint8Array(stop + 1);
  reachable[0] = 1;
  let lastGap = 0;
  for (let amount = 1; amount <= stop; amount += 1) {
    if (reachable[amount - n] || reachable[amount - other]) reachable[amount] = 1;
    else lastGap = amount;
  }
  return observe(
    n,
    lastGap === expected,
    `${n}원·${other}원 동전으로 만들 수 없는 최대 금액 ${lastGap}원`,
    [
      `공식 · ${n} × ${other} − ${n} − ${other} = ${expected}`,
      `${expected + 1}~${stop}원은 모두 만들 수 있습니다. 이후는 이 금액들에 ${n}원씩 더하면 됩니다.`,
    ]
  );
}

export const integerExperiments = {
  oddPerfect: () => oddPerfect,
  brocardFactorial,
  lychrel196: () => lychrel196,
  erdosMoser,
  euclidEuler: () => euclidEuler,
  threeSquares,
  triangularNumbers,
  catalan,
  coinProblem: () => coinProblem,
} satisfies Record<string, ObservationFactory>;
