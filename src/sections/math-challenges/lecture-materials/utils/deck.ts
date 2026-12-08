import { z } from 'zod';

export const SLIDE_SIZES = {
  '16:9': { width: 960, height: 540, label: '16:9 가로' },
  '9:16': { width: 540, height: 960, label: '9:16 세로' },
  '1:1': { width: 720, height: 720, label: '1:1 정사각형' },
} as const;

export const OBJECT_LABELS = {
  text: '텍스트',
  equation: '수식',
  graph: '함수 그래프',
  chart: '차트',
} as const;

export const EFFECT_LABELS = {
  none: '효과 없음',
  fade: '페이드 인',
  zoom: '팝업 확대',
  color: '색상 변화',
  move: '이동',
} as const;

const percent = z.number().min(0).max(100);
const color = z.string().regex(/^#[0-9a-f]{6}$/i);
const objectSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(['text', 'equation', 'graph', 'chart']),
  content: z.string().max(3000),
  x: percent,
  y: percent,
  w: percent.min(8),
  h: percent.min(8),
  color,
  fontSize: z.number().min(10).max(140),
  xMin: z.number(),
  xMax: z.number(),
  yMin: z.number(),
  yMax: z.number(),
  chartType: z.enum(['bar', 'line']),
  effect: z.enum(['none', 'fade', 'zoom', 'color', 'move']),
  duration: z.number().int().min(100).max(5000),
  highlight: color,
  moveX: z.number().min(-100).max(100),
  moveY: z.number().min(-100).max(100),
});

const slideSchema = z.object({
  id: z.string().min(1),
  background: color,
  objects: z.array(objectSchema).max(50).refine(uniqueIds),
});

const deckSchema = z.object({
  version: z.literal(1),
  title: z.string().max(120),
  ratio: z.enum(['16:9', '9:16', '1:1']),
  slides: z.array(slideSchema).min(1).max(100).refine(uniqueIds),
});

export type LectureDeck = z.infer<typeof deckSchema>;
export type LectureSlide = z.infer<typeof slideSchema>;
export type LectureObject = z.infer<typeof objectSchema>;

function uniqueIds(items: { id: string }[]) {
  return new Set(items.map(({ id }) => id)).size === items.length;
}

export function parseDeck(json: string): LectureDeck {
  return deckSchema.parse(JSON.parse(json));
}

export function createObject(kind: LectureObject['kind'], id: string): LectureObject {
  return {
    id,
    kind,
    content: {
      text: '설명할 내용을 입력하세요',
      equation: String.raw`f(x)=x^2`,
      graph: 'x^2',
      chart: 'A, 2\nB, 5\nC, 8',
    }[kind],
    x: 12,
    y: 30,
    w: 76,
    h: kind === 'text' || kind === 'equation' ? 20 : 50,
    color: kind === 'graph' || kind === 'chart' ? '#60a5fa' : '#f8fafc',
    fontSize: kind === 'equation' ? 48 : 38,
    xMin: -4,
    xMax: 4,
    yMin: -2,
    yMax: 12,
    chartType: 'bar',
    effect: 'none',
    duration: 600,
    highlight: '#fbbf24',
    moveX: 10,
    moveY: 0,
  };
}

export const EXAMPLE_DECK: LectureDeck = {
  version: 1,
  title: '이차함수의 그래프',
  ratio: '16:9',
  slides: [
    {
      id: 'example',
      background: '#101a34',
      objects: [
        {
          ...createObject('text', 'example-title'),
          content: '이차함수의 그래프',
          x: 8,
          y: 9,
          w: 84,
          h: 14,
          fontSize: 44,
        },
        {
          ...createObject('equation', 'example-formula'),
          x: 8,
          y: 28,
          w: 37,
          h: 23,
          effect: 'fade',
        },
        {
          ...createObject('graph', 'example-graph'),
          x: 47,
          y: 24,
          w: 47,
          h: 65,
          effect: 'zoom',
        },
        {
          ...createObject('text', 'example-note'),
          content: 'x가 0에서 멀어질수록\nf(x)의 값이 커져요.',
          x: 8,
          y: 56,
          w: 37,
          h: 24,
          fontSize: 27,
          color: '#94a3b8',
          effect: 'color',
        },
      ],
    },
  ],
};
