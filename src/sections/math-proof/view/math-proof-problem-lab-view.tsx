'use client';

import type { OpenProblemId } from '../data/problem-lab';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { ProblemLabCatalog } from '../components/problem-lab-catalog';
import { ProblemLabExperiment } from '../components/problem-lab-experiment';

export function MathProofProblemLabView() {
  const [problemId, setProblemId] = useState<OpenProblemId>('collatz');

  return (
    <DashboardContent sx={{ flex: '1 1 0', minHeight: 0, overflow: 'hidden', pt: 1, pb: 0 }}>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', pb: { xs: 8, md: 4 } }}>
        <Stack spacing={2.5} sx={{ maxWidth: 1340, mx: 'auto' }}>
          <Box
            component="header"
            sx={{
              px: { xs: 2.5, sm: 4 },
              py: { xs: 3, md: 4 },
              borderRadius: 3,
              color: '#f0f9ff',
              bgcolor: '#172554',
              backgroundImage:
                'radial-gradient(ellipse at 86% 125%, #1e40af, transparent 70%), radial-gradient(ellipse at 8% -45%, #0f766e, transparent 64%)',
            }}
          >
            <Typography
              component="h1"
              variant="h3"
              sx={{ fontSize: 'clamp(1.65rem, 3.5vw, 2.5rem)' }}
            >
              미해결 문제 실험실
            </Typography>
            <Typography sx={{ mt: 1, color: '#dbeafe', wordBreak: 'keep-all' }}>
              미해결 문제를 골라 한 숫자의 결과를 살펴보거나 범위를 한꺼번에 검사해 보세요.
            </Typography>
            <Button
              component={RouterLink}
              href={paths.mathProof.provedTheorems}
              color="inherit"
              variant="outlined"
              size="small"
              sx={{ mt: 1.5 }}
            >
              증명된 정리 읽기
            </Button>
          </Box>

          <ProblemLabCatalog selection={{ problemId, onSelect: setProblemId }} />
          <ProblemLabExperiment key={problemId} problemId={problemId} />
        </Stack>
      </Box>
    </DashboardContent>
  );
}
