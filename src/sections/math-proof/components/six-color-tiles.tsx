import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import type { Hex } from '../geometry';

import {
  hexPatch,
  sevenColor,
  periodIndex,
  unitWitness,
  UNCOLORED,
  periodicConflicts,
} from '../geometry';
import { HexBoard } from './hex-board';
import { ProofFigure, ColorPalette } from './proof-graphics';

const periods = [4, 5, 6, 7, 8, 9];
const mergedPattern = (size: number) => hexPatch(0, size - 1).map((cell) => sevenColor(cell) % 6);

export function SixColorTiles() {
  const [size, setSize] = useState(7);
  const [paint, setPaint] = useState(0);
  const [colors, setColors] = useState(() => mergedPattern(7));
  const [index, setIndex] = useState(0);
  const conflicts = periodicConflicts(size, colors);
  const empty = colors.filter((color) => color === UNCOLORED).length;
  const current = conflicts[index];

  const getColor = (cell: Hex) => colors[periodIndex(cell, size)];
  const load = (nextColors: number[]) => {
    setColors(nextColors);
    setIndex(0);
  };
  const paintCell = (cell: Hex) => {
    const position = periodIndex(cell, size);
    load(colors.map((color, i) => (i === position ? paint : color)));
  };

  return (
    <>
      <Box sx={{ gridColumn: '1 / -1' }}>
        <ColorPalette count={6} selected={paint} onSelect={setPaint} allowErase />
      </Box>
      <ProofFigure
        label="반복되는 타일의 6색 색칠 실험"
        caption="진한 칸을 칠하면 흐린 반복 타일에도 적용됩니다. 빨간 선은 같은 색의 두 점을 잇는 길이 1의 선분입니다."
      >
        <HexBoard
          min={-2}
          max={size + 1}
          editableSize={size}
          getColor={getColor}
          onPaint={paintCell}
          marked={current ? [current.from, current.to] : undefined}
          segment={current ? unitWitness(current.from, current.to) : undefined}
        />
      </ProofFigure>

      <Stack spacing={2}>
        <Typography component="h2" variant="h5">
          반복되는 6색 타일 배치
        </Typography>
        <Typography color="text.secondary">
          색을 골라 정육각형을 칠해 보세요. 편집한 블록을 두 격자 방향으로 반복하고, 블록 경계
          너머까지 검사합니다.
        </Typography>
        <Stack direction="row" gap={1} flexWrap="wrap" useFlexGap alignItems="center">
          <TextField
            select
            id="hn-period-size"
            size="small"
            label="반복 크기"
            value={size}
            slotProps={{ select: { native: true } }}
            onChange={(event) => {
              const next = Number(event.target.value);
              setSize(next);
              load(mergedPattern(next));
            }}
            sx={{ minWidth: 106 }}
          >
            {periods.map((period) => (
              <option key={period} value={period}>
                {period} × {period}
              </option>
            ))}
          </TextField>
          <Button color="inherit" variant="outlined" onClick={() => load(mergedPattern(size))}>
            7색에서 합치기
          </Button>
          <Button color="inherit" onClick={() => load(colors.map(() => UNCOLORED))}>
            전체 지우기
          </Button>
        </Stack>
        <Alert severity={conflicts.length ? 'error' : empty ? 'info' : 'success'} role="status">
          주기당 충돌 타일 쌍 {conflicts.length}개 · 빈 칸 {empty}개
          {current && (
            <Typography variant="body2">
              {index + 1}/{conflicts.length} · {current.color + 1}번 색 · 두 점 사이 거리 1
            </Typography>
          )}
        </Alert>
        {current && (
          <Stack direction="row" gap={1}>
            <Button
              color="inherit"
              variant="outlined"
              disabled={index === 0}
              onClick={() => setIndex(index - 1)}
            >
              이전 충돌
            </Button>
            <Button
              color="inherit"
              variant="outlined"
              disabled={index === conflicts.length - 1}
              onClick={() => setIndex(index + 1)}
            >
              다음 충돌
            </Button>
          </Stack>
        )}
        <Box sx={{ p: 1.5, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
          <Typography variant="body2" color="text.secondary">
            이 크기의 정육각형에서는 한 타일과 바로 둘러싼 여섯 타일 중 어느 두 타일을 골라도 거리
            1인 점 쌍이 있습니다. 따라서 이 타일 모형은 7색을 요구합니다. 평면에서 다른 형태로 6색을
            쓸 수 있는지는 여전히 열린 문제입니다.
          </Typography>
        </Box>
      </Stack>
    </>
  );
}
