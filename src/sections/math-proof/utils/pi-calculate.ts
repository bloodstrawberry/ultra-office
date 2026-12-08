// Adapted from pi-master/app/pi-generate/pi_calculate.ts.
export const ACTUAL_PI_STR =
  '3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989';

export type PiFormulaId =
  | 'milu-355-113'
  | 'wallis'
  | 'gregory-leibniz'
  | 'machin'
  | 'euler1-basel'
  | 'euler2-odd-squares'
  | 'euler3-pi2-12'
  | 'euler4-pi2-24'
  | 'newton-arcsin'
  | 'nilakantha'
  | 'ramanujan'
  | 'chudnovsky';

export interface CalculationResult {
  n: number;
  value: number;
  valueString: string;
  termAtN: number;
  termString: string;
  matchingDigits: number;
  isMaxPrecision?: boolean;
  error: number;
  accuracyPercent: number;
}

export interface PiFormulaConfig {
  id: PiFormulaId;
  name: string;
  shortName: string;
  category: string;
  categoryIndex: number;
  startN: number;
  maxN: number;
  isStaticApproximation?: boolean;
  convergenceSpeed: 'slow' | 'medium' | 'fast' | 'ultra';
  convergenceBadge: string;
  badgeColor: string;
  formulaLatex: string;
  description: string;
  historyContext: string;
  calculateStep: (n: number) => CalculationResult;
}

export function countMatchingDigits(calcStr: string, actualPiStr: string = ACTUAL_PI_STR): number {
  const calcParts = calcStr.split('.');
  const actualParts = actualPiStr.split('.');
  if (calcParts[0] !== actualParts[0]) return 0;

  const calcDec = calcParts[1] || '';
  const actualDec = actualParts[1] || '';
  let count = 0;
  for (let i = 0; i < Math.min(calcDec.length, actualDec.length); i++) {
    if (calcDec[i] === actualDec[i]) {
      count++;
    } else {
      break;
    }
  }
  return count;
}

// ----------------------------------------------------
// Shared BigInt Utility Helpers
// ----------------------------------------------------
function sqrtBigInt(value: bigint): bigint {
  if (value === BigInt(0)) return BigInt(0);
  let x0 = value / BigInt(2);
  let x1 = (x0 + value / x0) / BigInt(2);
  while (x1 < x0) {
    x0 = x1;
    x1 = (x0 + value / x0) / BigInt(2);
  }
  return x0;
}

function factorialBigInt(n: bigint): bigint {
  let res = BigInt(1);
  for (let i = BigInt(2); i <= n; i++) res *= i;
  return res;
}

function formatBigIntPiResult(pi_scaled: bigint, digits: number): string {
  const piString = pi_scaled.toString();
  const resultStr = piString.slice(0, -5);
  return resultStr.slice(0, 1) + '.' + resultStr.slice(1, digits + 1);
}

function buildBigIntResult(
  n: number,
  valueString: string,
  termAtN: number,
  termStr: string,
  maxDigitsCap: number = 1000
): CalculationResult {
  const val = parseFloat(valueString);
  const error = Math.abs(val - Math.PI);
  const matchingDigits = countMatchingDigits(valueString, ACTUAL_PI_STR);

  let accuracyPercent = (1 - Math.min(error / Math.PI, 1)) * 100;
  if (accuracyPercent > 99.9999999999 || matchingDigits >= 14) {
    accuracyPercent = 100;
  }

  const parts = valueString.split('.');
  const availableDecimals = (parts[1] || '').length;
  const isMaxPrecision = matchingDigits >= maxDigitsCap || matchingDigits >= availableDecimals;

  return {
    n,
    value: val,
    valueString,
    termAtN,
    termString: termStr,
    matchingDigits,
    isMaxPrecision,
    error,
    accuracyPercent,
  };
}

// ----------------------------------------------------
// 0. 주충지의 밀률 (355 / 113 근사 분수)
// ----------------------------------------------------
function calcMilu(_nStep: number = 1): CalculationResult {
  const digits = 60;
  const scale = BigInt(10) ** BigInt(digits + 5);
  const valBig = (BigInt(355) * scale) / BigInt(113);
  const valueString = formatBigIntPiResult(valBig, digits);
  const val = 355 / 113;
  const error = Math.abs(val - Math.PI);
  const matchingDigits = countMatchingDigits(valueString, ACTUAL_PI_STR);
  const accuracyPercent = (1 - error / Math.PI) * 100;

  return {
    n: 1,
    value: val,
    valueString,
    termAtN: val,
    termString: '355 / 113',
    matchingDigits,
    isMaxPrecision: false,
    error,
    accuracyPercent,
  };
}

