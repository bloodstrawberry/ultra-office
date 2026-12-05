import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { CONFIG } from 'src/global-config';

import { MATH_CHALLENGES } from 'src/sections/math-challenges/data/math-challenges';
import { MathChallengesProblemView } from 'src/sections/math-challenges/view/math-challenges-problem-view';
import { MathProofHadwigerNelsonView } from 'src/sections/math-proof/view/math-proof-hadwiger-nelson-view';

type ProblemPageProps = { params: Promise<{ problem: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return MATH_CHALLENGES.map(({ slug }) => ({ problem: slug }));
}

async function getChallenge(params: ProblemPageProps['params']) {
  const { problem } = await params;
  const challenge = MATH_CHALLENGES.find(({ slug }) => slug === problem);
  if (!challenge) notFound();
  return challenge;
}

export async function generateMetadata({ params }: ProblemPageProps): Promise<Metadata> {
  const challenge = await getChallenge(params);
  return {
    title: `${challenge.title} | ${CONFIG.appName}`,
    description: challenge.question,
  };
}

export default async function Page({ params }: ProblemPageProps) {
  const { id } = await getChallenge(params);
  return id === 'hadwigerNelson' ? (
    <MathProofHadwigerNelsonView />
  ) : (
    <MathChallengesProblemView problemId={id} />
  );
}
