import type { ObservationFactory } from './problem-lab-math';

import { isPrime, observe, isSquare, firstPrimes, makePrimeSieve } from './problem-lab-math';

function primePreview(primes: number[]) {
  if (!primes.length) return '소수 없음';
  const preview = primes.slice(0, 12).join(', ');
  return primes.length > 12 ? `${preview} 외 ${primes.length - 12}개` : preview;
}

function primesBetween(sieve: Uint8Array, lower: number, upper: number) {
  const primes: number[] = [];
  for (let value = lower + 1; value < upper; value += 1) {
    if (sieve[value]) primes.push(value);
  }
  return primes;
}

function primePairFactory(next: (value: number) => number): ObservationFactory {
  return (limit) => {
    const sieve = makePrimeSieve(next(limit));
    return (n) => {
      const other = next(n);
      const matched = Boolean(sieve[n] && sieve[other]);
      return observe(
        n,
        matched,
        matched ? `(${n}, ${other})는 소수 쌍` : `(${n}, ${other})는 소수 쌍 아님`,
        [
          `${n} → ${sieve[n] ? '소수' : '소수가 아님'}`,
          `${other} → ${sieve[other] ? '소수' : '소수가 아님'}`,
        ]
      );
    };
  };
}

function brocardPrimes(limit: number) {
  const primes = firstPrimes(limit + 1);
  const sieve = makePrimeSieve(primes[limit] ** 2);
  return (n: number) => {
    const p = primes[n - 1];
    const q = primes[n];
    const between = primesBetween(sieve, p ** 2, q ** 2);
    return observe(n, between.length >= 4, `${p}²과 ${q}² 사이 소수 ${between.length}개`, [
      `${p ** 2} < 소수 < ${q ** 2}`,
      primePreview(between),
    ]);
  };
}

function oppermann(limit: number) {
  const sieve = makePrimeSieve(limit * (limit + 1));
  return (n: number) => {
    const lower = n * (n - 1);
    const middle = n * n;
    const upper = n * (n + 1);
    const left = primesBetween(sieve, lower, middle);
    const right = primesBetween(sieve, middle, upper);
    return observe(
      n,
      left.length > 0 && right.length > 0,
      `${middle} 앞 구간 ${left.length}개 · 뒤 구간 ${right.length}개`,
      [
        `${lower} < p < ${middle} → ${primePreview(left)}`,
        `${middle} < q < ${upper} → ${primePreview(right)}`,
      ]
    );
  };
}

function andrica(limit: number) {
  const primes = firstPrimes(limit + 1);
  return (n: number) => {
    const p = primes[n - 1];
    const q = primes[n];
    const difference = Math.sqrt(q) - Math.sqrt(p);
    // For q > p, the square-root inequality is equivalent to this integer comparison.
    return observe(n, (q - p - 1) ** 2 < 4 * p, `√${q} − √${p} ≈ ${difference.toFixed(6)}`, [
      `정확한 판정은 (${q} − ${p} − 1)² < 4 × ${p}를 비교합니다.`,
    ]);
  };
}

function lemoine(limit: number) {
  const sieve = makePrimeSieve(limit);
  return (n: number) => {
    let count = 0;
    const examples: string[] = [];
    for (let q = 2; q <= (n - 2) / 2; q += 1) {
      const p = n - 2 * q;
      if (!sieve[q] || !sieve[p]) continue;
      count += 1;
      if (examples.length < 12) examples.push(`${n} = ${p} + 2 × ${q}`);
    }
    if (count > examples.length) examples.push(`나머지 ${count - examples.length}개 생략`);
    return observe(n, count > 0, `소수 분해 ${count}개`, examples);
  };
}

