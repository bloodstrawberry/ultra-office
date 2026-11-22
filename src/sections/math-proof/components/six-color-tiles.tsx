import type { Hex } from '../geometry';

import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';

import { HexBoard } from './hex-board';
import { useProofWorkspace } from './proof-workspace';
import { useSvgPanZoom } from '../hooks/use-svg-pan-zoom';
import { useColorHotkeys } from '../hooks/use-color-hotkeys';
import { SixColorSearchSimulationPanel } from './six-color-search-simulation-panel';
import { hexToKey, useSixColorSearchSimulation } from '../hooks/use-six-color-search-simulation';
import {
  graphBounds,
  ProofFigure,
  ColorPalette,
  SelectionInsightCard,
  CompactProofGuideBar,
} from './proof-graphics';
import {
  hexPatch,
  hexCenter,
  UNCOLORED,
  HEX_RADIUS,
  sevenColor,
  periodIndex,
  unitWitness,
  periodicConflicts,
  unitDistanceHexNeighbors,
  summarizeColorAvailability,
} from '../geometry';

const periods = [4, 5, 6, 7, 8, 9];
const mergedPattern = (size: number) => hexPatch(0, size - 1).map((cell) => sevenColor(cell) % 6);

export interface SixColorTilesProps {
  isActive: boolean;
}

