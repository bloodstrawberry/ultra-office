import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { CONFIG } from 'src/global-config';

import { THEOREM_COURSES } from 'src/sections/math-proof/data/theorem-courses';
import { MathProofProvedTheoremsTheoremView } from 'src/sections/math-proof/view/math-proof-proved-theorems-theorem-view';
import {
  THEOREM_SLUGS,
  getTheoremStudy,
  THEOREM_STUDY_IDS,
  findTheoremStudyId,
} from 'src/sections/math-proof/data/proved-theorems';

type TheoremPageProps = { params: Promise<{ theorem: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return THEOREM_STUDY_IDS.map((id) => ({ theorem: THEOREM_SLUGS[id] }));
}

export async function generateMetadata({ params }: TheoremPageProps): Promise<Metadata> {
  const id = findTheoremStudyId((await params).theorem);
  if (!id) notFound();
  const theorem = getTheoremStudy(id);
  return {
    title: `${theorem.title} | ${CONFIG.appName}`,
    description: theorem.question,
  };
}

export default async function Page({ params }: TheoremPageProps) {
  const id = findTheoremStudyId((await params).theorem);
  if (!id) notFound();
  return (
    <MathProofProvedTheoremsTheoremView key={id} theoremId={id} chapters={THEOREM_COURSES[id]} />
  );
}