function gilbreath(limit: number) {
  const row = firstPrimes(limit);
  const heads = [row[0]];
  for (let length = row.length; length > 1; length -= 1) {
    for (let index = 0; index < length - 1; index += 1) {
      row[index] = Math.abs(row[index + 1] - row[index]);
    }
    heads.push(row[0]);
  }
  return (n: number) => {
    const matchedCount = heads.slice(1, n).filter((head) => head === 1).length;
    return observe(n, matchedCount === n - 1, `${n - 1}개 줄 중 첫 수가 1인 줄 ${matchedCount}개`, [
      `각 줄의 첫 수${n > 16 ? ' (처음 16줄)' : ''} · ${heads.slice(0, Math.min(n, 16)).join(', ')}`,
    ]);
  };
}

function euclidPrimes(limit: number) {
  const primes = firstPrimes(limit);
  return (n: number) => {
    const used = primes.slice(0, n);
    const product = used.reduce((acc, p) => acc * BigInt(p), 1n);
    const number = product + 1n;
    return observe(
      n,
      used.every((p) => number % BigInt(p) === 1n),
      `P = ${number} · 나눈 나머지는 모두 1`,
      [
        `곱한 소수 · ${used.join(', ')}`,
        `P = ${product} + 1`,
        'P의 모든 소인수는 위 목록 밖에 있습니다.',
      ]
    );
  };
}

function modularPower(base: number, exponent: number, modulus: number) {
  let result = 1;
  let factor = base % modulus;
  for (let power = exponent; power > 0; power = Math.floor(power / 2)) {
    if (power % 2 === 1) result = (result * factor) % modulus;
    factor = (factor * factor) % modulus;
  }
  return result;
}

function fermatLittle(limit: number) {
  const primes = firstPrimes(limit);
  return (n: number) => {
    const prime = primes[n - 1];
    let matchedCount = 0;
    const residues: string[] = [];
    for (let a = 0; a < prime; a += 1) {
      const residue = modularPower(a, prime, prime);
      if (residue === a) matchedCount += 1;
      if (a < 8) residues.push(`${a}^${prime}를 ${prime}로 나눈 나머지 = ${residue}`);
    }
    return observe(
      n,
      matchedCount === prime,
      `p = ${prime} · 나머지 ${prime}가지 중 ${matchedCount}개 일치`,
      residues
    );
  };
}

function wilson(n: number) {
  let residue = 1;
  for (let factor = 2; factor < n; factor += 1) {
    residue = (residue * factor) % n;
  }
  const prime = isPrime(n);
  return observe(
    n,
    (residue === n - 1) === prime,
    `나머지 ${residue} · ${n}은 ${prime ? '소수' : '합성수'}`,
    [`(${n} − 1)!을 ${n}으로 나눈 나머지 = ${residue}`, `−1에 해당하는 나머지 = ${n - 1}`]
  );
}

function twoSquares(limit: number) {
  const primes = firstPrimes(limit);
  return (n: number) => {
    const prime = primes[n - 1];
    const expected = prime === 2 || prime % 4 === 1;
    for (let first = 0; first * first <= prime / 2; first += 1) {
      const remainder = prime - first ** 2;
      if (isSquare(remainder)) {
        return observe(n, expected, `${prime} = ${first}² + ${Math.sqrt(remainder)}²`);
      }
    }
    return observe(n, !expected, `${prime} ≡ ${prime % 4} (mod 4) · 두 제곱수 분해 없음`);
  };
}

function weakGoldbach(limit: number) {
  const sieve = makePrimeSieve(limit);
  return (n: number) => {
    for (let p = 2; p <= n / 3; p += 1) {
      if (!sieve[p]) continue;
      for (let q = p; q <= (n - p) / 2; q += 1) {
        const r = n - p - q;
        if (sieve[q] && sieve[r]) return observe(n, true, `${n} = ${p} + ${q} + ${r}`);
      }
    }
    return observe(n, false, '세 소수 분해 없음');
  };
}

export const primeExperiments = {
  twinPrimes: primePairFactory((n) => n + 2),
  sophieGermain: primePairFactory((n) => 2 * n + 1),
  brocardPrimes,
  oppermann,
  andrica,
  lemoine,
  gilbreath,
  euclidPrimes,
  fermatLittle,
  wilson: () => wilson,
  twoSquares,
  weakGoldbach,
} satisfies Record<string, ObservationFactory>;
