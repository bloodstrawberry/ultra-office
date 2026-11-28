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
  initialModularity:
    '\\bar{\\rho}_{E,p}\\cong\\bar{\\rho}_{f,p},\\quad f\\in S_2(\\Gamma_0(N_E)),\\quad N_E=2\\ell_1\\ell_2\\cdots\\ell_k',
  ribetStep:
    '\\left.\\begin{aligned}&\\bar{\\rho}_{E,p}\\text{가 레벨 }\\ell M\\text{에서 모듈러}\\\\&\\bar{\\rho}_{E,p}\\text{가 기약이고 소수 }\\ell\\text{에서 비분기}\\end{aligned}\\right\\}\\implies \\bar{\\rho}_{E,p}\\text{는 레벨 }M\\text{에서도 모듈러}',
  levelDescentChain:
    'N_E = 2\\ell_1\\ell_2\\cdots\\ell_k \\;\\xrightarrow{\\rule{0pt}{0.95em}\\ell_1\\text{ 제거}}\\; 2\\ell_2\\cdots\\ell_k \\;\\xrightarrow{\\rule{0pt}{0.95em}\\ell_2\\text{ 제거}}\\; \\cdots \\;\\xrightarrow{\\rule{0pt}{0.95em}\\ell_k\\text{ 제거}}\\; 2',
  finalLevelTwo: '\\bar{\\rho}_{E,p}\\cong\\bar{\\rho}_{g,p},\\quad g\\in S_2(\\Gamma_0(2))',
  ribetImplication: '\\text{준안정 타원곡선의 모듈러성 정리}\\implies \\text{페르마의 마지막 정리}',
};

const levelLoweringSteps: {
  step: string;
  level: ReactNode;
  reason: ReactNode;
}[] = [
  {
    step: '출발점 (모듈러성 가정)',
    level: <KatexMath math="N = 2\cdot\ell_1\cdot\ell_2\cdots\ell_k" inline />,
    reason: (
      <>
        프레이 곡선 E가 모듈러하다면 도수 <KatexMath math="N_E" inline />와 같은 레벨의 신형식 f가
        존재함
      </>
    ),
  },
  {
    step: '기약성 확인 (메이저의 정리)',
    level: (
      <>
        <KatexMath math="p \ge 5" inline />
        에서 <KatexMath math="\bar{\rho}_{E,p}" inline />는 기약(irreducible)
      </>
    ),
    reason: '비자명한 부분공간을 불변으로 남기지 않아 리베의 정리의 전제 조건을 만족함',
  },
  {
    step: '홀수 소인수 제거 (리베의 정리 반복)',
    level: <KatexMath math="2\ell_1\cdots\ell_k \to \cdots \to 2" inline />,
    reason: (
      <>
        <KatexMath math="v_{\ell_i}(\Delta_E) = 2p\cdot v_{\ell_i}(ABC)" inline />가 p의 배수여서
        모든 홀수 소수 <KatexMath math="\ell_i" inline />
        에서 비분기이므로 하나씩 약분
      </>
    ),
  },
  {
    step: '최종 도달 레벨',
    level: <KatexMath math="N = 2" inline />,
    reason: (
      <>
        소수 2에서는 <KatexMath math="v_2(\Delta_E) = 2p\cdot v_2(B) - 8" inline />이 p의 배수가
        아니므로 2는 끝까지 남음
      </>
    ),
  },
];

