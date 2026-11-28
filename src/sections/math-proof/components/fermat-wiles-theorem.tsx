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
  pgl2F3Solvable:
    '\\mathrm{PGL}_2(\\mathbb{F}_3)\\cong S_4\\quad (\\text{원소 24개인 대칭군 · 가해군})',
  case1Chain:
    '\\bar{\\rho}_{E,3}\\text{ 가 기약} \\;\\xrightarrow{\\rule{0pt}{0.95em}\\text{랭글랜즈–터널}}\\; \\bar{\\rho}_{E,3}\\text{ 가 모듈러} \\;\\xrightarrow{\\rule{0pt}{0.95em}R\\cong\\mathbb{T}\\;(p=3)}\\; E\\text{ 는 모듈러}',
  auxiliaryCurveProperties:
    "\\bar{\\rho}_{E',5}\\cong\\bar{\\rho}_{E,5}\\quad \\text{이고 동시에}\\quad \\bar{\\rho}_{E',3}\\text{ 는 기약}",
  threeFiveSwitchChain:
    "\\begin{aligned}1.\\;&\\bar{\\rho}_{E',3}\\text{ 가 기약}\\implies E'\\text{ 은 모듈러}\\quad (p=3\\text{ 랭글랜즈–터널}+R\\cong\\mathbb{T})\\\\2.\\;&E'\\text{ 이 모듈러}\\implies \\bar{\\rho}_{E',5}\\text{ 가 모듈러}\\implies \\bar{\\rho}_{E,5}\\text{ 가 모듈러}\\\\3.\\;&\\bar{\\rho}_{E,5}\\text{ 가 기약이고 모듈러}\\implies E\\text{ 는 모듈러}\\quad (p=5\\text{ 에서 }R\\cong\\mathbb{T})\\end{aligned}",
  wilesTheoremStatement:
    '\\text{유리수체 }\\mathbb{Q}\\text{ 위의 모든 준안정 타원곡선 }E\\text{는 모듈러하다.}',
};

const switchComparisonRows: {
  id: string;
  caseName: ReactNode;
  startingTool: ReactNode;
  liftingStep: ReactNode;
  result: string;
}[] = [
  {
    id: 'case1',
    caseName: (
      <>
        경우 1 · <KatexMath math="\bar{\rho}_{E,3}" inline />가 기약인 경우
      </>
    ),
    startingTool: 'p = 3에서 랭글랜즈–터널 정리 직접 적용',
    liftingStep: 'p = 3에서 R = 𝕋 모듈러성 올림 정리 적용',
    result: 'E는 모듈러',
  },
  {
    id: 'case2',
    caseName: (
      <>
        경우 2 · <KatexMath math="\bar{\rho}_{E,3}" inline />가 가약이고{' '}
        <KatexMath math="\bar{\rho}_{E,5}" inline />가 기약인 경우
      </>
    ),
    startingTool: (
      <>
        <KatexMath math="E[5]\cong E'[5]" inline />
        이고 <KatexMath math="\bar{\rho}_{E',3}" inline />가 기약인 보조 곡선{' '}
        <KatexMath math="E'" inline /> 구성 (3–5 전환)
      </>
    ),
    liftingStep: (
      <>
        <KatexMath math="E'" inline />의 모듈러성으로 <KatexMath math="\bar{\rho}_{E,5}" inline />의
        모듈러성을 얻은 뒤 p = 5에서 R = 𝕋 적용
      </>
    ),
    result: 'E는 모듈러',
  },
  {
    id: 'case3',
    caseName: (
      <>
        경우 3 · <KatexMath math="\bar{\rho}_{E,3}" inline />와{' '}
        <KatexMath math="\bar{\rho}_{E,5}" inline />가 둘 다 가약인 경우
      </>
    ),
    startingTool: (
      <>
        모듈러 곡선 <KatexMath math="X_0(15)" inline /> 위의 유리수 점 분류
      </>
    ),
    liftingStep: '유한개의 예외 곡선들을 직접 확인',
    result: 'E는 모듈러',
  },
];

