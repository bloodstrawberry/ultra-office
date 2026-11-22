import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';

import type { Edge, Point } from '../geometry';

import { SOURCE, COLORS, conflictEdges } from '../geometry';
import data from '../data/heule-529.json';
import {
  edgePath,
  PaperLink,
  ProofFigure,
  graphBounds,
  ColorPalette,
  conflictColor,
} from './proof-graphics';

const points = data.points.map(([x, y]): Point => [x, y]);
const edges = data.edges.map(([a, b]): Edge => [a, b]);
const allEdgesPath = edgePath(points, edges);
const bounds = graphBounds(points, 0.14);

export function FourColorExample() {
  const [mergeInto, setMergeInto] = useState(0);
  const [compare, setCompare] = useState(false);
  const colors = compare
    ? data.colors
    : data.colors.map((color) => (color === 4 ? mergeInto : color));
  const conflicts = conflictEdges(edges, colors);

  return (
    <>
      <ProofFigure label="Heule 529 그래프" caption="Heule 529 · 점 529개 · 단위거리 변 2,670개">
        <Box
          component="svg"
          role="img"
          aria-label={`Heule 529 그래프, 같은 색끼리 연결된 변 ${conflicts.length}개`}
          viewBox={bounds}
          sx={{
            display: 'block',
            width: '100%',
            height: { xs: 'var(--hn-plot-height, 300px)', md: 'var(--hn-plot-height, 395px)' },
            color: 'text.secondary',
          }}
        >
          <path
            d={allEdgesPath}
            fill="none"
            stroke="currentColor"
            opacity={0.16}
            vectorEffect="non-scaling-stroke"
            strokeWidth={0.6}
          />
          <path
            d={edgePath(points, conflicts)}
            fill="none"
            stroke={conflictColor}
            vectorEffect="non-scaling-stroke"
            strokeWidth={2.1}
          />
          {points.map(([x, y], index) => (
            <circle key={index} cx={x} cy={-y} r={0.017} fill={COLORS[colors[index]]} />
          ))}
        </Box>
      </ProofFigure>

      <Stack spacing={2}>
        <Typography component="h2" variant="h5">
          Heule의 529점 반례
        </Typography>
        <Typography color="text.secondary">
          2018년 오브리 드 그레이는 4색이 불가능한 단위거리 그래프를 발견했습니다. 이 그림은 마레인
          Heule가 더 작게 만든 실제 반례입니다. 그래프의 단위거리 변을 모두 만족하는 4색 배치가
          없다는 사실은 SAT 증명으로 확인됐습니다.
        </Typography>
        <FormControlLabel
          control={<Switch checked={compare} onChange={(_, value) => setCompare(value)} />}
          label="원래 5색 배치 보기"
        />
        {!compare && (
          <Stack spacing={1.25}>
            <Typography>5번 색을 어느 색에 합칠까요?</Typography>
            <ColorPalette count={4} selected={mergeInto} onSelect={setMergeInto} />
          </Stack>
        )}
        <Typography
          role="status"
          color={conflicts.length ? 'error.main' : 'success.main'}
          fontWeight={700}
        >
          {compare ? '5색 배치' : `4색 배치 · 5번을 ${mergeInto + 1}번에 합침`} · 충돌{' '}
          {conflicts.length}개
        </Typography>
        <Typography variant="body2" color="text.secondary">
          합치기 실험은 이 배치에서 생기는 충돌을 보여 줍니다. 모든 4색 배치의 불가능성은 SAT 증명이
          다룹니다.
        </Typography>
        <Stack direction="row" gap={1.5} flexWrap="wrap" useFlexGap>
          <PaperLink href={SOURCE.deGrey}>de Grey 논문</PaperLink>
          <PaperLink href={SOURCE.heule}>Heule 논문</PaperLink>
          <PaperLink href={SOURCE.heuleData}>좌표·간선·SAT 증명 파일</PaperLink>
        </Stack>
      </Stack>
    </>
  );
}
