import type { ExperimentCase } from '../utils/problem-lab-experiments';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Slider from '@mui/material/Slider';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';
import { LineChart } from '@mui/x-charts/LineChart';
import TableContainer from '@mui/material/TableContainer';

import { ProblemLabGraph } from './problem-lab-graph';
import { COLLATZ_STEP_LIMIT } from '../utils/problem-lab-experiments';

const format = new Intl.NumberFormat('ko-KR');
const PREVIEW_LIMIT = 48;

export function ProblemLabResults({
  results,
  range,
  onSelectCase,
}: {
  results: ExperimentCase[];
  range: boolean;
  onSelectCase: (value: number) => void;
}) {
  return (
    <Card variant="outlined" sx={{ p: { xs: 2, sm: 2.5 }, minWidth: 0 }}>
      {results.length === 0 ? (
        <Typography color="text.secondary" variant="body2" role="status">
          {range
            ? '검사할 범위를 입력하고 검사하기를 누르세요.'
            : '숫자를 입력하고 실험하기를 누르세요.'}
        </Typography>
      ) : range ? (
        <RangeResults results={results} onSelectCase={onSelectCase} />
      ) : (
        <SingleResult key={results[0].value} result={results[0]} />
      )}
    </Card>
  );
}

function RangeResults({
  results,
  onSelectCase,
}: {
  results: ExperimentCase[];
  onSelectCase: (value: number) => void;
}) {
  const start = results[0].value;
  const end = results[results.length - 1].value;
  const matchedCount = results.filter((result) => result.matched).length;
  const severity =
    results[0].kind === 'observation'
      ? 'info'
      : matchedCount === results.length
        ? 'success'
        : 'warning';

  return (
    <Stack spacing={1.5}>
      <Typography variant="h6" component="h3">
        범위 검사 결과
      </Typography>
      <Alert severity={severity} role="status">
        {format.format(start)}~{format.format(end)} · {format.format(results.length)}개 검사 ·{' '}
        {format.format(matchedCount)}개 조건 충족
      </Alert>
      <Typography variant="body2" color="text.secondary">
        숫자를 선택하면 해당 사례를 자세히 볼 수 있습니다.
      </Typography>
      <TableContainer sx={{ maxHeight: 350, border: 1, borderColor: 'divider', borderRadius: 1.5 }}>
        <Table stickyHeader size="small" aria-label="범위 검사 결과">
          <TableHead>
            <TableRow>
              <TableCell>n</TableCell>
              <TableCell>결과</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {results.map((result) => (
              <TableRow key={result.value} hover>
                <TableCell component="th" scope="row" sx={{ width: '1%', whiteSpace: 'nowrap' }}>
                  <Button
                    size="small"
                    onClick={() => onSelectCase(result.value)}
                    aria-label={`${format.format(result.value)} 자세히 보기`}
                  >
                    {format.format(result.value)}
                  </Button>
                </TableCell>
                <TableCell sx={{ overflowWrap: 'anywhere', fontVariantNumeric: 'tabular-nums' }}>
                  {describeResult(result)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}

function describeResult(result: ExperimentCase): string {
  if (result.kind === 'observation') return result.summary;

  if (!result.matched) {
    return result.kind === 'collatz'
      ? `${format.format(COLLATZ_STEP_LIMIT)}단계까지 1 미도달`
      : '조건을 만족하는 수 없음';
  }

  switch (result.kind) {
    case 'collatz':
      return `${format.format(result.sequence.length - 1)}단계에서 1 도달 · 최댓값 ${format.format(result.peak)}`;
    case 'goldbach':
      return `${format.format(result.value)} = ${result.pairs[0].map((n) => format.format(n)).join(' + ')}`;
    case 'erdosStraus':
      return `4/${result.value} = ${result.denominators?.map((n) => `1/${n}`).join(' + ')}`;
    case 'primeInterval':
      return `${format.format(result.lower)} < ${format.format(result.primes[0])} < ${format.format(result.upper)}`;
    case 'fourSquares':
      return `${format.format(result.value)} = ${result.roots?.map((n) => `${format.format(n)}²`).join(' + ')}`;
    default:
      return '';
  }
}

function SingleResult({ result }: { result: ExperimentCase }) {
  return (
    <Stack spacing={2}>
      <Typography variant="h6" component="h3">
        실험 결과 · n = {format.format(result.value)}
      </Typography>
      {result.kind === 'collatz' ? (
        <CollatzResult result={result} />
      ) : result.kind === 'observation' ? (
        <>
          <Alert
            severity={result.matched ? 'success' : 'info'}
            role="status"
            sx={{ overflowWrap: 'anywhere' }}
          >
            {result.summary}
          </Alert>
          {result.details.length > 0 && (
            <Box component="ul" sx={{ m: 0, pl: 2.5, overflowWrap: 'anywhere' }}>
              {result.details.map((detail, index) => (
                <Typography
                  component="li"
                  key={`${index}-${detail}`}
                  variant="body2"
                  sx={{ mb: 0.5 }}
                >
                  {detail}
                </Typography>
              ))}
            </Box>
          )}
          {result.graph && <ProblemLabGraph graph={result.graph} />}
        </>
      ) : result.matched ? (
        <>
          <Alert severity="success" role="status">
            {result.kind === 'primeInterval'
              ? `${format.format(result.lower)} < p < ${format.format(result.upper)} · 소수 ${format.format(result.primes.length)}개`
              : describeResult(result)}
          </Alert>
          {result.kind === 'goldbach' && (
            <PreviewList
              label={`소수 쌍 ${format.format(result.pairs.length)}개`}
              items={result.pairs.map(([p, q]) => `${format.format(p)} + ${format.format(q)}`)}
            />
          )}
          {result.kind === 'primeInterval' && (
            <PreviewList
              label="구간 안의 소수"
              items={result.primes.map((p) => format.format(p))}
            />
          )}
        </>
      ) : (
        <Alert severity="warning" role="status">
          조건을 만족하는 수를 찾지 못했습니다.
        </Alert>
      )}
    </Stack>
  );
}

function PreviewList({ label, items }: { label: string; items: string[] }) {
  return (
    <Stack spacing={1}>
      <Typography variant="subtitle2">
        {label}
        {items.length > PREVIEW_LIMIT && ` · 처음 ${PREVIEW_LIMIT}개 표시`}
      </Typography>
      <Box
        component="ul"
        sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, listStyle: 'none', p: 0, m: 0 }}
      >
        {items.slice(0, PREVIEW_LIMIT).map((item) => (
          <Box component="li" key={item}>
            <Chip label={item} size="small" variant="outlined" />
          </Box>
        ))}
      </Box>
    </Stack>
  );
}

function CollatzResult({ result }: { result: Extract<ExperimentCase, { kind: 'collatz' }> }) {
  const [step, setStep] = useState(0);
  const { sequence, matched } = result;
  const lastStep = sequence.length - 1;
  const current = sequence[step];
  const next = sequence[step + 1];

  return (
    <Stack spacing={1.5}>
      <Alert severity={matched ? 'success' : 'warning'} role="status">
        {describeResult(result)}
      </Alert>
      <Box sx={{ minWidth: 0 }}>
        <LineChart
          title="콜라츠 수열"
          desc="가로축은 단계이며 세로축은 해당 단계의 수열 값입니다. 아래 슬라이더로 각 값을 확인할 수 있습니다."
          height={230}
          xAxis={[
            {
              data: sequence.map((_, index) => index),
              label: '단계',
              min: 0,
              max: Math.max(1, lastStep),
              tickMinStep: 1,
            },
          ]}
          yAxis={[{ label: '수열 값', width: 75, min: 0 }]}
          series={[
            {
              data: sequence.map((term) => Number(term)),
              label: '수열 값',
              curve: 'linear',
              showMark: ({ index }) => index === step,
            },
          ]}
          margin={{ left: 0, right: 16 }}
          grid={{ horizontal: true }}
          hideLegend
          skipAnimation
        />
      </Box>
      <Box
        sx={{
          border: 1,
          borderColor: 'divider',
          borderRadius: 1.5,
          p: 1.5,
          overflowWrap: 'anywhere',
        }}
      >
        <Typography variant="subtitle2">
          {step}단계 / {lastStep}단계
        </Typography>
        {lastStep > 0 && (
          <Slider
            size="small"
            value={step}
            min={0}
            max={lastStep}
            aria-label="콜라츠 수열 단계"
            getAriaValueText={(index) => `${index}단계`}
            onChange={(_, index) => setStep(index as number)}
            sx={{ mt: 0.5 }}
          />
        )}
        <Typography variant="body2" sx={{ fontVariantNumeric: 'tabular-nums' }}>
          {next !== undefined
            ? `${format.format(current)} ${current % 2n === 0n ? '÷ 2' : '× 3 + 1'} = ${format.format(next)}`
            : `마지막 값 ${format.format(current)}`}
        </Typography>
      </Box>
    </Stack>
  );
}
