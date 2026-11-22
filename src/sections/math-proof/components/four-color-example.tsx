import type { Edge, Point } from '../geometry';

import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';

import data from '../data/heule-529.json';
import { useProofWorkspace } from './proof-workspace';
import { useSvgPanZoom } from '../hooks/use-svg-pan-zoom';
import { useColorHotkeys } from '../hooks/use-color-hotkeys';
import { SOURCE, COLORS, conflictEdges, summarizeColorAvailability } from '../geometry';
import {
  activate,
  edgePath,
  PaperLink,
  ProofFigure,
  graphBounds,
  ColorPalette,
  conflictColor,
  distanceRegionColor,
  SelectionInsightCard,
  CompactProofGuideBar,
} from './proof-graphics';

const points = data.points.map(([x, y]): Point => [x, y]);
const edges = data.edges.map(([a, b]): Edge => [a, b]);
const allEdgesPath = edgePath(points, edges);
const bounds = graphBounds(points, 0.22);

const adjacency: number[][] = Array.from({ length: points.length }, () => []);
edges.forEach(([a, b]) => {
  adjacency[a].push(b);
  adjacency[b].push(a);
});

function buildMergedColors(mergeInto: number): number[] {
  return data.colors.map((color) => (color === 4 ? mergeInto : color));
}

function findBestInitialVertex(vertexColors: readonly number[]): number {
  const conflicts = conflictEdges(edges, vertexColors);
  const conflictVertices = Array.from(new Set(conflicts.flatMap(([a, b]) => [a, b])));
  const trapped = conflictVertices.find((vertexIndex) => {
    const used = new Set(adjacency[vertexIndex].map((neighbor) => vertexColors[neighbor]));
    return used.size >= 4;
  });
  return trapped ?? conflictVertices[0] ?? 0;
}

export interface FourColorExampleProps {
  isActive: boolean;
}

