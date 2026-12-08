import type { LectureObject } from '../utils/deck';

import katex from 'katex';
import { memo } from 'react';

import { chartRows, graphPoints } from '../utils/plots';

const format = new Intl.NumberFormat('ko-KR', { maximumSignificantDigits: 4 });
const axisColor = '#94a3b8';

type Props = {
  object: LectureObject;
  width: number;
  height: number;
  color?: string;
};

export const LectureObjectContent = memo(function LectureObjectContent({
  object,
  width,
  height,
  color = object.color,
}: Props) {
  let content;
  try {
    if (object.kind === 'equation') {
      const html = katex.renderToString(object.content, {
        displayMode: true,
        output: 'html',
        throwOnError: true,
        trust: false,
      });
      content = <span dangerouslySetInnerHTML={{ __html: html }} />;
    } else if (object.kind === 'graph' || object.kind === 'chart') {
      content = <Plot object={object} width={width} height={height} color={color} />;
    } else {
      content = (
        <span style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{object.content}</span>
      );
    }
  } catch {
    content = (
      <span>
        {object.kind === 'equation' ? 'LaTeX 수식을 확인하세요.' : '데이터를 확인하세요.'}
      </span>
    );
  }

  return (
    <div
      style={{
        width,
        height,
        color,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        lineHeight: 1.2,
        fontSize: object.fontSize,
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      {content}
    </div>
  );
});

function Plot({ object, width, height, color }: Required<Props>) {
  let graphic;
  try {
    graphic =
      object.kind === 'graph'
        ? functionGraphic(object, width, height, color)
        : chartGraphic(object, width, height, color);
  } catch (error) {
    return <span style={{ fontSize: 14 }}>{(error as Error).message}</span>;
  }
  return (
    <svg
      role="img"
      aria-label={object.kind === 'graph' ? '함수 그래프' : '데이터 차트'}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: 'block' }}
    >
      {graphic}
    </svg>
  );
}

function functionGraphic(object: LectureObject, width: number, height: number, color: string) {
  const { xMin, xMax, yMin, yMax } = object;
  const points = graphPoints(object);
  const left = Math.min(48, width * 0.2);
  const right = width - Math.min(14, width * 0.08);
  const top = Math.min(16, height * 0.12);
  const bottom = height - Math.min(28, height * 0.3);
  const xAt = (x: number) => left + ((x - xMin) / (xMax - xMin)) * (right - left);
  const yAt = (y: number) => bottom - ((y - yMin) / (yMax - yMin)) * (bottom - top);
  const xAxis = yAt(Math.max(yMin, Math.min(0, yMax)));
  const yAxis = xAt(Math.max(xMin, Math.min(0, xMax)));
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  let path = '';
  let previous: number | null = null;

  for (const { x, y } of points) {
    if (y === null || !Number.isFinite(yAt(y)) || Math.abs(yAt(y) - top) > height * 10) {
      previous = null;
      continue;
    }
    const continuous = previous !== null && Math.abs(yAt(y) - yAt(previous)) < bottom - top;
    path += `${continuous ? 'L' : 'M'}${xAt(x).toFixed(2)} ${yAt(y).toFixed(2)} `;
    previous = y;
  }

  return (
    <>
      {ticks.map((fraction) => {
        const x = xMin + (xMax - xMin) * fraction;
        const y = yMin + (yMax - yMin) * fraction;
        return (
          <g key={fraction} fill={axisColor} fontSize={Math.min(13, width / 17, height / 9)}>
            <path
              d={`M ${xAt(x)} ${top} V ${bottom} M ${left} ${yAt(y)} H ${right}`}
              stroke={axisColor}
              strokeOpacity={0.25}
            />
            <text x={xAt(x)} y={height - 7} textAnchor="middle">
              {format.format(x)}
            </text>
            <text x={left - 4} y={yAt(y) + 4} textAnchor="end">
              {format.format(y)}
            </text>
          </g>
        );
      })}
      <path d={`M ${left} ${xAxis} H ${right} M ${yAxis} ${top} V ${bottom}`} stroke={axisColor} />
      <svg
        x={left}
        y={top}
        width={right - left}
        height={bottom - top}
        viewBox={`${left} ${top} ${right - left} ${bottom - top}`}
        style={{ overflow: 'hidden' }}
      >
        <path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    </>
  );
}

function chartGraphic(object: LectureObject, width: number, height: number, color: string) {
  const rows = chartRows(object.content);
  const min = Math.min(0, ...rows.map(({ value }) => value));
  const max = Math.max(0, ...rows.map(({ value }) => value));
  const left = Math.min(52, width * 0.22);
  const right = width - Math.min(14, width * 0.07);
  const bottom = height - Math.min(25, height * 0.27);
  const top = Math.min(16, height * 0.12);
  const step = (right - left) / rows.length;
  const xAt = (index: number) => left + (index + 0.5) * step;
  const yAt = (value: number) => bottom - ((value - min) / (max - min || 1)) * (bottom - top);
  const baseline = yAt(0);

  return (
    <>
      {[0, 0.5, 1].map((fraction) => {
        const value = min + (max - min || 1) * fraction;
        return (
          <g key={fraction} fill={axisColor} fontSize={Math.min(12, width / 17, height / 9)}>
            <path
              d={`M ${left} ${yAt(value)} H ${right}`}
              stroke={axisColor}
              strokeOpacity={0.28}
            />
            <text x={left - 4} y={yAt(value) + 3} textAnchor="end">
              {format.format(value)}
            </text>
          </g>
        );
      })}
      <path d={`M ${left} ${baseline} H ${right}`} stroke={axisColor} />
      {object.chartType === 'line' && (
        <polyline
          points={rows.map(({ value }, index) => `${xAt(index)},${yAt(value)}`).join(' ')}
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      )}
      {rows.map(({ label, value }, index) => (
        <g key={index}>
          {object.chartType === 'bar' ? (
            <rect
              x={xAt(index) - step * 0.32}
              y={Math.min(yAt(value), baseline)}
              width={step * 0.64}
              height={Math.abs(yAt(value) - baseline)}
              fill={color}
              rx={2}
            />
          ) : (
            <circle cx={xAt(index)} cy={yAt(value)} r={3.5} fill={color} />
          )}
          <text
            x={xAt(index)}
            y={height - 6}
            textAnchor="middle"
            fill={axisColor}
            fontSize={Math.min(12, step / 2.3, height / 8)}
          >
            {label.length > 10 ? `${label.slice(0, 9)}…` : label}
          </text>
        </g>
      ))}
    </>
  );
}
