import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';
import { PiConvergenceView } from 'src/sections/math-proof/view/pi-convergence-view';

export const metadata: Metadata = {
  title: `원주율 수렴 속도 비교 | ${CONFIG.appName}`,
  description: '여러 원주율 공식의 수렴 속도를 비교합니다.',
};

export default function Page() {
  return <PiConvergenceView />;
}
