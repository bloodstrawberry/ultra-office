import type { Hex } from '../geometry';

import { useRef, useState, useEffect, useCallback } from 'react';

import { UNCOLORED, isUnitDistanceHexPair } from '../geometry';
import {
  MIN_SEARCH_SPEED_MS,
  MAX_SEARCH_SPEED_MS,
  SIX_COLOR_MAX_COUNT,
  MAX_SEARCH_STEPS_LIMIT,
  DEFAULT_SEARCH_SPEED_MS,
  CORE_SEVEN_CLUSTER_HEXES,
} from '../constants/global_constants';

export type SearchMode = 'core7' | 'customGrid';

export interface SearchStepLog {
  step: number;
  tileIndex: number;
  tile: Hex;
  color: number;
  conflictWith?: Hex;
  type: 'try' | 'success' | 'conflict' | 'backtrack' | 'completed';
  message: string;
}

export interface UseSixColorSearchSimulationProps {
  /**
   * 커스텀 타일 목록 (예: 보드의 타일들)
   */
  customTiles?: readonly Hex[];
  /**
   * 타일별 색상이 변경되었을 때 외부 보드에 반영하는 콜백
   */
  onColorsChange?: (colors: Map<string, number>) => void;
  /**
   * 현재 선택된 타일을 강조하기 위한 콜백
   */
  onHighlightTile?: (tile: Hex | null) => void;
}

export function hexToKey(hex: Hex): string {
  return `${hex[0]},${hex[1]}`;
}