export function FourColorExample({ isActive }: FourColorExampleProps) {
  const { expanded } = useProofWorkspace();
  const [mergeInto, setMergeInto] = useState(0);
  const [compare, setCompare] = useState(false);
  const [fourColors, setFourColors] = useState<number[]>(() => buildMergedColors(0));
  const [selected, setSelected] = useState<number>(() =>
    findBestInitialVertex(buildMergedColors(0))
  );
  const [hotkeyNotice, setHotkeyNotice] = useState<string | null>(null);
  const [showFullGuideInZoom, setShowFullGuideInZoom] = useState(false);

  const panZoom = useSvgPanZoom({
    baseViewBox: bounds,
    enabled: expanded,
  });

  const colors = compare ? data.colors : fourColors;
  const conflicts = useMemo(() => conflictEdges(edges, colors), [colors]);

  const selectedNeighbors = useMemo(() => adjacency[selected] ?? [], [selected]);
  const selectedNeighborSet = useMemo(() => new Set(selectedNeighbors), [selectedNeighbors]);
  const selectedIncidentEdges = useMemo(
    () => edges.filter(([a, b]) => a === selected || b === selected),
    [selected]
  );

  const colorCount = compare ? 5 : 4;
  const availability = useMemo(
    () =>
      summarizeColorAvailability({
        colorCount,
        neighbors: selectedNeighbors.map((neighborIndex) => ({
          label: `#${neighborIndex + 1}`,
          color: colors[neighborIndex],
        })),
      }),
    [colorCount, selectedNeighbors, colors]
  );

  const selectedHasConflict = availability.blockedColors.has(colors[selected]);
  const regionAccent = selectedHasConflict ? conflictColor : distanceRegionColor;

  const trappedVertices = useMemo(() => {
    if (compare) return [];
    const result: number[] = [];
    for (let i = 0; i < points.length; i += 1) {
      const used = new Set<number>();
      adjacency[i].forEach((neighbor) => {
        if (colors[neighbor] >= 0 && colors[neighbor] < 4) used.add(colors[neighbor]);
      });
      if (used.size >= 4) result.push(i);
    }
    return result;
  }, [compare, colors]);

  const applyColorToSelected = (nextColor: number) => {
    setHotkeyNotice(null);
    if (compare) {
      setCompare(false);
      const next = buildMergedColors(mergeInto);
      next[selected] = nextColor;
      setFourColors(next);
      return;
    }
    setFourColors((previous) =>
      previous.map((color, index) => (index === selected ? nextColor : color))
    );
  };

  useColorHotkeys({
    active: isActive,
    maxColors: 4,
    onSelectColor: applyColorToSelected,
    onRejectedColor: (color) => {
      if (color === 4) {
        setHotkeyNotice(
          '4색 실험에서는 5번 색을 쓸 수 없어요. 아래 "원래 5색 배치 보기"를 켜면 5색으로 충돌이 사라지는 걸 확인할 수 있어요.'
        );
      } else {
        setHotkeyNotice(`4색 실험에서는 1~4번 색만 사용할 수 있어요.`);
      }
    },
  });

  const handleMergeChange = (targetColor: number) => {
    const next = buildMergedColors(targetColor);
    setCompare(false);
    setMergeInto(targetColor);
    setFourColors(next);
    setSelected(findBestInitialVertex(next));
    setHotkeyNotice(null);
  };

  const jumpToNextConflict = () => {
    if (conflicts.length === 0) return;
    const conflictVertices = Array.from(new Set(conflicts.flatMap(([a, b]) => [a, b])));
    const currentIndex = conflictVertices.indexOf(selected);
    setSelected(conflictVertices[(currentIndex + 1) % conflictVertices.length]);
  };

  const jumpToTrappedVertex = () => {
    if (trappedVertices.length === 0) return;
    const currentIndex = trappedVertices.indexOf(selected);
    setSelected(trappedVertices[(currentIndex + 1) % trappedVertices.length]);
  };

  const [sx, sy] = points[selected];
  const isZoomedInFullscreen = expanded && panZoom.isZoomed;

  return (
    <>
      {isZoomedInFullscreen && (
        <CompactProofGuideBar
          targetLabel={`점 #${selected + 1}`}
          currentColor={colors[selected]}
          colorCount={colorCount}
          availability={availability}
          globalConflictCount={conflicts.length}
          onSelectColor={applyColorToSelected}
          onResetZoom={panZoom.resetZoom}
          zoomScale={panZoom.scale}
          onNextConflict={conflicts.length > 0 ? jumpToNextConflict : undefined}
          onToggleFullGuide={() => setShowFullGuideInZoom((prev) => !prev)}
          showFullGuide={showFullGuideInZoom}
          extraControls={
            <FormControlLabel
              sx={{ m: 0 }}
              control={
                <Switch
                  size="small"
                  checked={compare}
                  onChange={(_, value) => {
                    setCompare(value);
                    setHotkeyNotice(null);
                  }}
                />
              }
              label={<Typography variant="caption">원래 5색 보기</Typography>}
            />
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
          label="Heule 529 그래프"
          caption={
            expanded
              ? 'Ctrl + 마우스 휠로 확대/축소하고 드래그해 이동하세요. 선택한 점의 거리 1 원(점선)과 이웃 점들이 강조돼요.'
              : '우측 상단 "전체 화면으로 보기"를 누르면 점들이 전체 화면에 꽉 차고 자유롭게 확대/이동할 수 있어요.'
          }
          panZoom={expanded ? panZoom : undefined}
        >
          <Box
            component="svg"
            aria-label={`Heule 529 그래프, 같은 색끼리 연결된 변 ${conflicts.length}개`}
            viewBox={expanded ? panZoom.viewBox : bounds}
            sx={{
              display: 'block',
              width: '100%',
              height: expanded ? '100%' : 'var(--hn-plot-height, 395px)',
              maxHeight: '100%',
              color: 'text.secondary',
              touchAction: expanded ? 'none' : 'auto',
            }}
            {...(expanded ? panZoom.svgProps : {})}
          >
            <path
              d={allEdgesPath}
              fill="none"
              stroke="currentColor"
              opacity={0.14}
              vectorEffect="non-scaling-stroke"
              strokeWidth={0.6}
            />
            <g pointerEvents="none" aria-label="선택한 점에서 거리가 1인 원">
              <circle
                cx={sx}
                cy={-sy}
                r={1}
                fill="none"
                stroke={regionAccent}
                strokeOpacity={0.14}
                strokeWidth={10}
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={sx}
                cy={-sy}
                r={1}
                fill="none"
                stroke={regionAccent}
                strokeOpacity={0.9}
                strokeWidth={2}
                strokeDasharray="6 4"
                vectorEffect="non-scaling-stroke"
              />
            </g>
            <path
              d={edgePath(points, selectedIncidentEdges)}
              fill="none"
              stroke={regionAccent}
              opacity={0.55}
              vectorEffect="non-scaling-stroke"
              strokeWidth={1.6}
            />
            <path
              d={edgePath(points, conflicts)}
              fill="none"
              stroke={conflictColor}
              vectorEffect="non-scaling-stroke"
              strokeWidth={2.2}
            />
            {points.map(([x, y], index) => {
              const isSelected = index === selected;
              const isNeighbor = selectedNeighborSet.has(index);
              const isNeighborConflict = isNeighbor && colors[index] === colors[selected];
              const dotRadius = isSelected ? 0.056 : isNeighbor ? 0.036 : 0.017;

              return (
                <g
                  key={index}
                  transform={`translate(${x},${-y})`}
                  role="button"
                  tabIndex={isSelected || isNeighbor ? 0 : -1}
                  aria-label={`점 #${index + 1}, ${colors[index] + 1}번 색`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelected(index);
                    setHotkeyNotice(null);
                  }}
                  onKeyDown={(event) => activate(event, () => setSelected(index))}
                  style={{ cursor: 'pointer' }}
                >
                  <circle r={0.048} fill="transparent" />
                  {isNeighbor && (
                    <circle
                      r={0.054}
                      fill="none"
                      stroke={isNeighborConflict ? conflictColor : distanceRegionColor}
                      strokeWidth={isNeighborConflict ? 2.4 : 1.5}
                      vectorEffect="non-scaling-stroke"
                      pointerEvents="none"
                    />
                  )}
                  {isSelected && (
                    <circle
                      r={0.088}
                      fill="none"
                      stroke={regionAccent}
                      strokeWidth={2.5}
                      vectorEffect="non-scaling-stroke"
                      pointerEvents="none"
                    />
                  )}
                  <circle
                    r={dotRadius}
                    fill={COLORS[colors[index]]}
                    stroke={isSelected ? 'white' : isNeighbor ? 'white' : 'none'}
                    strokeWidth={isSelected ? 2.2 : 1}
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
            })}
          </Box>
        </ProofFigure>
      </Box>

      {(!isZoomedInFullscreen || showFullGuideInZoom) && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography component="h2" variant="h5">
            Heule의 529점 반례
          </Typography>
          <Typography color="text.secondary">
            2018년 오브리 드 그레이는 4색이 불가능한 단위거리 그래프를 발견했고, 마레인 Heule가
            529점으로 줄였어요. 점을 눌러 거리 1 원 위의 이웃 색을 확인하고 1~4번 키로 직접 고쳐
            보세요.
          </Typography>

          <SelectionInsightCard
            targetLabel={`점 #${selected + 1}`}
            currentColor={colors[selected]}
            regionSummary={`거리 1 원 위의 이웃 점 ${selectedNeighbors.length}개`}
            availability={availability}
            globalConflictCount={conflicts.length}
            deadEndMessage={`점 #${selected + 1}의 거리 1 원 위에 1~4번 색을 쓰는 이웃이 모두 있어요. 어떤 색으로 바꿔도 바로 충돌해요.`}
            safeMessage="원래 5색 배치에서는 529개 점 모두 거리 1 충돌이 없어요."
          />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="body2" fontWeight={700}>
              선택한 점 #{selected + 1}의 색 바꿔 보기 (1~4 키)
            </Typography>
            <ColorPalette
              count={4}
              selected={compare ? -1 : colors[selected]}
              onSelect={applyColorToSelected}
              blockedColors={availability.blockedColors}
              showAvailability
              helperText="충돌하는 점의 색을 바꿔도 이웃 점과 연쇄적으로 충돌이 이어져요."
            />
            {hotkeyNotice && (
              <Alert severity="warning" sx={{ py: 0.5 }}>
                {hotkeyNotice}
              </Alert>
            )}
          </Box>

          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 1,
              p: 1.25,
              borderRadius: 1.5,
              bgcolor: 'background.neutral',
            }}
          >
            <Typography variant="caption" color="text.secondary" fontWeight={700}>
              5번 색 합치기 기준:
            </Typography>
            {[0, 1, 2, 3].map((colorIndex) => (
              <Button
                key={colorIndex}
                size="small"
                color="inherit"
                variant={!compare && mergeInto === colorIndex ? 'contained' : 'outlined'}
                onClick={() => handleMergeChange(colorIndex)}
                sx={{ minWidth: 52, py: 0.25 }}
              >
                {colorIndex + 1}번
              </Button>
            ))}
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
            <FormControlLabel
              sx={{ mr: 1 }}
              control={
                <Switch
                  checked={compare}
                  onChange={(_, value) => {
                    setCompare(value);
                    setHotkeyNotice(null);
                  }}
                />
              }
              label="원래 5색 배치 보기"
            />
            {!compare && conflicts.length > 0 && (
              <Button color="inherit" variant="outlined" size="small" onClick={jumpToNextConflict}>
                다음 충돌 점 보기
              </Button>
            )}
            {!compare && trappedVertices.length > 0 && (
              <Button color="inherit" variant="outlined" size="small" onClick={jumpToTrappedVertex}>
                4색 다 막힌 점 찾기 ({trappedVertices.length})
              </Button>
            )}
            {!compare && (
              <Button color="inherit" size="small" onClick={() => handleMergeChange(mergeInto)}>
                합치기 상태로 되돌리기
              </Button>
            )}
          </Box>

          <Typography
            role="status"
            color={conflicts.length > 0 ? 'error.main' : 'success.main'}
            fontWeight={700}
          >
            {compare ? '5색 원본 배치' : `4색 테스트 배치 (5번 → ${mergeInto + 1}번)`} · 전체 충돌{' '}
            {conflicts.length}개
          </Typography>
          <Typography variant="body2" color="text.secondary">
            직접 색을 바꿔 보는 실험은 충돌이 계속 옮겨 다니는 걸 보여 줘요. 어떤 4색 배치도
            불가능한 이유는 SAT 증명으로 완전히 검증돼 있어요.
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>
            <PaperLink href={SOURCE.deGrey}>de Grey 논문</PaperLink>
            <PaperLink href={SOURCE.heule}>Heule 논문</PaperLink>
            <PaperLink href={SOURCE.heuleData}>좌표·간선·SAT 증명 파일</PaperLink>
          </Box>
        </Box>
      )}
    </>
  );
}
