import type { Point } from '../geometry';
import type { PointAdditionSequenceItem } from '../constants/global_constants';

import { useRef, useState, useEffect, useCallback } from 'react';

import { UNCOLORED } from '../geometry';
import {
  MIN_SEARCH_SPEED_MS,
  MAX_SEARCH_SPEED_MS,
  POINT_ADDITION_SEQUENCE,
  DEFAULT_POINT_ADD_SPEED_MS,
} from '../constants/global_constants';

export interface UsePointAdditionSimulationProps {
  onStepChange?: (step: number, points: Point[], colors: number[]) => void;
}

export function usePointAdditionSimulation({ onStepChange }: UsePointAdditionSimulationProps = {}) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0); // 0: 미시작, 1~7
  const [isRunning, setIsRunning] = useState(false);
  const [speedMs, setSpeedMs] = useState(DEFAULT_POINT_ADD_SPEED_MS);
  const [attemptedColor, setAttemptedColor] = useState(0); // 마지막 단계에서 시도 중인 색상 (0~5)

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const attemptTimerRef = useRef<NodeJS.Timeout | null>(null);
  const speedRef = useRef(speedMs);
  speedRef.current = speedMs;
  const isRunningRef = useRef(isRunning);
  isRunningRef.current = isRunning;

  const totalSteps = POINT_ADDITION_SEQUENCE.length;
  const isCompleted = currentStepIndex >= totalSteps;

  // 현재 스텝까지의 점과 색상 계산
  const currentItems = POINT_ADDITION_SEQUENCE.slice(0, currentStepIndex);
  const currentPoints: Point[] = currentItems.map((item) => item.point);
  const currentLabels: string[] = currentItems.map((item) => item.label);
  const currentColors: number[] = currentItems.map((item, idx) => {
    if (idx === totalSteps - 1) {
      // 마지막 Z점의 경우 현재 시도 중인 색상 또는 UNCOLORED
      return attemptedColor;
    }
    return item.color;
  });

  const activeItem: PointAdditionSequenceItem | null =
    currentStepIndex > 0 ? POINT_ADDITION_SEQUENCE[currentStepIndex - 1] : null;

  const updateSpeedMs = useCallback((newSpeed: number) => {
    const clamped = Math.max(MIN_SEARCH_SPEED_MS, Math.min(MAX_SEARCH_SPEED_MS * 2, newSpeed));
    setSpeedMs(clamped);
    speedRef.current = clamped;
  }, []);

  const resetSimulation = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (attemptTimerRef.current) {
      clearInterval(attemptTimerRef.current);
      attemptTimerRef.current = null;
    }
    setIsRunning(false);
    setCurrentStepIndex(0);
    setAttemptedColor(0);
    onStepChange?.(0, [], []);
  }, [onStepChange]);

  const goToStep = useCallback(
    (step: number) => {
      const nextStep = Math.max(0, Math.min(totalSteps, step));
      setCurrentStepIndex(nextStep);
      const items = POINT_ADDITION_SEQUENCE.slice(0, nextStep);
      const pts = items.map((it) => it.point);
      const cls = items.map((it) => it.color);
      onStepChange?.(nextStep, pts, cls);
    },
    [totalSteps, onStepChange]
  );

  const stepForward = useCallback(() => {
    if (currentStepIndex < totalSteps) {
      goToStep(currentStepIndex + 1);
    } else {
      setIsRunning(false);
    }
  }, [currentStepIndex, totalSteps, goToStep]);

  const stepBackward = useCallback(() => {
    if (currentStepIndex > 0) {
      goToStep(currentStepIndex - 1);
    }
  }, [currentStepIndex, goToStep]);

  const play = useCallback(() => {
    if (currentStepIndex >= totalSteps) {
      goToStep(1);
    }
    setIsRunning(true);
  }, [currentStepIndex, totalSteps, goToStep]);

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

  // 자동 재생 타이머
  useEffect(() => {
    if (isRunning) {
      const runNext = () => {
        setCurrentStepIndex((prev) => {
          if (prev < totalSteps) {
            const next = prev + 1;
            const items = POINT_ADDITION_SEQUENCE.slice(0, next);
            onStepChange?.(
              next,
              items.map((it) => it.point),
              items.map((it) => it.color)
            );
            return next;
          }
          setIsRunning(false);
          return prev;
        });
      };

      timerRef.current = setTimeout(runNext, speedRef.current);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isRunning, totalSteps, currentStepIndex, onStepChange]);

  // 마지막 단계(점 Z 추가)일 때 1~6번 색을 번갈아 시도하며 충돌 보여주기
  useEffect(() => {
    if (isCompleted) {
      attemptTimerRef.current = setInterval(() => {
        setAttemptedColor((prev) => (prev + 1) % 6);
      }, 700);
    } else {
      if (attemptTimerRef.current) {
        clearInterval(attemptTimerRef.current);
        attemptTimerRef.current = null;
      }
      setAttemptedColor(UNCOLORED);
    }

    return () => {
      if (attemptTimerRef.current) {
        clearInterval(attemptTimerRef.current);
        attemptTimerRef.current = null;
      }
    };
  }, [isCompleted]);

  return {
    currentStepIndex,
    totalSteps,
    isRunning,
    isCompleted,
    speedMs,
    setSpeedMs: updateSpeedMs,
    currentPoints,
    currentLabels,
    currentColors,
    activeItem,
    attemptedColor,
    play,
    pause,
    togglePlay,
    stepForward,
    stepBackward,
    resetSimulation,
    goToStep,
  };
}
