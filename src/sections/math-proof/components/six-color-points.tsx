import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';

import type { Point } from '../geometry';

import { MOSER, SOURCE, unitEdges, UNCOLORED, conflictEdges } from '../geometry';
import { GraphSvg, PaperLink, ProofFigure, ColorPalette, graphBounds } from './proof-graphics';

export function SixColorPoints() {
  const [points, setPoints] = useState<Point[]>(MOSER);
  const [colors, setColors] = useState<number[]>([0, 1, 2, 3, 4, 5, 1]);
  const [selected, setSelected] = useState(0);
  const [paint, setPaint] = useState(0);
  const [angle, setAngle] = useState(0);
  const edges = unitEdges(points);
  const conflicts = conflictEdges(edges, colors);
  const painted = colors.filter((color) => color !== UNCOLORED).length;
  const labels = points.map((_, index) => String.fromCharCode(65 + index));
  const [x, y] = points[selected];
  const theta = (angle * Math.PI) / 180;
  const candidate: Point = [x + Math.cos(theta), y + Math.sin(theta)];
  const duplicate = points.some(
    ([otherX, otherY]) => Math.hypot(otherX - candidate[0], otherY - candidate[1]) < 1e-8
  );
  const bounds = graphBounds([...points, [x - 1, y - 1], [x + 1, y + 1]], 0.24);

  const addPoint = () => {
    setPoints([...points, candidate]);
    setColors([...colors, UNCOLORED]);
    setSelected(points.length);
  };

  return (
    <>
      <ProofFigure
        label="단위거리 점 그래프 실험"
        caption="점을 눌러 기준점을 고르세요. 점선 원 위의 빈 원은 새 점의 위치를 보여 줍니다."
      >
        <GraphSvg
          points={points}
          edges={edges}
          labels={labels}
          colors={colors}
          conflicts={conflicts}
          selected={selected}
          onPoint={setSelected}
          bounds={bounds}
          radius={0.09}
        >
          <circle
            cx={x}
            cy={-y}
            r={1}
            fill="none"
            stroke="currentColor"
            opacity={0.28}
            strokeDasharray="3 5"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx={candidate[0]}
            cy={-candidate[1]}
            r={0.09}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
          />
        </GraphSvg>
      </ProofFigure>
      <Stack spacing={2}>
        <Typography component="h2" variant="h5">
          직접 만든 단위거리 그래프
        </Typography>
        <Typography color="text.secondary">
          기준점에서 거리 1인 새 점을 배치하고, 점들의 색을 바꿔 보세요. 그림에는 검사하는 모든
          단위거리 변이 표시됩니다.
        </Typography>
        <ColorPalette count={6} selected={paint} onSelect={setPaint} allowErase />
        <Stack direction="row" gap={1} flexWrap="wrap" useFlexGap>
          <Button
            variant="outlined"
            color="inherit"
            onClick={() => setColors(colors.map((color, i) => (i === selected ? paint : color)))}
          >
            {labels[selected]} 점에 {paint === UNCOLORED ? '지우개 적용' : `${paint + 1}번 색 적용`}
          </Button>
          <Button
            color="inherit"
            onClick={() => {
              setPoints([[0, 0]]);
              setColors([UNCOLORED]);
              setSelected(0);
            }}
          >
            점 하나부터 시작
          </Button>
        </Stack>
        <Box sx={{ px: 1 }}>
          <Typography id="hn-point-angle">새 점의 각도 {angle}°</Typography>
          <Slider
            value={angle}
            min={0}
            max={359}
            step={1}
            aria-labelledby="hn-point-angle"
            onChange={(_, value) => setAngle(value as number)}
          />
        </Box>
        <Box>
          <Button
            variant="outlined"
            color="inherit"
            disabled={duplicate || points.length >= 26}
            onClick={addPoint}
          >
            단위거리 점 추가
          </Button>
        </Box>
        <Alert
          severity={conflicts.length ? 'error' : painted === points.length ? 'success' : 'info'}
          role="status"
        >
          점 {painted}/{points.length}개 색칠 · 단위거리 변 {edges.length}개 · 충돌{' '}
          {conflicts.length}개
        </Alert>
        <Typography variant="body2" color="text.secondary">
          검사 결과는 화면의 유한한 점에만 적용됩니다. 6색으로 평면 전체를 칠할 수 있는지는 열린
          문제입니다.
        </Typography>
        <Box>
          <PaperLink href={SOURCE.five}>평면 색수의 범위</PaperLink>
        </Box>
      </Stack>
    </>
  );
}
