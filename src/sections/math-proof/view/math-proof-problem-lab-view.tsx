'use client';

import type { MathProblemId } from '../data/problem-lab';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Chip from '@mui/material/Chip';
import Tabs from '@mui/material/Tabs';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';

import { MATH_PROBLEMS } from '../data/problem-lab';
import { ProblemLabExperiment } from '../components/problem-lab-experiment';

const problemIds = Object.keys(MATH_PROBLEMS) as MathProblemId[];

export function MathProofProblemLabView() {
  const [problemId, setProblemId] = useState<MathProblemId>('collatz');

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
              수학 문제 실험실
            </Typography>
            <Typography sx={{ mt: 1, color: '#dbeafe', wordBreak: 'keep-all' }}>
              미해결 추측과 증명된 정리를 골라 직접 계산해 보세요. 한 숫자의 결과를 살펴보거나
              범위를 한꺼번에 확인할 수 있습니다.
            </Typography>
          </Box>

          <Tabs
            value={problemId}
            onChange={(_, next: MathProblemId) => setProblemId(next)}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            aria-label="실험할 수학 문제"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            {problemIds.map((id) => {
              const problem = MATH_PROBLEMS[id];
              const proved = 'proof' in problem;
              return (
                <Tab
                  key={id}
                  id={`problem-tab-${id}`}
                  aria-controls={id === problemId ? `problem-panel-${id}` : undefined}
                  value={id}
                  sx={{ px: 1.5, py: 1 }}
                  label={
                    <Stack alignItems="center" spacing={0.5}>
                      <span>{problem.title}</span>
                      <Chip
                        label={proved ? '증명 완료' : '미해결'}
                        size="small"
                        color={proved ? 'success' : 'warning'}
                        sx={{ height: 20, fontSize: '0.7rem' }}
                      />
                    </Stack>
                  }
                />
              );
            })}
          </Tabs>

          <ProblemLabExperiment key={problemId} problemId={problemId} />
        </Stack>
      </Box>
    </DashboardContent>
  );
}
