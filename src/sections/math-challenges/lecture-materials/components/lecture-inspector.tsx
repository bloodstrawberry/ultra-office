import type { LectureSlide, LectureObject } from '../utils/deck';

import { EFFECT_LABELS, OBJECT_LABELS } from '../utils/deck';

const MATH_SNIPPETS = [
  ['분수', String.raw`\frac{a}{b}`],
  ['제곱근', String.raw`\sqrt{x}`],
  ['지수', 'x^{2}'],
  ['합', String.raw`\sum_{n=1}^{N}`],
  ['적분', String.raw`\int_{a}^{b} f(x)\,dx`],
] as const;

type Props = {
  slide: LectureSlide;
  object?: LectureObject;
  onBackground: (color: string) => void;
  onChange: (updates: Partial<LectureObject>) => void;
  onDelete: () => void;
};

export function LectureInspector({ slide, object, onBackground, onChange, onDelete }: Props) {
  return (
    <section className="lecture-panel lecture-inspector" aria-label="속성">
      <div className="lecture-row lecture-heading">
        <h2>속성</h2>
        <label className="lecture-color">
          배경{' '}
          <input
            type="color"
            value={slide.background}
            onChange={(event) => onBackground(event.target.value)}
          />
        </label>
      </div>
      {object ? (
        <>
          <div className="lecture-row">
            <h3>{OBJECT_LABELS[object.kind]}</h3>
            <button type="button" className="lecture-danger" onClick={onDelete}>
              삭제
            </button>
          </div>
          <label>
            {
              {
                text: '텍스트 내용',
                equation: 'LaTeX 수식',
                graph: '함수 y =',
                chart: '차트 데이터',
              }[object.kind]
            }
            <textarea
              rows={object.kind === 'chart' ? 5 : 3}
              maxLength={3000}
              value={object.content}
              onChange={(event) => onChange({ content: event.target.value })}
            />
          </label>
          {object.kind === 'equation' && (
            <div className="lecture-wrap">
              {MATH_SNIPPETS.map(([label, latex]) => (
                <button
                  type="button"
                  key={label}
                  onClick={() => onChange({ content: `${object.content} ${latex}`.slice(0, 3000) })}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          {object.kind === 'graph' && (
            <>
              <small>x를 변수로 입력하세요. 예를 들면 sin(x), x^2, sqrt(x)</small>
              <div className="lecture-field-grid">
                <NumberField
                  label="x 최솟값"
                  value={object.xMin}
                  onChange={(xMin) => onChange({ xMin })}
                />
                <NumberField
                  label="x 최댓값"
                  value={object.xMax}
                  onChange={(xMax) => onChange({ xMax })}
                />
                <NumberField
                  label="y 최솟값"
                  value={object.yMin}
                  onChange={(yMin) => onChange({ yMin })}
                />
                <NumberField
                  label="y 최댓값"
                  value={object.yMax}
                  onChange={(yMax) => onChange({ yMax })}
                />
              </div>
            </>
          )}
          {object.kind === 'chart' && (
            <>
              <small>한 줄에 항목과 숫자를 쉼표로 구분해 입력하세요.</small>
              <label>
                차트 종류
                <select
                  value={object.chartType}
                  onChange={(event) =>
                    onChange({ chartType: event.target.value as LectureObject['chartType'] })
                  }
                >
                  <option value="bar">막대 차트</option>
                  <option value="line">꺾은선 차트</option>
                </select>
              </label>
            </>
          )}
          <div className="lecture-field-grid">
            <label className="lecture-color">
              색상{' '}
              <input
                type="color"
                value={object.color}
                onChange={(event) => onChange({ color: event.target.value })}
              />
            </label>
            {(object.kind === 'text' || object.kind === 'equation') && (
              <NumberField
                label="글자 크기"
                value={object.fontSize}
                min={10}
                max={140}
                onChange={(fontSize) => onChange({ fontSize })}
              />
            )}
            <NumberField
              label="가로 위치 (%)"
              value={object.x}
              min={0}
              max={100 - object.w}
              onChange={(x) => onChange({ x })}
            />
            <NumberField
              label="세로 위치 (%)"
              value={object.y}
              min={0}
              max={100 - object.h}
              onChange={(y) => onChange({ y })}
            />
            <NumberField
              label="너비 (%)"
              value={object.w}
              min={8}
              max={100 - object.x}
              onChange={(w) => onChange({ w })}
            />
            <NumberField
              label="높이 (%)"
              value={object.h}
              min={8}
              max={100 - object.y}
              onChange={(h) => onChange({ h })}
            />
          </div>
          <h3>애니메이션</h3>
          <label>
            효과
            <select
              value={object.effect}
              onChange={(event) =>
                onChange({ effect: event.target.value as LectureObject['effect'] })
              }
            >
              {Object.entries(EFFECT_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          {object.effect !== 'none' && (
            <NumberField
              label="시간 (ms)"
              value={object.duration}
              min={100}
              max={5000}
              step={100}
              onChange={(duration) => onChange({ duration: Math.round(duration) })}
            />
          )}
          {object.effect === 'color' && (
            <label className="lecture-color">
              강조 색상{' '}
              <input
                type="color"
                value={object.highlight}
                onChange={(event) => onChange({ highlight: event.target.value })}
              />
            </label>
          )}
          {object.effect === 'move' && (
            <div className="lecture-field-grid">
              <NumberField
                label="가로 이동 (%)"
                value={object.moveX}
                min={-object.x}
                max={100 - object.x - object.w}
                onChange={(moveX) => onChange({ moveX })}
              />
              <NumberField
                label="세로 이동 (%)"
                value={object.moveY}
                min={-object.y}
                max={100 - object.y - object.h}
                onChange={(moveY) => onChange({ moveY })}
              />
            </div>
          )}
        </>
      ) : (
        <small>캔버스나 요소 목록에서 항목을 선택하세요.</small>
      )}
    </section>
  );
}

function NumberField({
  label,
  value,
  min,
  max,
  step = 'any',
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number | 'any';
  onChange: (value: number) => void;
}) {
  return (
    <label>
      {label}
      <input
        key={value}
        type="number"
        defaultValue={value}
        min={min}
        max={max}
        step={step}
        onBlur={(event) => {
          const input = event.currentTarget;
          const raw = input.valueAsNumber;
          const next = Number.isFinite(raw)
            ? Math.max(min ?? -Infinity, Math.min(max ?? Infinity, raw))
            : value;
          input.value = String(next);
          if (next !== value) onChange(next);
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter') event.currentTarget.blur();
        }}
      />
    </label>
  );
}
