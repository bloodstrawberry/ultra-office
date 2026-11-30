import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { MathProofBasicMathView } from 'src/sections/math-proof/view';

export const metadata: Metadata = {
  title: `수학 증명 | ${CONFIG.appName}`,
  description: '수학 증명 도메인 및 대한민국 초·중·고 기초수학 총정리',
};

export default function Page() {
  return <MathProofBasicMathView />;
}
