import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { SOURCE, unitEdges, MOSER_LABELS, PLACED_MOSER, threeLabelRegion } from '../geometry';
import { GraphSvg, PaperLink, ProofFigure } from './proof-graphics';

const edges = unitEdges(PLACED_MOSER);
const endpointConflict = edges.filter(([a, b]) => a === 3 && b === 6);
const forcedColors = [0, 1, 2, 0, 1, 2, 0];
const bounds = '-2.14 -2.14 4.28 4.28';

// For each ray, the paper's strict inequality determines its angular half-width at radius r.
function regionBoundary(angle: number, min: number, max: number) {
  const radii = Array.from({ length: 97 }, (_, index) => min + ((max - min) * index) / 96);
  const polar = (radius: number, sign: number) => {
    const l = radius * radius;
    const halfWidth = Math.asin(Math.min(1, Math.sqrt(1 - l / 4) * Math.abs(l - 1))) / 3;
    const a = angle + sign * halfWidth;
    return `${(radius * Math.cos(a)).toFixed(5)},${(-radius * Math.sin(a)).toFixed(5)}`;
  };
  return `M${radii.map((r) => polar(r, 1)).join('L')}L${radii
    .reverse()
    .map((r) => polar(r, -1))
    .join('L')}Z`;
}

const rays = Array.from({ length: 6 }, (_, index) => (index * Math.PI) / 3);
const regionPath = rays
  .map((angle) => regionBoundary(angle, 0, 1) + regionBoundary(angle, 1, 2))
  .join('');

const steps = [
  {
    title: '임의의 5색 배치를 약한 가측 색칠로 옮깁니다',
    description:
      '논문의 정리 1.3은 올바른 색칠이 존재하면, 출발점과 방향을 거의 어디서나 골랐을 때 같은 색의 단위거리 쌍을 피하는 가측 색칠도 존재함을 보입니다.',
  },
  {
    title: '색 경계의 순환은 세 가지 길이 중 하나입니다',
    description:
      '논문은 색이 바뀌는 경계에서 순환을 끌어냅니다. 길이 5는 단위원 둘레의 여섯 위치에 요구되는 색이 서로 맞지 않고, 길이 4는 마주 보는 쌍에 대한 교대 규칙이 모순됩니다.',
  },
  {
    title: '길이 3인 경우에는 모저 스핀들이 들어갑니다',
    description:
      '남은 두 색이 단위원의 여섯 부채꼴에서 번갈아 등장합니다. 서로 다른 두 색을 배제할 수 있는 점들을 모으면 그림의 영역이 됩니다. 그 안에 스핀들의 일곱 점을 모두 놓을 수 있고, 세 색으로 칠하면 T와 uT가 충돌합니다.',
  },
];

export function FiveColorExample() {
  const [selected, setSelected] = useState(0);
  const [showConflict, setShowConflict] = useState(false);
  const { left, right, inside } = threeLabelRegion(PLACED_MOSER[selected]);

  return (
    <>
      <ProofFigure
        label="논문의 세 색 영역과 그 안에 배치한 모저 스핀들"
        caption="보라색 영역은 두 색이 배제되는 곳입니다. 꼭짓점을 눌러 해당 점을 확인하세요."
      >
        <GraphSvg
          points={PLACED_MOSER}
          edges={edges}
          labels={MOSER_LABELS}
          selected={selected}
          onPoint={setSelected}
          colors={showConflict ? forcedColors : undefined}
          conflicts={showConflict ? endpointConflict : undefined}
          bounds={bounds}
          radius={0.092}
        >
          <path d={regionPath} fill="#8761d1" fillOpacity={0.28} />
          {[1, 2].map((r) => (
            <circle
              key={r}
              cx={0}
              cy={0}
              r={r}
              fill="none"
              stroke="currentColor"
              opacity={0.25}
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {rays.map((angle) => (
            <line
              key={angle}
              x1={0}
              y1={0}
              x2={2 * Math.cos(angle)}
              y2={-2 * Math.sin(angle)}
              stroke="currentColor"
              opacity={0.22}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </GraphSvg>
      </ProofFigure>

      <Stack spacing={2}>
        <Typography component="h2" variant="h5">
          5색을 가정하면 세 색짜리 모순이 생깁니다
        </Typography>
        <Box component="ol" sx={{ m: 0, pl: 2.5, display: 'grid', gap: 1.5 }}>
          {steps.map(({ title, description }) => (
            <Box component="li" key={title}>
              <Typography fontWeight={700}>{title}</Typography>
              <Typography color="text.secondary">{description}</Typography>
            </Box>
          ))}
        </Box>
        <Box sx={{ p: 1.5, border: 1, borderColor: 'divider', borderRadius: 1.5 }}>
          <Typography role="status" fontWeight={700}>
            {MOSER_LABELS[selected]} · {inside ? '세 색 영역 내부' : '영역 외부'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            논문의 다항식 조건 &nbsp; P ≈ {left.toPrecision(4)} &lt; P′ ≈ {right.toPrecision(4)}
          </Typography>
        </Box>
        <Box>
          <Button
            color="inherit"
            variant="outlined"
            onClick={() => setShowConflict((current) => !current)}
            aria-pressed={showConflict}
          >
            {showConflict ? '꼭짓점 이름 보기' : '세 색의 충돌 보기'}
          </Button>
        </Box>
        <Typography variant="body2" color="text.secondary">
          엄밀한 영역 포함은 논문의 7점 인증을 따릅니다. 공통으로 아주 조금 평행이동하면 측도 0인
          예외를 모두 피하면서 단위거리 변을 유지할 수 있습니다.
        </Typography>
        <Stack direction="row" gap={1.5} flexWrap="wrap" useFlexGap>
          <PaperLink href={SOURCE.five}>2026년 논문 · 정리 1.3, 1.4와 각도 분석</PaperLink>
          <PaperLink href={SOURCE.lean}>Lean 형식 증명</PaperLink>
        </Stack>
      </Stack>
    </>
  );
}
