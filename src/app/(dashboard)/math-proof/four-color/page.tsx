import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { MathProofFourColorView } from 'src/sections/math-proof/view';

export const metadata: Metadata = {
  title: `4색 문제 (Four Color Theorem) | ${CONFIG.appName}`,
  description:
    '전세계 176개국 지도를 4가지 색으로 구분해보는 4색 정리 시뮬레이션 및 평면 쌍대 그래프 실험실.',
};

export default function Page() {
  return <MathProofFourColorView />;
}
