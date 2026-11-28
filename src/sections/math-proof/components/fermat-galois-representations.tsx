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
  pTorsionDef: 'E[p]=\\{P\\in E(\\overline{\\mathbb{Q}})\\mid [p]P=\\mathcal{O}\\}',
  pTorsionIso:
    'E[p]\\cong (\\mathbb{Z}/p\\mathbb{Z})\\times(\\mathbb{Z}/p\\mathbb{Z})=\\mathbb{F}_p^2',
  residualRep: '\\bar{\\rho}_{E,p} : G_{\\mathbb{Q}}\\longrightarrow \\mathrm{GL}_2(\\mathbb{F}_p)',
  pAdicRep: '\\rho_{E,p} : G_{\\mathbb{Q}}\\longrightarrow \\mathrm{GL}_2(\\mathbb{Z}_p)',
  frobeniusTraceDet:
    '\\operatorname{Tr}\\bigl(\\rho_{E,p}(\\mathrm{Frob}_\\ell)\\bigr)=a_\\ell(E),\\quad \\det\\bigl(\\rho_{E,p}(\\mathrm{Frob}_\\ell)\\bigr)=\\ell',
  residualFrobenius:
    '\\operatorname{Tr}\\bigl(\\bar{\\rho}_{E,p}(\\mathrm{Frob}_\\ell)\\bigr)\\equiv a_\\ell(E)\\pmod{p},\\quad \\det\\bigl(\\bar{\\rho}_{E,p}(\\mathrm{Frob}_\\ell)\\bigr)\\equiv \\ell\\pmod{p}',
  modularResidual:
    '\\bar{\\rho}_{E,p}\\cong\\bar{\\rho}_{f,p}\\iff a_\\ell(E)\\equiv c_\\ell(f)\\pmod{p}\\quad (\\ell\\nmid pN)',
};

const representationComparison: {
  id: string;
  item: ReactNode;
  notation: ReactNode;
  target: ReactNode;
  meaning: ReactNode;
}[] = [
  {
    id: 'residual',
    item: '잔여 갈루아 표현 (법 p)',
    notation: <KatexMath math="\bar{\rho}_{E,p}" inline />,
    target: (
      <>
        <KatexMath math="\mathrm{GL}_2(\mathbb{F}_p)" inline /> · 성분이 0, …, p−1인 2×2 가역행렬
      </>
    ),
    meaning: (
      <>
        p-비틀림점 <KatexMath math="E[p]" inline />에 대한 갈루아 대칭 (법 p 합동 정보)
      </>
    ),
  },
  {
    id: 'padic',
    item: (
      <>
        p-진 갈루아 표현 (모든 <KatexMath math="p^k" inline /> 종합)
      </>
    ),
    notation: <KatexMath math="\rho_{E,p}" inline />,
    target: (
      <>
        <KatexMath math="\mathrm{GL}_2(\mathbb{Z}_p)" inline /> · p-진 정수 성분의 2×2 가역행렬
      </>
    ),
    meaning: (
      <>
        모든 <KatexMath math="E[p^k]" inline />의 역극한에 대한 대칭 (정확한 정수{' '}
        <KatexMath math="a_\ell(E)" inline /> 복원)
      </>
    ),
  },
];

