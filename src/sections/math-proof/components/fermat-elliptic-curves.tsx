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
  cyclotomicFactor: 'x^p+y^p=(x+y)(x+\\zeta_p y)(x+\\zeta_p^2 y)\\cdots(x+\\zeta_p^{p-1}y)',
  weierstrassGeneral: 'E : y^2 = x^3 + Ax^2 + Bx + C',
  weierstrassFactored: 'E : y^2 = (x - e_1)(x - e_2)(x - e_3)',
  discriminantFactored: '\\Delta = 16(e_1-e_2)^2(e_2-e_3)^2(e_3-e_1)^2 \\neq 0',
  nodeCurve: 'y^2 = x^3 + x^2 = x^2(x+1)',
  cuspCurve: 'y^2 = x^3',
  conductorDef: 'N_E = \\prod_{\\ell\\text{ 소수}} \\ell^{f_\\ell}',
  semistableConductor:
    'E\\text{가 준안정 타원곡선}\\iff \\text{모든 소수 }\\ell\\text{에 대해 }f_\\ell\\in\\{0,1\\}\\iff N_E\\text{에 제곱 인수가 없음}',
};

const reductionRows: {
  type: string;
  rootCondition: string;
  geometry: string;
  exponent: ReactNode;
}[] = [
  {
    type: '좋은 환원 (Good)',
    rootCondition: '법 ℓ에서 세 근이 모두 다름 (ℓ ∤ Δ)',
    geometry: '매끄러운 타원곡선 유지',
    exponent: (
      <>
        <KatexMath math="f_\ell = 0" inline /> (<KatexMath math="N_E" inline />에 ℓ이 안 들어감)
      </>
    ),
  },
  {
    type: '곱셈적 환원 (Multiplicative)',
    rootCondition: '법 ℓ에서 이중근 발생 (접선이 두 개)',
    geometry: '마디점 (Node · 스스로 교차)',
    exponent: (
      <>
        <KatexMath math="f_\ell = 1" inline /> (<KatexMath math="N_E" inline />에 ℓ¹만 들어감)
      </>
    ),
  },
  {
    type: '덧셈적 환원 (Additive)',
    rootCondition: '법 ℓ에서 삼중근 발생 (접선이 하나)',
    geometry: '뾰족점 (Cusp · 뾰족하게 꺾임)',
    exponent: (
      <>
        <KatexMath math="f_\ell \ge 2" inline /> (<KatexMath math="N_E" inline />에 ℓ² 이상 들어감)
      </>
    ),
  },
];

