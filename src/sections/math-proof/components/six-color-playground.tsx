import { useState } from 'react';

import Box from '@mui/material/Box';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { SixColorTiles } from './six-color-tiles';
import { SixColorPoints } from './six-color-points';

export interface SixColorPlaygroundProps {
  isActive: boolean;
}

export function SixColorPlayground({ isActive }: SixColorPlaygroundProps) {
  const [mode, setMode] = useState<'tiles' | 'points'>('tiles');

  return (
    <>
      <Box sx={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center' }}>
        <ToggleButtonGroup
          aria-label="6색 실험 모형"
          exclusive
          size="small"
          value={mode}
          onChange={(_, value) => {
            if (value) setMode(value);
          }}
        >
          <ToggleButton value="tiles">반복 타일 (완전 탐색)</ToggleButton>
          <ToggleButton value="points">점 그래프 (점 추가 시뮬레이션)</ToggleButton>
        </ToggleButtonGroup>
      </Box>
      <Box sx={{ display: mode === 'tiles' ? 'contents' : 'none' }}>
        <SixColorTiles isActive={isActive && mode === 'tiles'} />
      </Box>
      <Box sx={{ display: mode === 'points' ? 'contents' : 'none' }}>
        <SixColorPoints isActive={isActive && mode === 'points'} />
      </Box>
    </>
  );
}
