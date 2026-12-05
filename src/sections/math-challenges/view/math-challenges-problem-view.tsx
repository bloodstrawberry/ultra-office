'use client';

import type { OpenProblemId } from 'src/sections/math-proof/data/problem-lab';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { ProblemLabExperiment } from 'src/sections/math-proof/components/problem-lab-experiment';

export function MathChallengesProblemView({ problemId }: { problemId: OpenProblemId }) {
  return (
    <DashboardContent sx={{ flex: '1 1 0', minHeight: 0, overflow: 'hidden', pt: 1, pb: 0 }}>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', pb: { xs: 8, md: 4 } }}>
        <Stack spacing={2} sx={{ maxWidth: 1340, mx: 'auto' }}>
          <Button
            component={RouterLink}
            href={paths.mathChallenges.root}
            startIcon={<ArrowBackRoundedIcon />}
            sx={{ alignSelf: 'start' }}
          >
            난제 목록
          </Button>
          <ProblemLabExperiment key={problemId} problemId={problemId} standalone />
        </Stack>
      </Box>
    </DashboardContent>
  );
}
