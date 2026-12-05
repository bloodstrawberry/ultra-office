import type { FormEvent } from 'react';
import type { MathProblemId } from '../data/problem-lab';
import type { MathProblem } from '../data/problem-lab-additions';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { MATH_PROBLEMS } from '../data/problem-lab';
import { ProblemLabResults } from './problem-lab-results';
import { MAX_CASES, runExperiment } from '../utils/problem-lab-experiments';

type Mode = 'single' | 'range';

const format = new Intl.NumberFormat('ko-KR');
const numericInput = { htmlInput: { inputMode: 'numeric' as const } };

export function ProblemLabExperiment({
  problemId,
  embedded = false,
  standalone = false,
}: {
  problemId: MathProblemId;
  embedded?: boolean;
  standalone?: boolean;
}) {
  const problem: MathProblem = MATH_PROBLEMS[problemId];
  const parity = problem.min % 2 === 0 ? '짝수' : '홀수';
  const [mode, setMode] = useState<Mode>('single');
  const [value, setValue] = useState(String(problem.examples[0]));
  const [from, setFrom] = useState(String(problem.range[0]));
  const [to, setTo] = useState(String(problem.range[1]));
  const [error, setError] = useState('');
  const [results, setResults] = useState(() => runExperiment(problemId, problem.examples[0]));

  function runSingle(next: number) {
    setMode('single');
    setValue(String(next));
    setError('');
    setResults(runExperiment(problemId, next));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const startInput = (mode === 'single' ? value : from).trim();
    const endInput = (mode === 'single' ? value : to).trim();
    const start = Number(startInput);
    const end = Number(endInput);

    if (
      !/^\d+$/.test(startInput) ||
      !/^\d+$/.test(endInput) ||
      start < problem.min ||
      end < problem.min ||
      start > problem.max ||
      end > problem.max
    ) {
      setError(
        `${format.format(problem.min)}부터 ${format.format(problem.max)}까지의 정수를 입력하세요.`
      );
      return;
    }
    if (
      (start - problem.min) % problem.stride !== 0 ||
      (end - problem.min) % problem.stride !== 0
    ) {
      setError(`${format.format(problem.min)} 이상의 ${parity}를 입력하세요.`);
      return;
    }
    if (start > end) {
      setError('범위의 끝 값은 시작 값 이상이어야 합니다.');
      return;
    }
    if ((end - start) / problem.stride >= MAX_CASES) {
      setError(`한 번에 ${format.format(MAX_CASES)}개까지 검사할 수 있습니다.`);
      return;
    }

    setError('');
    setResults(runExperiment(problemId, start, end));
  }

  return (
    <Box
      component="section"
      id={`problem-panel-${problemId}`}
      aria-labelledby={`problem-title-${problemId}`}
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(250px, 1fr) minmax(0, 1.65fr)' },
        alignItems: 'start',
        gap: 2.5,
      }}
    >
      <Card variant="outlined" sx={{ p: { xs: 2, sm: 2.5 }, minWidth: 0 }}>
        <Stack spacing={2.5}>
          <Stack spacing={1}>
            <Typography
              id={`problem-title-${problemId}`}
              component={standalone ? 'h1' : embedded ? 'h3' : 'h2'}
              variant={standalone ? 'h4' : 'h5'}
              sx={{ wordBreak: 'keep-all' }}
            >
              {embedded ? '입력값과 검사 범위' : problem.title}
            </Typography>
            {!embedded && (
              <>
                <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'keep-all' }}>
                  {problem.question}
                </Typography>
                <Typography
                  sx={{
                    bgcolor: 'action.hover',
                    px: 1.5,
                    py: 1,
                    borderRadius: 1.5,
                    fontFamily: 'monospace',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {problem.rule}
                </Typography>
              </>
            )}
          </Stack>

          <Divider />

          <Stack component="form" onSubmit={handleSubmit} spacing={1.5}>
            <ToggleButtonGroup
              value={mode}
              exclusive
              fullWidth
              size="small"
              aria-label="실험 방식"
              onChange={(_, next: Mode | null) => {
                if (next) {
                  setMode(next);
                  setError('');
                  setResults([]);
                }
              }}
            >
              <ToggleButton value="single">숫자 하나</ToggleButton>
              <ToggleButton value="range">범위 검사</ToggleButton>
            </ToggleButtonGroup>

            {mode === 'single' ? (
              <TextField
                size="small"
                label={problem.inputLabel}
                value={value}
                slotProps={numericInput}
                onChange={(event) => setValue(event.target.value)}
              />
            ) : (
              <Stack direction="row" spacing={1}>
                <TextField
                  size="small"
                  label="범위 시작"
                  value={from}
                  fullWidth
                  slotProps={numericInput}
                  onChange={(event) => setFrom(event.target.value)}
                />
                <TextField
                  size="small"
                  label="범위 끝"
                  value={to}
                  fullWidth
                  slotProps={numericInput}
                  onChange={(event) => setTo(event.target.value)}
                />
              </Stack>
            )}

            <Typography variant="caption" color="text.secondary">
              {format.format(problem.min)}~{format.format(problem.max)}
              {problem.stride === 2 ? ` 사이의 ${parity}` : ' 사이의 정수'}
              {mode === 'range' && ` · 최대 ${MAX_CASES}개`}
            </Typography>

            {error && <Alert severity="error">{error}</Alert>}

            <Button type="submit" variant="contained" size="large">
              {mode === 'single' ? '실험하기' : '검사하기'}
            </Button>

            {mode === 'single' && (
              <Stack direction="row" flexWrap="wrap" gap={0.75} alignItems="center">
                <Typography variant="caption" color="text.secondary" sx={{ mr: 0.5 }}>
                  예시
                </Typography>
                {problem.examples.map((example) => (
                  <Button
                    key={example}
                    size="small"
                    variant="outlined"
                    onClick={() => runSingle(example)}
                  >
                    {format.format(example)}
                  </Button>
                ))}
              </Stack>
            )}
          </Stack>

          {(!embedded || problem.experimentNote) && (
            <Stack spacing={0.75}>
              {problem.experimentNote && (
                <Typography variant="body2" color="text.secondary">
                  {problem.experimentNote}
                </Typography>
              )}
              {!embedded && (
                <>
                  <Typography color="text.secondary" variant="body2">
                    실험 결과는 입력한 값과 화면에 표시된 탐색 범위에 해당합니다.
                  </Typography>
                  <Link
                    href={problem.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="body2"
                    sx={{ alignSelf: 'start' }}
                  >
                    문제 해설 ↗
                  </Link>
                </>
              )}
            </Stack>
          )}
        </Stack>
      </Card>

      <ProblemLabResults results={results} range={mode === 'range'} onSelectCase={runSingle} />
    </Box>
  );
}
