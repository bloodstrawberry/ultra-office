'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';

import { ProblemLabCatalog } from 'src/sections/math-proof/components/problem-lab-catalog';

export function MathChallengesView() {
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
              수학 난제
            </Typography>
            <Typography sx={{ mt: 1, color: '#dbeafe', wordBreak: 'keep-all' }}>
              미해결 문제를 골라 숫자를 계산하거나 그래프를 색칠해 보세요.
            </Typography>
          </Box>
          <ProblemLabCatalog />
        </Stack>
      </Box>
    </DashboardContent>
  );
}
