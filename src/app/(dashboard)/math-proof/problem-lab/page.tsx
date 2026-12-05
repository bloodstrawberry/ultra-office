import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { MathProofProblemLabView } from 'src/sections/math-proof/view/math-proof-problem-lab-view';

export const metadata: Metadata = {
  title: `수학 문제 실험실 | ${CONFIG.appName}`,
  description: '미해결 추측과 증명된 정리를 골라 개별 숫자나 범위로 실험합니다.',
};

export default function Page() {
  return <MathProofProblemLabView />;
}
