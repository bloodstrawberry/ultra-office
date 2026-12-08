'use client';

import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';

import { KatexMath } from 'src/components/katex/katex-math';

import { PI_FORMULAS, ACTUAL_PI_STR } from '../utils/pi-calculate';

const FORMULAS = PI_FORMULAS.filter((formula) => !formula.isStaticApproximation);
const MAX_TERMS = 100;

export function PiConvergenceView() {
  const [terms, setTerms] = useState(1);
  const results = useMemo(
    () =>
      FORMULAS.map((formula) => ({
        formula,
        result: formula.calculateStep(formula.startN + terms - 1),
      })),
    [terms]
  );

  return (
    <DashboardContent sx={{ flex: '1 1 0', minHeight: 0, overflowY: 'auto', pb: 5 }}>
      <Stack spacing={3} sx={{ maxWidth: 1400, mx: 'auto' }}>
        <Box
          component="header"
          sx={{ p: { xs: 3, md: 4 }, borderRadius: 3, color: 'white', bgcolor: '#172554' }}
        >
          <Typography variant="overline" sx={{ color: '#99f6e4' }}>
            MATHEMATICS · π
          </Typography>
          <Typography component="h1" variant="h3" sx={{ fontSize: 'clamp(1.7rem, 4vw, 2.7rem)' }}>
            원주율 수렴 속도 비교
          </Typography>
          <Typography sx={{ mt: 1, color: '#dbeafe' }}>
            같은 단계에서 월리스의 곱부터 추드노프스키 알고리즘까지 한눈에 비교해 보세요.
          </Typography>
        </Box>

        <Card sx={{ p: { xs: 2.5, md: 3 } }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="h6" id="terms-label">
                계산 단계: {terms}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                각 공식의 첫 단계부터 같은 횟수만큼 계산해요. 공식마다 시작 인덱스와 한 단계의
                연산량은 달라요.
              </Typography>
              <Slider
                aria-labelledby="terms-label"
                min={1}
                max={MAX_TERMS}
                value={terms}
                onChange={(_, value) => setTerms(value as number)}
                valueLabelDisplay="auto"
                sx={{ mt: 2 }}
              />
            </Box>
            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                disabled={terms <= 1}
                onClick={() => setTerms((n) => n - 1)}
              >
                − 1
              </Button>
              <Button
                variant="contained"
                disabled={terms >= MAX_TERMS}
                onClick={() => setTerms((n) => n + 1)}
              >
                + 1
              </Button>
            </Stack>
          </Stack>
          <Typography variant="body2" color="text.secondary">
            기준 π:{' '}
            <Box component="span" sx={{ fontFamily: 'monospace', overflowWrap: 'anywhere' }}>
              {ACTUAL_PI_STR.slice(0, 62)}…
            </Box>
          </Typography>
          <Typography variant="caption" color="text.secondary">
            일치 자릿수는 소수점 아래에서 처음부터 연속으로 같은 숫자를 세요. 빠른 공식은 최대
            1,000자리까지 비교하며, 계산 정밀도에 도달한 결과는 하한으로 표시해요.
          </Typography>
        </Card>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
            gap: 2,
          }}
        >
          {results.map(({ formula, result }) => {
            const [integer, decimals = ''] = result.valueString.split('.');
            const matched = Math.min(result.matchingDigits, decimals.length);
            return (
              <Card key={formula.id} sx={{ p: 2.5, minWidth: 0 }}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  spacing={1}
                >
                  <Typography variant="h6">{formula.name}</Typography>
                  <Chip
                    color="primary"
                    variant="soft"
                    label={`${result.isMaxPrecision ? '≥ ' : ''}${result.matchingDigits}자리 일치`}
                  />
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  n = {result.n} · {formula.convergenceBadge}
                </Typography>
                <KatexMath math={formula.formulaLatex} sx={{ my: 1 }} />
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 1.5,
                    bgcolor: 'action.hover',
                    fontFamily: 'monospace',
                    overflowWrap: 'anywhere',
                    lineHeight: 1.8,
                  }}
                >
                  {integer}.
                  <Box component="span" sx={{ color: 'success.main', fontWeight: 700 }}>
                    {decimals.slice(0, Math.min(matched, 60))}
                  </Box>
                  <Box component="span" sx={{ color: 'error.main' }}>
                    {decimals.slice(Math.min(matched, 60), 60)}
                  </Box>
                  {decimals.length > 60 ? '…' : ''}
                </Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: 'block', mt: 1 }}
                >
                  초록색은 기준값과 앞에서부터 일치하는 자리예요. 결과는 앞 60자리만 표시해요.
                </Typography>
              </Card>
            );
          })}
        </Box>
      </Stack>
    </DashboardContent>
  );
}