export function SixColorTiles({ isActive }: SixColorTilesProps) {
  const { expanded } = useProofWorkspace();
  const [size, setSize] = useState(7);
  const [paint, setPaint] = useState(0);
  const [colors, setColors] = useState(() => mergedPattern(7));
  const [index, setIndex] = useState(0);
  const [selectedCell, setSelectedCell] = useState<Hex>(
    () => periodicConflicts(7, mergedPattern(7))[0]?.from ?? [0, 0]
  );
  const [paintOnClick, setPaintOnClick] = useState(false);
  const [hotkeyNotice, setHotkeyNotice] = useState<string | null>(null);
  const [showFullGuideInZoom, setShowFullGuideInZoom] = useState(false);

  // 6색 완전 탐색 시뮬레이션 상태
  const [simulationColors, setSimulationColors] = useState<Map<string, number>>(new Map());

  const simulation = useSixColorSearchSimulation({
    onColorsChange: (colorsMap) => {
      setSimulationColors(new Map(colorsMap));
    },
    onHighlightTile: (tile) => {
      if (tile) {
        setSelectedCell(tile);
      }
    },
  });

  const isSimulating = simulation.isRunning || simulation.stepCount > 0;

  const baseBounds = useMemo(() => {
    const cells = hexPatch(-2, size + 1);
    return graphBounds(cells.map(hexCenter), HEX_RADIUS + 0.2);
  }, [size]);

  const panZoom = useSvgPanZoom({
    baseViewBox: baseBounds,
    enabled: expanded,
  });

  const conflicts = periodicConflicts(size, colors);
  const empty = colors.filter((color) => color === UNCOLORED).length;
  const safeIndex = Math.min(index, Math.max(0, conflicts.length - 1));
  const current = conflicts[safeIndex];

  // 시뮬레이션 중일 때는 시뮬레이션 타일 색상 우선 반환
  const getColor = (cell: Hex) => {
    if (isSimulating) {
      const key = hexToKey(cell);
      if (simulationColors.has(key)) {
        return simulationColors.get(key)!;
      }
      return UNCOLORED;
    }
    return colors[periodIndex(cell, size)];
  };

  const activeSelectedCell = isSimulating ? (simulation.currentTile ?? selectedCell) : selectedCell;
  const selectedColor = getColor(activeSelectedCell);
  const distanceOneNeighbors = unitDistanceHexNeighbors(activeSelectedCell);

  const availability = summarizeColorAvailability({
    colorCount: 6,
    neighbors: distanceOneNeighbors.map((neighbor) => ({
      label: `(${neighbor[0] + 1},${neighbor[1] + 1})`,
      color: getColor(neighbor),
    })),
  });

  const load = (nextColors: number[], nextSize = size) => {
    if (simulation.isRunning) simulation.pause();
    simulation.resetSimulation();
    const nextConflicts = periodicConflicts(nextSize, nextColors);
    setColors(nextColors);
    setIndex(0);
    setHotkeyNotice(null);
    if (nextConflicts[0]) {
      setSelectedCell(nextConflicts[0].from);
    } else {
      setSelectedCell([Math.floor(nextSize / 2), Math.floor(nextSize / 2)]);
    }
  };

  const paintCell = (cell: Hex, nextColor: number) => {
    if (simulation.isRunning) simulation.pause();
    const position = periodIndex(cell, size);
    setColors((previous) => previous.map((color, i) => (i === position ? nextColor : color)));
    setIndex(0);
  };

  const applyColorToSelected = (nextColor: number) => {
    setPaint(nextColor);
    setHotkeyNotice(null);
    paintCell(activeSelectedCell, nextColor);
  };

  useColorHotkeys({
    active: isActive,
    maxColors: 6,
    allowErase: true,
    onSelectColor: applyColorToSelected,
    onRejectedColor: (color) => {
      if (color === 6) {
        setHotkeyNotice(
          '6색 실험에서는 7번 색을 쓸 수 없어요. 7번 색이 왜 필요한지 "7색" 탭에서 바로 비교해 보세요!'
        );
      }
    },
  });

  const handleSelectCell = (cell: Hex) => {
    if (simulation.isRunning) simulation.pause();
    setSelectedCell(cell);
    setHotkeyNotice(null);
    if (paintOnClick) {
      paintCell(cell, paint);
    }
  };

  const goToConflict = (nextIndex: number) => {
    if (simulation.isRunning) simulation.pause();
    setIndex(nextIndex);
    const target = conflicts[nextIndex];
    if (target) {
      setSelectedCell(target.from);
    }
  };

  const isZoomedInFullscreen = expanded && panZoom.isZoomed;

  const activeMarked = isSimulating
    ? simulation.conflictPair
      ? [simulation.conflictPair[0], simulation.conflictPair[1]]
      : simulation.currentTile
        ? [simulation.currentTile]
        : undefined
    : current
      ? [current.from, current.to]
      : undefined;

  const activeSegment = isSimulating
    ? simulation.conflictPair
      ? unitWitness(simulation.conflictPair[0], simulation.conflictPair[1])
      : undefined
    : current
      ? unitWitness(current.from, current.to)
      : undefined;

  return (
    <>
      {isZoomedInFullscreen && (
        <CompactProofGuideBar
          targetLabel={`타일 (${activeSelectedCell[0] + 1}, ${activeSelectedCell[1] + 1})`}
          currentColor={selectedColor}
          colorCount={6}
          availability={availability}
          globalConflictCount={conflicts.length}
          onSelectColor={applyColorToSelected}
          allowErase
          onResetZoom={panZoom.resetZoom}
          zoomScale={panZoom.scale}
          onNextConflict={
            conflicts.length > 0
              ? () => goToConflict((safeIndex + 1) % conflicts.length)
              : undefined
          }
          onToggleFullGuide={() => setShowFullGuideInZoom((prev) => !prev)}
          showFullGuide={showFullGuideInZoom}
          extraControls={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button
                size="small"
                color={simulation.isRunning ? 'warning' : 'primary'}
                variant="contained"
                startIcon={
                  simulation.isRunning ? (
                    <PauseRoundedIcon fontSize="small" />
                  ) : (
                    <PlayArrowRoundedIcon fontSize="small" />
                  )
                }
                onClick={simulation.togglePlay}
                sx={{ minHeight: 30, px: 1, fontSize: '0.75rem', fontWeight: 700 }}
              >
                {simulation.isRunning
                  ? '일시정지'
                  : simulation.isCompleted
                    ? '다시 시작'
                    : '탐색 재생'}
              </Button>
              {isSimulating && (
                <Button
                  size="small"
                  color="inherit"
                  variant="outlined"
                  startIcon={<RestartAltRoundedIcon fontSize="small" />}
                  onClick={simulation.resetSimulation}
                  sx={{ minHeight: 30, px: 1, fontSize: '0.75rem' }}
                >
                  초기화
                </Button>
              )}
              <FormControlLabel
                sx={{ m: 0 }}
                control={
                  <Switch
                    size="small"
                    checked={paintOnClick}
                    onChange={(_, checked) => setPaintOnClick(checked)}
                  />
                }
                label={<Typography variant="caption">클릭 시 즉시 칠하기</Typography>}
              />
            </Box>
          }
        />
      )}

      {(!isZoomedInFullscreen || showFullGuideInZoom) && (
        <Box
          sx={{
            gridColumn: '1 / -1',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
          }}
        >
          <ColorPalette
            count={6}
            selected={paint}
            onSelect={applyColorToSelected}
            allowErase
            blockedColors={availability.blockedColors}
            showAvailability
            helperText="1~6 키로 선택한 타일을 바로 칠하고, 0 키로 지울 수 있어요. 빨간 ×는 거리 1 영역 안 이웃과 충돌하는 색이에요."
          />
          <FormControlLabel
            sx={{ m: 0 }}
            control={
              <Switch
                size="small"
                checked={paintOnClick}
                onChange={(_, checked) => setPaintOnClick(checked)}
              />
            }
            label={<Typography variant="caption">타일 누를 때 바로 칠하기</Typography>}
          />
        </Box>
      )}

      {hotkeyNotice && (
        <Box sx={{ gridColumn: '1 / -1' }}>
          <Alert severity="warning" sx={{ py: 0.5 }}>
            {hotkeyNotice}
          </Alert>
        </Box>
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
          label="반복되는 타일의 6색 색칠 실험"
          caption={
            isSimulating
              ? simulation.isCompleted
                ? '증명 완료! 6색으로는 어떤 조합으로도 거리 1 충돌을 피할 수 없음이 확인되었어요.'
                : `완전 탐색 진행 중 (스텝 ${simulation.stepCount} · 되돌아가기 ${simulation.backtrackCount}회) · ${simulation.statusMessage}`
              : expanded
                ? '타일을 누르면 거리 1 띠 영역(점선)과 주변 18칸이 표시돼요. Ctrl + 마우스 휠로 확대/축소하고 드래그해 이동하세요.'
                : '타일을 누르면 거리 1 띠 영역이 표시돼요. 우측 상단 "전체 화면으로 보기"에서 자유롭게 확대/이동해 보세요.'
          }
          panZoom={expanded ? panZoom : undefined}
        >
          <HexBoard
            min={-2}
            max={size + 1}
            editableSize={size}
            getColor={getColor}
            selectedCell={activeSelectedCell}
            onSelectCell={handleSelectCell}
            marked={activeMarked}
            segment={activeSegment}
            panZoom={expanded ? panZoom : undefined}
          />
        </ProofFigure>
      </Box>

      {(!isZoomedInFullscreen || showFullGuideInZoom) && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography component="h2" variant="h5">
            반복되는 6색 타일 배치
          </Typography>
          <Typography color="text.secondary">
            타일을 눌러 거리 1 영역을 확인하고, 1~6번 키로 색을 바꿔 보세요. 편집한 블록을 두 격자
            방향으로 반복해 블록 경계 너머의 충돌까지 검사해요.
          </Typography>

          {/* 6색 불가 완전 탐색 시뮬레이션 패널 */}
          <SixColorSearchSimulationPanel
            isRunning={simulation.isRunning}
            isCompleted={simulation.isCompleted}
            stepCount={simulation.stepCount}
            backtrackCount={simulation.backtrackCount}
            currentColor={simulation.currentColor}
            statusMessage={simulation.statusMessage}
            speedMs={simulation.speedMs}
            onTogglePlay={simulation.togglePlay}
            onStepForward={simulation.stepForward}
            onReset={simulation.resetSimulation}
            onSpeedChange={simulation.setSpeedMs}
          />

          <SelectionInsightCard
            targetLabel={`타일 (${activeSelectedCell[0] + 1}, ${activeSelectedCell[1] + 1})`}
            currentColor={selectedColor}
            regionSummary={`거리 1 영역에 걸리는 타일 ${distanceOneNeighbors.length}칸`}
            availability={availability}
            globalConflictCount={conflicts.length}
            deadEndMessage="거리 1 영역(18칸)에 이미 1~6번 색이 모두 들어가 있어서 어떤 색을 눌러도 충돌해요."
          />

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
            <TextField
              select
              id="hn-period-size"
              size="small"
              label="반복 크기"
              value={size}
              slotProps={{ select: { native: true } }}
              onChange={(event) => {
                const next = Number(event.target.value);
                setSize(next);
                load(mergedPattern(next), next);
              }}
              sx={{ minWidth: 106 }}
            >
              {periods.map((period) => (
                <option key={period} value={period}>
                  {period} × {period}
                </option>
              ))}
            </TextField>
            <Button
              color="inherit"
              variant="outlined"
              size="small"
              onClick={() => load(mergedPattern(size))}
            >
              7색에서 합치기
            </Button>
            <Button color="inherit" size="small" onClick={() => load(colors.map(() => UNCOLORED))}>
              전체 지우기
            </Button>
          </Box>

          <Alert severity={conflicts.length ? 'error' : empty ? 'info' : 'success'} role="status">
            주기당 충돌 타일 쌍 {conflicts.length}개 · 빈 칸 {empty}개
            {current && (
              <Typography variant="body2">
                {safeIndex + 1}/{conflicts.length} · {current.color + 1}번 색 · 두 점 사이 거리 1
              </Typography>
            )}
          </Alert>

          {current && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              <Button
                color="inherit"
                variant="outlined"
                size="small"
                disabled={safeIndex === 0}
                onClick={() => goToConflict(safeIndex - 1)}
              >
                이전 충돌 보기
              </Button>
              <Button
                color="inherit"
                variant="outlined"
                size="small"
                disabled={safeIndex === conflicts.length - 1}
                onClick={() => goToConflict(safeIndex + 1)}
              >
                다음 충돌 보기
              </Button>
            </Box>
          )}

          <Box sx={{ p: 1.5, borderRadius: 1.5, bgcolor: 'background.neutral' }}>
            <Typography variant="body2" color="text.secondary">
              반지름 0.4인 정육각형에서는 한 타일과 둘러싼 주변 18칸 중 어느 타일을 골라도 거리 1인
              점 쌍이 생겨요. 특히 맞닿은 6칸을 포함해 7개 타일이 서로 거리 1로 얽혀 있어서 이 타일
              모형은 반드시 7색이 필요해요.
            </Typography>
          </Box>
        </Box>
      )}
    </>
  );
}
