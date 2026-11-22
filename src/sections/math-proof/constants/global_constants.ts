import type { Hex } from '../geometry';

/**
 * @fileoverview Hadwiger–Nelson 수학 증명 및 6색 완전 탐색 시뮬레이션을 위한 전역 상수 정의 모듈
 */

/**
 * 6색 완전 탐색 시뮬레이션의 기본 실행 간격(ms).
 * 값이 작을수록 빠르게 색을 칠하고, 클수록 사람이 눈으로 추적하기 편해요.
 */
export const DEFAULT_SEARCH_SPEED_MS = 120;

/**
 * 6색 완전 탐색 시뮬레이션의 최소 실행 간격(ms) - 최고 속도.
 */
export const MIN_SEARCH_SPEED_MS = 10;

/**
 * 6색 완전 탐색 시뮬레이션의 최대 실행 간격(ms) - 최저 속도.
 */
export const MAX_SEARCH_SPEED_MS = 600;

/**
 * 6색 완전 탐색 시뮬레이션의 속도 프리셋 목록 (배속 레이블 및 간격 ms).
 */
export const SEARCH_SPEED_PRESETS = [
  { label: '0.5x', delayMs: 300 },
  { label: '1x', delayMs: 120 },
  { label: '2x', delayMs: 60 },
  { label: '5x', delayMs: 24 },
  { label: '10x', delayMs: 10 },
] as const;

/**
 * 한 육각형 타일과 인접한 6개 타일(총 7개 타일)의 상대 좌표 클러스터 C_7.
 * 반지름 0.4인 육각형 타일링에서는 이 7개 타일 중 임의의 두 타일을 골라도
 * 두 타일 사이에 거리가 정확히 1인 점 쌍이 존재하여 크기 7인 완전 그래프(K_7 Clique)를 형성해요.
 * 따라서 비둘기집의 원리에 의해 6색으로는 절대 충돌 없이 칠할 수 없어요.
 */
export const CORE_SEVEN_CLUSTER_HEXES: readonly Hex[] = [
  [0, 0], // 중심 타일 (0)
  [1, 0], // 동쪽 (1)
  [0, 1], // 북동쪽 (2)
  [-1, 1], // 북서쪽 (3)
  [-1, 0], // 서쪽 (4)
  [0, -1], // 남서쪽 (5)
  [1, -1], // 남동쪽 (6)
] as const;

/**
 * 완전 탐색 최대 단계 수 제한 (브라우저 프리징 방지 안전장치).
 */
export const MAX_SEARCH_STEPS_LIMIT = 20000;

/**
 * 시뮬레이션 단계 간격 슬라이더 스텝(ms).
 */
export const SEARCH_SPEED_SLIDER_STEP_MS = 10;

/**
 * 6색 실험에서 허용되는 색상의 총 개수 (0~5번 색).
 */
export const SIX_COLOR_MAX_COUNT = 6;

/**
 * 점 단위거리 그래프 추가 시뮬레이션의 기본 실행 간격(ms).
 */
export const DEFAULT_POINT_ADD_SPEED_MS = 1000;

export interface PointAdditionSequenceItem {
  step: number;
  label: string;
  point: [number, number];
  color: number;
  headline: string;
  description: string;
  connectedLabels: string[];
}

/**
 * 단위거리 그래프에서 점을 하나씩 추가해가며 6색이 불가능함을 보이는 단계별 시퀀스.
 * 외곽 6개 점(A~F)이 60도 간격으로 연결되며 1~6번 색을 채운 뒤,
 * 중심점 Z가 추가되어 6개 점 모두와 거리 1로 얽혀 6색으로 칠할 수 없음을 증명해요.
 */
export const POINT_ADDITION_SEQUENCE: readonly PointAdditionSequenceItem[] = [
  {
    step: 1,
    label: 'A',
    point: [1, 0],
    color: 0,
    headline: '1단계: 첫 번째 기준점 A 배치',
    description: '평면 위에 첫 번째 점 A를 배치하고 1번 색(빨강)으로 칠해요.',
    connectedLabels: [],
  },
  {
    step: 2,
    label: 'B',
    point: [0.5, 0.866025],
    color: 1,
    headline: '2단계: A에서 60° 방향 거리 1인 점 B 추가',
    description:
      'A와 거리가 정확히 1인 점 B를 추가해요. A와 같은 색일 수 없으므로 2번 색(주황)을 칠해요.',
    connectedLabels: ['A'],
  },
  {
    step: 3,
    label: 'C',
    point: [-0.5, 0.866025],
    color: 2,
    headline: '3단계: B에서 거리 1인 점 C 추가',
    description: 'B와 거리 1인 점 C를 연결해요. 거리 제약으로 인해 3번 색(초록)이 지정돼요.',
    connectedLabels: ['B'],
  },
  {
    step: 4,
    label: 'D',
    point: [-1, 0],
    color: 3,
    headline: '4단계: C에서 거리 1인 점 D 추가',
    description: 'C와 거리 1인 점 D를 추가하고 4번 색(파랑)을 칠해요.',
    connectedLabels: ['C'],
  },
  {
    step: 5,
    label: 'E',
    point: [-0.5, -0.866025],
    color: 4,
    headline: '5단계: D에서 거리 1인 점 E 추가',
    description: 'D와 거리 1인 점 E를 추가하고 5번 색(보라)을 칠해요.',
    connectedLabels: ['D'],
  },
  {
    step: 6,
    label: 'F',
    point: [0.5, -0.866025],
    color: 5,
    headline: '6단계: E와 A에 거리 1인 점 F 추가 (외곽 6색 완성)',
    description:
      'E 및 처음 점 A와 동시에 거리 1인 점 F를 추가해요. 외곽 6개 점이 1~6번 색으로 빈틈없이 채워졌어요.',
    connectedLabels: ['E', 'A'],
  },
  {
    step: 7,
    label: 'Z',
    point: [0, 0],
    color: -1, // UNCOLORED (충돌)
    headline: '7단계: 중심점 Z 추가 → 6색 불가능 증명!',
    description:
      '중심에 점 Z를 놓으면 A~F 6개 점 모두와 거리가 정확히 1이에요! 거리 1 이웃에 1~6번 색이 모두 있어 어떤 색을 칠해도 충돌해요.',
    connectedLabels: ['A', 'B', 'C', 'D', 'E', 'F'],
  },
] as const;

