import Box from '@mui/material/Box';

import type { Hex, Point } from '../geometry';

import { COLORS, hexPatch, hexCenter, HEX_RADIUS, UNCOLORED } from '../geometry';
import { activate, graphBounds, conflictColor } from './proof-graphics';

const vertices = Array.from({ length: 6 }, (_, i) => {
  const angle = Math.PI / 6 + (i * Math.PI) / 3;
  return `${HEX_RADIUS * Math.cos(angle)},${HEX_RADIUS * Math.sin(angle)}`;
}).join(' ');

const keyOf = ([q, r]: Hex) => `${q},${r}`;

export function HexBoard({
  min,
  max,
  getColor,
  editableSize,
  onPaint,
  marked = [],
  segment,
  reference = false,
}: {
  min: number;
  max: number;
  getColor: (cell: Hex) => number;
  editableSize?: number;
  onPaint?: (cell: Hex) => void;
  marked?: Hex[];
  segment?: [Point, Point];
  reference?: boolean;
}) {
  const cells = hexPatch(min, max);
  const keys = new Set(marked.map(keyOf));
  const bounds = graphBounds(cells.map(hexCenter), HEX_RADIUS + 0.1);
  const segmentColor = reference ? 'currentColor' : conflictColor;

  return (
    <Box sx={{ overflowX: 'auto' }}>
      <Box
        component="svg"
        viewBox={bounds}
        aria-label={onPaint ? '편집 가능한 육각형 반복 타일' : '7색 육각형 타일링'}
        role={onPaint ? undefined : 'img'}
        sx={{
          display: 'block',
          width: '100%',
          minWidth: onPaint ? 490 : undefined,
          color: 'text.primary',
          height: 'var(--hn-plot-height, auto)',
          maxHeight: 'var(--hn-plot-height, 480px)',
        }}
      >
        {cells.map((cell) => {
          const [q, r] = cell;
          const [x, y] = hexCenter(cell);
          const key = keyOf(cell);
          const color = getColor(cell);
          const isEditable =
            editableSize !== undefined && q >= 0 && r >= 0 && q < editableSize && r < editableSize;
          const action = onPaint && isEditable ? () => onPaint(cell) : undefined;
          const highlighted = keys.has(key);
          return (
            <g
              key={key}
              transform={`translate(${x},${-y})`}
              role={action ? 'button' : undefined}
              aria-label={
                action
                  ? `(${q + 1}, ${r + 1}) 칸, ${color < 0 ? '색 없음' : `${color + 1}번 색`}`
                  : undefined
              }
              tabIndex={action ? 0 : undefined}
              onClick={action}
              onKeyDown={action ? (event) => activate(event, action) : undefined}
              style={{ cursor: action ? 'pointer' : undefined }}
            >
              <polygon
                points={vertices}
                fill={color === UNCOLORED ? 'var(--palette-background-paper)' : COLORS[color]}
                fillOpacity={onPaint && !isEditable && !highlighted ? 0.23 : 1}
                stroke="var(--palette-background-neutral)"
                strokeWidth={1.2}
                vectorEffect="non-scaling-stroke"
              />
              {action && (
                <polygon
                  className="hn-keyboard-focus"
                  points={vertices}
                  transform="scale(0.85)"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  vectorEffect="non-scaling-stroke"
                  pointerEvents="none"
                />
              )}
              {color !== UNCOLORED && (isEditable || !onPaint || highlighted) && (
                <text
                  x={0}
                  y={0.054}
                  textAnchor="middle"
                  fill="white"
                  fontSize={0.17}
                  fontWeight={800}
                  pointerEvents="none"
                >
                  {color + 1}
                </text>
              )}
            </g>
          );
        })}
        {marked.map((cell) => {
          const [x, y] = hexCenter(cell);
          return (
            <polygon
              key={keyOf(cell)}
              points={vertices}
              transform={`translate(${x},${-y}) scale(0.92)`}
              fill="none"
              stroke={segmentColor}
              strokeWidth={2.5}
              vectorEffect="non-scaling-stroke"
              pointerEvents="none"
            />
          );
        })}
        {segment && (
          <g pointerEvents="none">
            <line
              x1={segment[0][0]}
              y1={-segment[0][1]}
              x2={segment[1][0]}
              y2={-segment[1][1]}
              stroke="white"
              strokeWidth={5}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={segment[0][0]}
              y1={-segment[0][1]}
              x2={segment[1][0]}
              y2={-segment[1][1]}
              stroke={segmentColor}
              strokeWidth={2.6}
              vectorEffect="non-scaling-stroke"
            />
            {segment.map(([x, y]) => (
              <circle
                key={`${x},${y}`}
                cx={x}
                cy={-y}
                r={0.055}
                fill={segmentColor}
                stroke="white"
                strokeWidth={1.5}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
        )}
      </Box>
    </Box>
  );
}
