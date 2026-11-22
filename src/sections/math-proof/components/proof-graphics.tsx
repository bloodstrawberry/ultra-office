import type { KeyboardEvent, ReactNode } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import type { Edge, Point } from '../geometry';

import { COLORS, UNCOLORED } from '../geometry';

export const conflictColor = '#e54a50';

export function activate(event: KeyboardEvent, action: () => void) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    action();
  }
}

export function ColorPalette({
  count,
  selected,
  onSelect,
  allowErase = false,
}: {
  count: number;
  selected: number;
  onSelect: (color: number) => void;
  allowErase?: boolean;
}) {
  const colors = COLORS.slice(0, count);
  return (
    <Stack direction="row" useFlexGap flexWrap="wrap" gap={0.75} aria-label="색 팔레트">
      {colors.map((color, index) => (
        <Button
          key={color}
          variant={index === selected ? 'contained' : 'outlined'}
          color="inherit"
          aria-label={`${index + 1}번 색`}
          aria-pressed={index === selected}
          onClick={() => onSelect(index)}
          sx={{
            minWidth: 40,
            minHeight: 40,
            p: 0,
            color: 'common.white',
            bgcolor: color,
            border: '2px solid',
            borderColor: index === selected ? 'text.primary' : 'transparent',
            outline: index === selected ? `2px solid ${color}` : 'none',
            outlineOffset: 2,
            '&:hover': { bgcolor: color, filter: 'brightness(1.12)' },
          }}
        >
          {index + 1}
        </Button>
      ))}
      {allowErase && (
        <Button
          size="small"
          color="inherit"
          variant={selected === UNCOLORED ? 'contained' : 'outlined'}
          aria-pressed={selected === UNCOLORED}
          onClick={() => onSelect(UNCOLORED)}
        >
          지우개
        </Button>
      )}
    </Stack>
  );
}

export function ProofFigure({
  label,
  caption,
  children,
}: {
  label: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <Box
      component="figure"
      aria-label={label}
      sx={{
        m: 0,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.neutral',
        '& svg [role="button"]': {
          outline: 'none',
          WebkitTapHighlightColor: 'transparent',
        },
        '& .hn-keyboard-focus': { visibility: 'hidden' },
        '& svg [role="button"]:focus-visible > .hn-keyboard-focus': {
          visibility: 'visible',
        },
      }}
    >
      {children}
      <Typography
        component="figcaption"
        sx={{
          px: 2,
          py: 1.25,
          borderTop: 1,
          borderColor: 'divider',
          color: 'text.secondary',
          fontSize: '0.875rem',
        }}
      >
        {caption}
      </Typography>
    </Box>
  );
}

export function PaperLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" variant="body2">
      {children}
    </Link>
  );
}

export function edgePath(points: readonly Point[], edges: readonly Edge[]) {
  return edges
    .map(([a, b]) => {
      const [x, y] = points[a];
      const [otherX, otherY] = points[b];
      return `M${x.toFixed(5)},${(-y).toFixed(5)}L${otherX.toFixed(5)},${(-otherY).toFixed(5)}`;
    })
    .join('');
}

export function graphBounds(points: readonly Point[], margin: number) {
  const x = points.map((point) => point[0]);
  const y = points.map((point) => -point[1]);
  const left = Math.min(...x) - margin;
  const top = Math.min(...y) - margin;
  return [left, top, Math.max(...x) + margin - left, Math.max(...y) + margin - top].join(' ');
}

export function GraphSvg({
  points,
  edges,
  labels,
  colors,
  conflicts,
  selected,
  onPoint,
  radius = 0.066,
  bounds,
  children,
}: {
  points: readonly Point[];
  edges: readonly Edge[];
  labels: readonly string[];
  colors?: readonly number[];
  conflicts?: readonly Edge[];
  selected?: number;
  onPoint?: (index: number) => void;
  radius?: number;
  bounds?: string;
  children?: ReactNode;
}) {
  const stroke = { vectorEffect: 'non-scaling-stroke' } as const;
  return (
    <Box
      component="svg"
      viewBox={bounds ?? graphBounds(points, 0.24)}
      aria-label="단위거리 그래프"
      sx={{
        display: 'block',
        width: '100%',
        height: { xs: 'var(--hn-plot-height, 268px)', md: 'var(--hn-plot-height, 365px)' },
        color: 'text.primary',
      }}
    >
      {children}
      <path
        d={edgePath(points, edges)}
        fill="none"
        stroke="currentColor"
        opacity={0.35}
        strokeWidth={1.6}
        {...stroke}
      />
      {conflicts && (
        <path
          d={edgePath(points, conflicts)}
          fill="none"
          stroke={conflictColor}
          strokeWidth={3.4}
          {...stroke}
        />
      )}
      {points.map(([x, y], index) => {
        const value = colors?.[index] ?? UNCOLORED;
        const label = labels[index];
        const action = onPoint ? () => onPoint(index) : undefined;
        return (
          <g
            key={label}
            transform={`translate(${x},${-y})`}
            role={action ? 'button' : undefined}
            tabIndex={action ? 0 : undefined}
            aria-label={
              action ? `${label} 점, ${value < 0 ? '색 없음' : `${value + 1}번 색`}` : undefined
            }
            onClick={action}
            onKeyDown={action ? (event) => activate(event, action) : undefined}
            style={{ cursor: action ? 'pointer' : undefined }}
          >
            <circle r={radius * 1.6} fill="transparent" {...stroke} />
            <circle
              r={radius}
              fill={value === UNCOLORED ? 'var(--palette-background-paper)' : COLORS[value]}
              stroke="currentColor"
              strokeWidth={selected === index ? 2.8 : 1.1}
              {...stroke}
            />
            {action && (
              <circle
                className="hn-keyboard-focus"
                r={radius * 1.35}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                pointerEvents="none"
                {...stroke}
              />
            )}
            <text
              x={0}
              y={radius * 0.36}
              textAnchor="middle"
              fill={value === UNCOLORED ? 'currentColor' : 'white'}
              fontSize={radius * 1.03}
              fontWeight={800}
              pointerEvents="none"
            >
              {value === UNCOLORED ? label : value + 1}
            </text>
            {value !== UNCOLORED && (
              <text
                y={radius * 2.2}
                textAnchor="middle"
                fill="currentColor"
                fontSize={radius}
                fontWeight={700}
                pointerEvents="none"
              >
                {label}
              </text>
            )}
          </g>
        );
      })}
    </Box>
  );
}