export function FermatRibetTheorem() {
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
        <FermatLink to="ch-8">8장</FermatLink>에서 프레이 곡선 <KatexMath math="E_{A,B,C}" inline />
        를 만들었을 때, 여전히 한 가지 고리가 빠져 있었습니다. 프레이의 주장대로 이 곡선이 모듈러일
        수 없다는 사실을 엄밀하게 증명하려면, 잔여 표현에서 사라진 홀수 소수들을 모듈러 형식의{' '}
        <FermatLink to="ch-9-1">레벨(Level)</FermatLink>에서도 실제로 덜어낼 수 있어야 했기
        때문입니다. 장피에르 세르가 정식화한 이 추측(세르의 <KatexMath math="\varepsilon" inline />
        -추측)을 1986년 켄 리베가 증명하면서, 페르마의 마지막 정리는 마침내{' '}
        <FermatLink to="ch-6">타원곡선의 모듈러성 정리</FermatLink>와 직결되었습니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          도수 <KatexMath math="N_E" inline />와 잔여 표현 사이의 불균형
        </Typography>
        <Typography>
          만약 프레이 곡선 E가 모듈러하다면, 도수{' '}
          <KatexMath math="N_E=2\ell_1\ell_2\cdots\ell_k" inline />
          (여기서 <KatexMath math="\ell_1,\dots,\ell_k" inline />는 ABC를 나누는 모든 홀수 소수)와
          같은 레벨을 갖는 가중치 2 모듈러 신형식 f가 존재합니다. 따라서 법 p 잔여 표현도
          일치합니다.
        </Typography>
        <KatexMath math={EQ.initialModularity} />
        <Typography>
          그런데 8장에서 확인했듯이, 판별식 <KatexMath math="\Delta_E=2^{-8}(ABC)^{2p}" inline />
          에서 모든 홀수 소수 <KatexMath math="\ell_i" inline />의 지수는{' '}
          <KatexMath math="2p" inline />의 배수입니다. 그 결과 법 p로 줄인 잔여 표현{' '}
          <KatexMath math="\bar{\rho}_{E,p}" inline />는 홀수 소수{' '}
          <KatexMath math="\ell_i" inline />
          에서 전혀 분기하지 않습니다(좋은 환원을 갖는 것과 구별할 수 없을 만큼 매끄럽게
          행동합니다).
        </Typography>
        <Typography>
          즉 우변의 모듈러 형식 f는 레벨이 <KatexMath math="2\ell_1\cdots\ell_k" inline />로 아주
          큰데, 좌변의 잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />는 홀수 소수{' '}
          <KatexMath math="\ell_1,\dots,\ell_k" inline />를 전혀 필요로 하지 않는 기묘한 불균형이
          벌어집니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          리베의 레벨 낮추기 정리 (Level Lowering Theorem)
        </Typography>
        <Typography>
          켄 리베는 잔여 표현에서 불필요해진 소인수 <KatexMath math="\ell" inline />을 모듈러 형식의
          레벨에서도 실제로 나누어 없앨 수 있음을 증명했습니다.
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
          <KatexMath math={EQ.ribetStep} />
        </Box>
        <Typography>
          쉽게 말해, 레벨 <KatexMath math="\ell M" inline />
          짜리 모듈러 형식 f가 만들어 내는 법 p 잔여 표현이 소수 <KatexMath math="\ell" inline />
          에서 아무런 분기 흔적을 남기지 않는다면(그리고{' '}
          <KatexMath math="\ell\not\equiv 1\pmod{p}" inline /> 조건 또는 레벨에 다른 소수가 함께
          있어 특이 경우를 피한다면), 처음부터 더 낮은 레벨 <KatexMath math="M" inline />을 갖는 또
          다른 가중치 2 모듈러 신형식 <KatexMath math="g\in S_2(\Gamma_0(M))" inline />을 찾아{' '}
          <KatexMath math="\bar{\rho}_{E,p}\cong\bar{\rho}_{g,p}" inline />가 되게 할 수 있다는
          정리입니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          홀수 소인수를 하나씩 벗겨내 레벨 2로 내려가기
        </Typography>
        <Typography>
          이제 프레이 곡선의 도수 <KatexMath math="N_E=2\ell_1\ell_2\cdots\ell_k" inline />에 리베의
          정리를 반복 적용합니다. 배리 메이저(Barry Mazur)의 정리에 의해{' '}
          <KatexMath math="p\ge 5" inline />
          일 때 프레이 곡선의 잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />는 항상{' '}
          <FermatLink to="ch-7-1">기약(irreducible)</FermatLink>입니다.
        </Typography>
        <KatexMath math={EQ.levelDescentChain} />

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="리베의 정리를 통한 레벨 낮추기 단계"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">단계</TableCell>
                <TableCell scope="col">모듈러 형식의 레벨 / 상태</TableCell>
                <TableCell scope="col">수학적 근거</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {levelLoweringSteps.map(({ step, level, reason }) => (
                <TableRow key={step}>
                  <TableCell component="th" scope="row">
                    {step}
                  </TableCell>
                  <TableCell>{level}</TableCell>
                  <TableCell>{reason}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>

        <Typography>
          모든 홀수 소수 <KatexMath math="\ell_1,\dots,\ell_k" inline />를 하나씩 전부 털어내고
          나면, 결국 레벨이 <strong>2</strong>인 가중치 2 모듈러 신형식 g가 존재해 프레이 곡선의
          잔여 표현과 같아야 한다는 결론에 도달합니다.
        </Typography>
        <KatexMath math={EQ.finalLevelTwo} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          역사적 전환점: 두 거대한 문제의 연결
        </Typography>
        <Typography>
          그런데 복소해석학에서 이미 잘 알려져 있듯이,{' '}
          <strong>가중치 2이고 레벨이 2인 모듈러 첨점 형식은 단 하나도 존재하지 않습니다</strong>(
          <KatexMath math="\dim S_2(\Gamma_0(2))=0" inline />
          ). 즉 프레이 곡선이 모듈러하다면 존재할 수 없는 레벨 2의 모듈러 형식이 존재해야 하므로
          모순이 터집니다!
        </Typography>
        <KatexMath math={EQ.ribetImplication} />
        <Box sx={{ px: 2, py: 1.5, borderRadius: 2, bgcolor: 'background.neutral' }}>
          <Typography>
            1986년 리베의 정리로 인해, 350년 동안 고립된 난제였던 페르마의 마지막 정리는{' '}
            <strong>“모든 준안정 타원곡선은 모듈러하다”</strong>라는 현대 수론의 중심 정리 하나만
            증명하면 자동으로 해결되는 문제로 탈바꿈했습니다. 이 소식을 들은 앤드루 와일스는 곧바로
            7년간의 비밀 연구에 들어갔습니다.
          </Typography>
        </Box>
      </Box>

      <FermatSubpageCards subpageIds={['ch-9-1']} />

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
          확인 문제 · 만약 레벨 2에서도 리베의 정리를 한 번 더 써서 소수 2까지 제거해 레벨 1로 갈 수
          있었을까요?
        </Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          소수 2는 제거할 필요도 없고 제거할 수도 없습니다. 첫째, 8장의 확인 문제에서 보았듯{' '}
          <KatexMath math="v_2(\Delta_E)=2p\cdot v_2(B)-8" inline />은 p의 배수가 아니어서 소수
          2에서는 잔여 표현의 분기가 사라지지 않습니다. 둘째, 굳이 레벨 1까지 내려가지 않아도 이미{' '}
          <strong>레벨 2</strong>에서 가중치 2 모듈러 첨점 형식의 공간{' '}
          <KatexMath math="S_2(\Gamma_0(2))" inline />이{' '}
          <FermatLink to="ch-12-1">0차원(종수 g = 0)</FermatLink>이기 때문에 레벨 2에 도달한 순간
          곧바로 모순이 완성됩니다.
        </Typography>
      </Box>

      <Typography>
        이제 남은 과제는 단 하나, 모든 준안정 타원곡선이 정말로 모듈러함을 증명하는 것입니다.{' '}
        <FermatLink to="ch-10">10장</FermatLink>에서는 와일스와 테일러가 잔여 표현의 모듈러성을 전체
        타원곡선의 모듈러성으로 끌어올린 모듈러성 올림과 테일러–와일스 방법을 살펴봅니다.
      </Typography>
    </Box>
  );
}
