import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import type { Hex } from '../geometry';

import { SOURCE, hexCenter, sevenColor, HEX_RADIUS } from '../geometry';
import { HexBoard } from './hex-board';
import { PaperLink, ProofFigure } from './proof-graphics';

const origin: Hex = [0, 0];
const nearest: Hex = [1, 2];

export function SevenColorExample() {
  const [mode, setMode] = useState<'inside' | 'between'>('between');
  const inside = mode === 'inside';

  return (
    <>
      <ProofFigure
        label="7색 정육각형 타일링"
        caption={
          inside
            ? '한 타일에서 가장 먼 두 꼭짓점입니다.'
            : '가장 가까운 같은 색 타일 두 개의 중심을 이었습니다.'
        }
      >
        <HexBoard
          min={-3}
          max={4}
          getColor={sevenColor}
          marked={inside ? [origin] : [origin, nearest]}
          segment={
            inside
              ? [
                  [0, -HEX_RADIUS],
                  [0, HEX_RADIUS],
                ]
              : [hexCenter(origin), hexCenter(nearest)]
          }
          reference
        />
      </ProofFigure>

      <Stack spacing={2}>
        <Typography component="h2" variant="h5">
          정육각형으로 평면 전체를 덮습니다
        </Typography>
        <Typography color="text.secondary">
          중심에서 꼭짓점까지의 거리가 0.4인 정육각형을 씁니다. 타일의 격자 좌표를 (q, r)이라 하면 q
          + 3r을 7로 나눈 나머지로 색을 정합니다.
        </Typography>
        <Box>
          <ToggleButtonGroup
            value={mode}
            exclusive
            size="small"
            aria-label="거리 비교"
            onChange={(_, value) => {
              if (value) setMode(value);
            }}
          >
            <ToggleButton value="inside">같은 타일</ToggleButton>
            <ToggleButton value="between">다른 같은 색 타일</ToggleButton>
          </ToggleButtonGroup>
        </Box>
        <Box role="status" sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
          <Typography fontWeight={800}>
            {inside
              ? '최대 거리 2 × 0.4 = 0.8 < 1'
              : '최소 거리의 하한 (√21 − 2) × 0.4 ≈ 1.033 > 1'}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            {inside
              ? '같은 타일에 있는 두 점은 지름보다 멀어질 수 없습니다.'
              : '같은 색의 중심은 간격이 √21 × 0.4인 삼각 격자를 이룹니다. 각 점은 중심에서 최대 0.4만큼 가까워질 수 있습니다.'}
          </Typography>
        </Box>
        <Typography color="text.secondary">
          같은 색의 두 점은 한 타일 안에서 1보다 가깝고, 서로 다른 타일에서는 1보다 멉니다. 경계점은
          맞닿은 타일 중 어느 쪽에 넣어도 이 거리 조건이 성립합니다.
        </Typography>
        <Box>
          <PaperLink href={SOURCE.five}>2026년 논문의 7색 구성</PaperLink>
        </Box>
      </Stack>
    </>
  );
}
