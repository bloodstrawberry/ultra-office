export type GraphPreview = {
  labels: string[];
  edges: { from: number; to: number; alternate?: boolean }[];
};

export type Observation = {
  kind: 'observation';
  value: number;
  matched: boolean;
  summary: string;
  details: string[];
  graph?: GraphPreview;
};

export type ObservationFactory = (limit: number) => (value: number) => Observation;

export function observe(
  value: number,
  matched: boolean,
  summary: string,
  details: string[] = [],
  graph?: GraphPreview
): Observation {
  return { kind: 'observation', value, matched, summary, details, graph };
}

export function makePrimeSieve(limit: number) {
  const primes = new Uint8Array(limit + 1);
  primes.fill(1, 2);

  for (let factor = 2; factor * factor <= limit; factor += 1) {
    if (!primes[factor]) continue;
    for (let composite = factor * factor; composite <= limit; composite += factor) {
      primes[composite] = 0;
    }
  }

  return primes;
}

export function isPrime(value: number) {
  if (value < 2) return false;
  for (let divisor = 2; divisor * divisor <= value; divisor += 1) {
    if (value % divisor === 0) return false;
  }
  return true;
}

export function firstPrimes(count: number) {
  const primes: number[] = [];
  for (let candidate = 2; primes.length < count; candidate += 1) {
    if (isPrime(candidate)) primes.push(candidate);
  }
  return primes;
}

export function isSquare(value: number) {
  return Number.isInteger(Math.sqrt(value));
}

export function makePairSums(terms: number[], limit: number) {
  const pairs: ([number, number] | undefined)[] = Array(limit + 1);
  for (const [first, term] of terms.entries()) {
    for (let second = first; second < terms.length && term + terms[second] <= limit; second += 1) {
      pairs[term + terms[second]] ??= [first, second];
    }
  }
  return pairs;
}

export function properDivisorSum(value: number) {
  if (value === 1) return 0;
  let sum = 1;
  for (let divisor = 2; divisor * divisor <= value; divisor += 1) {
    if (value % divisor !== 0) continue;
    const other = value / divisor;
    sum += divisor === other ? divisor : divisor + other;
  }
  return sum;
}