export function FermatWilesTheorem() {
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
        10장에서 테일러–와일스 방법을 통해 “잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />가
        기약이고 모듈러하면 타원곡선 E 전체가 모듈러하다”는 모듈러성 올림 정리(
        <KatexMath math="R\cong\mathbb{T}" inline />
        )를 얻었습니다. 이제 마지막 남은 퍼즐은{' '}
        <strong>출발점이 되는 잔여 표현 자체가 모듈러함을 어떻게 보장하느냐</strong>입니다. 앤드루
        와일스는 <KatexMath math="p=3" inline />과 <KatexMath math="p=5" inline /> 두 소수를
        절묘하게 교차시키는 방법으로 모든 준안정 타원곡선을 빠짐없이 포획했습니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          왜 p = 3에서 출발할까? (랭글랜즈–터널 정리)
        </Typography>
        <Typography>
          일반적인 소수 p에서는 잔여 표현{' '}
          <KatexMath
            math="\bar{\rho}_{E,p} : G_{\mathbb{Q}}\to\mathrm{GL}_2(\mathbb{F}_p)"
            inline
          />
          가 모듈러인지 바로 알 수 있는 방법이 없었습니다. 하지만 <strong>p = 3</strong>일 때는
          행렬군 <KatexMath math="\mathrm{GL}_2(\mathbb{F}_3)" inline />의 크기가 48로 매우 작고,
          스칼라 행렬로 나눈 사영군 <KatexMath math="\mathrm{PGL}_2(\mathbb{F}_3)" inline />가 4차
          대칭군 <KatexMath math="S_4" inline />와 동형이라는 특별한 대수적 성질이 있습니다.
        </Typography>
        <KatexMath math={EQ.pgl2F3Solvable} />
        <Typography>
          4차 방정식이 근의 공식으로 풀리는 이유가 바로 <KatexMath math="S_4" inline />가{' '}
          <FermatLink to="ch-11-1">가해군(solvable group)</FermatLink>이기 때문입니다(반면{' '}
          <KatexMath math="p=5" inline />
          부터는 <FermatLink to="ch-11-1">비가해 단순군 A₅</FermatLink>가 들어 있어 가해군이
          아닙니다).
        </Typography>
        <Typography>
          로버트 랭글랜즈(1980)와 제럴드 터널(1981)은 이미지가 가해군인 2차원 갈루아 표현은 언제나
          가중치 1의 보형 형식에서 온다는 <strong>랭글랜즈–터널 정리</strong>를 증명해 두었습니다.
          이를 법 3에서 아이젠슈타인 급수와 곱해 가중치 2로 옮기면,{' '}
          <strong>
            <KatexMath math="\bar{\rho}_{E,3}" inline />가 기약이기만 하면 무조건 모듈러하다
          </strong>
          는 강력한 출발점이 공짜로 주어집니다!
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
          <KatexMath math={EQ.case1Chain} />
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          <KatexMath math="\bar{\rho}_{E,3}" inline />가 가약일 때의 돌파구: 와일스의 3–5 전환 (3–5
          Switch)
        </Typography>
        <Typography>
          만약 어떤 준안정 타원곡선 E에서 법 3 잔여 표현{' '}
          <KatexMath math="\bar{\rho}_{E,3}" inline />가 기약이 아니라{' '}
          <strong>가약(reducible)</strong>이면 어떻게 될까요? 이때는 <KatexMath math="p=3" inline />
          에서 <KatexMath math="R\cong\mathbb{T}" inline /> 정리를 직접 쓸 수 없습니다.
        </Typography>
        <Typography>
          와일스는 여기서 시선을 <strong>p = 5</strong>로 돌렸습니다. 만약{' '}
          <KatexMath math="\bar{\rho}_{E,3}" inline />와{' '}
          <KatexMath math="\bar{\rho}_{E,5}" inline />가 둘 다 가약이라면, 곡선 E는 유리수체 위에서
          크기 3인 부분군과 크기 5인 부분군(합쳐서 크기 15인 순환 부분군)을 동시에 가져 모듈러 곡선{' '}
          <KatexMath math="X_0(15)" inline /> 위의 유리수 점이 됩니다. 그런데{' '}
          <KatexMath math="X_0(15)" inline /> 위의 비첨점 유리수 점은 단 4개뿐이며, 해당하는
          타원곡선들은 이미 모듈러임이 알려져 있었습니다.
        </Typography>
        <Typography>
          따라서 <KatexMath math="\bar{\rho}_{E,3}" inline />가 가약이면{' '}
          <strong>
            법 5 잔여 표현 <KatexMath math="\bar{\rho}_{E,5}" inline />는 반드시 기약
          </strong>
          이라고 가정할 수 있습니다. 하지만 <KatexMath math="p=5" inline />
          에서는 행렬군이 가해군이 아니어서 랭글랜즈–터널 정리를 쓸 수 없습니다. 와일스는 이
          딜레마를 해결하기 위해 다음 두 조건을 동시에 만족하는{' '}
          <strong>
            보조 준안정 타원곡선 <KatexMath math="E'" inline />
          </strong>
          을 새로 만들어 냈습니다.
        </Typography>
        <KatexMath math={EQ.auxiliaryCurveProperties} />
        <Typography>
          보조 곡선 <KatexMath math="E'" inline />을 징검다리로 삼으면 다음과 같은 3단 논법이
          완성됩니다.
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
          <KatexMath math={EQ.threeFiveSwitchChain} />
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          와일스의 정리 완성 (1995)
        </Typography>
        <Typography>
          이로써 어떤 준안정 타원곡선 E가 주어지든 아래 세 경우 중 하나에 속하게 되어 예외 없이
          모듈러임이 증명되었습니다.
        </Typography>

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="와일스의 정리 세 가지 경우 종합"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">분류</TableCell>
                <TableCell scope="col">잔여 표현의 모듈러성 확보</TableCell>
                <TableCell scope="col">모듈러성 올림 단계</TableCell>
                <TableCell scope="col">결론</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {switchComparisonRows.map(({ id, caseName, startingTool, liftingStep, result }) => (
                <TableRow key={id}>
                  <TableCell component="th" scope="row">
                    {caseName}
                  </TableCell>
                  <TableCell>{startingTool}</TableCell>
                  <TableCell>{liftingStep}</TableCell>
                  <TableCell>{result}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>

        <Box sx={{ px: 2, py: 1.5, borderRadius: 2, bgcolor: 'background.neutral' }}>
          <Typography sx={{ mb: 1 }}>
            <strong>와일스의 정리 (Wiles, Taylor–Wiles, 1995).</strong>
          </Typography>
          <KatexMath math={EQ.wilesTheoremStatement} />
          <Typography variant="body2" sx={{ mt: 1 }}>
            (참고: 이후 2001년 브뢰이, 콘래드, 다이아몬드, 테일러가 준안정 조건까지 완전히 제거하여
            유리수 위의 <strong>모든</strong> 타원곡선이 모듈러함을 증명했습니다.)
          </Typography>
        </Box>
      </Box>

      <FermatSubpageCards subpageIds={['ch-11-1']} />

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
          확인 문제 · 왜 p = 5에서는 랭글랜즈–터널 정리를 바로 쓸 수 없었을까요?
        </Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          랭글랜즈–터널 정리는 갈루아 표현의 상(image)이{' '}
          <FermatLink to="ch-11-1">가해군</FermatLink>일 때만 적용됩니다.{' '}
          <KatexMath math="p=3" inline />일 때는{' '}
          <KatexMath math="\mathrm{PGL}_2(\mathbb{F}_3)\cong S_4" inline />가 가해군이지만,{' '}
          <KatexMath math="p=5" inline />일 때는{' '}
          <KatexMath math="\mathrm{PSL}_2(\mathbb{F}_5)\cong A_5" inline />
          (원소 60개인 5차 교대군)가 가해군이 아닌 단순군입니다(5차 이상의 일반 방정식에 근의 공식이
          없는 이유와 정확히 같습니다). 그래서 <KatexMath math="p=5" inline />
          에서는 <KatexMath math="p=3" inline />이 기약인 보조 타원곡선{' '}
          <KatexMath math="E'" inline />을 경유하는 3–5 전환 기법이 필수적이었습니다.
        </Typography>
      </Box>

      <Typography>
        드디어 모든 조각이 모였습니다. 마지막 <FermatLink to="ch-12">12장</FermatLink>에서는 1장부터
        11장까지의 결과를 하나의 완벽한 논리 사슬로 결합하여 프레이 곡선의 모순을 이끌어내고
        페르마의 마지막 정리를 최종 증명합니다.
      </Typography>
    </Box>
  );
}
