import { useRef, useEffect } from 'react';

import { UNCOLORED } from '../geometry';

export type HotkeyRejectReason = 'out-of-range' | 'excluded';

export interface UseColorHotkeysOptions {
  /** 현재 탭/모드가 화면에 활성화되어 있는지 여부 */
  active: boolean;
  /** 허용되는 색 개수 (1 ~ maxColors) */
  maxColors: number;
  /** 0, Backspace, Delete 키로 지우개 선택 허용 여부 */
  allowErase?: boolean;
  /** 영역 조건 등으로 제외된 색 인덱스 집합 (0-based) */
  excludedColors?: ReadonlySet<number>;
  /** 유효한 색(또는 UNCOLORED)이 선택되었을 때 호출 */
  onSelectColor: (color: number) => void;
  /** 범위 밖(1~7 중 maxColors 초과) 또는 제외된 색 키를 눌렀을 때 안내용 콜백 */
  onRejectedColor?: (color: number, reason: HotkeyRejectReason) => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tagName = target.tagName;
  if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT') {
    return true;
  }
  return target.isContentEditable;
}

function parseDigitKey(event: KeyboardEvent): number | null {
  if (/^[0-9]$/.test(event.key)) {
    return Number(event.key);
  }
  if (/^Numpad[0-9]$/.test(event.code)) {
    return Number(event.code.replace('Numpad', ''));
  }
  return null;
}

export function useColorHotkeys({
  active,
  maxColors,
  allowErase = false,
  excludedColors,
  onSelectColor,
  onRejectedColor,
}: UseColorHotkeysOptions) {
  const callbacksRef = useRef({ onSelectColor, onRejectedColor, excludedColors });
  callbacksRef.current = { onSelectColor, onRejectedColor, excludedColors };

  useEffect(() => {
    if (!active) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;

      if (allowErase && (event.key === 'Backspace' || event.key === 'Delete')) {
        event.preventDefault();
        callbacksRef.current.onSelectColor(UNCOLORED);
        return;
      }

      const digit = parseDigitKey(event);
      if (digit === null) return;

      if (digit === 0) {
        if (allowErase) {
          event.preventDefault();
          callbacksRef.current.onSelectColor(UNCOLORED);
        }
        return;
      }

      if (digit >= 1 && digit <= 7) {
        const colorIndex = digit - 1;
        event.preventDefault();
        if (colorIndex >= maxColors) {
          callbacksRef.current.onRejectedColor?.(colorIndex, 'out-of-range');
          return;
        }
        if (callbacksRef.current.excludedColors?.has(colorIndex)) {
          callbacksRef.current.onRejectedColor?.(colorIndex, 'excluded');
          return;
        }
        callbacksRef.current.onSelectColor(colorIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [active, maxColors, allowErase]);
}
