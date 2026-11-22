import type { Point } from '../geometry';

import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';

import { useProofWorkspace } from './proof-workspace';
import { useSvgPanZoom } from '../hooks/use-svg-pan-zoom';
import { useColorHotkeys } from '../hooks/use-color-hotkeys';
import { PointAdditionSimulationPanel } from './point-addition-simulation-panel';
import { usePointAdditionSimulation } from '../hooks/use-point-addition-simulation';
import {
  MOSER,
  SOURCE,
  unitEdges,
  UNCOLORED,
  conflictEdges,
  neighborIndices,
  summarizeColorAvailability,
} from '../geometry';
import {
  GraphSvg,
  PaperLink,
  ProofFigure,
  graphBounds,
  ColorPalette,
  SelectionInsightCard,
  CompactProofGuideBar,
} from './proof-graphics';

const PRESET_ANGLES = [0, 60, 120, 180, 240, 300] as const;

export interface SixColorPointsProps {
  isActive: boolean;
}

export function SixColorPoints({ isActive }: SixColorPointsProps) {
  const { expanded } = useProofWorkspace();
  const [points, setPoints] = useState<Point[]>(MOSER);
  const [colors, setColors] = useState<number[]>([0, 1, 2, 3, 4, 5, 1]);
  const [selected, setSelected] = useState(0);
  const [paint, setPaint] = useState(0);
  const [angle, setAngle] = useState(60);
  const [hotkeyNotice, setHotkeyNotice] = useState<string | null>(null);
  const [showFullGuideInZoom, setShowFullGuideInZoom] = useState(false);

  // 점 추가 시뮬레이션
  const simulation = usePointAdditionSimulation({
    onStepChange: (_step, newPoints) => {
      if (newPoints.length > 0) {
        setSelected(newPoints.length - 1);
      }
    },
  });

  const isSimulating = simulation.isRunning || simulation.currentStepIndex > 0;

  const activePoints =
    isSimulating && simulation.currentPoints.length > 0 ? simulation.currentPoints : points;
  const activeColors =
    isSimulating && simulation.currentPoints.length > 0 ? simulation.currentColors : colors;
  const activeLabels =
    isSimulating && simulation.currentPoints.length > 0
      ? simulation.currentLabels
      : activePoints.map((_, index) => String.fromCharCode(65 + index));

  const edges = unitEdges(activePoints);
  const conflicts = conflictEdges(edges, activeColors);
  const safeSelected = Math.min(selected, Math.max(0, activePoints.length - 1));

  const [x, y] = activePoints[safeSelected] ?? [0, 0];
  const theta = (angle * Math.PI) / 180;
  const candidate: Point = [x + Math.cos(theta), y + Math.sin(theta)];
  const duplicate = activePoints.some(
    ([otherX, otherY]) => Math.hypot(otherX - candidate[0], otherY - candidate[1]) < 1e-8
  );

  const baseBounds = useMemo(
    () => graphBounds([...activePoints, [x - 1, y - 1], [x + 1, y + 1]], 0.35),
    [activePoints, x, y]
  );

  const panZoom = useSvgPanZoom({
    baseViewBox: baseBounds,
    enabled: expanded,
  });

  const selectedNeighbors = neighborIndices(edges, safeSelected);
  const availability = summarizeColorAvailability({
    colorCount: 6,
    neighbors: selectedNeighbors.map((neighborIndex) => ({
      label: activeLabels[neighborIndex] ?? String(neighborIndex + 1),
      color: activeColors[neighborIndex] ?? UNCOLORED,
    })),
  });

  const applyColorToSelected = (nextColor: number) => {
    if (simulation.isRunning) simulation.pause();
    setPaint(nextColor);
    setHotkeyNotice(null);
    setColors((previous) => previous.map((color, i) => (i === safeSelected ? nextColor : color)));
  };

  useColorHotkeys({
    active: isActive,
    maxColors: 6,
    allowErase: true,
    onSelectColor: applyColorToSelected,
    onRejectedColor: () => {
      setHotkeyNotice('6색 실험에서는 1~6번 색만 사용할 수 있어요.');
    },
  });

  const addPoint = () => {
    if (simulation.isRunning) simulation.pause();
    simulation.resetSimulation();
    if (duplicate || points.length >= 26) return;
    setPoints([...points, candidate]);
    setColors([...colors, UNCOLORED]);
    setSelected(points.length);
    setHotkeyNotice(null);
  };

  const isZoomedInFullscreen = expanded && panZoom.isZoomed;

  return (
    <>
      {isZoomedInFullscreen && (
        <CompactProofGuideBar
          targetLabel={`점 ${activeLabels[safeSelected] ?? ''}`}
          currentColor={activeColors[safeSelected] ?? UNCOLORED}
          colorCount={6}
          availability={availability}
          globalConflictCount={conflicts.length}
          onSelectColor={applyColorToSelected}
          allowErase
          onResetZoom={panZoom.resetZoom}
          zoomScale={panZoom.scale}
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
                    : '점 추가 재생'}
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
            </Box>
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
          label="단위거리 점 그래프 실험"
          caption={
            isSimulating
              ? simulation.isCompleted
                ? '증명 완료! 중심점 Z의 거리 1 이웃에 1~6번 색이 모두 있어 어떤 색을 칠해도 충돌해요.'
                : `${simulation.currentStepIndex}/${simulation.totalSteps}단계: ${simulation.activeItem?.headline ?? ''}`
              : expanded
                ? '점을 누르면 거리 1 원이 표시돼요. Ctrl + 마우스 휠로 확대/축소하고 드래그해 이동하세요.'
                : '점을 누르면 거리 1 원이 표시돼요. 우측 상단 "전체 화면으로 보기"에서 자유롭게 확대/이동해 보세요.'
          }
          panZoom={expanded ? panZoom : undefined}
        >
          <GraphSvg
            points={activePoints}
            edges={edges}
            labels={activeLabels}
            colors={activeColors}
            conflicts={conflicts}
            selected={safeSelected}
            onPoint={(index) => {
              if (simulation.isRunning) simulation.pause();
              setSelected(index);
              setHotkeyNotice(null);
            }}
            bounds={baseBounds}
            radius={0.09}
            panZoom={expanded ? panZoom : undefined}
          >
            {!isSimulating && (
              <circle
                cx={candidate[0]}
                cy={-candidate[1]}
                r={0.09}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeDasharray="2 2"
                vectorEffect="non-scaling-stroke"
                pointerEvents="none"
              />
            )}
          </GraphSvg>
        </ProofFigure>
      </Box>

      {(!isZoomedInFullscreen || showFullGuideInZoom) && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography component="h2" variant="h5">
            직접 만든 단위거리 그래프
          </Typography>
          <Typography color="text.secondary">
            기준점에서 거리 1인 새 점을 배치하고, 1~6번 키로 색을 바꿔 보세요. 모든 단위거리 변과
            충돌 여부가 실시간으로 검사돼요.
          </Typography>

          {/* 점 추가로 6색 불가 증명 시뮬레이션 패널 */}
          <PointAdditionSimulationPanel
            currentStepIndex={simulation.currentStepIndex}
            totalSteps={simulation.totalSteps}
            isRunning={simulation.isRunning}
            isCompleted={simulation.isCompleted}
            speedMs={simulation.speedMs}
            activeItem={simulation.activeItem}
            attemptedColor={simulation.attemptedColor}
            onTogglePlay={simulation.togglePlay}
            onStepForward={simulation.stepForward}
            onStepBackward={simulation.stepBackward}
            onReset={simulation.resetSimulation}
            onSpeedChange={simulation.setSpeedMs}
          />

          <SelectionInsightCard
            targetLabel={`점 ${activeLabels[safeSelected] ?? ''}`}
            currentColor={activeColors[safeSelected] ?? UNCOLORED}
            regionSummary={`거리 1인 이웃 점 ${selectedNeighbors.length}개`}
            availability={availability}
            globalConflictCount={conflicts.length}
            deadEndMessage={`점 ${activeLabels[safeSelected] ?? ''}의 거리 1 원 위에 1~6번 색 이웃이 모두 있어요!`}
          />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="body2" fontWeight={700}>
              선택한 점 {activeLabels[safeSelected] ?? ''} 칠하기 (1~6 키 · 0 지우개)
            </Typography>
            <ColorPalette
              count={6}
              selected={paint}
              onSelect={applyColorToSelected}
              allowErase
              blockedColors={availability.blockedColors}
              showAvailability
              helperText="색 버튼이나 숫자 1~6 키를 누르면 선택한 점에 바로 칠해져요."
            />
            {hotkeyNotice && (
              <Alert severity="warning" sx={{ py: 0.5 }}>
                {hotkeyNotice}
              </Alert>
            )}
          </Box>

          <Box
            sx={{
              p: 1.5,
              borderRadius: 1.5,
              border: 1,
              borderColor: 'divider',
              display: 'flex',
              flexDirection: 'column',
              gap: 1.25,
            }}
          >
            <Typography id="hn-point-angle" variant="body2" fontWeight={700}>
              거리 1 원 위 새 점 각도: {angle}°
            </Typography>
            <Slider
              value={angle}
              min={0}
              max={359}
              step={1}
              aria-labelledby="hn-point-angle"
              onChange={(_, value) => setAngle(value as number)}
            />
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, alignItems: 'center' }}>
              {PRESET_ANGLES.map((preset) => (
                <Button
                  key={preset}
                  size="small"
                  color="inherit"
                  variant={angle === preset ? 'contained' : 'outlined'}
                  onClick={() => setAngle(preset)}
                  sx={{ minWidth: 46, py: 0.25 }}
                >
                  {preset}°
                </Button>
              ))}
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              <Button
                variant="contained"
                color="primary"
                size="small"
                disabled={duplicate || activePoints.length >= 26}
                onClick={addPoint}
              >
                거리 1 새 점 추가하기
              </Button>
              <Button
                color="inherit"
                variant="outlined"
                size="small"
                onClick={() => {
                  simulation.resetSimulation();
                  setPoints(MOSER);
                  setColors([0, 1, 2, 3, 4, 5, 1]);
                  setSelected(0);
                  setHotkeyNotice(null);
                  panZoom.resetZoom();
                }}
              >
                모저 스핀들로 되돌리기
              </Button>
              <Button
                color="inherit"
                size="small"
                onClick={() => {
                  simulation.resetSimulation();
                  setPoints([[0, 0]]);
                  setColors([UNCOLORED]);
                  setSelected(0);
                  setHotkeyNotice(null);
                  panZoom.resetZoom();
                }}
              >
                점 하나부터 시작하기
              </Button>
            </Box>
          </Box>

          <Alert
            severity={
              conflicts.length
                ? 'error'
                : activeColors.filter((c) => c !== UNCOLORED).length === activePoints.length
                  ? 'success'
                  : 'info'
            }
            role="status"
          >
            점 {activeColors.filter((c) => c !== UNCOLORED).length}/{activePoints.length}개 색칠 ·
            단위거리 변 {edges.length}개 · 충돌 {conflicts.length}개
          </Alert>
          <Typography variant="body2" color="text.secondary">
            검사 결과는 화면의 유한한 점에만 적용돼요. 6색으로 평면 전체를 칠할 수 있는지는 아직
            열린 문제예요.
          </Typography>
          <Box>
            <PaperLink href={SOURCE.five}>평면 색수의 범위</PaperLink>
          </Box>
        </Box>
      )}
    </>
  );
}