// ----------------------------------------------------
// 1. 존 월리스 (Wallis Product)
// ----------------------------------------------------
function calcWallis(nStep: number): CalculationResult {
  const validN = Math.max(1, nStep);
  const digits = 60;
  const scale = BigInt(10) ** BigInt(digits + 5);

  let prod = BigInt(2) * scale;
  let termAtN = 1;

  for (let n = 1; n <= validN; n++) {
    const nBig = BigInt(n);
    const termVal = (4 * n * n) / (4 * n * n - 1);
    prod = (prod * BigInt(4) * nBig * nBig) / (BigInt(4) * nBig * nBig - BigInt(1));
    if (n === validN) {
      termAtN = termVal;
    }
  }

  const valueString = formatBigIntPiResult(prod, digits);
  return buildBigIntResult(validN, valueString, termAtN, `*${termAtN.toFixed(8)}`);
}

// ----------------------------------------------------
// 2. 그레고리-라이프니츠 급수
// ----------------------------------------------------
function calcGregoryLeibniz(nStep: number): CalculationResult {
  const validN = Math.max(0, nStep);
  const digits = 60;
  const scale = BigInt(10) ** BigInt(digits + 5);

  let sum = BigInt(0);
  let termAtN = 4;

  for (let n = 0; n <= validN; n++) {
    const termVal = (n % 2 === 0 ? 4 : -4) / (2 * n + 1);
    const term = (BigInt(4) * scale) / BigInt(2 * n + 1);
    if (n % 2 === 0) {
      sum += term;
    } else {
      sum -= term;
    }
    if (n === validN) {
      termAtN = termVal;
    }
  }

  const valueString = formatBigIntPiResult(sum, digits);
  const sign = termAtN >= 0 ? '+' : '';
  return buildBigIntResult(validN, valueString, termAtN, `${sign}${termAtN.toFixed(8)}`);
}

// ----------------------------------------------------
// 3. 뉴턴의 무한급수 / 아크사인 적분식
// ----------------------------------------------------
function calcNewton(nStep: number): CalculationResult {
  const validN = Math.max(0, nStep);
  const maxCap = 1000;
  const digits = Math.min(maxCap, Math.max(85, Math.ceil((validN + 1) * 0.7) + 15));
  const scale = BigInt(10) ** BigInt(digits + 5);

  let termBig = BigInt(3) * scale;
  let sumBig = termBig;

  let termAtN = 3;
  let term = 3;

  for (let n = 0; n <= validN; n++) {
    if (n === 0) {
      term = 3;
    } else {
      term = (term * ((2 * n - 1) * (2 * n - 1))) / (8 * n * (2 * n + 1));
      const nBig = BigInt(n);
      const numFactor = (BigInt(2) * nBig - BigInt(1)) * (BigInt(2) * nBig - BigInt(1));
      const denFactor = BigInt(8) * nBig * (BigInt(2) * nBig + BigInt(1));
      termBig = (termBig * numFactor) / denFactor;
      sumBig += termBig;
    }
    if (n === validN) {
      termAtN = term;
    }
  }

  const valueString = formatBigIntPiResult(sumBig, digits);
  const sign = termAtN >= 0 ? '+' : '';
  return buildBigIntResult(validN, valueString, termAtN, `${sign}${termAtN.toFixed(10)}`, maxCap);
}

// ----------------------------------------------------
// 4. 레온하르트 오일러 1 (바젤 문제 기본형)
// ----------------------------------------------------
function calcBasel(nStep: number): CalculationResult {
  const validN = Math.max(1, nStep);
  const digits = 60;
  const scale = BigInt(10) ** BigInt(digits + 5);

  let sumBig = BigInt(0);
  let termAtN = 1;

  for (let n = 1; n <= validN; n++) {
    const t = 1 / (n * n);
    const nBig = BigInt(n);
    const tBig = (scale * scale) / (nBig * nBig);
    sumBig += tBig;
    if (n === validN) {
      termAtN = t;
    }
  }

  const pi_scaled = sqrtBigInt(BigInt(6) * sumBig);
  const valueString = formatBigIntPiResult(pi_scaled, digits);
  return buildBigIntResult(validN, valueString, termAtN, `+${termAtN.toFixed(8)}`);
}

