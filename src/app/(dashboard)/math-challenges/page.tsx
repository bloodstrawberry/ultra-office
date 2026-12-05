import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { MathChallengesView } from 'src/sections/math-challenges/view/math-challenges-view';

export const metadata: Metadata = {
  title: `수학 난제 | ${CONFIG.appName}`,
  description: '미해결 수학 문제를 주제별로 살펴보고 개별 실험을 엽니다.',
};

export default function Page() {
  return <MathChallengesView />;
}
