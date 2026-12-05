'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { SOURCE } from '../geometry';
import { PaperLink } from '../components/proof-graphics';
import { ProofWorkspace } from '../components/proof-workspace';
import { FourColorExample } from '../components/four-color-example';
import { FiveColorExample } from '../components/five-color-example';
import { SmallGraphExample } from '../components/small-graph-example';
import { SevenColorExample } from '../components/seven-color-example';
import { SixColorPlayground } from '../components/six-color-playground';

const cases = [
  { count: 2, label: '정삼각형', headline: '2색은 불가능해요' },
  { count: 3, label: '모저 스핀들', headline: '3색은 불가능해요' },
  { count: 4, label: 'Heule 그래프', headline: '4색은 불가능해요' },
  { count: 5, label: '2026년 논문', headline: '5색은 불가능해요' },
  { count: 6, label: '플레이그라운드', headline: '6색은 아직 열린 문제예요' },
  { count: 7, label: '육각형 구성', headline: '7색이면 충분해요' },
] as const;

type ColorCount = (typeof cases)[number]['count'];

function renderExample(count: ColorCount, isActive: boolean) {
  switch (count) {
    case 2:
      return <SmallGraphExample count={2} isActive={isActive} />;
    case 3:
      return <SmallGraphExample count={3} isActive={isActive} />;
    case 4:
      return <FourColorExample isActive={isActive} />;
    case 5:
      return <FiveColorExample isActive={isActive} />;
    case 6:
      return <SixColorPlayground isActive={isActive} />;
    case 7:
      return <SevenColorExample isActive={isActive} />;
    default:
      return null;
  }
}

export function MathProofHadwigerNelsonView() {
  const [selected, setSelected] = useState<ColorCount>(2);
  const [visited, setVisited] = useState<ColorCount[]>([2]);

  return (
    <DashboardContent sx={{ flex: '1 1 0', minHeight: 0, overflow: 'hidden', pt: 1, pb: 0 }}>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', pb: { xs: 8, md: 4 }, pr: { md: 0.5 } }}>
        <Box sx={{ maxWidth: 1370, mx: 'auto' }}>
          <Box
            component="header"
            sx={{
              position: 'relative',
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) auto' },
              alignItems: 'center',
              gap: 2,
              px: { xs: 2.5, sm: 4, lg: 5 },
              py: { xs: 3, md: 4.5 },
              borderRadius: 3,
              bgcolor: '#1e203c',
              color: '#f5f3ff',
              backgroundImage: 'radial-gradient(circle at 82% 120%, #493883 0, transparent 51%)',
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#cdc1fb' }}>
                <AccountTreeRoundedIcon fontSize="small" aria-hidden="true" />
                <Link component={RouterLink} href={paths.mathChallenges.root} color="inherit" fontWeight={700} variant="body2">
                  수학 난제
                </Link>
              </Box>
              <Typography
                component="h1"
                sx={{
                  fontWeight: 850,
                  fontSize: 'clamp(1.75rem, 4.1vw, 3.65rem)',
                  letterSpacing: '-0.045em',
                  lineHeight: 1.1,
                }}
              >
                Hadwiger–Nelson problem
              </Typography>
              <Typography sx={{ color: '#e7e2fa', maxWidth: 640 }}>
                평면에서 거리가 정확히 1인 두 점을 항상 다른 색으로 칠하려면 최소 몇 가지 색이
                필요할까요?
              </Typography>
            </Box>
            <Box
              sx={{
                justifySelf: 'start',
                pl: { md: 3.5 },
                pr: { md: 1 },
                borderLeft: { md: '1px solid #8373b2' },
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <Typography sx={{ color: '#e0d6ff', fontSize: '0.875rem' }}>
                알려진 평면 색수의 범위
              </Typography>
              <Typography
                sx={{
                  fontSize: { xs: '1.55rem', md: '2.1rem' },
                  fontWeight: 800,
                  letterSpacing: '-0.045em',
                }}
              >
                6 ≤ χ(ℝ²) ≤ 7
              </Typography>
            </Box>
          </Box>

          <ProofWorkspace>
            <Tabs
              value={selected}
              onChange={(_, value: ColorCount) => {
                setSelected(value);
                setVisited((previous) =>
                  previous.includes(value) ? previous : [...previous, value]
                );
              }}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              aria-label="색 수별 예시"
              sx={{
                px: { xs: 0.75, md: 2 },
                minHeight: 65,
                borderBottom: 1,
                borderColor: 'divider',
                '& .MuiTabs-list': { gap: { xs: 1, md: 2 } },
              }}
            >
              {cases.map(({ count, label }) => (
                <Tab
                  key={count}
                  value={count}
                  id={`hn-tab-${count}`}
                  aria-controls={`hn-color-example-${count}`}
                  sx={{ alignItems: 'flex-start', minHeight: 64, py: 1, px: 0.5 }}
                  label={
                    <Box
                      component="span"
                      sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
                    >
                      <Typography component="span" fontWeight={800} lineHeight={1.35}>
                        {count}색
                      </Typography>
                      <Typography component="span" sx={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                        {label}
                      </Typography>
                    </Box>
                  }
                />
              ))}
            </Tabs>

            {cases.map(({ count, headline }) => (
              <Box
                key={count}
                role="tabpanel"
                id={`hn-color-example-${count}`}
                aria-labelledby={`hn-tab-${count}`}
                hidden={selected !== count}
                sx={{ p: { xs: 1.25, sm: 2, lg: 2.25 } }}
              >
                {visited.includes(count) && (
                  <>
                    <Typography
                      variant="body2"
                      sx={{
                        mb: 1.5,
                        color:
                          count < 6 ? 'error.main' : count === 6 ? 'warning.dark' : 'success.dark',
                        fontWeight: 800,
                      }}
                    >
                      {headline}
                    </Typography>
                    <Box
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                          xs: 'minmax(0, 1fr)',
                          md: 'minmax(0, 1.22fr) minmax(0, 1fr)',
                        },
                        alignItems: 'start',
                        gap: { xs: 2, md: 3, lg: 4 },
                      }}
                    >
                      {renderExample(count, selected === count)}
                    </Box>
                    <Divider sx={{ mt: 3, mb: 1.5 }} />
                    <PaperLink href={SOURCE.five}>
                      The Euclidean plane is not five-colorable (2026)
                    </PaperLink>
                  </>
                )}
              </Box>
            ))}
          </ProofWorkspace>
        </Box>
      </Box>
    </DashboardContent>
  );
}
