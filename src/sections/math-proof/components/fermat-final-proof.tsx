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
  mainTheorem:
    'a^n+b^n=c^n\\quad (n\\ge 3)\\text{ 을 만족하는 양의 정수 }a,b,c\\text{는 존재하지 않는다.}',
  assumptionP:
    'a^p+b^p=c^p\\quad (p\\ge 5\\text{ 소수},\\;\\gcd(a,b,c)=1)\\implies A^p+B^p+C^p=0\\; (A\\equiv -1\\bmod 4,\\;2\\mid B)',
  freyAndConductor:
    'E_{A,B,C}:y^2=x(x-A^p)(x+B^p),\\quad \\Delta_E=2^{-8}(ABC)^{2p},\\quad N_E=\\prod_{\\ell\\mid ABC}\\ell',
  wilesToRibet:
    'E_{A,B,C}\\text{ 는 준안정}\\;\\xrightarrow{\\rule{0pt}{0.95em}\\text{와일스 정리}}\\; f\\in S_2(\\Gamma_0(N_E))\\text{ 존재}\\;\\xrightarrow{\\rule{0pt}{0.95em}\\text{리베 정리}}\\; g\\in S_2(\\Gamma_0(2))\\text{ 존재}',
  dimensionZero: '\\dim_{\\mathbb{C}} S_2(\\Gamma_0(2)) = g\\bigl(X_0(2)\\bigr) = 0',
  contradictionSymbol:
    'g\\in S_2(\\Gamma_0(2))=\\{0\\}\\quad\\text{이지만}\\quad c_1(g)=1\\neq 0\\quad (\\text{모순!})',
};

const fullRoadmapRows: {
  chapters: string;
  topic: string;
  role: ReactNode;
}[] = [
  {
    chapters: '1~2장',
    topic: '원시해와 지수 줄이기',
    role: '모든 지수 n ≥ 3을 지수 4와 홀수 소수 p로 귀착하고 쌍마다 서로소인 원시해로 단순화',
  },
  {
    chapters: '3~4장',
    topic: '지수 4와 지수 3의 증명',
    role: '무한강하법과 아이젠슈타인 정수로 n = 4와 p = 3에서 해가 없음을 증명 (이제 p ≥ 5만 남음)',
  },
  {
    chapters: '5~7장',
    topic: '타원곡선 · 모듈러 형식 · 갈루아 표현',
    role: (
      <>
        준안정 타원곡선의 도수 <KatexMath math="N_E" inline />와 모듈러 신형식의 계수를 잔여 갈루아
        표현 <KatexMath math="\bar{\rho}_{E,p}" inline />로 연결
      </>
    ),
  },
  {
    chapters: '8장',
    topic: '프레이 곡선 구성',
    role: 'p ≥ 5의 가상 반례 (A, B, C)로부터 준안정이고 홀수 소수에서 비분기인 프레이 곡선 생성',
  },
  {
    chapters: '9장',
    topic: '리베의 레벨 낮추기 정리',
    role: (
      <>
        프레이 곡선이 모듈러라면 도수 <KatexMath math="N_E" inline />의 홀수 소인수를 모두 제거해
        레벨 2 신형식이 존재해야 함
      </>
    ),
  },
  {
    chapters: '10~11장',
    topic: '테일러–와일스 방법과 와일스의 정리',
    role: '랭글랜즈–터널 정리, 3–5 전환, R = 𝕋 패칭으로 모든 준안정 타원곡선이 모듈러함을 증명',
  },
  {
    chapters: '12장',
    topic: '레벨 2 공간의 소멸과 최종 모순',
    role: (
      <>
        <KatexMath math="\dim S_2(\Gamma_0(2)) = 0" inline />
        이므로 레벨 2 신형식은 존재할 수 없어 반례 가정이 무너짐 (증명 완료)
      </>
    ),
  },
];