// ----------------------------------------------------
// 5. 레온하르트 오일러 2 (홀수 제곱의 역수합)
// ----------------------------------------------------
function calcOddSquares(nStep: number): CalculationResult {
  const validN = Math.max(0, nStep);
  const digits = 60;
  const scale = BigInt(10) ** BigInt(digits + 5);

  let sumBig = BigInt(0);
  let termAtN = 1;

  for (let n = 0; n <= validN; n++) {
    const odd = 2 * n + 1;
    const t = 1 / (odd * odd);
    const oddBig = BigInt(odd);
    const tBig = (scale * scale) / (oddBig * oddBig);
    sumBig += tBig;
    if (n === validN) {
      termAtN = t;
    }
  }

  const pi_scaled = sqrtBigInt(BigInt(8) * sumBig);
  const valueString = formatBigIntPiResult(pi_scaled, digits);
  return buildBigIntResult(validN, valueString, termAtN, `+${termAtN.toFixed(8)}`);
}

// ----------------------------------------------------
// 6. 레온하르트 오일러 3 (pi^2 / 12 버전)
// ----------------------------------------------------
function calcEuler3(nStep: number): CalculationResult {
  const validN = Math.max(1, nStep);
  const digits = 60;
  const scale = BigInt(10) ** BigInt(digits + 5);

  let sumBig = BigInt(0);
  let termAtN = 1;

  for (let n = 1; n <= validN; n++) {
    const t = (n % 2 === 1 ? 1 : -1) / (n * n);
    const nBig = BigInt(n);
    const tBig = (scale * scale) / (nBig * nBig);
    if (n % 2 === 1) {
      sumBig += tBig;
    } else {
      sumBig -= tBig;
    }
    if (n === validN) {
      termAtN = t;
    }
  }

  const pi_scaled = sqrtBigInt(BigInt(12) * sumBig);
  const valueString = formatBigIntPiResult(pi_scaled, digits);
  const sign = termAtN >= 0 ? '+' : '';
  return buildBigIntResult(validN, valueString, termAtN, `${sign}${termAtN.toFixed(8)}`);
}

// ----------------------------------------------------
// 7. 레온하르트 오일러 4 (pi^2 / 24 버전)
// ----------------------------------------------------
function calcEuler4(nStep: number): CalculationResult {
  const validN = Math.max(1, nStep);
  const digits = 60;
  const scale = BigInt(10) ** BigInt(digits + 5);

  let sumBig = BigInt(0);
  let termAtN = 0.25;

  for (let n = 1; n <= validN; n++) {
    const t = 1 / (4 * n * n);
    const evenBig = BigInt(2 * n);
    const tBig = (scale * scale) / (evenBig * evenBig);
    sumBig += tBig;
    if (n === validN) {
      termAtN = t;
    }
  }

  const pi_scaled = sqrtBigInt(BigInt(24) * sumBig);
  const valueString = formatBigIntPiResult(pi_scaled, digits);
  return buildBigIntResult(validN, valueString, termAtN, `+${termAtN.toFixed(8)}`);
}

// ----------------------------------------------------
// 8. 마친의 공식 (Machin's Formula)
// ----------------------------------------------------
function calcMachin(nStep: number): CalculationResult {
  const validN = Math.max(0, nStep);
  const maxCap = 1000;
  const digits = Math.min(maxCap, Math.max(120, Math.ceil((validN + 1) * 1.5) + 15));
  const scale = BigInt(10) ** BigInt(digits + 5);

  let termABig = (BigInt(16) * scale) / BigInt(5);
  let termBBig = (BigInt(4) * scale) / BigInt(239);
  let sumBig = termABig - termBBig;

  let termA = 16 / 5;
  let termB = 4 / 239;
  let netTermAtN = termA - termB;

  for (let n = 0; n <= validN; n++) {
    if (n === 0) {
      termA = 16 / 5;
      termB = 4 / 239;
    } else {
      const nBig = BigInt(n);
      termABig =
        (-termABig * (BigInt(2) * nBig - BigInt(1))) /
        (BigInt(25) * (BigInt(2) * nBig + BigInt(1)));
      termBBig =
        (-termBBig * (BigInt(2) * nBig - BigInt(1))) /
        (BigInt(57121) * (BigInt(2) * nBig + BigInt(1)));

      termA = termA * (-(2 * n - 1) / (25 * (2 * n + 1)));
      termB = termB * (-(2 * n - 1) / (57121 * (2 * n + 1)));
      sumBig += termABig - termBBig;
    }
    if (n === validN) {
      netTermAtN = termA - termB;
    }
  }

  const valueString = formatBigIntPiResult(sumBig, digits);
  const sign = netTermAtN >= 0 ? '+' : '';
  return buildBigIntResult(
    validN,
    valueString,
    netTermAtN,
    `${sign}${netTermAtN.toFixed(12)}`,
    maxCap
  );
}

