'use client';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { THEOREM_SLUGS, getTheoremStudy, THEOREM_STUDY_IDS } from '../data/proved-theorems';

const categories = ['소수', '정수와 수열', '기하', '그래프와 조합'] as const;

const courseCards = [
  ...THEOREM_STUDY_IDS.map((id) => {
    const { title, category, question } = getTheoremStudy(id);
    return {
      title,
      category,
      question,
      href: paths.mathProof.provedTheorem(THEOREM_SLUGS[id]),
    };
  }),
  {
    title: '페르마의 마지막 정리',
    category: '정수와 수열',
    question:
      '피타고라스 수에서 출발해 지수를 줄이고, 타원곡선과 모듈러 형식이 증명에서 어떻게 만나는지 살펴봅니다.',
    href: paths.mathProof.fermatLastTheorem,
  },
];

export function MathProofProvedTheoremsView() {
  return (
    <DashboardContent sx={{ flex: '1 1 0', minHeight: 0, overflow: 'hidden', pt: 1, pb: 0 }}>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', pb: { xs: 8, md: 4 } }}>
        <Stack spacing={3} sx={{ maxWidth: 1340, mx: 'auto' }}>
          <Box
            component="header"
            sx={{
              p: { xs: 2.5, md: 4 },
              borderRadius: 3,
              bgcolor: '#2a2645',
              color: '#f8f6ff',
              backgroundImage: 'radial-gradient(ellipse at 100% 125%, #51417c, transparent 72%)',
            }}
          >
            <Typography
              component="h1"
              variant="h3"
              sx={{ fontSize: 'clamp(1.65rem, 4vw, 2.5rem)' }}
            >
              증명된 정리
            </Typography>
            <Typography sx={{ mt: 0.75, color: '#e9e1fb', wordBreak: 'keep-all' }}>
              정리를 골라 1장의 작은 예시부터 읽어 보세요. 필요한 개념을 익힌 뒤 증명을 따라가고
              계산으로 확인할 수 있습니다.
            </Typography>
          </Box>
          {categories.map((category) => (
            <Box component="section" key={category} aria-label={category}>
              <Typography component="h2" variant="h5" sx={{ mb: 1.25 }}>
                {category}
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: 'minmax(0, 1fr)',
                    sm: 'repeat(2, minmax(0, 1fr))',
                    lg: 'repeat(3, minmax(0, 1fr))',
                  },
                  gap: 1.5,
                }}
              >
                {courseCards
                  .filter((card) => card.category === category)
                  .map((card) => (
                    <Card key={card.href} variant="outlined" sx={{ height: '100%' }}>
                      <CardActionArea
                        component={RouterLink}
                        href={card.href}
                        sx={{
                          p: 2,
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'stretch',
                          gap: 0.75,
                          textAlign: 'start',
                        }}
                      >
                        <Typography
                          component="h3"
                          variant="subtitle1"
                          sx={{ wordBreak: 'keep-all' }}
                        >
                          {card.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ flex: 1, wordBreak: 'keep-all' }}
                        >
                          {card.question}
                        </Typography>
                        <Stack
                          direction="row"
                          alignItems="center"
                          gap={0.5}
                          color="primary.main"
                          sx={{ mt: 0.5 }}
                        >
                          <Typography component="span" variant="subtitle2">
                            1장 읽기
                          </Typography>
                          <ArrowForwardRoundedIcon fontSize="small" aria-hidden />
                        </Stack>
                      </CardActionArea>
                    </Card>
                  ))}
              </Box>
            </Box>
          ))}
        </Stack>
      </Box>
    </DashboardContent>
  );
}
