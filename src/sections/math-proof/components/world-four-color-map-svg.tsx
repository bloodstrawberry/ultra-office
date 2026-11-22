import type { SvgPanZoomInstance } from '../hooks/use-svg-pan-zoom';
import type { WorldCountryItem } from '../hooks/use-world-four-color-simulation';

import { useMemo } from 'react';

import { useTheme } from '@mui/material/styles';

import { activate } from './proof-graphics';
import { COLORS, UNCOLORED } from '../geometry';

export interface WorldFourColorMapSvgProps {
  countries: readonly WorldCountryItem[];
  edges: readonly (readonly [number, number])[];
  colors: readonly number[];
  selectedIndex: number;
  activeSimIndex: number | null;
  highlightIndices: readonly number[];
  conflictEdges: readonly (readonly [number, number])[];
  simConflictEdge: readonly [number, number] | null;
  showDualGraph: boolean;
  showLabels: boolean;
  onSelectCountry: (index: number) => void;
  panZoom: SvgPanZoomInstance;
}

export function WorldFourColorMapSvg({
  countries,
  edges,
  colors,
  selectedIndex,
  activeSimIndex,
  highlightIndices,
  conflictEdges,
  simConflictEdge,
  showDualGraph,
  showLabels,
  onSelectCountry,
  panZoom,
}: WorldFourColorMapSvgProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const selectedCountry = countries[selectedIndex];
  const neighborSet = useMemo(
    () => new Set<number>(selectedCountry?.neighbors ?? []),
    [selectedCountry]
  );
  const highlightSet = useMemo(() => new Set<number>(highlightIndices), [highlightIndices]);

  const conflictCountrySet = useMemo(() => {
    const set = new Set<number>();
    conflictEdges.forEach(([a, b]) => {
      set.add(a);
      set.add(b);
    });
    if (simConflictEdge) {
      set.add(simConflictEdge[0]);
      set.add(simConflictEdge[1]);
    }
    return set;
  }, [conflictEdges, simConflictEdge]);

  // 줌 배율에 따른 선 두께 및 글자 크기 보정
  const invScale = 1 / Math.pow(Math.max(1, panZoom.scale), 0.72);
  const baseStroke = 0.55 * invScale;
  const selectedStroke = 1.9 * invScale;
  const neighborStroke = 1.25 * invScale;
  const nodeRadius = 3.2 * invScale;
  const labelFontSize = 9.5 * invScale;

  const oceanFill = isDark ? '#0c192c' : '#e6f2ff';
  const graticuleStroke = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(30, 64, 175, 0.1)';
  const uncoloredFill = isDark ? '#334155' : '#cbd5e1';
  const defaultBorder = isDark ? '#0f172a' : '#ffffff';

  return (
    <svg
      viewBox={panZoom.viewBox}
      aria-label="전세계 4색 문제 시뮬레이션 지도"
      {...panZoom.svgProps}
      style={{
        ...panZoom.svgProps.style,
        display: 'block',
        width: '100%',
        height: 'var(--hn-plot-height, 32rem)',
        background: oceanFill,
      }}
    >
      {/* 배경 해양 및 경위선 그리드 */}
      <rect x={-200} y={-200} width={1400} height={900} fill={oceanFill} />
      <g stroke={graticuleStroke} strokeWidth={0.5 * invScale} fill="none" pointerEvents="none">
        {[100, 177.5, 255, 332.5, 410].map((y) => (
          <line
            key={`lat-${y}`}
            x1={25}
            y1={y}
            x2={975}
            y2={y}
            strokeDasharray={`${3 * invScale} ${3 * invScale}`}
          />
        ))}
        {[150, 266, 383, 500, 616, 733, 850].map((x) => (
          <line
            key={`lon-${x}`}
            x1={x}
            y1={25}
            x2={x}
            y2={480}
            strokeDasharray={`${3 * invScale} ${3 * invScale}`}
          />
        ))}
      </g>

      {/* 1단계: 일반 국가 폴리곤 렌더링 */}
      <g>
        {countries.map((country) => {
          const idx = country.index;
          const colorIdx = colors[idx];
          const isSelected = idx === selectedIndex;
          const isNeighbor = neighborSet.has(idx);
          const isSimActive = idx === activeSimIndex;
          const isHighlighted = highlightSet.has(idx);
          const isConflicting = conflictCountrySet.has(idx);

          const fillHex =
            colorIdx !== UNCOLORED && colorIdx >= 0 && colorIdx < COLORS.length
              ? COLORS[colorIdx]
              : uncoloredFill;

          let strokeColor = defaultBorder;
          let strokeW = baseStroke;

          if (isConflicting) {
            strokeColor = '#ff2e4c';
            strokeW = selectedStroke;
          } else if (isSelected || isSimActive) {
            strokeColor = '#facc15';
            strokeW = selectedStroke;
          } else if (isHighlighted) {
            strokeColor = '#38bdf8';
            strokeW = neighborStroke * 1.15;
          } else if (isNeighbor) {
            strokeColor = isDark ? '#f8fafc' : '#1e293b';
            strokeW = neighborStroke;
          }

          return (
            <g
              key={country.id}
              role="button"
              tabIndex={isSelected ? 0 : -1}
              aria-label={`${country.nameKo} (${country.nameEn}), 이웃 ${country.neighbors.length}개국, ${
                colorIdx === UNCOLORED ? '색 없음' : `${colorIdx + 1}번 색`
              }`}
              onClick={() => onSelectCountry(idx)}
              onKeyDown={(e) => activate(e, () => onSelectCountry(idx))}
              style={{ cursor: 'pointer' }}
            >
              <path
                d={country.path}
                fill={fillHex}
                fillOpacity={
                  isSelected || isSimActive
                    ? 1
                    : isNeighbor || isHighlighted
                      ? 0.94
                      : colorIdx === UNCOLORED
                        ? 0.75
                        : 0.86
                }
                stroke={strokeColor}
                strokeWidth={strokeW}
                strokeLinejoin="round"
              />
            </g>
          );
        })}
      </g>

      {/* 2단계: 선택된 국가 및 이웃 강조 테두리 오버레이 (가려짐 방지) */}
      <g pointerEvents="none">
        {selectedCountry?.neighbors.map((nbIdx) => {
          const nb = countries[nbIdx];
          if (!nb) return null;
          return (
            <path
              key={`nb-outline-${nb.id}`}
              d={nb.path}
              fill="none"
              stroke={isDark ? '#ffffff' : '#0f172a'}
              strokeWidth={neighborStroke}
              strokeDasharray={`${2.6 * invScale} ${1.8 * invScale}`}
              strokeLinejoin="round"
            />
          );
        })}
        {selectedCountry && (
          <path
            d={selectedCountry.path}
            fill="none"
            stroke="#facc15"
            strokeWidth={selectedStroke * 1.15}
            strokeLinejoin="round"
          />
        )}
      </g>

      {/* 3단계: 평면 쌍대 그래프(Dual Graph) 전체 간선 & 정점 오버레이 */}
      {showDualGraph && (
        <g pointerEvents="none">
          {edges.map(([a, b]) => {
            const [x1, y1] = countries[a].centroid;
            const [x2, y2] = countries[b].centroid;
            // 날짜변경선 가로지름(예: 러시아-미국)이나 너무 먼 간선은 시각적 깔끔함을 위해 생략
            if (Math.abs(x1 - x2) > 420) return null;
            const isIncidentToSelected = a === selectedIndex || b === selectedIndex;
            return (
              <line
                key={`dual-edge-${a}-${b}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={
                  isIncidentToSelected
                    ? '#facc15'
                    : isDark
                      ? 'rgba(248, 250, 252, 0.38)'
                      : 'rgba(15, 23, 42, 0.34)'
                }
                strokeWidth={(isIncidentToSelected ? 1.5 : 0.75) * invScale}
              />
            );
          })}
          {countries.map((country) => {
            const [cx, cy] = country.centroid;
            const col = colors[country.index];
            const isSel = country.index === selectedIndex;
            return (
              <circle
                key={`dual-node-${country.id}`}
                cx={cx}
                cy={cy}
                r={isSel ? nodeRadius * 1.45 : nodeRadius * 0.85}
                fill={col !== UNCOLORED ? COLORS[col] : uncoloredFill}
                stroke={isSel ? '#facc15' : '#ffffff'}
                strokeWidth={0.9 * invScale}
              />
            );
          })}
        </g>
      )}

      {/* 4단계: 선택된 국가와 이웃 국가 사이의 인접 연결선 (쌍대 그래프가 꺼져 있을 때도 선택 국가의 연결을 직관적으로 표시) */}
      {!showDualGraph && selectedCountry && (
        <g pointerEvents="none">
          {selectedCountry.neighbors.map((nbIdx) => {
            const nb = countries[nbIdx];
            const [x1, y1] = selectedCountry.centroid;
            const [x2, y2] = nb.centroid;
            if (Math.abs(x1 - x2) > 420) return null;
            const isSameColor =
              colors[selectedIndex] !== UNCOLORED && colors[selectedIndex] === colors[nbIdx];
            return (
              <line
                key={`sel-ray-${nb.id}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isSameColor ? '#ff2e4c' : '#facc15'}
                strokeWidth={(isSameColor ? 2.2 : 1.35) * invScale}
                strokeDasharray={isSameColor ? undefined : `${3 * invScale} ${2 * invScale}`}
              />
            );
          })}
        </g>
      )}

      {/* 5단계: 국경 색상 충돌(Conflict) 강조 라인 및 경고 마커 */}
      <g pointerEvents="none">
        {conflictEdges.map(([a, b]) => {
          const [x1, y1] = countries[a].centroid;
          const [x2, y2] = countries[b].centroid;
          return (
            <g key={`conflict-${a}-${b}`}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ff2e4c" strokeWidth={2.6 * invScale} />
              <circle
                cx={(x1 + x2) / 2}
                cy={(y1 + y2) / 2}
                r={4.2 * invScale}
                fill="#ff2e4c"
                stroke="#ffffff"
                strokeWidth={1.1 * invScale}
              />
            </g>
          );
        })}
        {simConflictEdge && (
          <g>
            <line
              x1={countries[simConflictEdge[0]].centroid[0]}
              y1={countries[simConflictEdge[0]].centroid[1]}
              x2={countries[simConflictEdge[1]].centroid[0]}
              y2={countries[simConflictEdge[1]].centroid[1]}
              stroke="#ff2e4c"
              strokeWidth={3 * invScale}
            />
          </g>
        )}
      </g>

      {/* 6단계: 선택된 국가, 이웃 국가, 프리셋 강조 국가의 이름 및 색상 번호 라벨 */}
      {showLabels && (
        <g pointerEvents="none">
          {countries.map((country) => {
            const idx = country.index;
            const isSelected = idx === selectedIndex;
            const isNeighbor = neighborSet.has(idx);
            const isHighlighted = highlightSet.has(idx);
            const isSimActive = idx === activeSimIndex;
            const isConflicting = conflictCountrySet.has(idx);

            if (!isSelected && !isNeighbor && !isHighlighted && !isSimActive && !isConflicting) {
              return null;
            }

            const [cx, cy] = country.centroid;
            const col = colors[idx];
            const badgeText = col !== UNCOLORED ? `${country.nameKo} (${col + 1})` : country.nameKo;

            return (
              <g key={`label-${country.id}`} transform={`translate(${cx}, ${cy})`}>
                <circle
                  r={(isSelected || isSimActive ? 3.8 : 2.6) * invScale}
                  fill={
                    isConflicting ? '#ff2e4c' : isSelected || isSimActive ? '#facc15' : '#ffffff'
                  }
                  stroke="#0f172a"
                  strokeWidth={0.9 * invScale}
                />
                <text
                  y={-5.5 * invScale}
                  textAnchor="middle"
                  fontSize={isSelected || isSimActive ? labelFontSize * 1.12 : labelFontSize * 0.94}
                  fontWeight={800}
                  fill={isSelected || isSimActive ? '#fef08a' : '#ffffff'}
                  stroke="#0f172a"
                  strokeWidth={2.6 * invScale}
                  paintOrder="stroke"
                >
                  {badgeText}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}