export function FermatFinalProof() {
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
        1장부터 11장까지 쌓아 올린 모든 정리들이 이제 하나의 정점에서 만납니다. 이 장에서는 먼저 왜
        레벨 2의 가중치 2 모듈러 첨점 형식이 존재할 수 없는지를 확인한 뒤, 처음부터 끝까지 빈틈없이
        이어지는 <strong>페르마의 마지막 정리의 최종 증명</strong>을 완성합니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          왜 레벨 2에는 가중치 2 모듈러 첨점 형식이 없을까?
        </Typography>
        <Typography>
          리베의 정리가 프레이 곡선을 몰아넣은 종착역은 가중치 2, 레벨 2의 모듈러 첨점 형식 공간인{' '}
          <KatexMath math="S_2(\Gamma_0(2))" inline />
          입니다. 이 복소수 벡터공간의 차원은 리만 곡면의 기하학으로 정확히 계산됩니다.
        </Typography>
        <Typography>
          상반평면 <KatexMath math="\mathcal{H}" inline />를 합동 부분군{' '}
          <KatexMath math="\Gamma_0(N)" inline />의 작용으로 묶고 첨점들을 추가해 만든 콤팩트 리만
          곡면을 <strong>모듈러 곡선</strong> <KatexMath math="X_0(N)" inline />
          이라고 부릅니다. 복소해석학에서 가중치 2인 첨점 형식{' '}
          <KatexMath math="f(\tau)\in S_2(\Gamma_0(N))" inline />에{' '}
          <KatexMath math="d\tau" inline />를 곱한 <KatexMath math="f(\tau)\,d\tau" inline />는
          정확히 모듈러 곡선 <KatexMath math="X_0(N)" inline /> 위의{' '}
          <strong>정칙 미분형식(holomorphic differential 1-form)</strong>과 일대일로 대응합니다.
        </Typography>
        <Typography>
          따라서 공간 <KatexMath math="S_2(\Gamma_0(N))" inline />의 차원은 리만 곡면{' '}
          <KatexMath math="X_0(N)" inline />의 위상적 구멍의 개수인{' '}
          <FermatLink to="ch-12-1">종수(genus, g)</FermatLink>와 정확히 같습니다. 그런데{' '}
          <KatexMath math="N=1, 2, 3, 4, 5" inline /> 등 작은 레벨에서는{' '}
          <FermatLink to="ch-12-1">모듈러 곡선 X₀(N)</FermatLink>이 구멍이 하나도 없는 구면(리만
          구면 <KatexMath math="\mathbb{P}^1(\mathbb{C})" inline />
          )과 위상동형이어서 종수가 <KatexMath math="g=0" inline />
          입니다! (종수가 처음으로 1 이상이 되는 레벨은 <KatexMath math="N=11" inline />
          입니다.)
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
          <KatexMath math={EQ.dimensionZero} />
        </Box>
        <Typography>
          구면 위에는 0이 아닌 정칙 미분형식이 존재할 수 없으므로, 0차원 벡터공간{' '}
          <KatexMath math="S_2(\Gamma_0(2))" inline />에 들어 있는 원소는 항등적으로 0인 영함수{' '}
          <KatexMath math="f(\tau)=0" inline /> 하나뿐입니다. 반면 정규화된 모듈러 신형식은 첫
          푸리에 계수가 <KatexMath math="c_1=1" inline />
          이어야 하므로 절대로 영함수가 될 수 없습니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          페르마의 마지막 정리: 완결된 증명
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
          <KatexMath math={EQ.mainTheorem} />
        </Box>

        <Box
          sx={{
            p: 2.25,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 1.5,
          }}
        >
          <Typography component="h4" variant="subtitle2">
            증명 (Proof)
          </Typography>
          <Typography>
            <strong>1. 지수의 귀착 (2~4장).</strong> 정수 <KatexMath math="n\ge 3" inline />은
            언제나 4로 나누어떨어지거나 홀수 소수 p로 나누어떨어집니다(
            <FermatLink to="ch-2">2장</FermatLink>). 지수가 4인 경우는 페르마의{' '}
            <FermatLink to="ch-3">무한강하법으로(3장)</FermatLink>, 지수가 3인 경우는{' '}
            <FermatLink to="ch-4">아이젠슈타인 정수 위에서의 무한강하법으로(4장)</FermatLink> 양의
            정수 해가 존재하지 않음이 증명되었습니다. 따라서 <strong>5 이상의 소수 p</strong>에 대해
            원시해가 존재하지 않음을 보이면 충분합니다.
          </Typography>
          <Typography>
            <strong>2. 반례 가정과 프레이 곡선 구성 (8장).</strong>{' '}
            <FermatLink to="ch-1-1">귀류법</FermatLink>을 위해 어떤 소수{' '}
            <KatexMath math="p\ge 5" inline />와 <FermatLink to="ch-2-1">쌍마다 서로소</FermatLink>
            인 양의 정수 a, b, c가 <KatexMath math="a^p+b^p=c^p" inline />을 만족한다고 가정합시다.
            순서를 바꾸고 부호를 정리해 <KatexMath math="A^p+B^p+C^p=0" inline /> (
            <KatexMath math="A\equiv -1\pmod{4}" inline />, <KatexMath math="2\mid B" inline />
            )으로 놓은 뒤 <FermatLink to="ch-8">프레이 타원곡선</FermatLink>{' '}
            <KatexMath math="E_{A,B,C}" inline />를 만듭니다.
          </Typography>
          <KatexMath math={EQ.assumptionP} />
          <KatexMath math={EQ.freyAndConductor} />
          <Typography>
            A, B, C가 쌍마다 서로소이므로 도수 <KatexMath math="N_E" inline />는 제곱 인수가 없으며,
            따라서 <KatexMath math="E_{A,B,C}" inline />는 유리수체 위의{' '}
            <FermatLink to="ch-5">준안정 타원곡선</FermatLink>입니다.
          </Typography>
          <Typography>
            <strong>3. 와일스의 정리 적용 (10~11장).</strong>{' '}
            <FermatLink to="ch-11">와일스</FermatLink>와{' '}
            <FermatLink to="ch-10">테일러–와일스의 정리</FermatLink>에 의해 유리수체 위의 모든
            준안정 타원곡선은 <FermatLink to="ch-6">모듈러</FermatLink>합니다. 따라서 프레이 곡선{' '}
            <KatexMath math="E_{A,B,C}" inline />도 모듈러하며, 레벨 <KatexMath math="N_E" inline />
            인 가중치 2 모듈러 신형식 <KatexMath math="f\in S_2(\Gamma_0(N_E))" inline />가 존재하여{' '}
            <KatexMath math="\bar{\rho}_{E,p}\cong\bar{\rho}_{f,p}" inline />를 만족합니다.
          </Typography>
          <Typography>
            <strong>4. 리베의 정리와 레벨 낮추기 (9장).</strong> <KatexMath math="p\ge 5" inline />
            에서 <KatexMath math="\bar{\rho}_{E,p}" inline />는{' '}
            <FermatLink to="ch-7-1">기약</FermatLink>이고, 최소 판별식{' '}
            <KatexMath math="\Delta_E=2^{-8}(ABC)^{2p}" inline />
            에서 모든 홀수 소인수의 지수가 <KatexMath math="2p" inline />의 배수이므로{' '}
            <KatexMath math="\bar{\rho}_{E,p}" inline />는 2와 p 밖의 모든 홀수 소수에서{' '}
            <FermatLink to="ch-8-1">비분기</FermatLink>입니다(p에서도 평탄). 따라서{' '}
            <FermatLink to="ch-9">리베의 레벨 낮추기 정리</FermatLink>를 반복 적용하면{' '}
            <KatexMath math="N_E" inline />의 모든 홀수 소인수가 제거되어, 레벨 <strong>2</strong>인
            가중치 2 모듈러 신형식 <KatexMath math="g\in S_2(\Gamma_0(2))" inline />가 존재해{' '}
            <KatexMath math="\bar{\rho}_{E,p}\cong\bar{\rho}_{g,p}" inline />
            여야 합니다.
          </Typography>
          <KatexMath math={EQ.wilesToRibet} />
          <Typography>
            <strong>5. 최종 모순과 결론.</strong> 그러나{' '}
            <KatexMath math="\dim_{\mathbb{C}} S_2(\Gamma_0(2))=0" inline />
            이므로 레벨 2인 가중치 2 모듈러 신형식은 존재하지 않습니다.
          </Typography>
          <KatexMath math={EQ.contradictionSymbol} />
          <Typography>
            이 모순은 소수 <KatexMath math="p\ge 5" inline />
            에서 해 (a, b, c)가 존재한다는 처음의 가정에서 비롯된 것입니다. 따라서 모든 정수{' '}
            <KatexMath math="n\ge 3" inline />에 대해 <KatexMath math="a^n+b^n=c^n" inline />을
            만족하는 양의 정수 해는 존재하지 않습니다. <strong>◼ (증명 끝)</strong>
          </Typography>
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1장~12장 전체 증명 흐름 한눈에 보기
        </Typography>
        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="페르마의 마지막 정리 1장부터 12장까지의 증명 요약"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">장</TableCell>
                <TableCell scope="col">핵심 주제</TableCell>
                <TableCell scope="col">전체 증명에서 맡은 역할</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {fullRoadmapRows.map(({ chapters, topic, role }) => (
                <TableRow key={chapters}>
                  <TableCell component="th" scope="row">
                    {chapters}
                  </TableCell>
                  <TableCell>{topic}</TableCell>
                  <TableCell>{role}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Box>

      <FermatSubpageCards subpageIds={['ch-12-1']} />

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
          확인 문제 · 만약 지수 2인 피타고라스 해 3² + 4² = 5²으로 똑같이 프레이 곡선을 만들면 왜
          모순이 안 생길까요?
        </Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          첫째, <KatexMath math="p=2" inline />일 때는 2-비틀림점 <KatexMath math="E[2]" inline />의
          좌표가 이미 유리수(
          <KatexMath math="0, A^2, -B^2" inline />
          )가 되어 잔여 표현 <KatexMath math="\bar{\rho}_{E,2}" inline />가 <strong>가약</strong>
          입니다. 리베의 레벨 낮추기 정리는 잔여 표현이 <strong>기약</strong>일 때만
          작동하므로(메이저의 정리에 의해 <KatexMath math="p\ge 5" inline />
          에서 보장됨), 지수 2에서는 홀수 소인수들의 레벨을 낮출 수 없어 아무런 모순이 발생하지
          않습니다. 실제로 <KatexMath math="(3,4,5)" inline />로 만든 곡선은 평범하게 존재하는
          모듈러 타원곡선입니다.
        </Typography>
      </Box>
    </Box>
  );
}
