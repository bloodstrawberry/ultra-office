import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { MOSER, TRIANGLE, unitEdges, conflictEdges, MOSER_LABELS } from '../geometry';
import { GraphSvg, ProofFigure, ColorPalette } from './proof-graphics';

const examples = {
  2: {
    points: TRIANGLE,
    labels: ['A', 'B', 'C'],
    initial: [0, 1, 0],
    title: '정삼각형에는 세 색이 필요합니다',
    explanation:
      '한 변이 1인 정삼각형의 세 꼭짓점은 서로 모두 연결됩니다. 두 색만 있으면 적어도 두 꼭짓점이 같은 색을 써야 하고, 그 둘 사이의 변이 충돌합니다.',
  },
  3: {
    points: MOSER,
    labels: MOSER_LABELS,
    initial: [0, 1, 2, 0, 1, 2, 0],
    title: '모저 스핀들에는 네 색이 필요합니다',
    explanation:
      '변을 공유하는 두 정삼각형을 세 색으로 칠하면, 공유 변 맞은편의 두 꼭짓점은 같은 색이어야 합니다. 두 마름모에 이 규칙을 적용하면 O, T, uT가 모두 같은 색이 됩니다. 그런데 T와 uT 사이의 거리도 1입니다.',
  },
};

const triangleEdges = unitEdges(TRIANGLE);
const spindleEdges = unitEdges(MOSER);

export function SmallGraphExample({ count }: { count: 2 | 3 }) {
  const example = examples[count];
  const edges = count === 2 ? triangleEdges : spindleEdges;
  const [paint, setPaint] = useState(0);
  const [colors, setColors] = useState(example.initial);
  const conflicts = conflictEdges(edges, colors);

  return (
    <>
      <ProofFigure
        label={count === 2 ? '정삼각형' : '모저 스핀들'}
        caption={`모든 선분의 길이는 1입니다. 점 ${example.points.length}개 · 단위거리 변 ${edges.length}개`}
      >
        <GraphSvg
          points={example.points}
          edges={edges}
          labels={example.labels}
          colors={colors}
          conflicts={conflicts}
          onPoint={(index) =>
            setColors((previous) => previous.map((color, i) => (i === index ? paint : color)))
          }
        />
      </ProofFigure>

      <Stack spacing={2}>
        <Typography component="h2" variant="h5">
          {example.title}
        </Typography>
        <Typography color="text.secondary">{example.explanation}</Typography>
        <Box sx={{ py: 1 }}>
          <Typography sx={{ mb: 1 }}>색을 고른 뒤 꼭짓점을 눌러 보세요.</Typography>
          <ColorPalette count={count} selected={paint} onSelect={setPaint} />
        </Box>
        <Typography role="status" color="error.main" fontWeight={700}>
          충돌 {conflicts.length}개 ·{' '}
          {conflicts.map(([a, b]) => `${example.labels[a]}–${example.labels[b]}`).join(', ')}
        </Typography>
        <Box>
          <Button color="inherit" variant="outlined" onClick={() => setColors(example.initial)}>
            초기 배치
          </Button>
        </Box>
      </Stack>
    </>
  );
}
