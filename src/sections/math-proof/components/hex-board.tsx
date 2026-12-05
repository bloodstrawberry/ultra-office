import type { Hex, Point } from '../geometry';
import type { SvgPanZoomInstance } from '../hooks/use-svg-pan-zoom';

import Box from '@mui/material/Box';

import { activate, graphBounds, conflictColor, distanceRegionColor } from './proof-graphics';
import {
  COLORS,
  hexPatch,
  hexCenter,
  UNCOLORED,
  HEX_RADIUS,
  unitWitness,
  unitDistanceHexNeighbors,
  hexDistanceOneRegionPath,
} from '../geometry';

const vertices = Array.from({ length: 6 }, (_, i) => {
  const angle = Math.PI / 6 + (i * Math.PI) / 3;
  return `${HEX_RADIUS * Math.cos(angle)},${HEX_RADIUS * Math.sin(angle)}`;
}).join(' ');

const keyOf = ([q, r]: Hex) => `${q},${r}`;
const unitCircleRadius = 1;

export function hexBoardBounds(cells: readonly Hex[]) {
  return graphBounds(cells.map(hexCenter), unitCircleRadius + 0.2);
}

export interface HexBoardProps {
  min: number;
  max: number;
  getColor: (cell: Hex) => number;
  editableSize?: number;
  selectedCell?: Hex | null;
  onSelectCell?: (cell: Hex) => void;
  showDistanceOneRegion?: boolean;
  marked?: Hex[];
  segment?: [Point, Point];
  reference?: boolean;
  panZoom?: SvgPanZoomInstance;
}