export function useSixColorSearchSimulation({
  customTiles,
  onColorsChange,
  onHighlightTile,
}: UseSixColorSearchSimulationProps = {}) {
  const [mode, setMode] = useState<SearchMode>('core7');
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [speedMs, setSpeedMs] = useState(DEFAULT_SEARCH_SPEED_MS);

  const [stepCount, setStepCount] = useState(0);
  const [backtrackCount, setBacktrackCount] = useState(0);
  const [currentTile, setCurrentTile] = useState<Hex | null>(null);
  const [currentColor, setCurrentColor] = useState<number>(UNCOLORED);
  const [conflictPair, setConflictPair] = useState<[Hex, Hex] | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>(
    '재생 버튼을 누르면 6색으로 칠할 수 없는 이유를 완전 탐색으로 증명해요.'
  );

  // 탐색 대상 타일 목록
  const tiles: readonly Hex[] =
    mode === 'core7' ? CORE_SEVEN_CLUSTER_HEXES : (customTiles ?? CORE_SEVEN_CLUSTER_HEXES);

  // 내부 탐색 상태 관리 (렌더링 주기와 독립적으로 정확한 스택 유지)
  const engineRef = useRef({
    tileIndex: 0,
    colorAttempt: 0,
    // 각 타일에 할당된 색상 (-1: 미할당)
    assignedColors: new Array(tiles.length).fill(UNCOLORED) as number[],
    // 각 타일에서 마지막으로 시도한 색상 (-1: 아직 시도 안 함)
    lastTriedColor: new Array(tiles.length).fill(-1) as number[],
    step: 0,
    backtracks: 0,
    isFinished: false,
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isRunningRef = useRef(isRunning);
  isRunningRef.current = isRunning;
  const speedRef = useRef(speedMs);
  speedRef.current = speedMs;

  const syncColorsToParent = useCallback(() => {
    if (!onColorsChange) return;
    const colorMap = new Map<string, number>();
    tiles.forEach((hex, idx) => {
      const col = engineRef.current.assignedColors[idx];
      colorMap.set(hexToKey(hex), col);
    });
    onColorsChange(colorMap);
  }, [tiles, onColorsChange]);

  const resetSimulation = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsRunning(false);
    setIsCompleted(false);
    setStepCount(0);
    setBacktrackCount(0);
    setCurrentTile(null);
    setCurrentColor(UNCOLORED);
    setConflictPair(null);
    setStatusMessage('시뮬레이션이 초기화되었어요. 재생 버튼을 눌러 다시 증명을 시작할 수 있어요.');

    engineRef.current = {
      tileIndex: 0,
      colorAttempt: 0,
      assignedColors: new Array(tiles.length).fill(UNCOLORED),
      lastTriedColor: new Array(tiles.length).fill(-1),
      step: 0,
      backtracks: 0,
      isFinished: false,
    };

    syncColorsToParent();
    onHighlightTile?.(null);
  }, [tiles.length, syncColorsToParent, onHighlightTile]);

  // 모드가 바뀌면 리셋
  useEffect(() => {
    resetSimulation();
  }, [mode, resetSimulation]);

  /**
   * 완전 탐색 1단계(Single Step) 실행
   */
  const performOneStep = useCallback((): boolean => {
    const engine = engineRef.current;
    if (engine.isFinished) return false;

    if (engine.step >= MAX_SEARCH_STEPS_LIMIT) {
      setIsRunning(false);
      setStatusMessage('안전을 위해 최대 탐색 단계에 도달하여 멈췄어요.');
      return false;
    }

    engine.step += 1;
    setStepCount(engine.step);

    const { tileIndex } = engine;
    const tile = tiles[tileIndex];
    setCurrentTile(tile);
    onHighlightTile?.(tile);

    // 다음 시도할 색상 결정
    const nextColor = engine.lastTriedColor[tileIndex] + 1;

    // 만약 0~5(6가지 색)를 모두 시도하여 더 이상 칠할 색이 없다면 -> 백트래킹(되돌아가기)
    if (nextColor >= SIX_COLOR_MAX_COUNT) {
      engine.backtracks += 1;
      setBacktrackCount(engine.backtracks);

      // 현재 타일 색 지우기
      engine.assignedColors[tileIndex] = UNCOLORED;
      engine.lastTriedColor[tileIndex] = -1;
      syncColorsToParent();

      // 만약 첫 번째 타일(0번)에서조차 모든 색이 소진되었다면: 증명 완료!
      if (tileIndex === 0) {
        engine.isFinished = true;
        setIsRunning(false);
        setIsCompleted(true);
        setCurrentTile(null);
        setCurrentColor(UNCOLORED);
        setConflictPair(null);
        setStatusMessage(
          '증명 완료! 6색으로는 모든 경우의 수에서 거리 1 충돌이 발생하여 타일을 완성할 수 없어요. (최소 7색 필요)'
        );
        onHighlightTile?.(null);
        return false;
      }

      // 이전 타일로 되돌아가기
      engine.tileIndex = tileIndex - 1;
      const prevTile = tiles[engine.tileIndex];
      setCurrentTile(prevTile);
      onHighlightTile?.(prevTile);
      setCurrentColor(engine.assignedColors[engine.tileIndex]);
      setConflictPair(null);
      setStatusMessage(
        `타일 ${tileIndex + 1}에서 1~6번 색이 모두 막혔어요. 타일 ${engine.tileIndex + 1}로 되돌아가서 다른 색을 시도해요 (백트래킹 ${engine.backtracks}회).`
      );
      return true;
    }

    // 색상 시도
    engine.lastTriedColor[tileIndex] = nextColor;
    engine.assignedColors[tileIndex] = nextColor;
    setCurrentColor(nextColor);
    syncColorsToParent();

    // 이전에 이미 칠해진 타일들과 거리 1 충돌 검사
    let conflictTile: Hex | null = null;
    for (let prevIdx = 0; prevIdx < tileIndex; prevIdx += 1) {
      const prevHex = tiles[prevIdx];
      const prevColor = engine.assignedColors[prevIdx];
      if (prevColor === nextColor && isUnitDistanceHexPair(tile, prevHex)) {
        conflictTile = prevHex;
        break;
      }
    }

    if (conflictTile) {
      // 충돌 발생!
      setConflictPair([tile, conflictTile]);
      setStatusMessage(
        `타일 ${tileIndex + 1}에 ${nextColor + 1}번 색 시도 → 거리 1인 타일과 같은 색이라 충돌해요!`
      );
      // 같은 타일에서 다음 단계에 다음 색 시도
      return true;
    }

    // 충돌 없음 (성공)
    setConflictPair(null);
    setStatusMessage(
      `타일 ${tileIndex + 1}에 ${nextColor + 1}번 색 배치 성공! 다음 타일로 넘어갈게요.`
    );

    // 다음 타일이 남아있으면 전진
    if (tileIndex + 1 < tiles.length) {
      engine.tileIndex = tileIndex + 1;
      engine.lastTriedColor[tileIndex + 1] = -1;
    } else {
      // 모든 타일이 성공적으로 칠해진 경우 (6색에서는 Clique 특성상 불가능)
      engine.isFinished = true;
      setIsRunning(false);
      setIsCompleted(true);
      setStatusMessage('모든 타일이 성공적으로 칠해졌어요.');
      return false;
    }

    return true;
  }, [tiles, syncColorsToParent, onHighlightTile]);

  // 자동 재생 타이머 루프
  useEffect(() => {
    if (isRunning) {
      const runLoop = () => {
        const hasNext = performOneStep();
        if (hasNext && isRunningRef.current) {
          timerRef.current = setTimeout(runLoop, speedRef.current);
        } else {
          setIsRunning(false);
        }
      };

      timerRef.current = setTimeout(runLoop, speedRef.current);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isRunning, performOneStep]);

  const updateSpeedMs = useCallback((newSpeed: number) => {
    const clamped = Math.max(MIN_SEARCH_SPEED_MS, Math.min(MAX_SEARCH_SPEED_MS, newSpeed));
    setSpeedMs(clamped);
    speedRef.current = clamped;
  }, []);

  const play = useCallback(() => {
    if (engineRef.current.isFinished) {
      resetSimulation();
    }
    setIsRunning(true);
  }, [resetSimulation]);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isRunning) {
      pause();
    } else {
      play();
    }
  }, [isRunning, play, pause]);

  const stepForward = useCallback(() => {
    if (isRunning) {
      pause();
    }
    performOneStep();
  }, [isRunning, pause, performOneStep]);

  return {
    mode,
    setMode,
    isRunning,
    isCompleted,
    speedMs,
    setSpeedMs: updateSpeedMs,
    stepCount,
    backtrackCount,
    currentTile,
    currentColor,
    conflictPair,
    statusMessage,
    tiles,
    play,
    pause,
    togglePlay,
    stepForward,
    resetSimulation,
    assignedColors: engineRef.current.assignedColors,
  };
}
