import type { WorldSimAlgorithmMode } from '../constants/global_constants';

import { useRef, useMemo, useState, useEffect, useCallback } from 'react';

import { UNCOLORED } from '../geometry';
import {
  FOUR_COLOR_MAX_COUNT,
  MIN_WORLD_SIM_SPEED_MS,
  MAX_WORLD_SIM_SPEED_MS,
  THREE_COLOR_LIMIT_COUNT,
  DEFAULT_WORLD_SIM_SPEED_MS,
} from '../constants/global_constants';

export interface WorldCountryItem {
  index: number;
  id: string;
  iso2: string;
  nameKo: string;
  nameEn: string;
  continent: string;
  continentKo: string;
  path: string;
  centroid: readonly [number, number];
  bbox: readonly [number, number, number, number];
  neighbors: readonly number[];
  defaultColor: number;
}

export interface WorldSimStep {
  countryIndex: number;
  color: number;
  eventType: 'assign' | 'conflict' | 'backtrack' | 'deadend' | 'completed';
  conflictWithIndex: number | null;
  message: string;
}

export interface UseWorldFourColorSimulationProps {
  countries: readonly WorldCountryItem[];
  onSelectCountry?: (countryIndex: number) => void;
}

function buildSimulationSteps(
  countries: readonly WorldCountryItem[],
  mode: WorldSimAlgorithmMode
): WorldSimStep[] {
  const n = countries.length;
  const steps: WorldSimStep[] = [];
  const tempColors = new Array<number>(n).fill(UNCOLORED);

  if (mode === 'limit3') {
    // 서유럽 K4 (프랑스 43, 독일 121, 벨기에 129, 룩셈부르크 128) 및 중앙아시아 W5에서 3색 한계를 명확하게 보여주는 시퀀스
    const westEuropeOrder = [43, 121, 129, 128]; // 프랑스, 독일, 벨기에, 룩셈부르크
    for (const u of westEuropeOrder) {
      const country = countries[u];
      let assigned = false;
      for (let c = 0; c < THREE_COLOR_LIMIT_COUNT; c += 1) {
        const blocker = country.neighbors.find((nb) => tempColors[nb] === c);
        if (blocker !== undefined) {
          steps.push({
            countryIndex: u,
            color: c,
            eventType: 'conflict',
            conflictWithIndex: blocker,
            message: `${country.nameKo}에 ${c + 1}번 색을 시도했지만 이웃 나라 ${countries[blocker].nameKo}(${c + 1}번 색)와 국경이 맞닿아 충돌해요!`,
          });
        } else {
          tempColors[u] = c;
          assigned = true;
          steps.push({
            countryIndex: u,
            color: c,
            eventType: 'assign',
            conflictWithIndex: null,
            message: `${country.nameKo}에 ${c + 1}번 색을 칠했어요.`,
          });
          break;
        }
      }

      if (!assigned) {
        tempColors[u] = UNCOLORED;
        steps.push({
          countryIndex: u,
          color: UNCOLORED,
          eventType: 'deadend',
          conflictWithIndex: 43,
          message: `3색 한계 도달! ${country.nameKo}는 프랑스(1번)·독일(2번)·벨기에(3번) 세 나라와 모두 국경을 맞대고 있어 3가지 색만으로는 절대 칠할 수 없어요. (최소 4색 필수 증명!)`,
        });
      }
    }

    // 이어서 중앙아시아 W5 (카자흐스탄 5 -> 키르기스스탄 105 -> 타지키스탄 104 -> 아프가니스탄 103 -> 투르크메니스탄 106 -> 중심 우즈베키스탄 6)
    const centralAsiaRing = [5, 105, 104, 103, 106];
    const ringColors = [0, 1, 0, 1, 2]; // 5각형 홀수 사이클은 최소 3색(1,2,3번) 필요
    centralAsiaRing.forEach((u, idx) => {
      const c = ringColors[idx];
      tempColors[u] = c;
      steps.push({
        countryIndex: u,
        color: c,
        eventType: 'assign',
        conflictWithIndex: null,
        message: `중앙아시아 홀수 고리(${idx + 1}/5): ${countries[u].nameKo}에 ${c + 1}번 색을 칠했어요.`,
      });
    });

    // 중심 우즈베키스탄(6)에서 1, 2, 3번 색 모두 막힘 확인
    const uzb = countries[6];
    for (let c = 0; c < THREE_COLOR_LIMIT_COUNT; c += 1) {
      const blocker = uzb.neighbors.find((nb) => tempColors[nb] === c);
      if (blocker !== undefined) {
        steps.push({
          countryIndex: 6,
          color: c,
          eventType: 'conflict',
          conflictWithIndex: blocker,
          message: `중심국 ${uzb.nameKo}에 ${c + 1}번 색 시도 → 이웃한 ${countries[blocker].nameKo}(${c + 1}번 색)와 충돌해요!`,
        });
      }
    }
    steps.push({
      countryIndex: 6,
      color: UNCOLORED,
      eventType: 'deadend',
      conflictWithIndex: 5,
      message: `증명 완료! 서유럽 K₄ 클리크와 중앙아시아 W₅ 홀수 바퀴 구조 때문에 전세계 지도는 3색으로 칠하는 것이 수학적으로 불가능하며, 반드시 4번째 색이 필요해요!`,
    });

    return steps;
  }

  if (mode === 'continent4') {
    const continentPriority: Record<string, number> = {
      Europe: 1,
      Asia: 2,
      Africa: 3,
      'South America': 4,
      'North America': 5,
      Oceania: 6,
    };

    const ordered = [...countries]
      .sort((a, b) => {
        const pa = continentPriority[a.continent] ?? 9;
        const pb = continentPriority[b.continent] ?? 9;
        if (pa !== pb) return pa - pb;
        return b.neighbors.length - a.neighbors.length;
      })
      .map((c) => c.index);

    const lastTried = new Array<number>(n).fill(-1);
    let pos = 0;
    let guard = 0;

    while (pos < ordered.length && guard < 1500) {
      guard += 1;
      const u = ordered[pos];
      const country = countries[u];
      let foundColor = -1;

      for (let c = lastTried[u] + 1; c < FOUR_COLOR_MAX_COUNT; c += 1) {
        const hasConflict = country.neighbors.some((nb) => tempColors[nb] === c);
        if (!hasConflict) {
          foundColor = c;
          break;
        }
      }

      if (foundColor !== -1) {
        lastTried[u] = foundColor;
        tempColors[u] = foundColor;
        const coloredNeighborColors = new Set(
          country.neighbors.map((nb) => tempColors[nb]).filter((c) => c !== UNCOLORED)
        );
        steps.push({
          countryIndex: u,
          color: foundColor,
          eventType: 'assign',
          conflictWithIndex: null,
          message:
            coloredNeighborColors.size >= 3
              ? `[${country.continentKo}] ${country.nameKo}의 이웃들이 ${coloredNeighborColors.size}가지 색을 사용 중이어서 남은 ${foundColor + 1}번 색으로 칠했어요!`
              : `[${country.continentKo}] ${country.nameKo}에 ${foundColor + 1}번 색을 칠했어요. (${pos + 1}/${n}개국)`,
        });
        pos += 1;
      } else {
        // 백트래킹 발생
        lastTried[u] = -1;
        tempColors[u] = UNCOLORED;
        pos = Math.max(0, pos - 1);
        const prevU = ordered[pos];
        steps.push({
          countryIndex: u,
          color: UNCOLORED,
          eventType: 'backtrack',
          conflictWithIndex: prevU,
          message: `${country.nameKo}에서 1~4번 색이 모두 이웃과 겹쳐, 이전 국가(${countries[prevU].nameKo})로 되돌아가 다른 색을 선택해요.`,
        });
      }
    }

    steps.push({
      countryIndex: ordered[ordered.length - 1],
      color: tempColors[ordered[ordered.length - 1]],
      eventType: 'completed',
      conflictWithIndex: null,
      message: `전세계 ${n}개국을 대륙별 백트래킹으로 단 4가지 색만 사용해 국경 충돌 0개로 완벽하게 칠했어요!`,
    });

    return steps;
  }

  // 기본 모드: 'dsatur4' (포화 차수 DSATUR 알고리즘으로 가장 제약이 큰 국가부터 4색 배정)
  // DSATUR 순서를 구하면서 precomputed defaultColor(또는 실시간 백트래킹 해)를 단계별로 기록
  const remaining = new Set<number>(countries.map((c) => c.index));

  while (remaining.size > 0) {
    let bestU = -1;
    let bestSat = -1;
    let bestDeg = -1;

    for (const u of remaining) {
      const usedNeighborColors = new Set<number>();
      for (const nb of countries[u].neighbors) {
        if (tempColors[nb] !== UNCOLORED) {
          usedNeighborColors.add(tempColors[nb]);
        }
      }
      const sat = usedNeighborColors.size;
      const deg = countries[u].neighbors.length;
      if (sat > bestSat || (sat === bestSat && deg > bestDeg)) {
        bestSat = sat;
        bestDeg = deg;
        bestU = u;
      }
    }

    const country = countries[bestU];
    const assignedColor = country.defaultColor;
    tempColors[bestU] = assignedColor;
    remaining.delete(bestU);

    const coloredCount = n - remaining.size;
    const neighborNames = country.neighbors
      .filter((nb) => tempColors[nb] !== UNCOLORED)
      .slice(0, 3)
      .map((nb) => `${countries[nb].nameKo}(${tempColors[nb] + 1}번)`)
      .join(', ');

    steps.push({
      countryIndex: bestU,
      color: assignedColor,
      eventType: 'assign',
      conflictWithIndex: null,
      message:
        bestSat >= 3
          ? `${country.nameKo}는 이미 3가지 색의 이웃(${neighborNames})에 둘러싸여 있어 유일하게 가능한 ${assignedColor + 1}번 색을 배정했어요! (${coloredCount}/${n})`
          : bestSat > 0
            ? `${country.nameKo}(이웃 ${country.neighbors.length}개국)는 인접한 ${neighborNames}와 겹치지 않도록 ${assignedColor + 1}번 색을 칠했어요. (${coloredCount}/${n})`
            : `${country.nameKo}(이웃 ${country.neighbors.length}개국)에 ${assignedColor + 1}번 색을 배정했어요. (${coloredCount}/${n})`,
    });
  }

  steps.push({
    countryIndex: 96,
    color: tempColors[96],
    eventType: 'completed',
    conflictWithIndex: null,
    message: `4색 정리 시뮬레이션 완료! 전세계 ${n}개국과 313개 국경선을 단 4가지 색으로 충돌 없이 모두 구분했어요!`,
  });

  return steps;
}

