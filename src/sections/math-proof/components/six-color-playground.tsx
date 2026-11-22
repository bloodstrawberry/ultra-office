import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { SixColorTiles } from './six-color-tiles';
import { SixColorPoints } from './six-color-points';

export function SixColorPlayground() {
  const [mode, setMode] = useState<'tiles' | 'points'>('tiles');

  return (
    <>
      <Stack sx={{ gridColumn: '1 / -1', alignItems: 'flex-start' }}>
        <ToggleButtonGroup
          aria-label="6색 실험 모형"
          exclusive
          size="small"
          value={mode}
          onChange={(_, value) => {
            if (value) setMode(value);
          }}
        >
          <ToggleButton value="tiles">반복 타일</ToggleButton>
          <ToggleButton value="points">자유 점 배치</ToggleButton>
        </ToggleButtonGroup>
      </Stack>
      <Box sx={{ display: mode === 'tiles' ? 'contents' : 'none' }}>
        <SixColorTiles />
      </Box>
      <Box sx={{ display: mode === 'points' ? 'contents' : 'none' }}>
        <SixColorPoints />
      </Box>
    </>
  );
}
