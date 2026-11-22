import { useRef, useState, useEffect, useCallback } from 'react';

export interface UseSvgPanZoomOptions {
  baseViewBox: string;
  minScale?: number;
  maxScale?: number;
  enabled?: boolean;
  onZoomChange?: (isZoomed: boolean, scale: number) => void;
}

export function parseViewBox(viewBoxStr: string): [number, number, number, number] {
  const parts = viewBoxStr
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  if (parts.length === 4 && parts.every((n) => !Number.isNaN(n))) {
    return parts as [number, number, number, number];
  }
  return [0, 0, 100, 100];
}

export function useSvgPanZoom({
  baseViewBox,
  minScale = 0.5,
  maxScale = 8,
  enabled = true,
  onZoomChange,
}: UseSvgPanZoomOptions) {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showCtrlHint, setShowCtrlHint] = useState(false);

  const containerRef = useRef<SVGSVGElement | null>(null);
  const scaleRef = useRef(scale);
  const panRef = useRef(pan);
  const onZoomChangeRef = useRef(onZoomChange);
  const preventClickRef = useRef(false);
  const hintTimerRef = useRef<NodeJS.Timeout | null>(null);

  scaleRef.current = scale;
  panRef.current = pan;
  onZoomChangeRef.current = onZoomChange;

  const triggerCtrlHint = useCallback(() => {
    setShowCtrlHint(true);
    if (hintTimerRef.current) {
      clearTimeout(hintTimerRef.current);
    }
    hintTimerRef.current = setTimeout(() => {
      setShowCtrlHint(false);
    }, 1800);
  }, []);

  useEffect(
    () => () => {
      if (hintTimerRef.current) {
        clearTimeout(hintTimerRef.current);
      }
    },
    []
  );

  const dragInfo = useRef({
    startX: 0,
    startY: 0,
    startPanX: 0,
    startPanY: 0,
    isPointerDown: false,
    hasMoved: false,
  });

  // enabled가 꺼지면 1x로 리셋
  useEffect(() => {
    if (!enabled && scaleRef.current !== 1) {
      setScale(1);
      setPan({ x: 0, y: 0 });
      scaleRef.current = 1;
      panRef.current = { x: 0, y: 0 };
    }
  }, [enabled]);

  const isZoomed = enabled && (scale > 1.05 || scale < 0.95);

  useEffect(() => {
    onZoomChangeRef.current?.(isZoomed, scale);
  }, [isZoomed, scale]);

  const resetZoom = useCallback(() => {
    setScale(1);
    setPan({ x: 0, y: 0 });
    scaleRef.current = 1;
    panRef.current = { x: 0, y: 0 };
  }, []);

  const zoomIn = useCallback(() => {
    if (!enabled) return;
    const next = Math.min(maxScale, scaleRef.current * 1.3);
    setScale(next);
    scaleRef.current = next;
  }, [enabled, maxScale]);

  const zoomOut = useCallback(() => {
    if (!enabled) return;
    const next = Math.max(minScale, scaleRef.current / 1.3);
    if (Math.abs(next - 1) < 0.08) {
      resetZoom();
      return;
    }
    setScale(next);
    scaleRef.current = next;
  }, [enabled, minScale, resetZoom]);

  const focusBox = useCallback(
    (targetMinX: number, targetMinY: number, targetScale: number) => {
      const clampedScale = Math.max(minScale, Math.min(maxScale, targetScale));
      if (
        Math.abs(clampedScale - 1) < 0.05 &&
        Math.abs(targetMinX) < 1 &&
        Math.abs(targetMinY) < 1
      ) {
        resetZoom();
        return;
      }
      const [baseMinX, baseMinY] = parseViewBox(baseViewBox);
      const nextPan = {
        x: targetMinX - baseMinX,
        y: targetMinY - baseMinY,
      };
      scaleRef.current = clampedScale;
      panRef.current = nextPan;
      setScale(clampedScale);
      setPan(nextPan);
    },
    [baseViewBox, minScale, maxScale, resetZoom]
  );

  const handleWheel = useCallback(
    (event: React.WheelEvent<SVGSVGElement>) => {
      if (!enabled) return;

      // Ctrl 또는 Meta(Mac Command) 키를 눌렀을 때만 줌 동작
      const isCtrlOrMeta = event.ctrlKey || event.metaKey;
      if (!isCtrlOrMeta) {
        // Ctrl 없이 휠을 굴렸을 때는 브라우저 기본 스크롤을 막지 않고 힌트 노출
        triggerCtrlHint();
        return;
      }

      // Ctrl 키와 함께 휠을 굴렸을 때만 확대/축소 수행 (기본 브라우저 확대 방지)
      event.preventDefault();
      event.stopPropagation();

      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const [baseMinX, baseMinY, baseWidth, baseHeight] = parseViewBox(baseViewBox);

      const u = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const v = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

      const currentScale = scaleRef.current;
      const curWidth = baseWidth / currentScale;
      const curHeight = baseHeight / currentScale;
      const curMinX = baseMinX + panRef.current.x;
      const curMinY = baseMinY + panRef.current.y;

      const cursorSvgX = curMinX + u * curWidth;
      const cursorSvgY = curMinY + v * curHeight;

      const factor = event.deltaY < 0 ? 1.18 : 1 / 1.18;
      const newScale = Math.max(minScale, Math.min(maxScale, currentScale * factor));

      if (Math.abs(newScale - 1) < 0.05) {
        resetZoom();
        return;
      }

      const newWidth = baseWidth / newScale;
      const newHeight = baseHeight / newScale;

      const newCurMinX = cursorSvgX - u * newWidth;
      const newCurMinY = cursorSvgY - v * newHeight;

      const newPanX = newCurMinX - baseMinX;
      const newPanY = newCurMinY - baseMinY;

      scaleRef.current = newScale;
      panRef.current = { x: newPanX, y: newPanY };
      setScale(newScale);
      setPan({ x: newPanX, y: newPanY });
    },
    [enabled, baseViewBox, minScale, maxScale, resetZoom, triggerCtrlHint]
  );

  const handleMouseDown = useCallback(
    (event: React.MouseEvent<SVGSVGElement>) => {
      if (!enabled || event.button !== 0) return;

      dragInfo.current = {
        startX: event.clientX,
        startY: event.clientY,
        startPanX: panRef.current.x,
        startPanY: panRef.current.y,
        isPointerDown: true,
        hasMoved: false,
      };
    },
    [enabled]
  );

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<SVGSVGElement>) => {
      if (!enabled || !dragInfo.current.isPointerDown) return;
      const container = containerRef.current;
      if (!container) return;

      const dx = event.clientX - dragInfo.current.startX;
      const dy = event.clientY - dragInfo.current.startY;

      if (!dragInfo.current.hasMoved && Math.hypot(dx, dy) > 4) {
        dragInfo.current.hasMoved = true;
        setIsDragging(true);
      }

      if (dragInfo.current.hasMoved) {
        const rect = container.getBoundingClientRect();
        const [, , baseWidth, baseHeight] = parseViewBox(baseViewBox);
        const curWidth = baseWidth / scaleRef.current;
        const curHeight = baseHeight / scaleRef.current;

        const svgDx = dx * (curWidth / rect.width);
        const svgDy = dy * (curHeight / rect.height);

        const nextPanX = dragInfo.current.startPanX - svgDx;
        const nextPanY = dragInfo.current.startPanY - svgDy;

        panRef.current = { x: nextPanX, y: nextPanY };
        setPan({ x: nextPanX, y: nextPanY });
      }
    },
    [enabled, baseViewBox]
  );

  const handleMouseUp = useCallback(() => {
    if (dragInfo.current.isPointerDown) {
      if (dragInfo.current.hasMoved) {
        preventClickRef.current = true;
        setTimeout(() => {
          preventClickRef.current = false;
        }, 60);
      }
      dragInfo.current.isPointerDown = false;
      dragInfo.current.hasMoved = false;
      setIsDragging(false);
    }
  }, []);

  const handleClickCapture = useCallback((event: React.MouseEvent<SVGSVGElement>) => {
    if (preventClickRef.current) {
      event.stopPropagation();
      event.preventDefault();
    }
  }, []);

  const handleDoubleClick = useCallback(() => {
    if (!enabled) return;
    resetZoom();
  }, [enabled, resetZoom]);

  const [baseMinX, baseMinY, baseWidth, baseHeight] = parseViewBox(baseViewBox);
  const curWidth = baseWidth / scale;
  const curHeight = baseHeight / scale;
  const curMinX = baseMinX + pan.x;
  const curMinY = baseMinY + pan.y;
  const viewBox = `${curMinX.toFixed(5)} ${curMinY.toFixed(5)} ${curWidth.toFixed(5)} ${curHeight.toFixed(5)}`;

  return {
    svgRef: containerRef,
    scale,
    pan,
    isZoomed,
    isDragging,
    showCtrlHint,
    viewBox,
    enabled,
    zoomIn,
    zoomOut,
    resetZoom,
    focusBox,
    svgProps: {
      ref: containerRef,
      onWheel: enabled ? handleWheel : undefined,
      onMouseDown: enabled ? handleMouseDown : undefined,
      onMouseMove: enabled ? handleMouseMove : undefined,
      onMouseUp: enabled ? handleMouseUp : undefined,
      onMouseLeave: enabled ? handleMouseUp : undefined,
      onClickCapture: enabled ? handleClickCapture : undefined,
      onDoubleClick: enabled ? handleDoubleClick : undefined,
      style: {
        cursor: !enabled ? 'default' : isDragging ? 'grabbing' : isZoomed ? 'grab' : 'default',
        userSelect: 'none' as const,
        touchAction: enabled ? ('none' as const) : ('auto' as const),
      },
    },
  };
}

export type SvgPanZoomInstance = ReturnType<typeof useSvgPanZoom>;
