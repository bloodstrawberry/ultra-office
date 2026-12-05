import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { MathProofProvedTheoremsView } from 'src/sections/math-proof/view/math-proof-proved-theorems-view';

export const metadata: Metadata = {
  title: `수학 증명 | ${CONFIG.appName}`,
  description: '증명된 수학 정리를 골라 예시와 증명을 장별로 살펴봅니다.',
};

export default function Page() {
  return <MathProofProvedTheoremsView />;
}
