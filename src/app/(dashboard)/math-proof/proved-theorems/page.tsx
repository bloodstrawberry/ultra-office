import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { MathProofProvedTheoremsView } from 'src/sections/math-proof/view/math-proof-proved-theorems-view';

export const metadata: Metadata = {
  title: `증명된 정리 | ${CONFIG.appName}`,
  description: '수학 정리의 작은 예시부터 핵심 개념과 증명까지 장별로 읽고 실험합니다.',
};

export default function Page() {
  return <MathProofProvedTheoremsView />;
}
