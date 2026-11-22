import { useState } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { useProofWorkspace } from './proof-workspace';
import { useSvgPanZoom } from '../hooks/use-svg-pan-zoom';
import { useColorHotkeys } from '../hooks/use-color-hotkeys';
import {
  GraphSvg,
  PaperLink,
  ProofFigure,
  ColorPalette,
  SelectionInsightCard,
  CompactProofGuideBar,
} from './proof-graphics';
import {
  SOURCE,
  unitEdges,
  UNCOLORED,
  MOSER_LABELS,
  PLACED_MOSER,
  conflictEdges,
  neighborIndices,
  threeLabelRegion,
  summarizeColorAvailability,
} from '../geometry';

const edges = unitEdges(PLACED_MOSER);
const forcedColors = [0, 1, 2, 0, 1, 2, 0];
const excludedColors = new Set([3, 4]);
const bounds = '-2.14 -2.14 4.28 4.28';

// For each ray, the paper's strict inequality determines its angular half-width at radius r.
function regionBoundary(angle: number, min: number, max: number) {
  const radii = Array.from({ length: 97 }, (_, index) => min + ((max - min) * index) / 96);
  const polar = (radius: number, sign: number) => {
    const l = radius * radius;
    const halfWidth = Math.asin(Math.min(1, Math.sqrt(1 - l / 4) * Math.abs(l - 1))) / 3;
    const a = angle + sign * halfWidth;
    return `${(radius * Math.cos(a)).toFixed(5)},${(-radius * Math.sin(a)).toFixed(5)}`;
  };
  return `M${radii.map((r) => polar(r, 1)).join('L')}L${radii
    .reverse()
    .map((r) => polar(r, -1))
    .join('L')}Z`;
}

const rays = Array.from({ length: 6 }, (_, index) => (index * Math.PI) / 3);
const regionPath = rays
  .map((angle) => regionBoundary(angle, 0, 1) + regionBoundary(angle, 1, 2))
  .join('');

const steps = [
  {
    title: '임의의 5색 배치를 약한 가측 색칠로 옮겨요',
    description:
      '논문의 정리 1.3은 올바른 색칠이 존재하면, 출발점과 방향을 거의 어디서나 골랐을 때 같은 색의 단위거리 쌍을 피하는 가측 색칠도 존재함을 보여요.',
  },
  {
    title: '색 경계의 순환은 세 가지 길이 중 하나예요',
    description:
      '색이 바뀌는 경계에서 순환을 끌어내요. 길이 5는 단위원 둘레 여섯 위치의 색이 어긋나고, 길이 4는 마주 보는 쌍의 교대 규칙이 모순돼요.',
  },
  {
    title: '길이 3인 경우에는 모저 스핀들이 들어가요',
    description:
      '보라색 영역 안에서는 두 색(4번·5번)이 배제돼 3색만 남아요. 그 안에 스핀들의 일곱 점을 모두 놓을 수 있고, 3색으로 칠하면 반드시 충돌해요.',
  },
];

export interface FiveColorExampleProps {
  isActive: boolean;
}

