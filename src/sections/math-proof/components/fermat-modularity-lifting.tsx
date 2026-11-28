import type { ReactNode } from 'react';

import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';

import { KatexMath } from 'src/components/katex/katex-math';

import { FermatLink, FermatSubpageCards } from './fermat-navigation-context';

const EQ = {
  liftingArrow:
    '\\bar{\\rho}_{E,p} : G_{\\mathbb{Q}}\\to\\mathrm{GL}_2(\\mathbb{F}_p)\\text{ 가 모듈러} \\;\\Longrightarrow\\; \\rho_{E,p} : G_{\\mathbb{Q}}\\to\\mathrm{GL}_2(\\mathbb{Z}_p)\\text{ 도 모듈러}',
  reductionMap:
    '\\mathrm{GL}_2(\\mathbb{Z}_p) \\;\\xrightarrow{\\rule{0pt}{0.95em}\\bmod p}\\; \\mathrm{GL}_2(\\mathbb{F}_p),\\quad \\rho_{E,p}\\;\\longmapsto\\;\\bar{\\rho}_{E,p}',
  rToTSurjection: '\\varphi : R \\relbar\\joinrel\\twoheadrightarrow \\mathbb{T}',
  rEqualsT:
    'R \\cong \\mathbb{T}\\iff \\bar{\\rho}_{E,p}\\text{의 모든 준안정 }p\\text{-진 올림이 모듈러 형식에서 옴}',
  numericalCriterion:
    '\\#(\\mathcal{O}/\\eta_{\\mathbb{T}}) \\ge \\# H^1_{\\Sigma}(G_{\\mathbb{Q}},\\operatorname{ad}^0\\bar{\\rho}) \\;\\Longleftrightarrow\\; R\\cong\\mathbb{T}',
  patchingLimit:
    'R_{\\infty}=\\mathbb{Z}_p[[x_1,\\dots,x_r]] \\relbar\\joinrel\\twoheadrightarrow R_{Q_n}\\relbar\\joinrel\\twoheadrightarrow \\mathbb{T}_{Q_n}\\;\\xrightarrow{\\rule{0pt}{0.95em}n\\to\\infty}\\; R\\cong\\mathbb{T}',
};

const ringComparisonRows: {
  ring: string;
  origin: string;
  parameterizes: ReactNode;
}[] = [
  {
    ring: '보편 변형환 R (Deformation Ring)',
    origin: '갈루아 이론 (대수적 대칭)',
    parameterizes: (
      <>
        주어진 잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />를 법 p로 환원했을 때 복원하는
        모든 준안정 p-진 갈루아 표현
      </>
    ),
  },
  {
    ring: '헤케 환 𝕋 (Hecke Ring)',
    origin: '모듈러 형식 이론 (해석적 대칭)',
    parameterizes:
      '그중 실제로 가중치 2 모듈러 신형식들의 푸리에 계수에서 만들어지는 p-진 갈루아 표현',
  },
];

