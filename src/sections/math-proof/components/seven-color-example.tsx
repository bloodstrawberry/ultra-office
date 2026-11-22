import type { Hex } from '../geometry';

import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { HexBoard } from './hex-board';
import { useProofWorkspace } from './proof-workspace';
import { useSvgPanZoom } from '../hooks/use-svg-pan-zoom';
import { useColorHotkeys } from '../hooks/use-color-hotkeys';
import {
  PaperLink,
  ProofFigure,
  graphBounds,
  ColorPalette,
  SelectionInsightCard,
  CompactProofGuideBar,
} from './proof-graphics';
import {
  SOURCE,
  hexPatch,
  hexCenter,
  sevenColor,
  HEX_RADIUS,
  unitDistanceHexNeighbors,
  SEVEN_COLOR_NEAREST_OFFSET,
  summarizeColorAvailability,
} from '../geometry';

const BOARD_MIN = -3;
const BOARD_MAX = 4;
const boardCells = hexPatch(BOARD_MIN, BOARD_MAX);
const keyOf = ([q, r]: Hex) => `${q},${r}`;

export interface SevenColorExampleProps {
  isActive: boolean;
}

export function SevenColorExample({ isActive }: SevenColorExampleProps) {
  const { expanded } = useProofWorkspace();
  const [mode, setMode] = useState<'inside' | 'between'>('between');
  const [selectedCell, setSelectedCell] = useState<Hex>([0, 0]);
  const [overrides, setOverrides] = useState<Record<string, number>>({});
  const [showFullGuideInZoom, setShowFullGuideInZoom] = useState(false);

  const baseBounds = useMemo(() => graphBounds(boardCells.map(hexCenter), HEX_RADIUS + 0.2), []);

  const panZoom = useSvgPanZoom({
    baseViewBox: baseBounds,
    enabled: expanded,
  });

  const inside = mode === 'inside';

  const getColor = (cell: Hex) => {
    const key = keyOf(cell);
    return key in overrides ? overrides[key] : sevenColor(cell);
  };

  const selectedColor = getColor(selectedCell);
  const distanceOneNeighbors = unitDistanceHexNeighbors(selectedCell);

  const availability = summarizeColorAvailability({
    colorCount: 7,
    neighbors: distanceOneNeighbors.map((neighbor) => ({
      label: `(${neighbor[0]},${neighbor[1]})`,
      color: getColor(neighbor),
    })),
  });

  const totalBoardConflicts = useMemo(() => {
    let count = 0;
    const seen = new Set<string>();
    boardCells.forEach((cell) => {
      const cellKey = keyOf(cell);
      const cellColor = cellKey in overrides ? overrides[cellKey] : sevenColor(cell);
      unitDistanceHexNeighbors(cell).forEach((neighbor) => {
        const [nq, nr] = neighbor;
        if (nq < BOARD_MIN || nq > BOARD_MAX || nr < BOARD_MIN || nr > BOARD_MAX) return;
        const neighborKey = keyOf(neighbor);
        const pairKey =
          cellKey < neighborKey ? `${cellKey}|${neighborKey}` : `${neighborKey}|${cellKey}`;
        if (seen.has(pairKey)) return;
        seen.add(pairKey);
        const neighborColor =
          neighborKey in overrides ? overrides[neighborKey] : sevenColor(neighbor);
        if (cellColor === neighborColor) count += 1;
      });
    });
    return count;
  }, [overrides]);

  const applyColorToSelected = (nextColor: number) => {
    const key = keyOf(selectedCell);
    const baseColor = sevenColor(selectedCell);
    setOverrides((previous) => {
      if (nextColor === baseColor) {
        const next = { ...previous };
        delete next[key];
        return next;
      }
      return { ...previous, [key]: nextColor };
    });
  };

  useColorHotkeys({
    active: isActive,
    maxColors: 7,
    onSelectColor: applyColorToSelected,
  });

  const nearestSame: Hex = [
    selectedCell[0] + SEVEN_COLOR_NEAREST_OFFSET[0],
    selectedCell[1] + SEVEN_COLOR_NEAREST_OFFSET[1],
  ];
  const nearestInBounds =
    nearestSame[0] >= BOARD_MIN &&
    nearestSame[0] <= BOARD_MAX &&
    nearestSame[1] >= BOARD_MIN &&
    nearestSame[1] <= BOARD_MAX;

  const [cx, cy] = hexCenter(selectedCell);
  const hasOverrides = Object.keys(overrides).length > 0;
  const hasSelectedConflict = availability.blockedColors.has(selectedColor);
  const isZoomedInFullscreen = expanded && panZoom.isZoomed;

  return (
    <>
      {isZoomedInFullscreen && (
        <CompactProofGuideBar
          targetLabel={`타일 (${selectedCell[0]}, ${selectedCell[1]})`}
          currentColor={selectedColor}
          colorCount={7}
          availability={availability}
          globalConflictCount={totalBoardConflicts}
          onSelectColor={applyColorToSelected}
          onResetZoom={panZoom.resetZoom}
          zoomScale={panZoom.scale}
          onToggleFullGuide={() => setShowFullGuideInZoom((prev) => !prev)}
          showFullGuide={showFullGuideInZoom}
          extraControls={
            hasOverrides ? (
              <Button
                color="inherit"
                variant="outlined"
                size="small"
                onClick={() => setOverrides({})}
                sx={{ minHeight: 32, px: 1, fontSize: '0.75rem' }}
              >
                7색 되돌리기
              </Button>
            ) : undefined
          }
        />
      )}

      <Box
        sx={{
          gridColumn: isZoomedInFullscreen && !showFullGuideInZoom ? '1 / -1' : undefined,
          width: '100%',
          height: expanded
            ? isZoomedInFullscreen
              ? 'calc(100dvh - 170px)'
              : 'calc(100dvh - 190px)'
            : 'auto',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <ProofFigure
          label="7색 정육각형 타일링"
          caption={
            expanded
              ? '타일을 누르면 거리 1 띠 영역이 표시돼요. Ctrl + 마우스 휠로 확대/축소하고 드래그해 살펴보세요.'
              : hasSelectedConflict
                ? '바꾼 색이 거리 1 띠 영역 안의 같은 색 타일과 바로 충돌해요!'
                : inside
                  ? '한 타일에서 가장 먼 두 꼭짓점 거리는 0.8로 1보다 작고, 거리 1 띠 영역은 타일 바깥에 생겨요.'
                  : '선택한 타일의 거리 1 띠 영역(18칸)에는 다른 6색만 있고, 가장 가까운 같은 색 타일은 영역 바깥에 있어요.'
          }
          panZoom={expanded ? panZoom : undefined}
        >
          <HexBoard
            min={BOARD_MIN}
            max={BOARD_MAX}
            getColor={getColor}
            selectedCell={selectedCell}
            onSelectCell={setSelectedCell}
            marked={
              hasSelectedConflict
                ? []
                : inside || !nearestInBounds
                  ? [selectedCell]
                  : [selectedCell, nearestSame]
            }
            segment={
              hasSelectedConflict
                ? undefined
                : inside
                  ? [
                      [cx, cy - HEX_RADIUS],
                      [cx, cy + HEX_RADIUS],
                    ]
                  : nearestInBounds
                    ? [hexCenter(selectedCell), hexCenter(nearestSame)]
                    : undefined
            }
            reference
            panZoom={expanded ? panZoom : undefined}
          />
        </ProofFigure>
      </Box>

      {(!isZoomedInFullscreen || showFullGuideInZoom) && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography component="h2" variant="h5">
            정육각형 7색으로 평면 전체를 덮어요
          </Typography>
          <Typography color="text.secondary">
            중심에서 꼭짓점까지 거리가 0.4인 정육각형을 격자 좌표 (q, r)에 두고, q + 3r을 7로 나눈
            나머지로 색을 정해요. 아무 타일이나 눌러 거리 1 영역을 확인하고 1~7번 키로 색을 바꿔
            테스트해 보세요.
          </Typography>

          <SelectionInsightCard
            targetLabel={`타일 (${selectedCell[0]}, ${selectedCell[1]})`}
            currentColor={selectedColor}
            regionSummary={`거리 1 영역에 걸리는 타일 ${distanceOneNeighbors.length}칸`}
            availability={availability}
            globalConflictCount={totalBoardConflicts}
            safeMessage={`거리 1 영역의 18칸은 모두 나머지 6색으로 채워져 있고, 가장 가까운 ${selectedColor + 1}번 타일은 영역 바깥(최소 거리 1.033 > 1)에 있어요.`}
          />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="body2" fontWeight={700}>
              선택한 타일 색 바꿔 보기 (1~7 키)
            </Typography>
            <ColorPalette
              count={7}
              selected={selectedColor}
              onSelect={applyColorToSelected}
              blockedColors={availability.blockedColors}
              showAvailability
              helperText="원래 색이 아닌 다른 숫자 키를 누르면 거리 1 영역 안에서 바로 충돌하는 걸 볼 수 있어요."
            />
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
            <ToggleButtonGroup
              value={mode}
              exclusive
              size="small"
              aria-label="거리 비교"
              onChange={(_, value) => {
                if (value) setMode(value);
              }}
            >
              <ToggleButton value="inside">같은 타일 (≤ 0.8)</ToggleButton>
              <ToggleButton value="between">다른 같은 색 타일 (≥ 1.033)</ToggleButton>
            </ToggleButtonGroup>
            {hasOverrides && (
              <Button
                color="inherit"
                variant="outlined"
                size="small"
                onClick={() => setOverrides({})}
              >
                원래 7색으로 되돌리기
              </Button>
            )}
          </Box>

          <Box role="status" sx={{ p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
            <Typography fontWeight={800}>
              {inside
                ? '최대 거리 2 × 0.4 = 0.8 < 1'
                : '최소 거리의 하한 (√21 − 2) × 0.4 ≈ 1.033 > 1'}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              {inside
                ? '같은 타일에 있는 두 점은 지름보다 멀어질 수 없어서 거리 1 영역이 타일 안쪽으로 들어오지 않아요.'
                : '같은 색 타일 중심은 √21 × 0.4 간격의 삼각 격자를 이뤄요. 각 점이 중심에서 최대 0.4만큼 가까워져도 1보다 멀어서 거리 1 영역을 피할 수 있어요.'}
            </Typography>
          </Box>

          <Typography color="text.secondary">
            같은 색의 두 점은 한 타일 안에서는 1보다 가깝고, 서로 다른 타일에서는 1보다 멀어요.
            경계점은 맞닿은 타일 중 어느 쪽에 넣어도 이 거리 조건이 성립해요.
          </Typography>
          <Box>
            <PaperLink href={SOURCE.five}>2026년 논문의 7색 구성</PaperLink>
          </Box>
        </Box>
      )}
    </>
  );
}
