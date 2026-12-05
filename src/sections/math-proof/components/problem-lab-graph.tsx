import type { GraphPreview } from '../utils/problem-lab-math';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export function ProblemLabGraph({ graph }: { graph: GraphPreview }) {
  const { labels, edges } = graph;
  const positions = labels.map((_, index) => {
    const angle = (2 * Math.PI * index) / labels.length - Math.PI / 2;
    return { x: 160 + 88 * Math.cos(angle), y: 115 + 82 * Math.sin(angle) };
  });
  const hasAlternates = edges.some((edge) => edge.alternate);
  const colorDescription = [
    edges
      .filter((edge) => !edge.alternate)
      .map(({ from, to }) => `${labels[from]}–${labels[to]}`)
      .join(', '),
    edges
      .filter((edge) => edge.alternate)
      .map(({ from, to }) => `${labels[from]}–${labels[to]}`)
      .join(', '),
  ];

  return (
    <Stack spacing={1}>
      <Box
        component="svg"
        viewBox="0 0 320 230"
        role="img"
        aria-label={
          hasAlternates
            ? `두 색 그래프. 실선 ${colorDescription[0]}. 점선 ${colorDescription[1]}.`
            : `그래프. 연결된 정점 ${colorDescription[0]}.`
        }
        sx={{
          width: '100%',
          maxWidth: 400,
          height: 'auto',
          alignSelf: 'center',
          border: 1,
          borderColor: 'divider',
          borderRadius: 1.5,
          bgcolor: 'background.neutral',
          '--graph-line': (theme) => theme.palette.primary.main,
          '--graph-alt': (theme) => theme.palette.error.main,
          '--graph-paper': (theme) => theme.palette.background.paper,
        }}
      >
        {edges.map(({ from, to, alternate }) => (
          <line
            key={`${from}-${to}`}
            x1={positions[from].x}
            y1={positions[from].y}
            x2={positions[to].x}
            y2={positions[to].y}
            stroke={alternate ? 'var(--graph-alt)' : 'var(--graph-line)'}
            strokeDasharray={alternate ? '5 4' : undefined}
            strokeWidth={2.5}
          />
        ))}
        {labels.map((label, index) => (
          <g key={label} transform={`translate(${positions[index].x}, ${positions[index].y})`}>
            <circle r={17} fill="var(--graph-paper)" stroke="var(--graph-line)" strokeWidth={2} />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={11}
              fontWeight={700}
              fill="currentColor"
            >
              {label}
            </text>
          </g>
        ))}
      </Box>
      {hasAlternates && (
        <Typography variant="caption" color="text.secondary" align="center">
          실선은 아는 사이, 점선은 모르는 사이
        </Typography>
      )}
    </Stack>
  );
}