// ----------------------------------------------------
// 9. 닐라칸타 급수 (Nilakantha Series)
// ----------------------------------------------------
function calcNilakantha(nStep: number): CalculationResult {
  const validN = Math.max(0, nStep);
  const digits = 60;
  const scale = BigInt(10) ** BigInt(digits + 5);

  let sumBig = BigInt(3) * scale;
  let termAtN = 3;

  if (validN === 0) {
    const valueString = formatBigIntPiResult(sumBig, digits);
    return buildBigIntResult(0, valueString, 3, '3.0');
  }

  for (let n = 1; n <= validN; n++) {
    const denom = 2 * n * (2 * n + 1) * (2 * n + 2);
    const t = (n % 2 === 1 ? 4 : -4) / denom;

    const denomBig = BigInt(2 * n) * BigInt(2 * n + 1) * BigInt(2 * n + 2);
    const tBig = (BigInt(4) * scale) / denomBig;

    if (n % 2 === 1) {
      sumBig += tBig;
    } else {
      sumBig -= tBig;
    }

    if (n === validN) {
      termAtN = t;
    }
  }

  const valueString = formatBigIntPiResult(sumBig, digits);
  const sign = termAtN >= 0 ? '+' : '';
  return buildBigIntResult(validN, valueString, termAtN, `${sign}${termAtN.toFixed(10)}`);
}

// ----------------------------------------------------
// 10. 라마누잔의 급수 (Ramanujan's Formula)
// ----------------------------------------------------
function calculateRamanujanBigInt(nLimit: number, digits: number = 100): string {
  const scale = BigInt(10) ** BigInt(digits + 5);

  const sqrt2_scaled = sqrtBigInt(BigInt(2) * scale * scale);

  let sumBig = BigInt(0);
  for (let k = BigInt(0); k <= BigInt(nLimit); k++) {
    const num = factorialBigInt(BigInt(4) * k) * (BigInt(1103) + BigInt(26390) * k);
    const den = factorialBigInt(k) ** BigInt(4) * BigInt(396) ** (BigInt(4) * k);

    const term = (num * scale) / den;
    sumBig += term;
  }

  // pi = (9801 * scale) / (2 * sqrt(2) * sum)
  const pi_scaled = (BigInt(9801) * scale * scale * scale) / (BigInt(2) * sqrt2_scaled * sumBig);

  return formatBigIntPiResult(pi_scaled, digits);
}

function calcRamanujan(nStep: number): CalculationResult {
  const validN = Math.max(0, nStep);
  const maxCap = 1000;
  const digits = Math.min(maxCap, Math.max(85, (validN + 1) * 10 + 15));
  const valueString = calculateRamanujanBigInt(validN, digits);

  // double precision termAtN 계산 (표시용)
  let termAtN = 1103;
  let term = 1103;
  for (let n = 0; n <= validN; n++) {
    if (n === 0) {
      term = 1103;
    } else {
      const numFactor = 4 * n * (4 * n - 1) * (4 * n - 2) * (4 * n - 3);
      const denFactor = Math.pow(n, 4) * Math.pow(396, 4);
      const linearRatio = (1103 + 26390 * n) / (1103 + 26390 * (n - 1));
      term = term * (numFactor / denFactor) * linearRatio;
    }
    if (n === validN) {
      termAtN = term;
    }
    if (!isFinite(term) || Math.abs(term) < 1e-25) {
      break;
    }
  }

  return buildBigIntResult(validN, valueString, termAtN, `+${termAtN.toFixed(8)} (term)`, maxCap);
}

