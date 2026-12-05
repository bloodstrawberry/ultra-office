import type { TheoremStudyId } from './proved-theorems';
import type { TheoremChapter } from './theorem-course-types';

import { PRIME_THEOREM_COURSES } from './theorem-courses-primes';
import { INTEGER_THEOREM_COURSES } from './theorem-courses-integers';
import { GEOMETRY_THEOREM_COURSES } from './theorem-courses-geometry';
import { FOUR_COLOR_THEOREM_COURSE } from './theorem-course-four-color';

export const THEOREM_COURSES = {
  ...PRIME_THEOREM_COURSES,
  ...INTEGER_THEOREM_COURSES,
  ...GEOMETRY_THEOREM_COURSES,
  ...FOUR_COLOR_THEOREM_COURSE,
} satisfies Record<TheoremStudyId, readonly TheoremChapter[]>;