export function FermatGaloisRepresentations() {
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
        <FermatLink to="ch-6">6장</FermatLink>에서 타원곡선 E가 모듈러하다는 것은 모든 소수{' '}
        <KatexMath math="\ell" inline />에 대해 타원곡선의 점 개수 오차{' '}
        <KatexMath math="a_\ell(E)" inline />와 모듈러 형식의 푸리에 계수{' '}
        <KatexMath math="c_\ell(f)" inline />가 일치하는 것임을 보았습니다. 무한히 많은 소수에서의
        등식을 하나씩 비교하는 대신 대수적 구조 하나로 묶어 비교하기 위해, 수학자들은{' '}
        <FermatLink to="ch-7-1">갈루아 표현</FermatLink>이라는 다리를 놓았습니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          타원곡선의 p-비틀림점 <KatexMath math="E[p]" inline />
        </Typography>
        <Typography>
          <FermatLink to="ch-5-2">타원곡선 위의 점 덧셈</FermatLink>에서 점 P를 자기 자신과 p번
          더했을 때 항등원인 무한원점 <KatexMath math="\mathcal{O}" inline />가 되는 점들을{' '}
          <FermatLink to="ch-7-2">p-비틀림점</FermatLink>이라고 부릅니다.
        </Typography>
        <KatexMath math={EQ.pTorsionDef} />
        <Typography>
          가장 간단한 <KatexMath math="p=2" inline />를 예로 들어 봅시다. 타원곡선 덧셈에서{' '}
          <KatexMath math="[2]P=\mathcal{O}" inline />가 되려면 점 P에서의 접선이 수직선이어야
          하므로 <KatexMath math="y=0" inline />인 점들이 됩니다. 바이어슈트라스 방정식{' '}
          <KatexMath math="y^2=(x-e_1)(x-e_2)(x-e_3)" inline />
          에서 <KatexMath math="y=0" inline />을 대입하면 세 점{' '}
          <KatexMath math="(e_1,0), (e_2,0), (e_3,0)" inline />과 무한원점{' '}
          <KatexMath math="\mathcal{O}" inline />
          까지 총 <KatexMath math="4=2^2" inline />
          개의 점이 나옵니다.
        </Typography>
        <Typography>
          일반적으로 소수 p에 대해 대수적 폐체 <KatexMath math="\overline{\mathbb{Q}}" inline />{' '}
          위에서 p-비틀림점들을 모두 모으면 정확히 <KatexMath math="p^2" inline />
          개의 점이 있으며, 이는 유한체{' '}
          <KatexMath math="\mathbb{F}_p=\mathbb{Z}/p\mathbb{Z}" inline /> 위의 2차원 벡터공간과
          동형입니다.
        </Typography>
        <KatexMath math={EQ.pTorsionIso} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          잔여 갈루아 표현과 p-진 갈루아 표현
        </Typography>
        <Typography>
          p-비틀림점들의 좌표는 유리수 계수 방정식의 근이므로 대수적 수입니다. 유리수체 위의 절대
          갈루아 군{' '}
          <KatexMath
            math="G_{\mathbb{Q}}=\operatorname{Gal}(\overline{\mathbb{Q}}/\mathbb{Q})"
            inline
          />
          의 원소 <KatexMath math="\sigma" inline />를 각 점의 좌표에 작용시키면, 타원곡선의 덧셈
          공식이 유리수 계수 유리함수이기 때문에 p-비틀림점은 다른 p-비틀림점으로 선형변환됩니다.
        </Typography>
        <Typography>
          2차원 벡터공간 <KatexMath math="E[p]\cong\mathbb{F}_p^2" inline />의 기저를 하나 고르면,
          각 갈루아 대칭 <KatexMath math="\sigma\in G_{\mathbb{Q}}" inline />를 2×2 가역행렬로
          나타낼 수 있습니다. 이를 타원곡선의{' '}
          <strong>법 p 잔여 갈루아 표현(Residual Galois Representation)</strong>
          이라고 합니다.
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
          <KatexMath math={EQ.residualRep} />
        </Box>
        <Typography>
          나아가 <KatexMath math="E[p], E[p^2], E[p^3], \dots" inline /> 전체에 대한 갈루아 작용을
          모두 이어 붙이면, <FermatLink to="ch-7-2">p-진 정수환 ℤ_p</FermatLink>를 성분으로 갖는{' '}
          <strong>p-진 갈루아 표현</strong>을 얻습니다.
        </Typography>
        <KatexMath math={EQ.pAdicRep} />

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="잔여 갈루아 표현과 p-진 갈루아 표현 비교"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">구분</TableCell>
                <TableCell scope="col">기호</TableCell>
                <TableCell scope="col">행렬이 속하는 군</TableCell>
                <TableCell scope="col">담고 있는 산술 정보</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {representationComparison.map(({ id, item, notation, target, meaning }) => (
                <TableRow key={id}>
                  <TableCell component="th" scope="row">
                    {item}
                  </TableCell>
                  <TableCell>{notation}</TableCell>
                  <TableCell>{target}</TableCell>
                  <TableCell>{meaning}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          프로베니우스 원소의 대각합(Trace)과 <KatexMath math="a_\ell(E)" inline />
        </Typography>
        <Typography>
          갈루아 표현의 행렬들은 6장에서 정의한 수열 <KatexMath math="a_\ell(E)" inline />를 어떻게
          담고 있을까요? <FermatLink to="ch-7-1">절대 갈루아 군</FermatLink>{' '}
          <KatexMath math="G_{\mathbb{Q}}" inline /> 안에는 각 소수{' '}
          <KatexMath math="\ell\nmid pN_E" inline />
          마다 법 <KatexMath math="\ell" inline />
          에서의 <KatexMath math="\ell" inline />
          제곱 사상(
          <KatexMath math="x\mapsto x^\ell" inline />
          )을 대표하는 <FermatLink to="ch-7-2">프로베니우스 원소</FermatLink>{' '}
          <KatexMath math="\mathrm{Frob}_\ell" inline />이 들어 있습니다.
        </Typography>
        <Typography>
          이 원소를 2×2 행렬로 보낸 뒤{' '}
          <FermatLink to="ch-7-1">
            대각합(Trace · 주대각선 성분의 합)과 행렬식(Determinant)
          </FermatLink>
          을 계산하면 정확히 <KatexMath math="a_\ell(E)" inline />
          와 <KatexMath math="\ell" inline />이 나옵니다!
        </Typography>
        <KatexMath math={EQ.frobeniusTraceDet} />
        <Typography>
          이를 법 p로 줄인 잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />
          에서는 같은 식이 법 p 합동식으로 성립합니다.
        </Typography>
        <KatexMath math={EQ.residualFrobenius} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          잔여 표현이 모듈러하다는 것의 뜻
        </Typography>
        <Typography>
          아키히코 교토·고로 시무라·피에르 들리뉴·장피에르 세르의 연구로, 가중치 2 모듈러 신형식{' '}
          <KatexMath math="f(\tau)=\sum c_n q^n" inline />
          에서도 똑같이 갈루아 표현 <KatexMath math="\rho_{f,p}" inline />와 잔여 표현{' '}
          <KatexMath math="\bar{\rho}_{f,p}" inline />를 만들 수 있으며, 그 프로베니우스 대각합은
          푸리에 계수 <KatexMath math="c_\ell(f)" inline />가 됩니다.
        </Typography>
        <KatexMath math={EQ.modularResidual} />
        <Box sx={{ px: 2, py: 1.5, borderRadius: 2, bgcolor: 'background.neutral' }}>
          <Typography>
            따라서 타원곡선의 잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />가{' '}
            <strong>모듈러하다</strong>는 것은 어떤 모듈러 신형식 f가 존재해{' '}
            <KatexMath math="\bar{\rho}_{E,p}\cong\bar{\rho}_{f,p}" inline />가 되는 것, 즉 모든
            소수 <KatexMath math="\ell\nmid pN" inline />
            에서{' '}
            <strong>
              <KatexMath math="a_\ell(E)\equiv c_\ell(f)\pmod{p}" inline />
            </strong>
            가 성립한다는 뜻입니다.
          </Typography>
        </Box>
      </Box>

      <FermatSubpageCards subpageIds={['ch-7-1', 'ch-7-2']} />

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
          확인 문제 · 왜 p-진 표현 <KatexMath math="\rho_{E,p}" inline /> 전체가 아니라 잔여 표현{' '}
          <KatexMath math="\bar{\rho}_{E,p}" inline />도 함께 살펴볼까요?
        </Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />는 유한군{' '}
          <KatexMath math="\mathrm{GL}_2(\mathbb{F}_p)" inline />로 가는 사상이라 다루기가 훨씬
          유연합니다. 첫째, <FermatLink to="ch-9">9장의 리베의 정리</FermatLink>는 잔여 표현의
          레벨을 낮추어 모순을 끌어냅니다. 둘째,{' '}
          <FermatLink to="ch-10">10~11장의 와일스의 증명</FermatLink>은 먼저 유한한 잔여 표현(특히{' '}
          <KatexMath math="p=3" inline />
          )이 모듈러함을 보인 뒤, 이를 무한한 p-진 표현 <KatexMath math="\rho_{E,p}" inline />로
          끌어올리는 2단계 전략을 사용합니다.
        </Typography>
      </Box>

      <Typography>
        이제 무대 장치가 모두 준비되었습니다. <FermatLink to="ch-8">8장</FermatLink>에서는 5 이상의
        소수 p에 대한 페르마 방정식의 가상 반례로부터 기이할 만큼 특별한 성질을 가진 타원곡선인
        프레이 곡선을 실제로 만들어 봅니다.
      </Typography>
    </Box>
  );
}
