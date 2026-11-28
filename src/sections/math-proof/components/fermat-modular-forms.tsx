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
  upperHalfPlane: '\\mathcal{H}=\\{\\tau\\in\\mathbb{C}\\mid \\operatorname{Im}(\\tau)>0\\}',
  gamma0N:
    '\\Gamma_0(N)=\\left\\{\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\in\\mathrm{SL}_2(\\mathbb{Z})\\;\\middle|\\; c\\equiv 0\\pmod{N}\\right\\}',
  modularTransform:
    'f\\!\\left(\\frac{a\\tau+b}{c\\tau+d}\\right)=(c\\tau+d)^2 f(\\tau),\\quad \\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\in\\Gamma_0(N)',
  qExpansion: 'f(\\tau)=\\sum_{n=1}^{\\infty} c_n q^n,\\quad q=e^{2\\pi i\\tau}',
  aEllDef: 'a_\\ell(E) = \\ell + 1 - \\#E(\\mathbb{F}_\\ell)',
  exampleCurve: 'E : y^2 = x^3 - x\\quad (\\ell = 5)',
  exampleA5: 'a_5(E) = 5 + 1 - \\#E(\\mathbb{F}_5) = 6 - 8 = -2',
  modularityMatch:
    'a_\\ell(E) = c_\\ell(f)\\quad (\\text{도수 }N_E\\text{를 나누지 않는 모든 소수 }\\ell)',
};

const mod5PointRows = [
  { x: '0', rhs: '0³ − 0 = 0 ≡ 0', ySolutions: 'y = 0 (1개)', count: 1 },
  { x: '1', rhs: '1³ − 1 = 0 ≡ 0', ySolutions: 'y = 0 (1개)', count: 1 },
  { x: '2', rhs: '2³ − 2 = 6 ≡ 1', ySolutions: 'y = 1, 4 (2개, 1²=1, 4²=16≡1)', count: 2 },
  { x: '3', rhs: '3³ − 3 = 24 ≡ 4', ySolutions: 'y = 2, 3 (2개, 2²=4, 3²=9≡4)', count: 2 },
  { x: '4', rhs: '4³ − 4 = 60 ≡ 0', ySolutions: 'y = 0 (1개)', count: 1 },
  { x: '무한원점 O', rhs: '항상 포함되는 기준점', ySolutions: 'O (1개)', count: 1 },
];

