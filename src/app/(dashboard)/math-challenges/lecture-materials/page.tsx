import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { MathChallengesLectureMaterialsView } from 'src/sections/math-challenges/view';

export const metadata: Metadata = {
  title: `강의 자료 | ${CONFIG.appName}`,
  description: '수식, 함수 그래프와 차트로 수학 강의용 파워포인트를 만듭니다.',
};

export default function Page() {
  return <MathChallengesLectureMaterialsView />;
}