export function FermatModularityLifting() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <Typography>
        준안정 타원곡선 E가 모듈러함을 증명하려면, 그 곡선의 p-진 갈루아 표현{' '}
        <KatexMath math="\rho_{E,p}" inline />가 어떤 모듈러 신형식의 갈루아 표현{' '}
        <KatexMath math="\rho_{f,p}" inline />와 일치함을 보여야 합니다. 앤드루 와일스가 세운 핵심
        전략은 먼저{' '}
        <strong>
          법 p 잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />가 모듈러할 때, 그 위로
          올라가는 모든 p-진 갈루아 표현도 자동으로 모듈러가 된다
        </strong>
        는 <strong>모듈러성 올림(Modularity Lifting)</strong> 정리를 증명하는 것이었습니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          법 p 잔여 표현에서 p-진 표현으로 올리기 (Lifting)
        </Typography>
        <Typography>
          7장에서 보았듯, p-진 정수 행렬의 각 성분을 소수 p로 나눈 나머지로 바꾸면{' '}
          <KatexMath math="\mathrm{GL}_2(\mathbb{Z}_p)" inline />
          에서 유한군 <KatexMath math="\mathrm{GL}_2(\mathbb{F}_p)" inline />로 가는 자연스러운 환원
          사상이 생깁니다.
        </Typography>
        <KatexMath math={EQ.reductionMap} />
        <Typography>
          거꾸로, 하나의 잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />를 고정했을 때, 법
          p로 줄이면 <KatexMath math="\bar{\rho}_{E,p}" inline />가 되는 p-진 표현{' '}
          <KatexMath math="\rho : G_{\mathbb{Q}}\to\mathrm{GL}_2(\mathbb{Z}_p)" inline />를{' '}
          <KatexMath math="\bar{\rho}_{E,p}" inline />의 <strong>올림(Lift)</strong> 또는{' '}
          <strong>변형(Deformation)</strong>이라고 부릅니다. 타원곡선 E 자신이 만들어 내는{' '}
          <KatexMath math="\rho_{E,p}" inline />도 그러한 올림 중 하나입니다.
        </Typography>
        <Box
          sx={{
            py: 1.5,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            bgcolor: 'background.neutral',
          }}
        >
          <KatexMath math={EQ.liftingArrow} />
        </Box>
        <Typography>
          만약 “<KatexMath math="\bar{\rho}_{E,p}" inline />의 조건에 맞는 가능한 모든 올림은 전부
          모듈러 형식에서 온다”는 사실을 증명할 수 있다면, 그 올림들 중 하나인 타원곡선의{' '}
          <KatexMath math="\rho_{E,p}" inline /> 역시 반드시 모듈러 형식에서 와야 합니다!
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          보편 변형환 R과 헤케 환 𝕋, 그리고 R = 𝕋 정리
        </Typography>
        <Typography>
          배리 메이저의 변형 이론에 따르면, 기약인 잔여 표현{' '}
          <KatexMath math="\bar{\rho}_{E,p}" inline />의 모든 준안정 올림들은 하나의 가환환인{' '}
          <strong>보편 변형환 R</strong>로 분류됩니다. 반면 실제로 모듈러 형식에서 만들어지는
          올림들은 모듈러 형식의 헤케 연산자들이 생성하는{' '}
          <strong>
            헤케 환 <KatexMath math="\mathbb{T}" inline />
          </strong>
          로 분류됩니다.
        </Typography>

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="보편 변형환 R과 헤케 환 T 비교"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">대수적 대상</TableCell>
                <TableCell scope="col">출발 분야</TableCell>
                <TableCell scope="col">분류하는 대상</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {ringComparisonRows.map(({ ring, origin, parameterizes }) => (
                <TableRow key={ring}>
                  <TableCell component="th" scope="row">
                    {ring}
                  </TableCell>
                  <TableCell>{origin}</TableCell>
                  <TableCell>{parameterizes}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>

        <Typography>
          모든 모듈러 올림은 당연히 갈루아 올림이므로, R에서 <KatexMath math="\mathbb{T}" inline />
          로 가는 자연스러운 <FermatLink to="ch-10-1">전사 준동형사상</FermatLink>이 존재합니다.
        </Typography>
        <KatexMath math={EQ.rToTSurjection} />
        <Typography>
          와일스의 목표는 이 전사 사상 <KatexMath math="\varphi" inline />가 사실은 일대일 대응인{' '}
          <FermatLink to="ch-10-1">
            동형사상(
            <KatexMath math="R\cong\mathbb{T}" inline />)
          </FermatLink>
          임을 증명하는 것이었습니다.
        </Typography>
        <KatexMath math={EQ.rEqualsT} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1993년의 빈틈과 테일러–와일스 패칭 방법 (1994)
        </Typography>
        <Typography>
          와일스는 가환대수학의 수치 판정법을 증명하여, <KatexMath math="R\cong\mathbb{T}" inline />
          를 보이는 문제를 두 유한군의 크기를 비교하는 부등식(헤케 환의 합동 불변량과 갈루아
          코호몰로지의 <strong>셀머 군</strong> 크기 비교)으로 환원했습니다.
        </Typography>
        <KatexMath math={EQ.numericalCriterion} />
        <Typography>
          1993년 6월 케임브리지 강연에서 와일스는 오일러 시스템이라는 기법으로 이 셀머 군의 크기에
          상한을 주려 했으나, 동료들의 논문 검증 과정에서 그 오일러 시스템 구성에 결정적인 빈틈이
          발견되었습니다.
        </Typography>
        <Typography>
          1년 넘게 이어진 사투 끝에 1994년 9월, 와일스는 제자였던 리처드 테일러와 함께 훨씬 간결하고
          강력한 <strong>테일러–와일스 방법(패칭 기법)</strong>을 창안해 난관을 정면 돌파했습니다.
        </Typography>
        <KatexMath math={EQ.patchingLimit} />
        <Box sx={{ px: 2, py: 1.5, borderRadius: 2, bgcolor: 'background.neutral' }}>
          <Typography>
            테일러–와일스 방법은 <KatexMath math="q\equiv 1\pmod{p^n}" inline />을 만족하는 보조
            소수들의 집합 <KatexMath math="Q_n" inline />을 주의 깊게 골라 분기를 조금씩 허용한 보조
            변형환 <KatexMath math="R_{Q_n}" inline />과 헤케 환{' '}
            <KatexMath math="\mathbb{T}_{Q_n}" inline />
            의 열을 만든 뒤, <KatexMath math="n\to\infty" inline /> 극한으로 이어 붙이는(patching)
            기법입니다. 극한에서는 변형환이 군환 위의 자유 멱급수환이 되어 구조가 완전히 투명해지고,
            이를 다시 원래 레벨로 내려보내면 <KatexMath math="R\cong\mathbb{T}" inline />가
            완전교차환 동형으로 깔끔하게 증명됩니다.
          </Typography>
        </Box>
      </Box>

      <FermatSubpageCards subpageIds={['ch-10-1']} />

      <Box
        component="details"
        sx={{
          px: 2,
          py: 1.5,
          border: 1,
          borderColor: 'divider',
          borderRadius: 2,
          '& summary': { cursor: 'pointer', fontWeight: 700, wordBreak: 'keep-all' },
        }}
      >
        <Box component="summary">
          확인 문제 · R = 𝕋 정리만 있으면 곧바로 모든 준안정 타원곡선이 모듈러하다고 결론 내릴 수
          있을까요?
        </Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          아직 첫 단추가 필요합니다! <KatexMath math="R\cong\mathbb{T}" inline /> 정리는{' '}
          <strong>
            “출발점인 잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />가 기약이고 이미
            모듈러하다면”
          </strong>{' '}
          그 위의 p-진 표현 <KatexMath math="\rho_{E,p}" inline />도 모듈러가 된다는 조건부
          정리입니다. 따라서 어떤 특정한 소수(와일스의 경우 <KatexMath math="p=3" inline />
          과 <KatexMath math="p=5" inline />
          )에서 잔여 표현 자체가 실제로 모듈러함을 먼저 확보해야 합니다.
        </Typography>
      </Box>

      <Typography>
        <FermatLink to="ch-11">11장</FermatLink>에서는 랭글랜즈–터널 정리로{' '}
        <KatexMath math="p=3" inline />
        에서의 출발점을 확보하고, 독창적인 3–5 전환 기법으로 예외 경우까지 모두 포괄하여 준안정
        타원곡선의 모듈러성을 완성하는 와일스의 정리를 살펴봅니다.
      </Typography>
    </Box>
  );
}
