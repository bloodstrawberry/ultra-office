import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { MathProofHadwigerNelsonView } from 'src/sections/math-proof/view';

export const metadata: Metadata = {
  title: `Hadwiger–Nelson problem | ${CONFIG.appName}`,
  description: '해드위거–넬슨 문제의 2~5색 하한과 7색 구성, 6색 플레이그라운드.',
};

export default function Page() {
  return <MathProofHadwigerNelsonView />;
}