// ----------------------------------------------------------------------
// 4색 문제 (Four Color Theorem) 전세계 지도 시뮬레이션 상수
// ----------------------------------------------------------------------

/**
 * 4색 정리에서 사용하는 최대 색상 수 (0~3번 색, 총 4가지 색).
 * 이 값을 기준으로 전세계 모든 인접 국가를 충돌 없이 구분해요.
 */
export const FOUR_COLOR_MAX_COUNT = 4;

/**
 * 3색 한계 실험 모드에서 허용하는 최대 색상 수 (0~2번 색, 총 3가지 색).
 * K_4 완전 그래프나 W_5 홀수 바퀴 지역에서 3색만으로는 반드시 충돌이 발생함을 보여줄 때 사용해요.
 */
export const THREE_COLOR_LIMIT_COUNT = 3;

/**
 * 전세계 지도 SVG의 기본 viewBox 크기 (단위: px 좌표계 1000x500).
 */
export const WORLD_MAP_BASE_VIEWBOX = '0 0 1000 500';

/**
 * 전세계 지도 SVG 확대/축소 최소 배율 (단위: 배, 0.8x).
 */
export const WORLD_MAP_MIN_ZOOM_SCALE = 0.8;

/**
 * 전세계 지도 SVG 확대/축소 최대 배율 (단위: 배, 12x).
 * 룩셈부르크·벨기에 등 유럽 소국들의 국경선을 선명하게 확인할 수 있도록 높은 배율을 허용해요.
 */
export const WORLD_MAP_MAX_ZOOM_SCALE = 12;

/**
 * 전세계 176개국 4색 자동 탐색 시뮬레이션의 기본 실행 간격 (단위: ms).
 * 값이 작을수록 전세계 지도가 빠르게 채색되고, 클수록 국가별 탐색 과정을 천천히 관찰할 수 있어요.
 */
export const DEFAULT_WORLD_SIM_SPEED_MS = 60;

/**
 * 전세계 4색 시뮬레이션의 최소 실행 간격 - 최고 속도 (단위: ms).
 */
export const MIN_WORLD_SIM_SPEED_MS = 10;

/**
 * 전세계 4색 시뮬레이션의 최대 실행 간격 - 최저 속도 (단위: ms).
 */
export const MAX_WORLD_SIM_SPEED_MS = 400;

/**
 * 전세계 4색 시뮬레이션 속도 슬라이더 조절 단위 (단위: ms).
 */
export const WORLD_SIM_SPEED_SLIDER_STEP_MS = 10;

/**
 * 전세계 4색 시뮬레이션 속도 배속 프리셋 목록 (레이블 및 단계당 지연 시간 ms).
 */
export const WORLD_SIM_SPEED_PRESETS = [
  { label: '0.5x', delayMs: 160 },
  { label: '1x', delayMs: 60 },
  { label: '2x', delayMs: 30 },
  { label: '4x', delayMs: 15 },
  { label: '6x', delayMs: 10 },
] as const;

/**
 * 전세계 지도 초기 로드 시 기본으로 선택되는 국가 인덱스 (96번: 대한민국).
 */
export const DEFAULT_SELECTED_COUNTRY_INDEX = 96;

/**
 * 전세계 지도 탐색 시뮬레이션 알고리즘 모드 타입.
 * - dsatur4: 포화 차수(DSATUR) 우선순위로 전세계 176개국을 4색으로 완벽히 칠해요.
 * - continent4: 대륙 순서대로 4색 백트래킹 탐색을 진행해요.
 * - limit3: 3색(1~3번 색)만 사용해 서유럽 K_4나 중앙아시아 W_5에서 왜 4번째 색이 필수인지 실험해요.
 */
export type WorldSimAlgorithmMode = 'dsatur4' | 'continent4' | 'limit3';