// ----------------------------------------------------
// 11. 추드노프스키 알고리즘 (Chudnovsky Algorithm - BigInt 고정소수점 연산 적용)
// ----------------------------------------------------
function calculateChudnovskyBigInt(nLimit: number, digits: number = 85): string {
  const scale = BigInt(10) ** BigInt(digits + 5);

  const C = BigInt(640320);
  const C3 = BigInt('262537412640768000'); // 640320^3

  let sum = BigInt(0);

  for (let k = BigInt(0); k <= BigInt(nLimit); k++) {
    const sign = k % BigInt(2) === BigInt(0) ? BigInt(1) : BigInt(-1);
    const num = sign * factorialBigInt(BigInt(6) * k) * (BigInt(13591409) + BigInt(545140134) * k);
    const den = factorialBigInt(BigInt(3) * k) * factorialBigInt(k) ** BigInt(3) * C3 ** k;

    const term = (num * scale) / den;
    sum += term;
  }

  const sqrtC_scaled = sqrtBigInt(C * scale * scale);
  const pi_scaled = (C * sqrtC_scaled * scale) / (BigInt(12) * sum);

  return formatBigIntPiResult(pi_scaled, digits);
}

function calcChudnovsky(nStep: number): CalculationResult {
  const validN = Math.max(0, nStep);

  // BigInt 고정소수점 계산으로 nStep에 맞는 고정밀도 valueString 생성 (최대 1000자리 정밀도)
  const maxCap = 1000;
  const digits = Math.min(maxCap, Math.max(85, (validN + 1) * 15 + 15));
  const valueString = calculateChudnovskyBigInt(validN, digits);

  // 표시용 termAtN 계산
  let termAtN = 13591409;
  let term = 13591409;
  for (let n = 0; n <= validN; n++) {
    if (n === 0) {
      term = 13591409;
    } else {
      const factor = -8 * (6 * n - 1) * (6 * n - 3) * (6 * n - 5);
      const den = Math.pow(n, 3) * Math.pow(640320, 3);
      const linearRatio = (13591409 + 545140134 * n) / (13591409 + 545140134 * (n - 1));
      term = term * (factor / den) * linearRatio;
    }
    if (n === validN) {
      termAtN = term;
    }
    if (!isFinite(term) || Math.abs(term) < 1e-25) {
      break;
    }
  }

  const val = parseFloat(valueString);
  const error = Math.abs(val - Math.PI);
  const matchingDigits = countMatchingDigits(valueString, ACTUAL_PI_STR);

  let accuracyPercent = (1 - Math.min(error / Math.PI, 1)) * 100;
  if (accuracyPercent > 99.9999999999 || matchingDigits >= 14) {
    accuracyPercent = 100;
  }

  const sign = termAtN >= 0 ? '+' : '';
  const termStr =
    Math.abs(termAtN) < 0.0001 && termAtN !== 0
      ? `${sign}${termAtN.toExponential(4)}`
      : `${sign}${termAtN.toFixed(8)}`;

  const isMaxPrecision = matchingDigits >= maxCap;

  return {
    n: validN,
    value: val,
    valueString,
    termAtN,
    termString: termStr,
    matchingDigits,
    isMaxPrecision,
    error,
    accuracyPercent,
  };
}

