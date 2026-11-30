'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import CardContent from '@mui/material/CardContent';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded';

import { KatexMath } from 'src/components/katex/katex-math';

type CalcType = 'pythagoras' | 'quadratic' | 'sequence' | 'comb' | 'gcd_lcm';

export function BasicMathInteractiveCalculator() {
  const [calcType, setCalcType] = useState<CalcType>('pythagoras');

  // 1. 피타고라스
  const [pythA, setPythA] = useState<number>(3);
  const [pythB, setPythB] = useState<number>(4);

  // 2. 이차방정식
  const [quadA, setQuadA] = useState<number>(1);
  const [quadB, setQuadB] = useState<number>(-5);
  const [quadC, setQuadC] = useState<number>(6);

  // 3. 수열
  const [seqType, setSeqType] = useState<'arithmetic' | 'geometric'>('arithmetic');
  const [seqA1, setSeqA1] = useState<number>(2);
  const [seqDiff, setSeqDiff] = useState<number>(3);
  const [seqN, setSeqN] = useState<number>(10);

  // 4. 순열 & 조합
  const [permN, setPermN] = useState<number>(5);
  const [permR, setPermR] = useState<number>(2);

  // 5. GCD & LCM
  const [gcdA, setGcdA] = useState<number>(24);
  const [gcdB, setGcdB] = useState<number>(36);

  // --- Calculations ---
  // Pythagoras
  const pythC = Math.sqrt(pythA * pythA + pythB * pythB);
  const isPythTriple = Number.isInteger(pythC) && pythA > 0 && pythB > 0;
  const pythArea = (pythA * pythB) / 2;
  const pythAngleDeg = (Math.atan2(pythA, pythB) * 180) / Math.PI;

  // Quadratic
  const quadD = quadB * quadB - 4 * quadA * quadC;
  const quadVertexX = quadA !== 0 ? -quadB / (2 * quadA) : 0;
  const quadVertexY = quadA !== 0 ? -quadD / (4 * quadA) : 0;

  // Sequences
  let seqAn = 0;
  let seqSn = 0;
  if (seqType === 'arithmetic') {
    seqAn = seqA1 + (seqN - 1) * seqDiff;
    seqSn = (seqN * (seqA1 + seqAn)) / 2;
  } else {
    seqAn = seqA1 * Math.pow(seqDiff, seqN - 1);
    if (seqDiff === 1) {
      seqSn = seqA1 * seqN;
    } else {
      seqSn = (seqA1 * (Math.pow(seqDiff, seqN) - 1)) / (seqDiff - 1);
    }
  }

  // Factorial, Perm, Comb
  const factorial = (n: number): number => {
    if (n < 0) return 0;
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= Math.min(n, 15); i += 1) res *= i;
    return res;
  };
  const permValue =
    permN >= permR && permR >= 0 ? factorial(permN) / factorial(permN - permR) : 0;
  const combValue =
    permN >= permR && permR >= 0
      ? factorial(permN) / (factorial(permR) * factorial(permN - permR))
      : 0;

  // GCD & LCM
  const getGcd = (x: number, y: number): number => {
    let a = Math.abs(x);
    let b = Math.abs(y);
    while (b) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a;
  };
  const calcGcdVal = getGcd(gcdA, gcdB);
  const calcLcmVal = calcGcdVal !== 0 ? Math.abs(gcdA * gcdB) / calcGcdVal : 0;

  return (
    <Card sx={{ borderRadius: 2, border: 1, borderColor: 'divider', overflow: 'hidden' }}>
      <Box
        sx={{
          p: 2.5,
          bgcolor: (theme) =>
            theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : 'grey.100',
          borderBottom: 1,
          borderColor: 'divider',
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <CalculateRoundedIcon color="primary" sx={{ fontSize: 28 }} />
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              초·중·고 핵심 공식 인터랙티브 실습기 (Math Formula Sandbox)
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              값을 직접 입력하여 공식의 작동 원리와 계산 결과를 실시간 수식으로 확인하세요.
            </Typography>
          </Box>
        </Box>

        <ToggleButtonGroup
          value={calcType}
          exclusive
          onChange={(_, val) => val && setCalcType(val)}
          size="small"
          aria-label="계산기 선택"
          sx={{ flexWrap: 'wrap' }}
        >
          <ToggleButton value="pythagoras" aria-label="피타고라스">
            피타고라스
          </ToggleButton>
          <ToggleButton value="quadratic" aria-label="이차방정식">
            근의 공식
          </ToggleButton>
          <ToggleButton value="sequence" aria-label="수열">
            수열의 합
          </ToggleButton>
          <ToggleButton value="comb" aria-label="순열조합">
            순열·조합
          </ToggleButton>
          <ToggleButton value="gcd_lcm" aria-label="최대공약수">
            최대공약수·배수
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <CardContent sx={{ p: 3 }}>
        {/* 1. 피타고라스 정리 */}
        {calcType === 'pythagoras' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Typography variant="body2" color="text.secondary">
              직각삼각형의 두 변 a, b의 길이를 입력하면 빗변 c, 넓이, 피타고라스 삼조(정수해) 여부를 즉시 판별합니다.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <TextField
                label="밑변 a"
                type="number"
                size="small"
                value={pythA}
                onChange={(e) => setPythA(Math.max(1, Number(e.target.value)))}
                sx={{ width: 140 }}
              />
              <TextField
                label="높이 b"
                type="number"
                size="small"
                value={pythB}
                onChange={(e) => setPythB(Math.max(1, Number(e.target.value)))}
                sx={{ width: 140 }}
              />
            </Box>

            <Box
              sx={{
                p: 2.5,
                borderRadius: 2,
                bgcolor: (theme) =>
                  theme.palette.mode === 'dark' ? 'background.neutral' : 'grey.50',
                border: 1,
                borderColor: 'divider',
              }}
            >
              <KatexMath
                math={`a^2 + b^2 = c^2 \\implies ${pythA}^2 + ${pythB}^2 = ${pythA * pythA + pythB * pythB} \\implies c = \\sqrt{${pythA * pythA + pythB * pythB}} \\approx ${pythC.toFixed(4)}`}
              />

              <Box sx={{ mt: 2, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                <Typography variant="body2">
                  <strong>빗변 c:</strong> {Number.isInteger(pythC) ? pythC : pythC.toFixed(3)}
                </Typography>
                <Typography variant="body2">
                  <strong>삼각형 넓이 S:</strong> {pythArea}
                </Typography>
                <Typography variant="body2">
                  <strong>끼인각 θ:</strong> {pythAngleDeg.toFixed(2)}°
                </Typography>
                {isPythTriple ? (
                  <Alert severity="success" sx={{ py: 0.25, px: 1.5 }}>
                    정수해! ({pythA}, {pythB}, {pythC})는 완벽한 <strong>피타고라스 삼조(Pythagorean Triple)</strong>입니다!
                  </Alert>
                ) : (
                  <Alert severity="info" sx={{ py: 0.25, px: 1.5 }}>
                    빗변 c는 무리수({`√${pythA * pythA + pythB * pythB}`})입니다.
                  </Alert>
                )}
              </Box>
            </Box>
          </Box>
        )}

        {/* 2. 이차방정식 근의 공식 */}
        {calcType === 'quadratic' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Typography variant="body2" color="text.secondary">
              이차방정식 ax² + bx + c = 0의 계수를 입력하면 판별식 D와 해를 실시간으로 유도합니다.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <TextField
                label="이차항 계수 a (≠ 0)"
                type="number"
                size="small"
                value={quadA}
                onChange={(e) => setQuadA(Number(e.target.value) || 1)}
                sx={{ width: 150 }}
              />
              <TextField
                label="일차항 계수 b"
                type="number"
                size="small"
                value={quadB}
                onChange={(e) => setQuadB(Number(e.target.value))}
                sx={{ width: 140 }}
              />
              <TextField
                label="상수항 c"
                type="number"
                size="small"
                value={quadC}
                onChange={(e) => setQuadC(Number(e.target.value))}
                sx={{ width: 140 }}
              />
            </Box>

            <Box
              sx={{
                p: 2.5,
                borderRadius: 2,
                bgcolor: (theme) =>
                  theme.palette.mode === 'dark' ? 'background.neutral' : 'grey.50',
                border: 1,
                borderColor: 'divider',
              }}
            >
              <KatexMath
                math={`${quadA}x^2 ${quadB >= 0 ? `+ ${quadB}` : `- ${Math.abs(quadB)}`}x ${quadC >= 0 ? `+ ${quadC}` : `- ${Math.abs(quadC)}`} = 0`}
              />
              <Box sx={{ my: 1.5 }}>
                <KatexMath
                  math={`D = b^2 - 4ac = (${quadB})^2 - 4(${quadA})(${quadC}) = ${quadD}`}
                />
              </Box>

              {quadD > 0 && (
                <Alert severity="success" sx={{ mt: 1 }}>
                  <strong>판별식 D &gt; 0:</strong> 서로 다른 두 실근
                  <Box sx={{ mt: 1 }}>
                    <KatexMath
                      math={`x_1 = ${((-quadB + Math.sqrt(quadD)) / (2 * quadA)).toFixed(3)}, \\quad x_2 = ${((-quadB - Math.sqrt(quadD)) / (2 * quadA)).toFixed(3)}`}
                    />
                  </Box>
                </Alert>
              )}

              {quadD === 0 && (
                <Alert severity="warning" sx={{ mt: 1 }}>
                  <strong>판별식 D = 0:</strong> 중근 (한 실근)
                  <Box sx={{ mt: 1 }}>
                    <KatexMath math={`x = ${(-quadB / (2 * quadA)).toFixed(3)}`} />
                  </Box>
                </Alert>
              )}

              {quadD < 0 && (
                <Alert severity="info" sx={{ mt: 1 }}>
                  <strong>판별식 D &lt; 0:</strong> 서로 다른 두 허근 (켤레복소수 해)
                  <Box sx={{ mt: 1 }}>
                    <KatexMath
                      math={`x = ${(-quadB / (2 * quadA)).toFixed(3)} \\pm ${(Math.sqrt(-quadD) / (2 * Math.abs(quadA))).toFixed(3)}i`}
                    />
                  </Box>
                </Alert>
              )}

              <Typography variant="caption" sx={{ display: 'block', mt: 1.5, color: 'text.secondary' }}>
                포물선의 꼭짓점: ({quadVertexX.toFixed(2)}, {quadVertexY.toFixed(2)}), 대칭축 x = {quadVertexX.toFixed(2)}
              </Typography>
            </Box>
          </Box>
        )}

        {/* 3. 등차·등비수열 */}
        {calcType === 'sequence' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
              <FormControl size="small" sx={{ width: 140 }}>
                <InputLabel>수열 종류</InputLabel>
                <Select
                  value={seqType}
                  label="수열 종류"
                  onChange={(e) => setSeqType(e.target.value as 'arithmetic' | 'geometric')}
                >
                  <MenuItem value="arithmetic">등차수열</MenuItem>
                  <MenuItem value="geometric">등비수열</MenuItem>
                </Select>
              </FormControl>

              <TextField
                label="첫째항 a₁"
                type="number"
                size="small"
                value={seqA1}
                onChange={(e) => setSeqA1(Number(e.target.value))}
                sx={{ width: 130 }}
              />
              <TextField
                label={seqType === 'arithmetic' ? '공차 d' : '공비 r'}
                type="number"
                size="small"
                value={seqDiff}
                onChange={(e) => setSeqDiff(Number(e.target.value))}
                sx={{ width: 130 }}
              />
              <TextField
                label="항의 수 n (1~30)"
                type="number"
                size="small"
                value={seqN}
                onChange={(e) => setSeqN(Math.min(30, Math.max(1, Number(e.target.value))))}
                sx={{ width: 140 }}
              />
            </Box>

            <Box
              sx={{
                p: 2.5,
                borderRadius: 2,
                bgcolor: (theme) =>
                  theme.palette.mode === 'dark' ? 'background.neutral' : 'grey.50',
                border: 1,
                borderColor: 'divider',
              }}
            >
              {seqType === 'arithmetic' ? (
                <>
                  <KatexMath
                    math={`a_n = a_1 + (n-1)d = ${seqA1} + (${seqN}-1)(${seqDiff}) = ${seqAn}`}
                  />
                  <Box sx={{ my: 1.5 }}>
                    <KatexMath
                      math={`S_n = \\frac{n(a_1 + a_n)}{2} = \\frac{${seqN}(${seqA1} + ${seqAn})}{2} = ${seqSn}`}
                    />
                  </Box>
                </>
              ) : (
                <>
                  <KatexMath
                    math={`a_n = a_1 r^{n-1} = ${seqA1} \\times (${seqDiff})^{${seqN}-1} = ${seqAn}`}
                  />
                  <Box sx={{ my: 1.5 }}>
                    <KatexMath
                      math={`S_n = \\frac{a_1(r^n - 1)}{r - 1} = \\frac{${seqA1}(${seqDiff}^{${seqN}} - 1)}{${seqDiff} - 1} = ${seqSn}`}
                    />
                  </Box>
                </>
              )}

              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
                처음 5개 항:{' '}
                {[0, 1, 2, 3, 4]
                  .map((i) =>
                    seqType === 'arithmetic' ? seqA1 + i * seqDiff : seqA1 * Math.pow(seqDiff, i)
                  )
                  .join(', ')}
                ...
              </Typography>
            </Box>
          </Box>
        )}

        {/* 4. 순열과 조합 */}
        {calcType === 'comb' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Typography variant="body2" color="text.secondary">
              서로 다른 n개 중에서 r개를 선택하는 순열(nPr)과 조합(nCr)의 값을 계산합니다. (n ≤ 15)
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <TextField
                label="전체 개수 n"
                type="number"
                size="small"
                value={permN}
                onChange={(e) => setPermN(Math.min(15, Math.max(0, Number(e.target.value))))}
                sx={{ width: 140 }}
              />
              <TextField
                label="선택 개수 r"
                type="number"
                size="small"
                value={permR}
                onChange={(e) => setPermR(Math.min(permN, Math.max(0, Number(e.target.value))))}
                sx={{ width: 140 }}
              />
            </Box>

            <Box
              sx={{
                p: 2.5,
                borderRadius: 2,
                bgcolor: (theme) =>
                  theme.palette.mode === 'dark' ? 'background.neutral' : 'grey.50',
                border: 1,
                borderColor: 'divider',
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 2,
              }}
            >
              <Box>
                <Typography variant="subtitle2" sx={{ color: 'primary.main', mb: 1 }}>
                  순열 (Permutation: 순서 O)
                </Typography>
                <KatexMath
                  math={`_{${permN}}P_{${permR}} = \\frac{${permN}!}{( ${permN} - ${permR} )!} = ${permValue.toLocaleString()}`}
                />
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ color: 'secondary.main', mb: 1 }}>
                  조합 (Combination: 순서 X)
                </Typography>
                <KatexMath
                  math={`_{${permN}}C_{${permR}} = \\binom{${permN}}{${permR}} = \\frac{${permN}!}{${permR}!(${permN}-${permR})!} = ${combValue.toLocaleString()}`}
                />
              </Box>
            </Box>
          </Box>
        )}

        {/* 5. 최대공약수 & 최소공배수 */}
        {calcType === 'gcd_lcm' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Typography variant="body2" color="text.secondary">
              두 양의 정수 A, B의 최대공약수(GCD)와 최소공배수(LCM)를 구하고 A × B = G × L 항등식을 확인합니다.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <TextField
                label="자연수 A"
                type="number"
                size="small"
                value={gcdA}
                onChange={(e) => setGcdA(Math.max(1, Number(e.target.value)))}
                sx={{ width: 150 }}
              />
              <TextField
                label="자연수 B"
                type="number"
                size="small"
                value={gcdB}
                onChange={(e) => setGcdB(Math.max(1, Number(e.target.value)))}
                sx={{ width: 150 }}
              />
            </Box>

            <Box
              sx={{
                p: 2.5,
                borderRadius: 2,
                bgcolor: (theme) =>
                  theme.palette.mode === 'dark' ? 'background.neutral' : 'grey.50',
                border: 1,
                borderColor: 'divider',
              }}
            >
              <KatexMath
                math={`\\gcd(${gcdA}, ${gcdB}) = ${calcGcdVal}, \\quad \\operatorname{lcm}(${gcdA}, ${gcdB}) = ${calcLcmVal}`}
              />
              <Box sx={{ my: 1.5 }}>
                <KatexMath
                  math={`A \\times B = ${gcdA} \\times ${gcdB} = ${gcdA * gcdB} \\quad = \\quad G \\times L = ${calcGcdVal} \\times ${calcLcmVal} = ${calcGcdVal * calcLcmVal}`}
                />
              </Box>
              <Typography variant="body2" color="text.secondary">
                {calcGcdVal === 1 ? '두 수는 서로소(Coprime)입니다.' : `두 수의 최대공약수는 ${calcGcdVal}입니다.`}
              </Typography>
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
