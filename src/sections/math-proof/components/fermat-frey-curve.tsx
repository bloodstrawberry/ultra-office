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
  fermatCounterexample: 'a^p+b^p=c^p,\\quad p\\ge 5\\text{ 소수},\\quad \\gcd(a,b,c)=1',
  symmetricFermat: 'A^p+B^p+C^p=0,\\quad A\\equiv -1\\pmod{4},\\quad 2\\mid B',
  freyCurveDef: 'E_{A,B,C} : y^2 = x(x - A^p)(x + B^p)',
  rootDifferences:
    '\\begin{aligned}e_2-e_1 &= A^p - 0 = A^p\\\\e_1-e_3 &= 0 - (-B^p) = B^p\\\\e_2-e_3 &= A^p - (-B^p) = A^p + B^p = -C^p\\end{aligned}',
  rawDiscriminant: '\\Delta_{\\text{원래}} = 16(A^p)^2(B^p)^2(-C^p)^2 = 16(ABC)^{2p}',
  minimalDiscriminant: '\\Delta_E = 2^{-8}(ABC)^{2p}',
  freyConductor: 'N_E = \\operatorname{rad}(ABC) = \\prod_{\\ell\\mid ABC} \\ell',
  valuationAtOddPrime:
    'v_\\ell(\\Delta_E) = 2p\\cdot v_\\ell(ABC)\\equiv 0\\pmod{p}\\quad (\\ell\\mid ABC,\\;\\ell\\neq 2)',
};

const freyPropertyRows: {
  id: string;
  feature: ReactNode;
  value: ReactNode;
  implication: ReactNode;
}[] = [
  {
    id: 'roots',
    feature: '삼차식의 세 근',
    value: <KatexMath math="0,\; A^p,\; -B^p" inline />,
    implication: (
      <>
        근들의 차이 <KatexMath math="A^p, B^p, -C^p" inline />가 모두 완벽한 p제곱수
      </>
    ),
  },
  {
    id: 'discriminant',
    feature: (
      <>
        최소 판별식 <KatexMath math="\Delta_E" inline />
      </>
    ),
    value: <KatexMath math="2^{-8}(ABC)^{2p}" inline />,
    implication: '홀수 소인수 ℓ의 지수가 모두 2p의 배수 (즉 p의 배수)',
  },
  {
    id: 'conductor',
    feature: (
      <>
        도수 <KatexMath math="N_E" inline /> (환원 유형)
      </>
    ),
    value: 'ABC를 나누는 소수들의 곱 (제곱 인수 없음)',
    implication: '모든 소수에서 준안정(semistable) 타원곡선',
  },
  {
    id: 'residual',
    feature: (
      <>
        잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />
      </>
    ),
    value: '2 이외의 모든 홀수 소수 ℓ에서 비분기(unramified)',
    implication: '실질적인 분기 정보가 소수 2에만 남음',
  },
];