export interface WorldRegionPreset {
  id: string;
  label: string;
  badge: string;
  description: string;
  minX: number;
  minY: number;
  scale: number;
  focusCountryIndex: number;
  highlightIndices: readonly number[];
}

/**
 * 전세계 지도에서 수학적 의미가 큰 주요 지역 및 4색 필수 부분 그래프(K_4, W_5) 카메라 프리셋 목록.
 */
export const WORLD_MAP_REGION_PRESETS: readonly WorldRegionPreset[] = [
  {
    id: 'world',
    label: '전세계 전체',
    badge: '176개국 · 313국경',
    description: '전세계 176개국과 313개의 육상 국경선을 한눈에 살펴봐요.',
    minX: 0,
    minY: 0,
    scale: 1,
    focusCountryIndex: 96,
    highlightIndices: [],
  },
  {
    id: 'westEuropeK4',
    label: '서유럽 4국 (K₄)',
    badge: '4색 필수 클리크',
    description:
      '프랑스·독일·벨기에·룩셈부르크 4개국은 서로 모든 쌍이 국경을 맞대고 있는 완전 그래프(K₄)여서 3색으로는 절대 칠할 수 없어요.',
    minX: 430,
    minY: 65,
    scale: 5.5,
    focusCountryIndex: 128, // 룩셈부르크
    highlightIndices: [43, 121, 129, 128],
  },
  {
    id: 'centralAsiaW5',
    label: '중앙아시아 (W₅ 바퀴)',
    badge: '홀수 고리 + 중심',
    description:
      '우즈베키스탄을 둘러싼 5개국(카자흐스탄→키르기스스탄→타지키스탄→아프가니스탄→투르크메니스탄)이 길이 5인 홀수 고리를 이루어 3색을 모두 소진하므로 중심에는 반드시 4번째 색이 필요해요.',
    minX: 540,
    minY: 75,
    scale: 3.6,
    focusCountryIndex: 6, // 우즈베키스탄
    highlightIndices: [6, 5, 105, 104, 103, 106],
  },
  {
    id: 'southAmericaK4',
    label: '남아메리카 (K₄)',
    badge: '남미 4색 교차점',
    description:
      '브라질·볼리비아·파라과이·아르헨티나 4개국도 서로 모두 국경을 맞대고 있어 4가지 색이 모두 등장해요.',
    minX: 215,
    minY: 225,
    scale: 2.4,
    focusCountryIndex: 156, // 파라과이
    highlightIndices: [29, 30, 156, 9],
  },
  {
    id: 'eastAsia',
    label: '동아시아 · 한반도',
    badge: '최대 차수 인접지',
    description:
      '대한민국과 북한, 그리고 세계에서 가장 많은 14개국과 국경을 맞댄 중국·러시아 주변의 4색 배치를 확인해 보세요.',
    minX: 640,
    minY: 65,
    scale: 3.2,
    focusCountryIndex: 96, // 대한민국
    highlightIndices: [96, 95, 139, 18, 97, 155],
  },
] as const;

export interface FourColorProofNote {
  title: string;
  subtitle: string;
  body: string;
}

/**
 * 4색 정리의 수학적 증명 원리 및 역사 요약 데이터.
 */
export const FOUR_COLOR_PROOF_NOTES: readonly FourColorProofNote[] = [
  {
    title: '1. 지도에서 평면 쌍대 그래프(Dual Graph)로 변환',
    subtitle: '나라 → 정점(Vertex), 국경선 → 간선(Edge)',
    body: '각 나라의 중심에 점을 찍고 국경을 맞댄 두 나라를 선으로 연결하면 모든 지도는 선이 교차하지 않는 평면 그래프(Planar Graph)가 돼요.',
  },
  {
    title: '2. 오일러 공식과 불가피한 집합 (Unavoidable Set)',
    subtitle: 'V - E + F = 2 ⇒ 반드시 이웃이 5개 이하인 나라가 존재해요',
    body: '오일러 다면체 공식으로부터 평면 그래프에서는 모든 정점의 차수가 6 이상일 수 없어요(E ≤ 3V - 6). 즉, 어떤 지도든 이웃이 5개 이하인 나라가 최소 하나 존재해요.',
  },
  {
    title: '3. 켐프 사슬(Kempe Chain)과 가약성 (Reducibility)',
    subtitle: '두 색 교차 경로의 색을 뒤집어 빈 색을 확보해요',
    body: '이웃이 4개 이하인 나라는 즉시 남는 색으로 칠할 수 있고, 이웃이 5개인 나라는 두 색이 번갈아 이어지는 켐프 사슬의 색을 맞바꿔 색 하나를 비울 수 있어요. 아펠과 하켄(1976)은 컴퓨터로 1,936개의 가약 배치를 검증해 증명했고, 곤티에(2005)가 Coq 증명 보조기로 형식 검증을 마쳤어요.',
  },
] as const;

/**
 * 4색 정리 참고 문헌 링크 상수.
 */
export const FOUR_COLOR_SOURCES = {
  robertson: 'https://www.ams.org/journals/era/1996-02-01/S1079-6762-96-00003-0/',
  gonthier: 'https://www.ams.org/notices/200811/tx081101382p.pdf',
} as const;
