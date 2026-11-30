import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { MathProofBasicMathView } from 'src/sections/math-proof/view';

export const metadata: Metadata = {
  title: `기초수학 (한국 초·중·고 수학 총정리) | ${CONFIG.appName}`,
  description: '대한민국 초등·중등·고등학교 전 교육과정 핵심 수학 개념·공식 및 증명 원리 체계적 총정리',
};

export default function Page() {
  return <MathProofBasicMathView />;
}
