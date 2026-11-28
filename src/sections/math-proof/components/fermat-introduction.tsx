import type { ReactNode } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { KatexMath } from 'src/components/katex/katex-math';

import { FermatLink, FermatSubpageCards } from './fermat-navigation-context';

function IntroductionSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Stack component="section" spacing={1.25}>
      <Typography component="h3" variant="h6">
        {title}
      </Typography>
      {children}
    </Stack>
  );
}

export function FermatIntroduction() {
  return (
    <Stack spacing={{ xs: 3, sm: 4 }} sx={{ '& p': { lineHeight: 1.8, wordBreak: 'keep-all' } }}>
      <IntroductionSection title="정리의 정확한 뜻">
        <Typography>
          <strong>페르마의 마지막 정리.</strong> 3 이상의 정수 지수 n을 하나 고르면, 아래 등식을
          만족하는 양의 정수 a, b, c는 존재하지 않습니다.
        </Typography>
        <Box
          sx={{
            py: 1.5,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            bgcolor: 'background.neutral',
            fontSize: { xs: '1rem', sm: '1.25rem' },
          }}
        >
          <KatexMath math={'a^n+b^n=c^n,\\quad n\\ge 3'} />
        </Box>
        <Typography>
          양의 정수는 1, 2, 3, …입니다. 0을 허용하면 어떤 양의 정수 a에 대해서도{' '}
          <KatexMath math="a^n+0^n=a^n" inline />이 성립하므로 범위를 먼저 정해 둡니다. 세
          거듭제곱에는 모두 같은 지수 n을 씁니다.
        </Typography>
      </IntroductionSection>

      <IntroductionSection title="피타고라스 수에서 출발하기">
        <Typography>
          지수가 2일 때는 3, 4, 5가 해입니다. 세 수는 직각삼각형의 변 길이가 될 수 있으며, 6, 8,
          10처럼 세 수를 같은 양의 정수 배로 늘려도 해가 됩니다.
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
            gap: 1.5,
          }}
        >
          <Box sx={{ p: 1.5, border: 1, borderColor: 'divider', borderRadius: 2 }}>
            <Typography variant="subtitle2" component="h4" sx={{ textAlign: 'center' }}>
              제곱
            </Typography>
            <KatexMath math="3^2+4^2=9+16=25=5^2" />
          </Box>
          <Box sx={{ p: 1.5, border: 1, borderColor: 'divider', borderRadius: 2 }}>
            <Typography variant="subtitle2" component="h4" sx={{ textAlign: 'center' }}>
              세제곱
            </Typography>
            <KatexMath math={'3^3+4^3=27+64=91\\ne 5^3'} />
          </Box>
        </Box>
        <Typography>
          91은 4의 세제곱인 64와 5의 세제곱인 125 사이에 있으므로, a가 3이고 b가 4일 때는 어떤 양의
          정수 c를 골라도 세제곱 등식이 성립하지 않습니다. 다른 a, b도 모두 배제하려면 양의 정수
          전체에 적용되는 논증이 필요합니다.
        </Typography>
      </IntroductionSection>

      <IntroductionSection title="반례 하나가 뜻하는 것">
        <Typography>
          정리를 뒤집으려면 n, a, b, c를 각각 딱 하나씩 골라 조건과 등식을 모두 만족시키면 됩니다.
          반대로 정리를 증명하려면 가능한 모든 지수와 양의 정수에서 그런 조합이 불가능함을 보여야
          합니다. 이 방정식처럼 정수 해를 묻는 식을{' '}
          <FermatLink to="ch-1-1">디오판토스 방정식</FermatLink>이라고 부릅니다.
        </Typography>
        <Box
          component="details"
          sx={{
            px: 2,
            py: 1.5,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            '& summary': { cursor: 'pointer', fontWeight: 700 },
          }}
        >
          <Box component="summary">확인 문제 · 3² + 4² = 5²는 왜 반례가 아닐까요?</Box>
          <Typography variant="body2" sx={{ mt: 1 }}>
            세 수는 양의 정수이지만 지수가 2입니다. 반례가 되려면 지수도 3 이상이어야 합니다.
          </Typography>
        </Box>
      </IntroductionSection>

      <IntroductionSection title="페르마의 메모에서 와일스의 증명까지">
        <Typography>
          17세기 페르마는 디오판토스의 책 여백에 이 문제를 적고, 증명을 찾았지만 여백이 좁다고
          덧붙였습니다. 그가 주장한 일반 증명은 전해지지 않고,{' '}
          <FermatLink to="ch-3">지수 4의 무한강하법 증명</FermatLink>만 남아 있습니다. 앤드루
          와일스가 1993년에 발표한 증명에는 빈틈이 있었고, 리처드 테일러와 함께{' '}
          <FermatLink to="ch-10">테일러–와일스 방법</FermatLink>으로 이를 메운 결과가 1995년에 두
          편의 논문으로 출판됐습니다.{' '}
          <Link href="https://www.maths.ox.ac.uk/node/16338">옥스퍼드대 수학연구소의 소개</Link>
          {' · '}
          <Link href="https://annals.math.princeton.edu/1995/141-3">
            Annals of Mathematics 원 논문
          </Link>
        </Typography>
      </IntroductionSection>

      <IntroductionSection title="최종 증명으로 가는 길">
        <Typography>
          먼저 <FermatLink to="ch-2">지수를 줄이는 방법</FermatLink>을 이해하면 여러 경우를 한꺼번에
          다룰 수 있습니다. 현대 증명의 큰 흐름은 5 이상의 소수 지수에서 반례를 가정하고, 그
          해로부터 <FermatLink to="ch-8">프레이 곡선</FermatLink>이라는{' '}
          <FermatLink to="ch-5">타원곡선</FermatLink>을 만드는 것입니다.{' '}
          <FermatLink to="ch-9">리베의 정리</FermatLink>를 적용하면 이 곡선은{' '}
          <FermatLink to="ch-6">모듈러 형식</FermatLink>에 대응할 수 없지만,{' '}
          <FermatLink to="ch-11">와일스가 증명한 모듈러성</FermatLink>에 따르면 대응해야 합니다.
          가정에서 모순을 이끌어내 반례가 존재할 수 없다고 결론 내리는{' '}
          <FermatLink to="ch-1-1">귀류법</FermatLink>입니다.
        </Typography>
      </IntroductionSection>

      <FermatSubpageCards subpageIds={['ch-1-1']} />
    </Stack>
  );
}