export function HexBoard({
  min,
  max,
  getColor,
  editableSize,
  selectedCell = null,
  onSelectCell,
  showDistanceOneRegion = true,
  marked = [],
  segment,
  reference = false,
  panZoom,
}: HexBoardProps) {
  const cells = hexPatch(min, max);
  const cellKeySet = new Set(cells.map(keyOf));
  const markedKeys = new Set(marked.map(keyOf));
  const selectedKey = selectedCell ? keyOf(selectedCell) : null;
  const selectedCenter = selectedCell ? hexCenter(selectedCell) : null;
  const selectedColor = selectedCell ? getColor(selectedCell) : UNCOLORED;

  const neighborCells =
    selectedCell && showDistanceOneRegion
      ? unitDistanceHexNeighbors(selectedCell).filter((neighbor) => cellKeySet.has(keyOf(neighbor)))
      : [];
  const neighborKeySet = new Set(neighborCells.map(keyOf));

  const selectedConflictNeighbors =
    selectedCell && selectedColor !== UNCOLORED
      ? neighborCells.filter((neighbor) => getColor(neighbor) === selectedColor)
      : [];
  const selectedConflictKeySet = new Set(selectedConflictNeighbors.map(keyOf));

  const regionAccent = selectedConflictNeighbors.length > 0 ? conflictColor : distanceRegionColor;

  const activeViewBox = panZoom?.viewBox ?? hexBoardBounds(cells);
  const svgHandlers = panZoom ? panZoom.svgProps : {};
  const segmentColor = reference ? 'currentColor' : conflictColor;

  const witnessSegments: { seg: [Point, Point]; isReference: boolean }[] = [];
  if (segment) {
    witnessSegments.push({ seg: segment, isReference: reference });
  }
  if (selectedCell && selectedConflictNeighbors.length > 0) {
    selectedConflictNeighbors.forEach((neighbor) => {
      witnessSegments.push({ seg: unitWitness(selectedCell, neighbor), isReference: false });
    });
  }

  return (
    <Box sx={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <Box
        component="svg"
        viewBox={activeViewBox}
        aria-label={onSelectCell ? '선택 가능한 육각형 타일 보드' : '7색 육각형 타일링'}
        role={onSelectCell ? undefined : 'img'}
        sx={{
          display: 'block',
          width: '100%',
          height: 'var(--hn-plot-height, 420px)',
          maxHeight: '100%',
          color: 'text.primary',
          touchAction: 'none',
        }}
        {...svgHandlers}
      >
        {cells.map((cell) => {
          const [q, r] = cell;
          const [x, y] = hexCenter(cell);
          const key = keyOf(cell);
          const color = getColor(cell);
          const isEditable =
            editableSize !== undefined && q >= 0 && r >= 0 && q < editableSize && r < editableSize;
          const isSelected = key === selectedKey;
          const isNeighbor = neighborKeySet.has(key);
          const isConflictNeighbor = selectedConflictKeySet.has(key);
          const highlighted = markedKeys.has(key) || isSelected || isConflictNeighbor;
          const action = onSelectCell ? () => onSelectCell(cell) : undefined;

          const fillOpacity =
            editableSize !== undefined
              ? isEditable || highlighted
                ? 1
                : isNeighbor
                  ? 0.56
                  : 0.22
              : 1;

          const showNumber =
            color !== UNCOLORED &&
            (editableSize === undefined || isEditable || highlighted || isNeighbor);

          return (
            <g
              key={key}
              transform={`translate(${x},${-y})`}
              role={action ? 'button' : undefined}
              aria-label={
                action
                  ? `(${q + 1}, ${r + 1}) 타일, ${color < 0 ? '색 없음' : `${color + 1}번 색`}${isSelected ? ', 선택됨' : ''}`
                  : undefined
              }
              aria-pressed={action ? isSelected : undefined}
              tabIndex={action ? 0 : undefined}
              onClick={action}
              onKeyDown={action ? (event) => activate(event, action) : undefined}
              style={{ cursor: action ? 'pointer' : undefined }}
            >
              <polygon
                points={vertices}
                fill={color === UNCOLORED ? 'var(--palette-background-paper)' : COLORS[color]}
                fillOpacity={fillOpacity}
                stroke="var(--palette-background-neutral)"
                strokeWidth={1.2}
                vectorEffect="non-scaling-stroke"
              />
              {isNeighbor && (
                <polygon
                  points={vertices}
                  transform="scale(0.92)"
                  fill="none"
                  stroke={isConflictNeighbor ? conflictColor : distanceRegionColor}
                  strokeOpacity={isConflictNeighbor ? 0.95 : 0.65}
                  strokeWidth={isConflictNeighbor ? 2.8 : 1.4}
                  strokeDasharray={isConflictNeighbor ? undefined : '3 2'}
                  vectorEffect="non-scaling-stroke"
                  pointerEvents="none"
                />
              )}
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
              {showNumber && (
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

        {selectedCenter && showDistanceOneRegion && (
          <g pointerEvents="none" aria-label="선택한 타일에서 거리가 1인 영역">
            <path
              d={hexDistanceOneRegionPath(selectedCenter)}
              fill={regionAccent}
              fillOpacity={0.15}
              fillRule="evenodd"
              stroke={regionAccent}
              strokeOpacity={0.9}
              strokeWidth={2}
              strokeDasharray="6 3"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        )}

        {selectedCenter && showDistanceOneRegion && (
          <g
            transform={`translate(${selectedCenter[0]},${-selectedCenter[1]})`}
            fill="none"
            pointerEvents="none"
            role="img"
            aria-label="선택한 타일 중심에서 거리가 1인 원 둘레"
          >
            <circle
              r={unitCircleRadius}
              stroke="white"
              strokeWidth={5}
              vectorEffect="non-scaling-stroke"
            />
            <circle
              r={unitCircleRadius}
              stroke={regionAccent}
              strokeWidth={2.5}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        )}

        {marked.map((cell) => {
          const [x, y] = hexCenter(cell);
          return (
            <polygon
              key={`marked-${keyOf(cell)}`}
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

        {selectedCenter && (
          <g
            transform={`translate(${selectedCenter[0]},${-selectedCenter[1]})`}
            pointerEvents="none"
          >
            <polygon
              points={vertices}
              transform="scale(0.96)"
              fill="none"
              stroke="white"
              strokeWidth={4.5}
              vectorEffect="non-scaling-stroke"
            />
            <polygon
              points={vertices}
              transform="scale(0.96)"
              fill="none"
              stroke={regionAccent}
              strokeWidth={2.4}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        )}

        {witnessSegments.map(({ seg, isReference }, idx) => {
          const color = isReference ? 'currentColor' : conflictColor;
          return (
            <g key={`seg-${idx}`} pointerEvents="none">
              <line
                x1={seg[0][0]}
                y1={-seg[0][1]}
                x2={seg[1][0]}
                y2={-seg[1][1]}
                stroke="white"
                strokeWidth={5}
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1={seg[0][0]}
                y1={-seg[0][1]}
                x2={seg[1][0]}
                y2={-seg[1][1]}
                stroke={color}
                strokeWidth={2.6}
                vectorEffect="non-scaling-stroke"
              />
              {seg.map(([x, y], pointIdx) => (
                <circle
                  key={`pt-${idx}-${pointIdx}`}
                  cx={x}
                  cy={-y}
                  r={0.055}
                  fill={color}
                  stroke="white"
                  strokeWidth={1.5}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          );
        })}
      </Box>
    </Box>
  );
}
