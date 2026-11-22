import { useState } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';

import { useProofWorkspace } from './proof-workspace';
import { useSvgPanZoom } from '../hooks/use-svg-pan-zoom';
import { useColorHotkeys } from '../hooks/use-color-hotkeys';
import {
  GraphSvg,
  ProofFigure,
  graphBounds,
  ColorPalette,
  SelectionInsightCard,
  CompactProofGuideBar,
} from './proof-graphics';
import {
  MOSER,
  TRIANGLE,
  unitEdges,
  UNCOLORED,
  MOSER_LABELS,
  conflictEdges,
  neighborIndices,
  summarizeColorAvailability,
} from '../geometry';

const examples = {
  2: {
    points: TRIANGLE,
    labels: ['A', 'B', 'C'],
    initial: [0, 1, 0],
    initialSelected: 2,
    title: '정삼각형에는 세 색이 필요해요',
    explanation:
      '한 변이 1인 정삼각형의 세 꼭짓점은 서로 모두 거리가 1이에요. 두 색만 쓰면 적어도 두 꼭짓점이 같은 색을 써야 해서 반드시 충돌해요.',
    deadEnd:
      '정삼각형은 세 점이 모두 서로 거리 1로 연결돼 있어요. 나머지 두 점이 1번·2번 색을 다 써서 어떤 키를 눌러도 충돌해요.',
  },
  3: {
    points: MOSER,
    labels: MOSER_LABELS,
    initial: [0, 1, 2, 0, 1, 2, 0],
    initialSelected: 6,
    title: '모저 스핀들에는 네 색이 필요해요',
    explanation:
      '변을 공유하는 두 정삼각형을 세 색으로 칠하면 맞은편 꼭짓점은 같은 색이 강제돼요. 두 마름모에 적용하면 O, T, uT가 모두 같은 색이 되는데, T와 uT 사이의 거리도 1이에요.',
    deadEnd:
      '거리 1인 이웃들이 이미 1번·2번·3번 색을 모두 쓰고 있어요. 다른 점을 고쳐 봐도 결국 어느 한 변에서 충돌이 생겨요.',
  },
};

const triangleEdges = unitEdges(TRIANGLE);
const spindleEdges = unitEdges(MOSER);

export interface SmallGraphExampleProps {
  count: 2 | 3;
  isActive: boolean;
}