export function FermatEllipticCurves() {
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
        4장에서 지수 3을 증명할 때는 1의 세제곱근 <KatexMath math="\omega" inline />를 추가한
        아이젠슈타인 정수의 <strong>유일 소인수분해</strong>를 핵심 도구로 사용했습니다. 그렇다면 5
        이상의 모든 홀수 소수 p에 대해서도 1의 p제곱근 <KatexMath math="\zeta_p" inline />를 넣은
        원분 정수환에서 똑같이 증명할 수 있지 않을까요? 이 장에서는 그 고전적 시도가 왜 장벽에
        부딪혔는지 알아보고, 이를 돌파하기 위해 등장한 <strong>타원곡선</strong>과{' '}
        <strong>준안정성</strong>의 개념을 정리합니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          원분 정수환의 한계와 새로운 기하학적 다리
        </Typography>
        <Typography>
          소수 p에 대해 <KatexMath math="\zeta_p=e^{2\pi i/p}" inline />를 사용하면{' '}
          <KatexMath math="x^p+y^p" inline />을 p개의 일차식으로 언제나 쪼갤 수 있습니다.
        </Typography>
        <KatexMath math={EQ.cyclotomicFactor} />
        <Typography>
          1847년 가브리엘 라메는 이 인수분해로 페르마의 마지막 정리를 완전히 증명했다고
          발표했습니다. 그러나 에른스트 쿠머는 원분 정수환{' '}
          <KatexMath math="\mathbb{Z}[\zeta_p]" inline />
          에서 <FermatLink to="ch-5-1">유일 소인수분해가 깨지는</FermatLink> 소수가 있다는 사실을
          밝혀냈습니다. 실제로 <KatexMath math="p=23" inline />
          부터 유일 소인수분해가 성립하지 않으며, 쿠머가{' '}
          <FermatLink to="ch-5-1">이상수(아이디얼) 이론</FermatLink>으로 정규 소수들을 해결한 뒤에도
          비정규 소수(37, 59, 67, …)가 무한히 남아 하나의 방법으로는 모든 지수 p를 한꺼번에 다룰 수
          없었습니다.
        </Typography>
        <Typography>
          20세기 후반 수학자들은 방정식 <KatexMath math="a^p+b^p=c^p" inline />을 직접 인수분해하는
          대신, 그 해 (a, b, c)를 계수로 갖는 <FermatLink to="ch-8">프레이 타원곡선</FermatLink>을
          만들어 기하학과 해석학의 세계로 문제를 옮기는 전혀 새로운 길을 열었습니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          타원곡선과 판별식
        </Typography>
        <Typography>
          유리수 위에서 정의된 <strong>타원곡선</strong>은 유리수 계수 A, B, C에 대해 다음과 같은
          바이어슈트라스 방정식으로 표현되는 평면 곡선(과{' '}
          <FermatLink to="ch-5-2">무한원점</FermatLink> <KatexMath math="\mathcal{O}" inline />
          )입니다.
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
          <KatexMath math={EQ.weierstrassGeneral} />
        </Box>
        <Typography>
          우변의 삼차다항식이 복소수 범위에서 세 근 <KatexMath math="e_1, e_2, e_3" inline />
          으로 인수분해된다고 합시다.
        </Typography>
        <KatexMath math={EQ.weierstrassFactored} />
        <Typography>
          곡선이 뾰족하거나 스스로 꼬이지 않고 매끄러운(비특이) 타원곡선이 되려면, 우변 삼차식의{' '}
          <strong>세 근이 서로 모두 달라야 합니다.</strong> 세 근의 차이를 제곱해 곱한 값을 곡선의{' '}
          <strong>판별식(Discriminant)</strong> <KatexMath math="\Delta" inline />
          라고 부릅니다.
        </Typography>
        <KatexMath math={EQ.discriminantFactored} />
        <Typography>
          두 근이 같아지는 순간 <KatexMath math="\Delta=0" inline />이 되고 곡선에 특이점(특이하게
          꺾이거나 교차하는 점)이 생깁니다. 반대로 <KatexMath math="\Delta\neq 0" inline />
          이면 곡선 위의 유리수 점들에 직선을 그어 세 번째 교점을 찾는 방식으로 점들끼리 덧셈을 할
          수 있어, 유리수 점들의 집합 <KatexMath math="E(\mathbb{Q})" inline />가{' '}
          <FermatLink to="ch-5-2">아벨군(점의 덧셈 군)</FermatLink>을 이룹니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          소수 ℓ로 나눈 나머지 세계에서의 환원(Reduction)
        </Typography>
        <Typography>
          정수 계수를 가진 타원곡선 E의 방정식을 소수 <KatexMath math="\ell" inline />로 나눈 나머지
          세계(<FermatLink to="ch-6-2">유한체</FermatLink>{' '}
          <KatexMath math="\mathbb{F}_\ell" inline />
          )에서 바라보는 것을 <strong>법 ℓ에 대한 환원</strong>이라고 합니다. 유리수에서는 세 근{' '}
          <KatexMath math="e_1, e_2, e_3" inline />이 모두 달라{' '}
          <KatexMath math="\Delta\neq 0" inline />
          이었더라도, 소수 <KatexMath math="\ell" inline />이 판별식{' '}
          <KatexMath math="\Delta" inline />
          를 나누면(
          <KatexMath math="\Delta\equiv 0\pmod{\ell}" inline />) 법 <KatexMath math="\ell" inline />
          에서는 근들이 겹쳐 특이점이 생깁니다.
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              p: 2,
              border: 1,
              borderColor: 'divider',
              borderRadius: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
            }}
          >
            <Typography component="h4" variant="subtitle2">
              곱셈적 환원 (마디점 · Node)
            </Typography>
            <Typography variant="body2">
              세 근 중 <strong>정확히 두 근만</strong> 법 <KatexMath math="\ell" inline />
              에서 같아져 이중근이 되는 경우입니다. 특이점에서 서로 다른 두 접선이 교차합니다.
            </Typography>
            <KatexMath math={EQ.nodeCurve} />
            <Typography variant="body2">
              위 식에서는 <KatexMath math="x=0" inline />이 이중근이고{' '}
              <KatexMath math="x=-1" inline />
              은 다른 근이므로 원점 <KatexMath math="(0,0)" inline />
              에서 두 접선 <KatexMath math="y=\pm x" inline />가 교차합니다.
            </Typography>
          </Box>
          <Box
            sx={{
              p: 2,
              border: 1,
              borderColor: 'divider',
              borderRadius: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
            }}
          >
            <Typography component="h4" variant="subtitle2">
              덧셈적 환원 (뾰족점 · Cusp)
            </Typography>
            <Typography variant="body2">
              <strong>세 근 모두</strong> 법 <KatexMath math="\ell" inline />
              에서 한 점으로 겹쳐 삼중근이 되는 가장 심한 퇴화입니다. 특이점에서 접선이 하나로
              합쳐집니다.
            </Typography>
            <KatexMath math={EQ.cuspCurve} />
            <Typography variant="body2">
              위 식에서는 <KatexMath math="x=0" inline />이 삼중근이어서 원점{' '}
              <KatexMath math="(0,0)" inline />이 뾰족점(첨점)이 됩니다.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          준안정(Semistable) 타원곡선과 도수(Conductor)
        </Typography>
        <Typography>
          타원곡선 E가 모든 소수 <KatexMath math="\ell" inline />
          에서 <strong>좋은 환원 아니면 곱셈적 환원만 가질 때</strong>(즉 어느 소수에서도 삼중근인
          덧셈적 환원이 일어나지 않을 때), 그 타원곡선을 <strong>준안정(semistable)</strong>하다고
          부릅니다.
        </Typography>
        <Typography>
          곡선이 어떤 소수들에서 얼마나 나쁘게 환원되는지를 하나의 양의 정수로 요약한 값을{' '}
          <strong>도수(Conductor)</strong> <KatexMath math="N_E" inline />
          라고 합니다.
        </Typography>
        <KatexMath math={EQ.conductorDef} />

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="타원곡선의 환원 유형과 도수 지수"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">환원 유형</TableCell>
                <TableCell scope="col">법 ℓ에서의 삼차식 근</TableCell>
                <TableCell scope="col">기하학적 모양</TableCell>
                <TableCell scope="col">
                  도수 <KatexMath math="N_E" inline />의 지수 <KatexMath math="f_\ell" inline />
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reductionRows.map(({ type, rootCondition, geometry, exponent }) => (
                <TableRow key={type}>
                  <TableCell component="th" scope="row">
                    {type}
                  </TableCell>
                  <TableCell>{rootCondition}</TableCell>
                  <TableCell>{geometry}</TableCell>
                  <TableCell>{exponent}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>

        <KatexMath math={EQ.semistableConductor} />
        <Box sx={{ px: 2, py: 1.5, borderRadius: 2, bgcolor: 'background.neutral' }}>
          <Typography>
            즉{' '}
            <strong>
              준안정 타원곡선의 도수 <KatexMath math="N_E" inline />는 나쁜 환원이 일어나는 소수들을
              정확히 한 번씩만 곱한 수(제곱 인수가 없는 수)
            </strong>
            입니다. 8장에서 페르마 방정식의 반례로부터 만들 프레이 곡선이 바로 이 준안정
            타원곡선이며, 와일스가 증명한 핵심 정리도 모든 준안정 타원곡선에 관한 것입니다.
          </Typography>
        </Box>
      </Box>

      <FermatSubpageCards subpageIds={['ch-5-1', 'ch-5-2']} />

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
          확인 문제 · 서로소인 세 정수 근 0, A, −B를 갖는 곡선은 왜 삼중근(덧셈적 환원)이 안
          생길까요?
        </Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          법 <KatexMath math="\ell" inline />
          에서 세 근 <KatexMath math="0, A, -B" inline />가 모두 한 점으로 겹치려면{' '}
          <KatexMath math="A\equiv 0\pmod{\ell}" inline />
          이고 동시에 <KatexMath math="-B\equiv 0\pmod{\ell}" inline />
          이어야 합니다. 그러면 소수 <KatexMath math="\ell" inline />이 A와 B를 동시에 나누게 되어,
          A와 B가 서로소라는 조건에 모순됩니다. 따라서 세 근이 한꺼번에 겹치는 삼중근은 절대로 생길
          수 없고, 기껏해야 두 근만 겹치는 곱셈적 환원만 일어납니다.
        </Typography>
      </Box>

      <Typography>
        <FermatLink to="ch-6">6장</FermatLink>에서는 대수기하학의 타원곡선과 전혀 다른 세계에서
        출발한 해석학의 모듈러 형식, 그리고 두 세계를 하나로 잇는 모듈러성 정리를 살펴봅니다.
      </Typography>
    </Box>
  );
}