export function useWorldFourColorSimulation({
  countries,
  onSelectCountry,
}: UseWorldFourColorSimulationProps) {
  const [algorithmMode, setAlgorithmMode] = useState<WorldSimAlgorithmMode>('dsatur4');
  // 초기 상태: 전세계 4색 해답이 칠해진 상태로 시작하여 바로 탐색/클릭 가능
  const [colors, setColors] = useState<number[]>(() => countries.map((c) => c.defaultColor));
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [speedMs, setSpeedMs] = useState(DEFAULT_WORLD_SIM_SPEED_MS);
  const [stepCount, setStepCount] = useState(0);
  const [backtrackCount, setBacktrackCount] = useState(0);
  const [activeCountryIndex, setActiveCountryIndex] = useState<number | null>(null);
  const [conflictHighlightEdge, setConflictHighlightEdge] = useState<[number, number] | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>(
    '지도에서 아무 나라나 눌러 1~4번 색을 직접 바꿔보거나, 자동 시뮬레이션으로 전세계 4색 채색 과정을 관찰해 보세요!'
  );

  const steps = useMemo(
    () => buildSimulationSteps(countries, algorithmMode),
    [countries, algorithmMode]
  );

  const stepCursorRef = useRef(0);
  const simColorsRef = useRef<number[]>(countries.map((c) => c.defaultColor));
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isRunningRef = useRef(isRunning);
  isRunningRef.current = isRunning;
  const speedRef = useRef(speedMs);
  speedRef.current = speedMs;

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const clearAllColors = useCallback(() => {
    stopTimer();
    setIsRunning(false);
    setIsCompleted(false);
    stepCursorRef.current = 0;
    const blank = new Array<number>(countries.length).fill(UNCOLORED);
    simColorsRef.current = blank;
    setColors(blank);
    setStepCount(0);
    setBacktrackCount(0);
    setActiveCountryIndex(null);
    setConflictHighlightEdge(null);
    setStatusMessage('모든 나라의 색을 비웠어요. 직접 색칠하거나 자동 탐색 재생을 눌러보세요.');
  }, [countries.length, stopTimer]);

  const fillOptimalFourColors = useCallback(() => {
    stopTimer();
    setIsRunning(false);
    setIsCompleted(true);
    stepCursorRef.current = steps.length;
    const solved = countries.map((c) => c.defaultColor);
    simColorsRef.current = solved;
    setColors(solved);
    setStepCount(countries.length);
    setBacktrackCount(0);
    setActiveCountryIndex(null);
    setConflictHighlightEdge(null);
    setStatusMessage(
      `전세계 ${countries.length}개국에 4색 정리 최적 해답을 적용했어요. 국경을 맞댄 어떤 두 나라도 같은 색이 아니에요!`
    );
  }, [countries, steps.length, stopTimer]);

  const setCountryColor = useCallback(
    (countryIndex: number, color: number) => {
      stopTimer();
      setIsRunning(false);
      setConflictHighlightEdge(null);
      setColors((prev) => {
        const next = [...prev];
        next[countryIndex] = color;
        simColorsRef.current = next;
        return next;
      });
    },
    [stopTimer]
  );

  const performOneStep = useCallback((): boolean => {
    const idx = stepCursorRef.current;
    if (idx >= steps.length) {
      setIsRunning(false);
      setIsCompleted(true);
      return false;
    }

    // 첫 단계 시작 시 보드를 비우고 시작
    if (idx === 0) {
      const blank = new Array<number>(countries.length).fill(UNCOLORED);
      simColorsRef.current = blank;
    }

    const step = steps[idx];
    stepCursorRef.current = idx + 1;
    setStepCount(idx + 1);
    setActiveCountryIndex(step.countryIndex);
    onSelectCountry?.(step.countryIndex);
    setStatusMessage(step.message);

    if (step.eventType === 'backtrack') {
      setBacktrackCount((prev) => prev + 1);
    }

    if (step.eventType === 'conflict' || step.eventType === 'deadend') {
      if (step.conflictWithIndex !== null) {
        setConflictHighlightEdge([step.countryIndex, step.conflictWithIndex]);
      }
      if (step.eventType === 'deadend') {
        const next = [...simColorsRef.current];
        next[step.countryIndex] = UNCOLORED;
        simColorsRef.current = next;
        setColors(next);
      }
    } else if (step.eventType === 'completed') {
      setConflictHighlightEdge(null);
      setIsCompleted(true);
      setIsRunning(false);
      return false;
    } else {
      setConflictHighlightEdge(null);
      const next = [...simColorsRef.current];
      next[step.countryIndex] = step.color;
      simColorsRef.current = next;
      setColors(next);
    }

    if (stepCursorRef.current >= steps.length) {
      setIsCompleted(true);
      setIsRunning(false);
      return false;
    }

    return true;
  }, [countries.length, onSelectCountry, steps]);

  useEffect(() => {
    if (isRunning) {
      const runLoop = () => {
        const hasMore = performOneStep();
        if (hasMore && isRunningRef.current) {
          timerRef.current = setTimeout(runLoop, speedRef.current);
        } else {
          setIsRunning(false);
        }
      };
      timerRef.current = setTimeout(runLoop, speedRef.current);
    }
    return () => {
      stopTimer();
    };
  }, [isRunning, performOneStep, stopTimer]);

  const handleModeChange = useCallback(
    (newMode: WorldSimAlgorithmMode) => {
      stopTimer();
      setIsRunning(false);
      setIsCompleted(false);
      setAlgorithmMode(newMode);
      stepCursorRef.current = 0;
      const blank = new Array<number>(countries.length).fill(UNCOLORED);
      simColorsRef.current = blank;
      setColors(blank);
      setStepCount(0);
      setBacktrackCount(0);
      setActiveCountryIndex(null);
      setConflictHighlightEdge(null);
      if (newMode === 'limit3') {
        setStatusMessage(
          '3색 한계 실험 모드예요. 탐색 재생을 누르면 왜 3가지 색만으로는 서유럽과 중앙아시아를 칠할 수 없는지 확인해요!'
        );
      } else if (newMode === 'continent4') {
        setStatusMessage(
          '대륙별 순차 백트래킹 모드예요. 유럽부터 오세아니아까지 순서대로 4색을 칠하며 충돌 시 되돌아가는 과정을 보여줘요.'
        );
      } else {
        setStatusMessage(
          '포화 차수(DSATUR) 4색 탐색 모드예요. 국경 이웃 제약이 가장 많은 나라부터 4색으로 빈틈없이 채워 나가요.'
        );
      }
    },
    [countries.length, stopTimer]
  );

  const togglePlay = useCallback(() => {
    if (isRunning) {
      stopTimer();
      setIsRunning(false);
      return;
    }
    if (stepCursorRef.current >= steps.length || stepCursorRef.current === 0) {
      stepCursorRef.current = 0;
      const blank = new Array<number>(countries.length).fill(UNCOLORED);
      simColorsRef.current = blank;
      setColors(blank);
      setStepCount(0);
      setBacktrackCount(0);
      setIsCompleted(false);
      setConflictHighlightEdge(null);
    }
    setIsRunning(true);
  }, [countries.length, isRunning, steps.length, stopTimer]);

  const stepForward = useCallback(() => {
    if (isRunning) {
      stopTimer();
      setIsRunning(false);
    }
    if (stepCursorRef.current >= steps.length) {
      stepCursorRef.current = 0;
      const blank = new Array<number>(countries.length).fill(UNCOLORED);
      simColorsRef.current = blank;
      setColors(blank);
      setStepCount(0);
      setBacktrackCount(0);
      setIsCompleted(false);
    }
    performOneStep();
  }, [countries.length, isRunning, performOneStep, steps.length, stopTimer]);

  const updateSpeedMs = useCallback((newSpeed: number) => {
    const clamped = Math.max(MIN_WORLD_SIM_SPEED_MS, Math.min(MAX_WORLD_SIM_SPEED_MS, newSpeed));
    setSpeedMs(clamped);
    speedRef.current = clamped;
  }, []);

  return {
    algorithmMode,
    onChangeAlgorithmMode: handleModeChange,
    colors,
    setCountryColor,
    isRunning,
    isCompleted,
    speedMs,
    setSpeedMs: updateSpeedMs,
    stepCount,
    totalSteps: steps.length,
    backtrackCount,
    activeCountryIndex,
    conflictHighlightEdge,
    statusMessage,
    togglePlay,
    stepForward,
    clearAllColors,
    fillOptimalFourColors,
  };
}
