'use client';

import type { WorldCountryItem } from '../hooks/use-world-four-color-simulation';

import { useMemo, useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Autocomplete from '@mui/material/Autocomplete';
import FormControlLabel from '@mui/material/FormControlLabel';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';

import { DashboardContent } from 'src/layouts/dashboard';

import worldMapRaw from '../data/world-map-110m.json';
import { useSvgPanZoom } from '../hooks/use-svg-pan-zoom';
import { useColorHotkeys } from '../hooks/use-color-hotkeys';
import { ProofWorkspace } from '../components/proof-workspace';
import { COLORS, UNCOLORED, summarizeColorAvailability } from '../geometry';
import { WorldFourColorMapSvg } from '../components/world-four-color-map-svg';
import { useWorldFourColorSimulation } from '../hooks/use-world-four-color-simulation';
import { WorldFourColorSimulationPanel } from '../components/world-four-color-simulation-panel';
import {
  PaperLink,
  ProofFigure,
  ColorPalette,
  SelectionInsightCard,
  CompactProofGuideBar,
} from '../components/proof-graphics';
import {
  FOUR_COLOR_SOURCES,
  FOUR_COLOR_MAX_COUNT,
  WORLD_MAP_BASE_VIEWBOX,
  FOUR_COLOR_PROOF_NOTES,
  THREE_COLOR_LIMIT_COUNT,
  WORLD_MAP_REGION_PRESETS,
  WORLD_MAP_MIN_ZOOM_SCALE,
  WORLD_MAP_MAX_ZOOM_SCALE,
  DEFAULT_SELECTED_COUNTRY_INDEX,
} from '../constants/global_constants';

interface WorldMapDataset {
  viewBox: string;
  countries: readonly WorldCountryItem[];
  edges: readonly (readonly [number, number])[];
}

const WORLD_DATA = worldMapRaw as unknown as WorldMapDataset;

export function MathProofFourColorView() {
  const { countries, edges } = WORLD_DATA;

  const [selectedCountryIndex, setSelectedCountryIndex] = useState<number>(
    DEFAULT_SELECTED_COUNTRY_INDEX
  );
  const [activeRegionId, setActiveRegionId] = useState<string>('world');
  const [showDualGraph, setShowDualGraph] = useState<boolean>(false);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [showFullGuideOnZoom, setShowFullGuideOnZoom] = useState<boolean>(false);

  const panZoom = useSvgPanZoom({
    baseViewBox: WORLD_MAP_BASE_VIEWBOX,
    minScale: WORLD_MAP_MIN_ZOOM_SCALE,
    maxScale: WORLD_MAP_MAX_ZOOM_SCALE,
    enabled: true,
  });

  const sim = useWorldFourColorSimulation({
    countries,
    onSelectCountry: setSelectedCountryIndex,
  });

  const activeColorLimit =
    sim.algorithmMode === 'limit3' ? THREE_COLOR_LIMIT_COUNT : FOUR_COLOR_MAX_COUNT;

  const selectedCountry = countries[selectedCountryIndex] ?? countries[0];
  const currentColor = sim.colors[selectedCountry.index] ?? UNCOLORED;

  // 현재 국경선을 맞댄 두 나라가 같은 색으로 칠해진 충돌 간선 목록 계산
  const conflictEdges = useMemo(() => {
    const list: [number, number][] = [];
    edges.forEach(([a, b]) => {
      const ca = sim.colors[a];
      const cb = sim.colors[b];
      if (ca !== UNCOLORED && ca === cb) {
        list.push([a, b]);
      }
    });
    return list;
  }, [edges, sim.colors]);

  // 현재 칠해진 국가 수 및 색상별 분포 계산
  const { coloredCount, colorUsageCounts } = useMemo(() => {
    const counts = [0, 0, 0, 0];
    let colored = 0;
    sim.colors.forEach((col) => {
      if (col !== UNCOLORED && col >= 0 && col < FOUR_COLOR_MAX_COUNT) {
        counts[col] += 1;
        colored += 1;
      }
    });
    return { coloredCount: colored, colorUsageCounts: counts };
  }, [sim.colors]);

  // 선택한 국가의 인접 국가 색상 점유 상태 계산
  const availability = useMemo(() => {
    const neighborsInfo = selectedCountry.neighbors.map((nbIdx) => ({
      label: countries[nbIdx].nameKo,
      color: sim.colors[nbIdx],
    }));
    const excluded = sim.algorithmMode === 'limit3' ? [FOUR_COLOR_MAX_COUNT - 1] : ([] as number[]);
    return summarizeColorAvailability({
      colorCount: FOUR_COLOR_MAX_COUNT,
      neighbors: neighborsInfo,
      excludedColors: excluded,
    });
  }, [countries, selectedCountry, sim.algorithmMode, sim.colors]);

  const handleApplyColor = useCallback(
    (newColor: number) => {
      sim.setCountryColor(selectedCountry.index, newColor);
    },
    [selectedCountry.index, sim]
  );

  // 키보드 숫자 1~4 및 0(지우개) 단축키 연결
  useColorHotkeys({
    active: true,
    maxColors: activeColorLimit,
    allowErase: true,
    excludedColors: availability.excludedColors,
    onSelectColor: handleApplyColor,
  });

  const handleSelectRegionPreset = useCallback(
    (presetId: string) => {
      const preset = WORLD_MAP_REGION_PRESETS.find((item) => item.id === presetId);
      if (!preset) return;
      setActiveRegionId(preset.id);
      setSelectedCountryIndex(preset.focusCountryIndex);
      if (preset.scale === 1) {
        panZoom.resetZoom();
      } else {
        panZoom.focusBox(preset.minX, preset.minY, preset.scale);
      }
    },
    [panZoom]
  );

  const handleNextConflict = useCallback(() => {
    if (conflictEdges.length === 0) return;
    const nextIdx = conflictEdges.findIndex(
      ([a, b]) => a === selectedCountryIndex || b === selectedCountryIndex
    );
    const targetPair = conflictEdges[(nextIdx + 1) % conflictEdges.length];
    const nextCountryIdx = targetPair[0] === selectedCountryIndex ? targetPair[1] : targetPair[0];
    setSelectedCountryIndex(nextCountryIdx);
  }, [conflictEdges, selectedCountryIndex]);

  const activePreset = useMemo(
    () =>
      WORLD_MAP_REGION_PRESETS.find((item) => item.id === activeRegionId) ??
      WORLD_MAP_REGION_PRESETS[0],
    [activeRegionId]
  );

  const isCompactZoomMode = panZoom.isZoomed && !showFullGuideOnZoom;

  return (
    <DashboardContent sx={{ flex: '1 1 0', minHeight: 0, overflow: 'hidden', pt: 1, pb: 0 }}>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', pb: { xs: 8, md: 4 }, pr: { md: 0.5 } }}>
        <Box sx={{ maxWidth: 1370, mx: 'auto' }}>
          {/* 상단 헤더 배너 */}
          <Box
            component="header"
            sx={{
              position: 'relative',
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) auto' },
              alignItems: 'center',
              gap: 2,
              px: { xs: 2.5, sm: 4, lg: 5 },
              py: { xs: 3, md: 4.5 },
              borderRadius: 3,
              bgcolor: '#172554',
              color: '#f0f9ff',
              backgroundImage:
                'radial-gradient(circle at 82% 120%, #1d4ed8 0, transparent 52%), radial-gradient(circle at 18% -20%, #0f766e 0, transparent 46%)',
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#93c5fd' }}>
                <PublicRoundedIcon fontSize="small" aria-hidden="true" />
                <Typography fontWeight={700} variant="body2">
                  수학 증명 · 그래프 이론
                </Typography>
              </Box>
              <Typography
                component="h1"
                sx={{
                  fontWeight: 850,
                  fontSize: 'clamp(1.75rem, 4.1vw, 3.35rem)',
                  letterSpacing: '-0.045em',
                  lineHeight: 1.12,
                }}
              >
                4색 문제 (Four Color Theorem)
              </Typography>
              <Typography sx={{ color: '#dbeafe', maxWidth: 680 }}>
                평면이나 구면 위의 어떤 지도라도 서로 국경을 맞댄 이웃 나라를 다른 색으로 구분하려면
                단 4가지 색이면 충분해요. 전세계 {countries.length}개국 지도에서 직접 확인해 보세요!
              </Typography>
            </Box>
            <Box
              sx={{
                justifySelf: 'start',
                pl: { md: 3.5 },
                pr: { md: 1 },
                borderLeft: { md: '1px solid rgba(147, 197, 253, 0.4)' },
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <Typography sx={{ color: '#bfdbfe', fontSize: '0.875rem' }}>
                평면 그래프의 색수 상한
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: '1.55rem', md: '2.1rem' },
                  fontWeight: 800,
                  letterSpacing: '-0.045em',
                }}
              >
                χ(G) ≤ 4
              </Typography>
              <Typography sx={{ color: '#93c5fd', fontSize: '0.78rem', fontWeight: 600 }}>
                {countries.length}개국 · {edges.length}개 육상 국경
              </Typography>
            </Box>
          </Box>

          {/* 메인 워크스페이스 */}
          <ProofWorkspace title="4색 문제 (Four Color Theorem)">
            {/* 지역 프리셋 & 레이어 컨트롤 바 */}
            <Box
              sx={{
                px: { xs: 1.25, sm: 2.25 },
                py: 1.25,
                borderBottom: 1,
                borderColor: 'divider',
                bgcolor: 'background.neutral',
                display: 'flex',
                flexDirection: 'column',
                gap: 1.25,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1.25,
                }}
              >
                {/* 핵심 지역 프리셋 칩 */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                      mr: 0.5,
                      color: 'text.secondary',
                    }}
                  >
                    <ExploreRoundedIcon fontSize="small" />
                    <Typography variant="caption" fontWeight={800}>
                      핵심 지역 이동:
                    </Typography>
                  </Box>
                  {WORLD_MAP_REGION_PRESETS.map((preset) => {
                    const isSelectedPreset = preset.id === activeRegionId;
                    return (
                      <Button
                        key={preset.id}
                        size="small"
                        variant={isSelectedPreset ? 'contained' : 'outlined'}
                        color={isSelectedPreset ? 'primary' : 'inherit'}
                        onClick={() => handleSelectRegionPreset(preset.id)}
                        sx={{
                          borderRadius: 5,
                          px: 1.25,
                          py: 0.35,
                          fontSize: '0.76rem',
                          fontWeight: 700,
                        }}
                      >
                        {preset.label}
                      </Button>
                    );
                  })}
                </Box>

                {/* 국가 검색 및 오버레이 토글 */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                  <Autocomplete
                    size="small"
                    options={countries}
                    value={selectedCountry}
                    onChange={(_, newValue) => {
                      if (newValue) {
                        setSelectedCountryIndex(newValue.index);
                      }
                    }}
                    getOptionLabel={(option) => `${option.nameKo} (${option.nameEn})`}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder="국가 검색 (예: 대한민국, 룩셈부르크)"
                        sx={{ width: { xs: 210, sm: 240 } }}
                      />
                    )}
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        size="small"
                        checked={showDualGraph}
                        onChange={(e) => setShowDualGraph(e.target.checked)}
                      />
                    }
                    label={
                      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                        <AccountTreeRoundedIcon fontSize="small" color="primary" />
                        <Typography variant="caption" fontWeight={700}>
                          평면 쌍대 그래프 보기
                        </Typography>
                      </Box>
                    }
                    sx={{ mr: 0 }}
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        size="small"
                        checked={showLabels}
                        onChange={(e) => setShowLabels(e.target.checked)}
                      />
                    }
                    label={
                      <Typography variant="caption" fontWeight={700}>
                        국가 이름 표시
                      </Typography>
                    }
                    sx={{ mr: 0 }}
                  />
                </Box>
              </Box>

              {/* 선택된 지역 프리셋의 수학적 해설 배너 */}
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                💡{' '}
                <strong>
                  {activePreset.label} ({activePreset.badge})
                </strong>
                : {activePreset.description}
              </Typography>
            </Box>

            {/* 지도 + 우측 컨트롤 본문 */}
            <Box sx={{ p: { xs: 1.25, sm: 2, lg: 2.25 } }}>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: isCompactZoomMode
                    ? 'minmax(0, 1fr)'
                    : {
                        xs: 'minmax(0, 1fr)',
                        md: 'minmax(0, 1.32fr) minmax(0, 1fr)',
                      },
                  alignItems: 'start',
                  gap: { xs: 2, md: 2.5, lg: 3 },
                }}
              >
                {/* 확대 시 상단 컴팩트 가이드 바 */}
                {panZoom.isZoomed && (
                  <CompactProofGuideBar
                    targetLabel={`${selectedCountry.nameKo} (${selectedCountry.continentKo})`}
                    currentColor={currentColor}
                    colorCount={FOUR_COLOR_MAX_COUNT}
                    availability={availability}
                    globalConflictCount={conflictEdges.length}
                    onSelectColor={handleApplyColor}
                    allowErase
                    onResetZoom={() => {
                      setActiveRegionId('world');
                      panZoom.resetZoom();
                    }}
                    zoomScale={panZoom.scale}
                    onNextConflict={handleNextConflict}
                    onToggleFullGuide={() => setShowFullGuideOnZoom((prev) => !prev)}
                    showFullGuide={showFullGuideOnZoom}
                  />
                )}

                {/* 좌측: 인터랙티브 전세계 4색 지도 SVG */}
                <ProofFigure
                  label="전세계 176개국 4색 정리 시뮬레이션 지도"
                  caption={
                    showDualGraph
                      ? `평면 쌍대 그래프(Dual Graph) 활성: 각 나라가 정점(${countries.length}개), 맞닿은 국경이 간선(${edges.length}개)으로 표시돼요.`
                      : `나라를 눌러 선택하고 키보드 1~4 키(또는 우측 팔레트)로 색을 칠해보세요. 노란 점선은 선택한 나라(${selectedCountry.nameKo})와 국경을 맞댄 이웃이에요.`
                  }
                  panZoom={panZoom}
                >
                  <WorldFourColorMapSvg
                    countries={countries}
                    edges={edges}
                    colors={sim.colors}
                    selectedIndex={selectedCountry.index}
                    activeSimIndex={sim.activeCountryIndex}
                    highlightIndices={activePreset.highlightIndices}
                    conflictEdges={conflictEdges}
                    simConflictEdge={sim.conflictHighlightEdge}
                    showDualGraph={showDualGraph}
                    showLabels={showLabels}
                    onSelectCountry={setSelectedCountryIndex}
                    panZoom={panZoom}
                  />
                </ProofFigure>

                {/* 우측: 색상 팔레트, 선택 국가 인사이트, 자동 탐색 시뮬레이션 패널 */}
                {!isCompactZoomMode && (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {/* 1. 4색 팔레트 카드 */}
                    <Card
                      variant="outlined"
                      sx={{
                        p: 1.75,
                        borderRadius: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1.25,
                      }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 1,
                        }}
                      >
                        <Typography variant="subtitle2" fontWeight={800}>
                          {selectedCountry.nameKo} 색상 직접 칠하기
                        </Typography>
                        <Typography variant="caption" color="text.secondary" fontWeight={600}>
                          단축키 1~{activeColorLimit} · 지우개 0
                        </Typography>
                      </Box>

                      <ColorPalette
                        count={FOUR_COLOR_MAX_COUNT}
                        selected={currentColor}
                        onSelect={handleApplyColor}
                        allowErase
                        blockedColors={availability.blockedColors}
                        excludedColors={availability.excludedColors}
                        showAvailability
                        helperText={
                          sim.algorithmMode === 'limit3'
                            ? '3색 한계 실험 모드에서는 4번 색이 제외되어 1~3번 색만 사용할 수 있어요.'
                            : '초록 점은 이웃과 충돌 없이 칠할 수 있는 색이고, 빨간 × 표시는 이미 국경 이웃이 사용 중인 색이에요.'
                        }
                      />
                    </Card>

                    {/* 2. 선택 국가 & 인접 이웃 분석 카드 */}
                    <SelectionInsightCard
                      targetLabel={`${selectedCountry.nameKo} (${selectedCountry.nameEn})`}
                      currentColor={currentColor}
                      regionSummary={`${selectedCountry.continentKo} · 국경 맞댄 이웃 ${selectedCountry.neighbors.length}개국`}
                      availability={availability}
                      globalConflictCount={conflictEdges.length}
                      deadEndMessage={
                        sim.algorithmMode === 'limit3'
                          ? `${selectedCountry.nameKo}의 이웃 나라들이 이미 1, 2, 3번 색을 모두 차지하고 있어요! 이래서 전세계 지도는 3색으로 칠할 수 없고 반드시 4번째 색이 필요해요.`
                          : `${selectedCountry.nameKo}의 이웃 나라들이 1~4번 색을 모두 사용하고 있어요. 이웃 나라를 눌러 다른 색으로 바꾸거나 '4색 정답 채우기'를 눌러보세요.`
                      }
                      safeMessage={
                        selectedCountry.neighbors.length === 0
                          ? `${selectedCountry.nameKo}는 육상 국경을 맞댄 이웃이 없는 섬나라여서 어떤 색으로 칠해도 안전해요!`
                          : `${selectedCountry.nameKo}와 국경을 맞댄 ${selectedCountry.neighbors.length}개 이웃 나라 중 ${currentColor + 1}번 색을 쓰는 나라가 없어요!`
                      }
                      extraContent={
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, pt: 0.5 }}>
                          <Typography variant="caption" color="text.secondary" fontWeight={700}>
                            국경을 맞댄 이웃 나라 ({selectedCountry.neighbors.length}개국 · 누르면
                            해당 나라로 이동해요)
                          </Typography>
                          {selectedCountry.neighbors.length === 0 ? (
                            <Typography variant="caption" color="text.secondary">
                              육상 국경을 공유하는 이웃 나라가 없어요 (섬나라).
                            </Typography>
                          ) : (
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6 }}>
                              {selectedCountry.neighbors.map((nbIdx) => {
                                const nb = countries[nbIdx];
                                const nbColor = sim.colors[nbIdx];
                                const isConflictWithSelected =
                                  currentColor !== UNCOLORED && currentColor === nbColor;
                                return (
                                  <Chip
                                    key={nb.id}
                                    size="small"
                                    onClick={() => setSelectedCountryIndex(nbIdx)}
                                    label={
                                      <Box
                                        component="span"
                                        sx={{
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: 0.6,
                                        }}
                                      >
                                        <Box
                                          component="span"
                                          sx={{
                                            width: 8,
                                            height: 8,
                                            borderRadius: '50%',
                                            bgcolor:
                                              nbColor !== UNCOLORED
                                                ? COLORS[nbColor]
                                                : 'text.disabled',
                                            flexShrink: 0,
                                          }}
                                        />
                                        <span>
                                          {nb.nameKo}
                                          {nbColor !== UNCOLORED ? ` (${nbColor + 1}번)` : ''}
                                        </span>
                                      </Box>
                                    }
                                    color={isConflictWithSelected ? 'error' : 'default'}
                                    variant={isConflictWithSelected ? 'filled' : 'outlined'}
                                    sx={{
                                      fontWeight: 700,
                                      fontSize: '0.73rem',
                                      cursor: 'pointer',
                                    }}
                                  />
                                );
                              })}
                            </Box>
                          )}
                        </Box>
                      }
                    />

                    {/* 3. 전세계 4색 자동 탐색 시뮬레이션 패널 */}
                    <WorldFourColorSimulationPanel
                      algorithmMode={sim.algorithmMode}
                      onChangeAlgorithmMode={sim.onChangeAlgorithmMode}
                      isRunning={sim.isRunning}
                      isCompleted={sim.isCompleted}
                      stepCount={sim.stepCount}
                      totalSteps={sim.totalSteps}
                      backtrackCount={sim.backtrackCount}
                      coloredCount={coloredCount}
                      totalCountries={countries.length}
                      conflictCount={conflictEdges.length}
                      colorUsageCounts={colorUsageCounts}
                      statusMessage={sim.statusMessage}
                      speedMs={sim.speedMs}
                      onTogglePlay={sim.togglePlay}
                      onStepForward={sim.stepForward}
                      onFillOptimal={sim.fillOptimalFourColors}
                      onClearAll={sim.clearAllColors}
                      onSpeedChange={sim.setSpeedMs}
                    />
                  </Box>
                )}
              </Box>

              {/* 하단: 4색 정리 수학적 증명 핵심 원리 3단 요약 및 논문 링크 */}
              <Divider sx={{ my: 3 }} />
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                  gap: 2,
                  mb: 2,
                }}
              >
                {FOUR_COLOR_PROOF_NOTES.map((note) => (
                  <Card
                    key={note.title}
                    variant="outlined"
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor: 'background.neutral',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 0.75,
                    }}
                  >
                    <Typography variant="subtitle2" fontWeight={800}>
                      {note.title}
                    </Typography>
                    <Typography variant="caption" color="primary.main" fontWeight={700}>
                      {note.subtitle}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.55 }}>
                      {note.body}
                    </Typography>
                  </Card>
                ))}
              </Box>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2.5 }}>
                <PaperLink href={FOUR_COLOR_SOURCES.robertson}>
                  A New Proof of the Four-Color Theorem (Robertson, Sanders, Seymour, Thomas, 1996)
                </PaperLink>
                <PaperLink href={FOUR_COLOR_SOURCES.gonthier}>
                  Formal Proof — The Four-Color Theorem in Coq (Georges Gonthier, 2008)
                </PaperLink>
              </Box>
            </Box>
          </ProofWorkspace>
        </Box>
      </Box>
    </DashboardContent>
  );
}