export function FiveColorExample({ isActive }: FiveColorExampleProps) {
  const { expanded } = useProofWorkspace();
  const [selected, setSelected] = useState(6);
  const [colors, setColors] = useState<number[]>(forcedColors);
  const [paint, setPaint] = useState(0);
  const [hotkeyNotice, setHotkeyNotice] = useState<string | null>(null);
  const [showFullGuideInZoom, setShowFullGuideInZoom] = useState(false);

  const panZoom = useSvgPanZoom({
    baseViewBox: bounds,
    enabled: expanded,
  });

  const conflicts = conflictEdges(edges, colors);
  const { left, right, inside } = threeLabelRegion(PLACED_MOSER[selected]);
  const selectedNeighbors = neighborIndices(edges, selected);
  const availability = summarizeColorAvailability({
    colorCount: 5,
    neighbors: selectedNeighbors.map((neighborIndex) => ({
      label: MOSER_LABELS[neighborIndex],
      color: colors[neighborIndex],
    })),
    excludedColors: [3, 4],
  });

  const applyColorToSelected = (nextColor: number) => {
    setPaint(nextColor);
    setHotkeyNotice(null);
    setColors((previous) =>
      previous.map((color, index) => (index === selected ? nextColor : color))
    );
  };

  const handleExcludedAttempt = (color: number) => {
    setHotkeyNotice(
      `${color + 1}번 색은 보라색 영역 안에서 배제돼 쓸 수 없어요. 남은 1~3번 색만으로 칠해 보세요!`
    );
  };

  useColorHotkeys({
    active: isActive,
    maxColors: 5,
    allowErase: true,
    excludedColors,
    onSelectColor: applyColorToSelected,
    onRejectedColor: (color, reason) => {
      if (reason === 'excluded') {
        handleExcludedAttempt(color);
      } else {
        setHotkeyNotice(`5색 증명 실험에서는 1~5번 중 허용된 1~3번 색만 쓸 수 있어요.`);
      }
    },
  });

  const jumpToNextConflict = () => {
    if (conflicts.length === 0) return;
    const conflictVertices = Array.from(new Set(conflicts.flatMap(([b, a]) => [b, a])));
    const currentIndex = conflictVertices.indexOf(selected);
    setSelected(conflictVertices[(currentIndex + 1) % conflictVertices.length]);
  };

  const isZoomedInFullscreen = expanded && panZoom.isZoomed;

  return (
    <>
      {isZoomedInFullscreen && (
        <CompactProofGuideBar
          targetLabel={`점 ${MOSER_LABELS[selected]}`}
          currentColor={colors[selected]}
          colorCount={5}
          availability={availability}
          globalConflictCount={conflicts.length}
          onSelectColor={applyColorToSelected}
          allowErase
          onResetZoom={panZoom.resetZoom}
          zoomScale={panZoom.scale}
          onNextConflict={conflicts.length > 0 ? jumpToNextConflict : undefined}
          onToggleFullGuide={() => setShowFullGuideInZoom((prev) => !prev)}
          showFullGuide={showFullGuideInZoom}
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
          label="논문의 세 색 영역과 그 안에 배치한 모저 스핀들"
          caption={
            expanded
              ? '보라색 영역에서는 4번·5번 색이 배제돼요. Ctrl + 마우스 휠로 확대/축소하고 드래그해 살펴보세요.'
              : '보라색 영역에서는 4번·5번 색이 배제돼요. 우측 상단 "전체 화면으로 보기"에서 자유롭게 확대/이동해 보세요.'
          }
          panZoom={expanded ? panZoom : undefined}
        >
          <GraphSvg
            points={PLACED_MOSER}
            edges={edges}
            labels={MOSER_LABELS}
            selected={selected}
            onPoint={(index) => {
              setSelected(index);
              setHotkeyNotice(null);
            }}
            colors={colors}
            conflicts={conflicts}
            bounds={bounds}
            radius={0.092}
            panZoom={expanded ? panZoom : undefined}
          >
            <path d={regionPath} fill="#8761d1" fillOpacity={0.28} />
            {[1, 2].map((r) => (
              <circle
                key={r}
                cx={0}
                cy={0}
                r={r}
                fill="none"
                stroke="currentColor"
                opacity={0.22}
                strokeDasharray="3 4"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {rays.map((angle) => (
              <line
                key={angle}
                x1={0}
                y1={0}
                x2={2 * Math.cos(angle)}
                y2={-2 * Math.sin(angle)}
                stroke="currentColor"
                opacity={0.2}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </GraphSvg>
        </ProofFigure>
      </Box>

      {(!isZoomedInFullscreen || showFullGuideInZoom) && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography component="h2" variant="h5">
            5색을 가정하면 세 색짜리 모순이 생겨요
          </Typography>

          <SelectionInsightCard
            targetLabel={`점 ${MOSER_LABELS[selected]}`}
            currentColor={colors[selected]}
            regionSummary={`거리 1인 이웃 점 ${selectedNeighbors.length}개 · ${inside ? '보라색 영역 내부' : '영역 외부'}`}
            availability={availability}
            globalConflictCount={conflicts.length}
            deadEndMessage="4번·5번 색이 보라색 영역에서 빠지고, 남은 1~3번 색은 거리 1 이웃들이 모두 쓰고 있어서 칠할 색이 없어요."
            extraContent={
              <Typography variant="caption" color="text.secondary">
                논문 다항식 조건 · P ≈ {left.toPrecision(4)} &lt; P′ ≈ {right.toPrecision(4)}
              </Typography>
            }
          />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="body2" fontWeight={700}>
              보라색 영역에서 남은 색으로 점 {MOSER_LABELS[selected]} 칠하기 (1~3 키 · 0 지우개)
            </Typography>
            <ColorPalette
              count={5}
              selected={paint}
              onSelect={applyColorToSelected}
              allowErase
              blockedColors={availability.blockedColors}
              excludedColors={excludedColors}
              onExcludedSelect={handleExcludedAttempt}
              showAvailability
              helperText="4번·5번 키를 눌러 보면 왜 5색이 3색 문제로 줄어드는지 바로 확인할 수 있어요."
            />
            {hotkeyNotice && (
              <Alert severity="warning" sx={{ py: 0.5 }}>
                {hotkeyNotice}
              </Alert>
            )}
          </Box>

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
                setColors(forcedColors);
                setSelected(6);
                setHotkeyNotice(null);
                panZoom.resetZoom();
              }}
            >
              강제 충돌 배치 보기
            </Button>
            <Button
              color="inherit"
              size="small"
              onClick={() => {
                setColors(PLACED_MOSER.map(() => UNCOLORED));
                setSelected(0);
                setHotkeyNotice(null);
              }}
            >
              비우고 직접 칠하기
            </Button>
          </Box>

          <Box component="ol" sx={{ m: 0, pl: 2.5, display: 'grid', gap: 1.25 }}>
            {steps.map(({ title, description }) => (
              <Box component="li" key={title}>
                <Typography fontWeight={700} variant="body2">
                  {title}
                </Typography>
                <Typography color="text.secondary" variant="body2">
                  {description}
                </Typography>
              </Box>
            ))}
          </Box>

          <Typography variant="body2" color="text.secondary">
            엄밀한 영역 포함은 논문의 7점 인증을 따라요. 공통으로 아주 조금 평행이동하면 측도 0인
            예외를 모두 피하면서 단위거리 변을 유지할 수 있어요.
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>
            <PaperLink href={SOURCE.five}>2026년 논문 · 정리 1.3, 1.4와 각도 분석</PaperLink>
            <PaperLink href={SOURCE.lean}>Lean 형식 증명</PaperLink>
          </Box>
        </Box>
      )}
    </>
  );
}