export function SmallGraphExample({ count, isActive }: SmallGraphExampleProps) {
  const { expanded } = useProofWorkspace();
  const example = examples[count];
  const edges = count === 2 ? triangleEdges : spindleEdges;
  const [paint, setPaint] = useState(0);
  const [colors, setColors] = useState<number[]>(example.initial);
  const [selected, setSelected] = useState<number>(example.initialSelected);
  const [paintOnClick, setPaintOnClick] = useState(false);
  const [hotkeyNotice, setHotkeyNotice] = useState<string | null>(null);
  const [showFullGuideInZoom, setShowFullGuideInZoom] = useState(false);

  const baseBounds = graphBounds(example.points, count === 2 ? 0.48 : 0.42);
  const panZoom = useSvgPanZoom({
    baseViewBox: baseBounds,
    enabled: expanded,
  });

  const conflicts = conflictEdges(edges, colors);
  const selectedNeighbors = neighborIndices(edges, selected);
  const availability = summarizeColorAvailability({
    colorCount: count,
    neighbors: selectedNeighbors.map((neighborIndex) => ({
      label: example.labels[neighborIndex],
      color: colors[neighborIndex],
    })),
  });

  const applyColorToSelected = (nextColor: number) => {
    setPaint(nextColor);
    setHotkeyNotice(null);
    setColors((previous) =>
      previous.map((color, index) => (index === selected ? nextColor : color))
    );
  };

  useColorHotkeys({
    active: isActive,
    maxColors: count,
    allowErase: true,
    onSelectColor: applyColorToSelected,
    onRejectedColor: (color) => {
      setHotkeyNotice(
        `${count}색 실험에서는 1~${count}번 색만 쓸 수 있어요. ${color + 1}번 색이 필요하다는 뜻이에요!`
      );
    },
  });

  const handlePointClick = (index: number) => {
    setSelected(index);
    setHotkeyNotice(null);
    if (paintOnClick) {
      setColors((previous) => previous.map((color, i) => (i === index ? paint : color)));
    }
  };

  const jumpToNextConflict = () => {
    if (conflicts.length === 0) return;
    const conflictVertices = Array.from(new Set(conflicts.flatMap(([a, b]) => [b, a])));
    const currentIndex = conflictVertices.indexOf(selected);
    const nextVertex = conflictVertices[(currentIndex + 1) % conflictVertices.length];
    setSelected(nextVertex);
  };

  // 전체 화면 상태에서 확대를 했을 때 상단 요약 바 표시
  const isZoomedInFullscreen = expanded && panZoom.isZoomed;

  return (
    <>
      {isZoomedInFullscreen && (
        <CompactProofGuideBar
          targetLabel={`점 ${example.labels[selected]}`}
          currentColor={colors[selected]}
          colorCount={count}
          availability={availability}
          globalConflictCount={conflicts.length}
          onSelectColor={applyColorToSelected}
          allowErase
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
                  checked={paintOnClick}
                  onChange={(_, checked) => setPaintOnClick(checked)}
                />
              }
              label={<Typography variant="caption">클릭 시 즉시 칠하기</Typography>}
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
          label={count === 2 ? '정삼각형' : '모저 스핀들'}
          caption={
            expanded
              ? '점을 누르면 거리 1 원이 표시돼요. Ctrl + 마우스 휠로 확대/축소하고 드래그해 이동할 수 있어요.'
              : '점을 누르면 거리 1 원이 표시돼요. 우측 상단 "전체 화면으로 보기"에서 자유롭게 확대/이동해 보세요.'
          }
          panZoom={expanded ? panZoom : undefined}
        >
          <GraphSvg
            points={example.points}
            edges={edges}
            labels={example.labels}
            colors={colors}
            conflicts={conflicts}
            selected={selected}
            onPoint={handlePointClick}
            bounds={baseBounds}
            panZoom={expanded ? panZoom : undefined}
          />
        </ProofFigure>
      </Box>

      {(!isZoomedInFullscreen || showFullGuideInZoom) && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography component="h2" variant="h5">
            {example.title}
          </Typography>
          <Typography color="text.secondary">{example.explanation}</Typography>

          <SelectionInsightCard
            targetLabel={`점 ${example.labels[selected]}`}
            currentColor={colors[selected]}
            regionSummary={`거리 1인 이웃 점 ${selectedNeighbors.length}개`}
            availability={availability}
            globalConflictCount={conflicts.length}
            deadEndMessage={example.deadEnd}
          />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
              }}
            >
              <Typography variant="body2" fontWeight={700}>
                점 {example.labels[selected]}에 색 칠하기 (1~{count} 키 · 0 지우개)
              </Typography>
              <FormControlLabel
                sx={{ m: 0 }}
                control={
                  <Switch
                    size="small"
                    checked={paintOnClick}
                    onChange={(_, checked) => setPaintOnClick(checked)}
                  />
                }
                label={<Typography variant="caption">점 누를 때 바로 칠하기</Typography>}
              />
            </Box>
            <ColorPalette
              count={count}
              selected={paint}
              onSelect={applyColorToSelected}
              allowErase
              blockedColors={availability.blockedColors}
              showAvailability
              helperText="빨간 ×가 붙은 색은 거리 1 이웃이 이미 쓰고 있어요. 직접 눌러 충돌을 확인해 보세요."
            />
            {hotkeyNotice && (
              <Alert severity="warning" sx={{ py: 0.5 }}>
                {hotkeyNotice}
              </Alert>
            )}
          </Box>

          <Typography
            role="status"
            color={conflicts.length > 0 ? 'error.main' : 'success.main'}
            fontWeight={700}
          >
            {conflicts.length > 0
              ? `전체 충돌 ${conflicts.length}개 · ${conflicts
                  .map(([a, b]) => `${example.labels[a]}–${example.labels[b]}`)
                  .join(', ')}`
              : '현재 칠해진 점들 사이에는 충돌이 없어요. 남은 점을 모두 칠해 보세요!'}
          </Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
            {conflicts.length > 0 && (
              <Button color="inherit" variant="outlined" size="small" onClick={jumpToNextConflict}>
                다음 충돌 점 보기
              </Button>
            )}
            <Button
              color="inherit"
              variant="outlined"
              size="small"
              onClick={() => {
                setColors(example.initial);
                setSelected(example.initialSelected);
                setHotkeyNotice(null);
                panZoom.resetZoom();
              }}
            >
              초기 배치로 되돌리기
            </Button>
            <Button
              color="inherit"
              size="small"
              onClick={() => {
                setColors(example.points.map(() => UNCOLORED));
                setSelected(0);
                setHotkeyNotice(null);
              }}
            >
              모두 비우고 직접 칠하기
            </Button>
          </Box>
        </Box>
      )}
    </>
  );
}