export function FermatModularForms() {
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
        타원곡선이 삼차 방정식의 유리수 해와 유한체 해를 세는 <strong>대수기하학</strong>의
        대상이라면, <strong>모듈러 형식</strong>은 복소평면 위에서 엄청난 대칭성을 가진{' '}
        <strong>복소해석학</strong>의 함수입니다. 전혀 무관해 보이던 이 두 세계가 사실은 일대일로
        대응한다는 발견이 페르마의 마지막 정리를 푸는 열쇠가 되었습니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          모듈러 형식과 레벨 N, 푸리에 급수
        </Typography>
        <Typography>
          허수부가 양수인 복소수들의 영역을 <FermatLink to="ch-6-1">상반평면</FermatLink>{' '}
          <KatexMath math="\mathcal{H}" inline />
          라고 부릅니다.
        </Typography>
        <KatexMath math={EQ.upperHalfPlane} />
        <Typography>
          양의 정수 N에 대해, <FermatLink to="ch-6-1">행렬식이 1인 2×2 정수 행렬</FermatLink> 중
          왼쪽 아래 성분 c가 N의 배수인 행렬들의 집합을 <strong>합동 부분군</strong>{' '}
          <KatexMath math="\Gamma_0(N)" inline />
          이라고 합니다. 여기서 양의 정수 N을 <FermatLink to="ch-9-1">레벨(Level)</FermatLink>
          이라고 부릅니다.
        </Typography>
        <KatexMath math={EQ.gamma0N} />
        <Typography>
          상반평면 위의 정칙함수 <KatexMath math="f(\tau)" inline />가{' '}
          <KatexMath math="\Gamma_0(N)" inline />의 모든 행렬에 대해 아래 변환 법칙을 만족하고
          경계(첨점)에서 영점이 될 때, 이를 <strong>가중치 2, 레벨 N의 모듈러 첨점 형식</strong>
          (집합 기호로 <KatexMath math="S_2(\Gamma_0(N))" inline />
          )이라고 부릅니다.
        </Typography>
        <KatexMath math={EQ.modularTransform} />
        <Typography>
          행렬 <KatexMath math="\bigl(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\bigr)" inline />
          은 언제나 <KatexMath math="\Gamma_0(N)" inline />에 속하므로{' '}
          <KatexMath math="f(\tau+1)=f(\tau)" inline />, 즉 주기가 1인 주기함수입니다. 따라서{' '}
          <KatexMath math="q=e^{2\pi i\tau}" inline />로 치환하면 다음과 같은{' '}
          <FermatLink to="ch-6-1">푸리에 급수(q-전개)</FermatLink>로 나타낼 수 있습니다.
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
          <KatexMath math={EQ.qExpansion} />
        </Box>
        <Typography>
          그중 첫 계수가 <KatexMath math="c_1=1" inline />
          이고 헤케 연산자라는 대칭 연산들의 공통 고유함수이면서 더 낮은 레벨에서 올라오지 않은
          순수한 형식을 <strong>신형식(Newform · 정규 고유 형식)</strong>이라고 합니다. 이 함수가
          품고 있는 수열 <KatexMath math="c_2, c_3, c_5, c_7, \dots" inline />이 바로 모듈러 형식의
          정수론적 지문입니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          타원곡선의 산술적 지문 <KatexMath math="a_\ell(E)" inline /> 계산하기
        </Typography>
        <Typography>
          이제 타원곡선 E에서도 각 소수 <KatexMath math="\ell" inline />
          마다 정수 수열 <KatexMath math="a_\ell(E)" inline />을 뽑아내 봅시다. 소수{' '}
          <KatexMath math="\ell" inline />이 도수 <KatexMath math="N_E" inline />를 나누지 않을 때,
          법 <KatexMath math="\ell" inline />
          에서 방정식을 만족하는 점의 개수(무한원점 <KatexMath
            math="\mathcal{O}"
            inline
          /> 포함)를 <KatexMath math="\#E(\mathbb{F}_\ell)" inline />
          이라고 하면, <KatexMath math="a_\ell(E)" inline />는 기댓값{' '}
          <KatexMath math="\ell+1" inline />
          에서 실제 점의 개수를 뺀 오차입니다.
        </Typography>
        <KatexMath math={EQ.aEllDef} />

        <Typography component="h4" variant="subtitle2" sx={{ pt: 0.75 }}>
          예시 · 곡선 y² = x³ − x에서 소수 ℓ = 5일 때 a₅(E) 구하기
        </Typography>
        <Typography>
          법 5에서 가능한 x값은 0, 1, 2, 3, 4의 다섯 개입니다. 먼저 0부터 4까지를 제곱해 5로 나눈
          나머지를 확인하면 <KatexMath math="0^2=0" inline />,{' '}
          <KatexMath math="1^2\equiv 4^2\equiv 1" inline />,{' '}
          <KatexMath math="2^2\equiv 3^2\equiv 4" inline />
          이므로, 법 5에서 제곱수가 될 수 있는 나머지는 0, 1, 4입니다.
        </Typography>
        <KatexMath math={EQ.exampleCurve} />

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="법 5에서 타원곡선 점의 개수 세기"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">x (법 5)</TableCell>
                <TableCell scope="col">우변 x³ − x (법 5)</TableCell>
                <TableCell scope="col">가능한 y (법 5)</TableCell>
                <TableCell scope="col">점의 개수</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mod5PointRows.map(({ x, rhs, ySolutions, count }) => (
                <TableRow key={x}>
                  <TableCell component="th" scope="row">
                    {x}
                  </TableCell>
                  <TableCell>{rhs}</TableCell>
                  <TableCell>{ySolutions}</TableCell>
                  <TableCell>{count}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>

        <Typography>
          표를 모두 더하면 유한체 <KatexMath math="\mathbb{F}_5" inline /> 위의 점은 총{' '}
          <KatexMath math="1+1+2+2+1+1=8" inline />
          개입니다. 따라서 <KatexMath math="a_5(E)" inline />는 다음과 같이 계산됩니다.
        </Typography>
        <KatexMath math={EQ.exampleA5} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          타원곡선의 모듈러성 (타니야마–시무라–베유 추측)
        </Typography>
        <Typography>
          타원곡선 E에서 각 소수 <KatexMath math="\ell" inline />
          마다 점의 개수를 세어 얻은 수열 <KatexMath math="a_\ell(E)" inline />
          와, 레벨 <KatexMath math="N=N_E" inline />인 어떤 가중치 2 모듈러 신형식{' '}
          <KatexMath math="f(\tau)=\sum c_n q^n" inline />의 푸리에 계수{' '}
          <KatexMath math="c_\ell(f)" inline />가 모든 소수에서 정확히 일치할 때, 타원곡선 E는{' '}
          <strong>모듈러(modular)</strong>하다고 부릅니다.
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
          <KatexMath math={EQ.modularityMatch} />
        </Box>
        <Typography>
          1950~60년대에 타니야마 유타카, 시무라 고로, 앙드레 베유가 정식화한{' '}
          <strong>타니야마–시무라–베유 추측(모듈러성 정리)</strong>은{' '}
          <strong>“유리수 위의 모든 타원곡선은 모듈러하다”</strong>라는 명제입니다. 즉, 어떤 유리수
          타원곡선을 가져와도 그 곡선의 도수 <KatexMath math="N_E" inline />와 같은 레벨을 가지면서
          모든 소수에서 <KatexMath math="a_\ell(E)=c_\ell(f)" inline />를 만족하는 모듈러 신형식 f가
          반드시 존재한다는 뜻입니다.
        </Typography>
      </Box>

      <FermatSubpageCards subpageIds={['ch-6-1', 'ch-6-2']} />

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
          확인 문제 · 같은 곡선 y² = x³ − x에서 소수 ℓ = 3일 때 a₃(E)는 얼마일까요?
        </Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          법 3에서는 모든 정수 x에 대해 페르마의 소정리로{' '}
          <KatexMath math="x^3\equiv x\pmod{3}" inline />
          이므로, <KatexMath math="x=0,1,2" inline /> 모두에서 우변{' '}
          <KatexMath math="x^3-x\equiv 0\pmod{3}" inline />이 됩니다. 따라서{' '}
          <KatexMath math="(0,0), (1,0), (2,0)" inline />과 무한원점{' '}
          <KatexMath math="\mathcal{O}" inline />
          까지 총 4개의 점이 있으며, <KatexMath math="a_3(E)=3+1-4=0" inline />
          입니다.
        </Typography>
      </Box>

      <Typography>
        무한히 많은 소수 ℓ에 대해 타원곡선의 <KatexMath math="a_\ell(E)" inline />와 모듈러 형식의{' '}
        <KatexMath math="c_\ell(f)" inline />가 같음을 어떻게 한꺼번에 증명할 수 있을까요?{' '}
        <FermatLink to="ch-7">7장</FermatLink>에서는 이 두 수열을 대수적 대칭성의 언어로 번역해 주는
        갈루아 표현과 잔여 표현을 살펴봅니다.
      </Typography>
    </Box>
  );
}
