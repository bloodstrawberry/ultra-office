import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { MathProofFermatLastTheoremView } from 'src/sections/math-proof/view/math-proof-fermat-last-theorem-view';

export const metadata: Metadata = {
  title: `페르마의 마지막 정리 | ${CONFIG.appName}`,
  description: '피타고라스 수에서 출발해 페르마의 마지막 정리의 뜻과 증명의 흐름을 살펴봅니다.',
};

export default function Page() {
  return <MathProofFermatLastTheoremView />;
}