// ----------------------------------------------------
// FORMULAS CONFIGURATION LIST
// ----------------------------------------------------
export const PI_FORMULAS: PiFormulaConfig[] = [
  {
    id: 'milu-355-113',
    name: '주충지의 밀률 (355 / 113)',
    shortName: '밀률 (355/113)',
    category: '1. 초기 해석학적 공식',
    categoryIndex: 1,
    startN: 1,
    maxN: 1,
    isStaticApproximation: true,
    convergenceSpeed: 'fast',
    convergenceBadge: '🎯 소수점 6자리 일치',
    badgeColor: 'bg-blue-100 text-blue-700 border-blue-200',
    formulaLatex:
      '\\begin{aligned} \\pi &\\approx \\dfrac{355}{113} \\\\[0.6em] &= 3.141592920353982\\dots \\end{aligned}',
    description:
      '5세기 중국 수학자 주충지가 발견한 경이로운 근사 분수\n작은 정수비로 소수점 6자리(3.141592)까지 완벽 일치',
    historyContext:
      "5세기 남북조 시대의 수학자 주충지(祖冲之)가 원에 내접/외접하는 24,576각형을 계산하여 유도한 '밀률(密率)'이에요. 분모가 113에 불과하지만 소수점 6자리까지 일치하며, 16세기 유럽에서 재발견되기 전까지 1,000년 이상 인류 역사상 가장 정밀한 분수 근사값이었어요.",
    calculateStep: calcMilu,
  },
  {
    id: 'wallis',
    name: '존 월리스',
    shortName: '존 월리스',
    category: '1. 초기 해석학적 공식',
    categoryIndex: 1,
    startN: 1,
    maxN: 9999999,
    convergenceSpeed: 'slow',
    convergenceBadge: '🔴 아주 느림',
    badgeColor: 'bg-red-100 text-red-700 border-red-200',
    formulaLatex:
      '\\begin{aligned} \\pi &= 2 \\prod_{n=1}^{\\infty} \\dfrac{4n^2}{4n^2 - 1} \\\\[1.5em] &= 2 \\cdot \\left( \\dfrac{2 \\cdot 2}{1 \\cdot 3} \\cdot \\dfrac{4 \\cdot 4}{3 \\cdot 5} \\cdot \\dfrac{6 \\cdot 6}{5 \\cdot 7} \\cdots \\right) \\end{aligned}',
    description: '역사상 최초의 파이 무한 표현식 중 하나',
    historyContext:
      '미적분학이 본격 발전하기 전, 월리스가 케플러의 면적 계산법 등 직관적 아이디어를 이용해 유도해낸 놀라운 무한곱 형태입니다.',
    calculateStep: calcWallis,
  },
  {
    id: 'gregory-leibniz',
    name: '그레고리-라이프니츠 급수',
    shortName: '라이프니츠 급수',
    category: '1. 초기 무한곱 및 테일러 전개',
    categoryIndex: 1,
    startN: 0,
    maxN: 9999999,
    convergenceSpeed: 'slow',
    convergenceBadge: '🔴 아주 느림',
    badgeColor: 'bg-red-100 text-red-700 border-red-200',
    formulaLatex:
      '\\begin{aligned} \\pi &= 4 \\sum_{n=0}^{\\infty} \\dfrac{(-1)^n}{2n+1} \\\\[1.5em] &= 4 \\left( 1 - \\dfrac{1}{3} + \\dfrac{1}{5} - \\dfrac{1}{7} + \\cdots \\right) \\end{aligned}',
    description:
      '가장 직관적이고 아름다운 형태이지만 수렴 속도가 매우 느림\n(소수점 5자리에 약 50만 번 계산 필요)',
    historyContext:
      'arctan(1) = π/4임을 이용한 테일러 전개 방식으로, 무한급수의 시작을 알린 명작입니다.',
    calculateStep: calcGregoryLeibniz,
  },
  {
    id: 'machin',
    name: "마친의 공식 (Machin's Formula)",
    shortName: '마친의 공식',
    category: '1. 초기 무한곱 및 테일러 전개',
    categoryIndex: 1,
    startN: 0,
    maxN: 9999999,
    convergenceSpeed: 'fast',
    convergenceBadge: '🟢 빠름',
    badgeColor: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    formulaLatex:
      '\\begin{aligned} \\pi &= 16 \\arctan\\left(\\dfrac{1}{5}\\right) - 4 \\arctan\\left(\\dfrac{1}{239}\\right) \\\\[1.5em] &= \\sum_{n=0}^{\\infty} \\dfrac{(-1)^n}{2n+1} \\left( \\dfrac{16}{5^{2n+1}} - \\dfrac{4}{239^{2n+1}} \\right) \\end{aligned}',
    description: '존 마친이 arctan 덧셈정리를 응용하여 만든 공식\n수동 계산 시대 700자리 기록 달성',
    historyContext: '19세기 윌리엄 섕크스가 이 공식을 이용해 손으로 707자리까지 계산했습니다.',
    calculateStep: calcMachin,
  },
  {
    id: 'euler1-basel',
    name: '모든 자연수 제곱의 역수합',
    shortName: '오일러 1 (바젤)',
    category: '2. 바젤 문제와 그 파생 공식들 (레온하르트 오일러)',
    categoryIndex: 2,
    startN: 1,
    maxN: 9999999,
    convergenceSpeed: 'slow',
    convergenceBadge: '🔴 아주 느림',
    badgeColor: 'bg-red-100 text-red-700 border-red-200',
    formulaLatex:
      '\\begin{aligned} \\pi &= \\sqrt{6 \\sum_{n=1}^{\\infty} \\dfrac{1}{n^2}} \\\\[1.5em] &= \\sqrt{6 \\left( 1 + \\dfrac{1}{2^2} + \\dfrac{1}{3^2} + \\dfrac{1}{4^2} + \\cdots \\right)} \\end{aligned}',
    description: '오일러가 자연수 역수 제곱합 문제를 해결하며 파이와의 관계를 증명',
    historyContext:
      '수십 년간 당대 최고의 수학자들도 풀지 못했던 바젤 문제를 28세의 오일러가 멋지게 해결해낸 공식입니다.',
    calculateStep: calcBasel,
  },
  {
    id: 'euler2-odd-squares',
    name: '홀수 제곱의 역수합',
    shortName: '오일러 2 (홀수 제곱합)',
    category: '2. 바젤 문제와 그 파생 공식들 (레온하르트 오일러)',
    categoryIndex: 2,
    startN: 0,
    maxN: 9999999,
    convergenceSpeed: 'slow',
    convergenceBadge: '🔴 아주 느림',
    badgeColor: 'bg-red-100 text-red-700 border-red-200',
    formulaLatex:
      '\\begin{aligned} \\pi &= \\sqrt{8 \\sum_{n=0}^{\\infty} \\dfrac{1}{(2n+1)^2}} \\\\[1.5em] &= \\sqrt{8 \\left( 1 + \\dfrac{1}{3^2} + \\dfrac{1}{5^2} + \\dfrac{1}{7^2} + \\cdots \\right)} \\end{aligned}',
    description: '바젤 문제에서 짝수 항을 제거하여 얻어지는 대표적인 파생 공식',
    historyContext: '바젤 문제 응용 중 하나로, 빛의 감쇄율 모형을 설명할 때 자주 인용됩니다.',
    calculateStep: calcOddSquares,
  },
  {
    id: 'euler3-pi2-12',
    name: '교대 바젤 급수',
    shortName: '오일러 3 (pi²/12)',
    category: '2. 바젤 문제와 그 파생 공식들 (레온하르트 오일러)',
    categoryIndex: 2,
    startN: 1,
    maxN: 9999999,
    convergenceSpeed: 'slow',
    convergenceBadge: '🔴 아주 느림',
    badgeColor: 'bg-red-100 text-red-700 border-red-200',
    formulaLatex:
      '\\begin{aligned} \\pi &= \\sqrt{12 \\sum_{n=1}^{\\infty} \\dfrac{(-1)^{n+1}}{n^2}} \\\\[1.5em] &= \\sqrt{12 \\left( 1 - \\dfrac{1}{2^2} + \\dfrac{1}{3^2} - \\dfrac{1}{4^2} + \\cdots \\right)} \\end{aligned}',
    description: '바젤 문제의 교대 급수 형태로, 각 항의 부호가 번갈아 나타나며 수렴하는 공식',
    historyContext:
      '오일러가 바젤 문제의 증명 과정에서 자연스럽게 유도해낸 파이의 제곱 관계식입니다.',
    calculateStep: calcEuler3,
  },
  {
    id: 'euler4-pi2-24',
    name: '짝수 제곱의 역수합',
    shortName: '오일러 4 (pi²/24)',
    category: '2. 바젤 문제와 그 파생 공식들 (레온하르트 오일러)',
    categoryIndex: 2,
    startN: 1,
    maxN: 9999999,
    convergenceSpeed: 'slow',
    convergenceBadge: '🔴 아주 느림',
    badgeColor: 'bg-red-100 text-red-700 border-red-200',
    formulaLatex:
      '\\begin{aligned} \\pi &= \\sqrt{24 \\sum_{n=1}^{\\infty} \\dfrac{1}{(2n)^2}} \\\\[1.5em] &= \\sqrt{24 \\left( \\dfrac{1}{2^2} + \\dfrac{1}{4^2} + \\dfrac{1}{6^2} + \\dfrac{1}{8^2} + \\cdots \\right)} \\end{aligned}',
    description: '바젤 문제 결과를 짝수 항만으로 재구성한 단순한 파생 공식',
    historyContext:
      '바젤 문제의 결과인 pi²/6에서 전체의 4분의 1만큼이 짝수 항의 합임을 이용해 오일러가 유도해냈습니다.',
    calculateStep: calcEuler4,
  },
  {
    id: 'nilakantha',
    name: '닐라칸타 급수 (Nilakantha Series)',
    shortName: '닐라칸타 급수',
    category: '3. 수동 계산 시대를 지배한 효율적 급수',
    categoryIndex: 3,
    startN: 0,
    maxN: 9999999,
    convergenceSpeed: 'medium',
    convergenceBadge: '🟡 보통',
    badgeColor: 'bg-amber-100 text-amber-700 border-amber-200',
    formulaLatex:
      '\\begin{aligned} \\pi &= 3 + \\sum_{n=1}^{\\infty} \\dfrac{(-1)^{n+1} \\cdot 4}{2n(2n+1)(2n+2)} \\\\[1.5em] &= 3 + \\dfrac{4}{2 \\cdot 3 \\cdot 4} - \\dfrac{4}{4 \\cdot 5 \\cdot 6} + \\cdots \\end{aligned}',
    description: '15세기 인도 수학자 닐라칸타가 발견한 급수\n라이프니츠 급수보다 빠른 수렴을 보임',
    historyContext:
      '서양보다 세기를 앞서 인도 케랄라 학교의 수학자들이 창안한 동양 수학의 정수입니다.',
    calculateStep: calcNilakantha,
  },
  {
    id: 'newton-arcsin',
    name: '아이작 뉴턴의 무한급수 / 아크사인 적분식',
    shortName: '뉴턴 무한급수',
    category: '3. 수동 계산 시대를 지배한 효율적 급수',
    categoryIndex: 3,
    startN: 0,
    maxN: 9999999,
    convergenceSpeed: 'fast',
    convergenceBadge: '🟢 빠름',
    badgeColor: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    formulaLatex:
      '\\begin{aligned} \\pi &= \\sum_{n=0}^{\\infty} \\dfrac{2 \\cdot (2n)!}{4^n (n!)^2 (2n+1)} \\\\[1.5em] &= 2 + \\dfrac{1}{3} + \\dfrac{3}{20} + \\dfrac{5}{56} + \\cdots \\end{aligned}',
    description: '뉴턴이 arcsin(x) 적분식을 이항급수로 전개하여 유도해낸 파이 계산 급수',
    historyContext: '뉴턴이 미적분학을 발전시키던 과정에서 유도한 급수',
    calculateStep: calcNewton,
  },
  {
    id: 'ramanujan',
    name: '라마누잔의 급수',
    shortName: '라마누잔 공식',
    category: '4. 현대 초고속 수렴 알고리즘',
    categoryIndex: 4,
    startN: 0,
    maxN: 9999999,
    convergenceSpeed: 'ultra',
    convergenceBadge: '⚡ 초고속 (+8자리/항)',
    badgeColor: 'bg-purple-100 text-purple-700 border-purple-200',
    formulaLatex:
      '\\dfrac{1}{\\pi} = \\dfrac{2\\sqrt{2}}{9801} \\sum_{n=0}^{\\infty} \\dfrac{(4n)!(1103+26390n)}{(n!)^4 \\cdot 396^{4n}}',
    description: '타원적분과 모듈러 형식을 통해 완성한 공식으로 항 하나당 8자리가 추가',
    historyContext:
      '직관만으로 만들어낸 괴물 같은 공식으로, 1980년대 컴퓨터 파이 계산의 표준이 되었습니다.',
    calculateStep: calcRamanujan,
  },
  {
    id: 'chudnovsky',
    name: '추드노프스키 알고리즘 (Chudnovsky)',
    shortName: '추드노프스키 알고리즘',
    category: '4. 현대 초고속 수렴 알고리즘',
    categoryIndex: 4,
    startN: 0,
    maxN: 9999999,
    convergenceSpeed: 'ultra',
    convergenceBadge: '⚡ 세계기록용 (+14자리/항)',
    badgeColor: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    formulaLatex:
      '\\dfrac{1}{\\pi} = 12 \\sum_{n=0}^{\\infty} \\dfrac{(-1)^n (6n)! (13591409 + 545140134n)}{(3n)!(n!)^3 \\cdot 640320^{3n+\\frac{3}{2}}}',
    description: '한 번 연산에 소수점 14자리씩 정밀도가 증가하는 최고 난이도 표준 공식',
    historyContext:
      '현재 수십~수백 조 자리의 파이 세계 신기록을 경신하는 데 사용되고 있는 현존 최고 알고리즘입니다.',
    calculateStep: calcChudnovsky,
  },
];
