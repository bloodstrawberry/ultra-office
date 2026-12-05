import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { MathProofLeanCodeView } from 'src/sections/math-proof/view';

export const metadata: Metadata = {
  title: `Lean 코드 | ${CONFIG.appName}`,
  description: '브라우저에서 Lean 4 코드를 편집하고 수학 증명을 검사합니다.',
};

export default function Page() {
  return <MathProofLeanCodeView />;
}
