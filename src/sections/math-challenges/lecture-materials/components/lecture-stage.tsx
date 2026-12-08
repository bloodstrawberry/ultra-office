import type { PointerEvent as ReactPointerEvent } from 'react';
import type { LectureDeck, LectureSlide, LectureObject } from '../utils/deck';

import { useRef, useState, useEffect } from 'react';

import { SLIDE_SIZES, OBJECT_LABELS } from '../utils/deck';
import { LectureObjectContent } from './lecture-object-content';

type StageProps = {
  slide: LectureSlide;
  ratio: LectureDeck['ratio'];
  selectedId?: string;
  step?: number;
  onSelect?: (id?: string) => void;
  onMove?: (id: string, x: number, y: number) => void;
};

export function LectureStage({ slide, ratio, selectedId, step, onSelect, onMove }: StageProps) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const [arena, setArena] = useState({ width: 0, height: 0 });
  const { width, height } = SLIDE_SIZES[ratio];
  const scale = Math.min(arena.width / width, arena.height / height) || 0;
  const steps = slide.objects.filter(({ effect }) => effect !== 'none').map(({ id }) => id);
  const drag = useRef<{
    id: string;
    x: number;
    y: number;
    clientX: number;
    clientY: number;
    scale: number;
  } | null>(null);

  useEffect(() => {
    const node = arenaRef.current;
    if (!node) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      setArena({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function startDrag(event: ReactPointerEvent<HTMLButtonElement>, object: LectureObject) {
    if (event.button !== 0 || !scale) return;
    onSelect?.(object.id);
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      id: object.id,
      x: object.x,
      y: object.y,
      clientX: event.clientX,
      clientY: event.clientY,
      scale,
    };
  }

  function moveDrag(event: ReactPointerEvent, object: LectureObject) {
    const start = drag.current;
    if (!start || start.id !== object.id) return;
    const x = start.x + ((event.clientX - start.clientX) * 100) / (start.scale * width);
    const y = start.y + ((event.clientY - start.clientY) * 100) / (start.scale * height);
    const clamp = (value: number, size: number) =>
      Math.round(Math.max(0, Math.min(100 - size, value)) * 10) / 10;
    onMove?.(object.id, clamp(x, object.w), clamp(y, object.h));
  }

  return (
    <div ref={arenaRef} className="lecture-arena">
      <div className="lecture-frame" style={{ width: width * scale, height: height * scale }}>
        <div
          className="lecture-stage"
          style={{ width, height, background: slide.background, transform: `scale(${scale})` }}
          onClick={onSelect ? () => onSelect() : undefined}
        >
          {slide.objects.map((object) => {
            const order = steps.indexOf(object.id) + 1;
            const props = {
              object,
              width: (object.w * width) / 100,
              height: (object.h * height) / 100,
            };
            return (
              <div
                key={object.id}
                className="lecture-item"
                style={{
                  left: `${object.x}%`,
                  top: `${object.y}%`,
                  width: props.width,
                  height: props.height,
                }}
              >
                {step === undefined ? (
                  <button
                    type="button"
                    className="lecture-object-button"
                    aria-label={`${OBJECT_LABELS[object.kind]} ${object.content.slice(0, 50)}`}
                    aria-pressed={selectedId === object.id}
                    onPointerDown={(event) => startDrag(event, object)}
                    onPointerMove={(event) => moveDrag(event, object)}
                    onLostPointerCapture={() => {
                      drag.current = null;
                    }}
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelect?.(object.id);
                    }}
                  >
                    <LectureObjectContent {...props} />
                  </button>
                ) : (
                  <AnimatedObject
                    {...props}
                    active={order > 0 && step === order}
                    played={step >= order}
                    slideWidth={width}
                    slideHeight={height}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AnimatedObject({
  object,
  width,
  height,
  active,
  played,
  slideWidth,
  slideHeight,
}: {
  object: LectureObject;
  width: number;
  height: number;
  slideWidth: number;
  slideHeight: number;
  active: boolean;
  played: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const enter = object.effect === 'fade' || object.effect === 'zoom';
  const destination = `translate(${(object.moveX / 100) * slideWidth}px, ${(object.moveY / 100) * slideHeight}px)`;

  useEffect(() => {
    if (!active || !ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return undefined;
    const frames: Record<LectureObject['effect'], Keyframe[]> = {
      none: [],
      fade: [{ opacity: 0 }, { opacity: 1 }],
      zoom: [
        { opacity: 0, transform: 'scale(.35)' },
        { opacity: 1, transform: 'scale(1.17)', offset: 0.72 },
        { transform: 'scale(1)' },
      ],
      color: [{ opacity: 0 }, { opacity: 1 }],
      move: [{ transform: 'translate(0, 0)' }, { transform: destination }],
    };
    const animation = ref.current.animate(frames[object.effect], {
      duration: object.duration,
      easing: 'ease-out',
    });
    return () => animation.cancel();
  }, [active, destination, object.effect, object.duration]);

  const props = { object, width, height };
  if (object.effect === 'color') {
    return (
      <>
        <LectureObjectContent {...props} />
        <div ref={ref} style={{ position: 'absolute', inset: 0, opacity: played ? 1 : 0 }}>
          <LectureObjectContent {...props} color={object.highlight} />
        </div>
      </>
    );
  }

  return (
    <div
      ref={ref}
      style={{
        opacity: enter && !played ? 0 : 1,
        transform: object.effect === 'move' && played ? destination : undefined,
      }}
    >
      <LectureObjectContent {...props} />
    </div>
  );
}