export function FermatFreyCurve() {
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
        1984년 게르하르트 프레이(이브 엘레구아르슈의 초기 아이디어를 발전시킴)는 놀라운 통찰을
        제시했습니다. 만약 5 이상의 소수 지수 p에서 페르마 방정식의 반례가 존재한다면, 그 해를
        계수로 넣어 만든 타원곡선은 <strong>너무나 기이한 성질</strong>을 가져서 사실은 존재할 수
        없으리라는 것이었습니다. 이 장에서는 페르마 방정식의 가상 해로부터{' '}
        <strong>프레이 곡선</strong>을 조립하고 그 판별식과 도수를 직접 계산해 봅니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          가상 반례의 홀짝과 부호 정리하기
        </Typography>
        <Typography>
          귀류법을 쓰기 위해, 5 이상의 소수 p에 대해 페르마 방정식을 만족하는 양의 정수 원시해 (a,
          b, c)가 존재한다고 가정합시다.
        </Typography>
        <KatexMath math={EQ.fermatCounterexample} />
        <Typography>
          2장에서 증명했듯이 원시해의 세 수는 쌍마다 서로소입니다. 따라서 세 수 중 두 수는 홀수이고
          정확히 한 수는 짝수입니다. <KatexMath math="c^p" inline />을 좌변으로 이항하고(p가
          홀수이므로 <KatexMath math="-c^p=(-c)^p" inline />
          ), 세 수의 순서를 바꾸거나 전체에 −1을 곱해 부호를 조정하면 언제나 다음 조건을 만족하는
          0이 아닌 서로소 정수 A, B, C로 표준화할 수 있습니다.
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
          <KatexMath math={EQ.symmetricFermat} />
        </Box>
        <Typography>
          여기서 B를 짝수(더 정확히는 <KatexMath math="p\ge 5" inline />
          이므로 <KatexMath math="B^p" inline />은 <KatexMath math="2^5=32" inline />의 배수)로,
          홀수 A를 4로 나눈 나머지가 −1(즉 3)이 되도록 맞춘 것은 소수 2에서도 곡선이 준안정 환원을
          갖도록 정돈하기 위해서입니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          프레이 곡선의 정의와 세 근의 차이
        </Typography>
        <Typography>
          이제 <KatexMath math="0, A^p, -B^p" inline />을 우변 삼차식의 세 근으로 갖는 타원곡선을
          만듭니다. 이 곡선이 바로 <strong>프레이 곡선(Frey Curve)</strong>입니다.
        </Typography>
        <Box
          sx={{
            py: 1.5,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            bgcolor: 'background.neutral',
            fontSize: { xs: '1rem', sm: '1.2rem' },
          }}
        >
          <KatexMath math={EQ.freyCurveDef} />
        </Box>
        <Typography>
          왜 하필 세 근을 <KatexMath math="e_1=0, e_2=A^p, e_3=-B^p" inline />로 잡았을까요? 세 근
          사이의 차이를 계산해 보면 페르마 등식 <KatexMath math="A^p+B^p=-C^p" inline />이 마법처럼
          작동합니다.
        </Typography>
        <KatexMath math={EQ.rootDifferences} />
        <Typography>
          보통의 삼차다항식에서는 두 근의 차이 <KatexMath math="A^p" inline />와{' '}
          <KatexMath math="B^p" inline />을 p제곱수로 맞추더라도, 나머지 차이인{' '}
          <KatexMath math="A^p+B^p" inline />
          까지 p제곱수가 되는 일은 절대 일어나지 않습니다. 오직 페르마 방정식의 해{' '}
          <KatexMath math="A^p+B^p=-C^p" inline />가 존재할 때만{' '}
          <strong>세 근 사이의 모든 차이가 동시에 p제곱수</strong>가 됩니다!
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          판별식과 도수: 왜 프레이 곡선은 준안정한가?
        </Typography>
        <Typography>
          5장에서 타원곡선의 판별식 <KatexMath math="\Delta" inline />는 세 근의 차이를 제곱해 곱한
          값에 16을 곱한 것임을 보았습니다. 위에서 구한 세 근의 차이{' '}
          <KatexMath math="A^p, B^p, -C^p" inline />을 대입하면 다음과 같습니다.
        </Typography>
        <KatexMath math={EQ.rawDiscriminant} />
        <Typography>
          <KatexMath math="A\equiv -1\pmod{4}" inline />와 <KatexMath math="2\mid B" inline />{' '}
          조건을 이용해 변수 치환 <KatexMath math="x=4x', y=8y'+4x'" inline />
          으로 소수 2에서의 불필요한 2의 거듭제곱 인수를 걷어내면(자세한 치환 과정은{' '}
          <FermatLink to="ch-8-1">8-1. 소인수 지수 v_ℓ와 분기의 뜻</FermatLink> 참조), 프레이 곡선의{' '}
          <strong>최소 판별식</strong> <KatexMath math="\Delta_E" inline />를 얻습니다.
        </Typography>
        <KatexMath math={EQ.minimalDiscriminant} />
        <Typography>
          이제 소수 <KatexMath math="\ell" inline />
          에서 프레이 곡선의 환원 유형을 확인해 봅시다. A, B, C는{' '}
          <FermatLink to="ch-2-1">쌍마다 서로소</FermatLink>이므로,{' '}
          <KatexMath math="\Delta_E" inline />를 나누는 임의의 소수 <KatexMath math="\ell" inline />
          은 <KatexMath math="A, B, C" inline /> 중 <strong>오직 하나만</strong> 나눕니다. 즉 법{' '}
          <KatexMath math="\ell" inline />
          에서 세 근의 차이 중 딱 하나만 0이 되어 두 근만 겹치고 세 번째 근은 떨어져 있습니다.
          따라서 모든 나쁜 소수에서 <FermatLink to="ch-5">곱셈적 환원</FermatLink>만 일어나므로,{' '}
          <strong>프레이 곡선은 준안정(semistable) 타원곡선</strong>이며 그 도수{' '}
          <KatexMath math="N_E" inline />는 ABC를 나누는 소수들을 한 번씩만 곱한 수입니다.
        </Typography>
        <KatexMath math={EQ.freyConductor} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          판별식 지수가 2p의 배수라는 기이한 성질
        </Typography>
        <Typography>
          최소 판별식 <KatexMath math="\Delta_E = 2^{-8}(ABC)^{2p}" inline />를 다시 자세히
          들여다봅시다. ABC를 나누는 임의의 홀수 소수 <KatexMath math="\ell" inline />에 대해,
          판별식 <KatexMath math="\Delta_E" inline /> 안에 들어 있는{' '}
          <KatexMath math="\ell" inline />의 거듭제곱 지수({' '}
          <FermatLink to="ch-8-1">소인수 지수</FermatLink>{' '}
          <KatexMath math="v_\ell(\Delta_E)" inline />
          )는 항상 <strong>p의 배수</strong>
          입니다.
        </Typography>
        <KatexMath math={EQ.valuationAtOddPrime} />
        <Typography>
          타원곡선 이론(테이트 곡선 이론)에 따르면, 준안정 타원곡선이 소수{' '}
          <KatexMath math="\ell\neq p" inline />
          에서 나쁜 환원을 갖더라도 판별식에 들어 있는 <KatexMath math="\ell" inline />의 지수가 p의
          배수이면, 법 p 잔여 갈루아 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />
          에서 <KatexMath math="\ell" inline />의 흔적(
          <FermatLink to="ch-8-1">분기 · ramification</FermatLink>)이 완전히 사라집니다!
        </Typography>

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="프레이 곡선의 핵심 산술적 성질"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">항목</TableCell>
                <TableCell scope="col">프레이 곡선에서의 값</TableCell>
                <TableCell scope="col">증명에서의 의미</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {freyPropertyRows.map(({ id, feature, value, implication }) => (
                <TableRow key={id}>
                  <TableCell component="th" scope="row">
                    {feature}
                  </TableCell>
                  <TableCell>{value}</TableCell>
                  <TableCell>{implication}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Box>

      <FermatSubpageCards subpageIds={['ch-8-1']} />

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
          확인 문제 · 왜 최소 판별식 <KatexMath math="\Delta_E = 2^{-8}(ABC)^{2p}" inline />
          에서 소수 2의 지수는 p의 배수가 아닐까요?
        </Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          앞에 붙은 인수 <KatexMath math="2^{-8}" inline /> 때문입니다. B가 짝수일 때{' '}
          <KatexMath math="\Delta_E" inline />
          에서 2의 지수는 <KatexMath math="2p\cdot v_2(B)-8" inline />
          인데, <KatexMath math="p\ge 5" inline />는 홀수 소수이므로 8이 p로 나누어떨어지지 않아 이
          지수는 절대 p의 배수가 될 수 없습니다. 그래서 다른 모든 홀수 소인수는 잔여 표현에서 흔적이
          지워지지만, 소수 2만은 끝까지 남게 됩니다.
        </Typography>
      </Box>

      <Typography>
        프레이 곡선의 도수 <KatexMath math="N_E" inline />
        에는 원래 수많은 홀수 소인수가 들어 있지만, 잔여 표현{' '}
        <KatexMath math="\bar{\rho}_{E,p}" inline />
        에서는 그 홀수 소수들의 흔적이 모두 사라졌습니다. <FermatLink to="ch-9">9장</FermatLink>
        에서는 이 괴리를 이용해 모듈러 형식의 레벨을 2까지 강제로 끌어내리는 리베의 정리를
        살펴봅니다.
      </Typography>
    </Box>
  );
}
