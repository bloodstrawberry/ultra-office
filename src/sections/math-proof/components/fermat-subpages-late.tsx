import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';

import { KatexMath } from 'src/components/katex/katex-math';

import { FermatLink, FermatBackToChapter } from './fermat-navigation-context';

// ----------------------------------------------------------------------
// 9-1. 모듈러 형식의 레벨(Level)과 대칭성의 크기
// ----------------------------------------------------------------------

const EQ_9_1 = {
  gamma0Inclusion:
    '\\Gamma_0(2\\ell_1\\cdots\\ell_k) \\subsetneq \\cdots \\subsetneq \\Gamma_0(2\\ell_1) \\subsetneq \\Gamma_0(2) \\subsetneq \\mathrm{SL}_2(\\mathbb{Z})',
  spaceInclusion:
    'S_2\\bigl(\\Gamma_0(2)\\bigr) \\subsetneq S_2\\bigl(\\Gamma_0(2\\ell_1)\\bigr) \\subsetneq \\cdots \\subsetneq S_2\\bigl(\\Gamma_0(2\\ell_1\\cdots\\ell_k)\\bigr)',
};

export function FermatSubpageLevelAndSymmetry() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-9" relatedIds={['ch-6-1', 'ch-8-1', 'ch-12-1']} />

      <Typography>
        <FermatLink to="ch-9">9장(리베의 정리)</FermatLink>에서는 모듈러 형식의 레벨 N을{' '}
        <KatexMath math="N_E=2\ell_1\cdots\ell_k" inline />
        에서 <KatexMath math="N=2" inline />로 낮추어 모순을 이끌어냅니다.{' '}
        <strong>“레벨을 낮춘다”</strong>는 것이 왜 함수를 존재할 수 없는 막다른 골목으로 몰아넣는
        일인지 직관적으로 이해해 봅니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 레벨 N이 작을수록 만족해야 할 대칭 조건은 훨씬 많아진다!
        </Typography>
        <Typography>
          <FermatLink to="ch-6-1">6-1장</FermatLink>에서 합동 부분군{' '}
          <KatexMath math="\Gamma_0(N)" inline />은 왼쪽 아래 성분 c가 <strong>N의 배수</strong>인
          2×2 행렬들의 모임이었습니다.
        </Typography>
        <Typography>
          예를 들어 <KatexMath math="N=30" inline />일 때는 c가 30의 배수인 행렬들에 대해서만 대칭성{' '}
          <KatexMath math="f((a\tau+b)/(c\tau+d))=(c\tau+d)^2 f(\tau)" inline />를 만족하면 됩니다.
          하지만 레벨을 낮춰 <KatexMath math="N=2" inline />가 되면, c가 30의 배수일 뿐 아니라{' '}
          <strong>2의 배수인 모든 행렬</strong>에 대해서 전부 대칭성을 만족해야 합니다!
        </Typography>
        <KatexMath math={EQ_9_1.gamma0Inclusion} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 대칭 조건이 까다로워지면 살아남는 함수 공간은 좁아진다
        </Typography>
        <Typography>
          만족해야 하는 대칭 행렬의 개수가 늘어날수록, 그 까다로운 조건을 모두 통과하는 함수{' '}
          <KatexMath math="f(\tau)" inline />는 줄어듭니다. 따라서 레벨이 낮아질수록 모듈러 첨점
          형식들의 벡터공간 <KatexMath math="S_2(\Gamma_0(N))" inline />의 크기는 점점 작아집니다.
        </Typography>
        <KatexMath math={EQ_9_1.spaceInclusion} />
        <Typography>
          결국 리베의 정리를 통해 레벨을 <KatexMath math="N=2" inline />
          까지 끌어내리면, 너무나 많은 대칭성을 동시에 만족해야 하는 나머지{' '}
          <KatexMath math="f(\tau)=0" inline /> 이외에는 단 하나의 함수도 살아남지 못하는{' '}
          <strong>0차원 공간</strong>에 갇히게 되어 모순이 완성됩니다.
        </Typography>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 10-1. 환의 동형사상(R ≅ 𝕋)과 패칭(Patching)의 직관
// ----------------------------------------------------------------------

const EQ_10_1 = {
  surjectionVsIso:
    '\\varphi : R \\relbar\\joinrel\\twoheadrightarrow \\mathbb{T}\\quad (\\text{전사 함수})\\; + \\; |R|\\le |\\mathbb{T}| \\;\\Longrightarrow\\; R\\cong\\mathbb{T}\\quad (\\text{일대일 대응 · 동형})',
};

export function FermatSubpageRingIsomorphism() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-10" relatedIds={['ch-4-2', 'ch-7-1', 'ch-11']} />

      <Typography>
        <FermatLink to="ch-10">10장(모듈러성 올림과 테일러–와일스 방법)</FermatLink>의 핵심 목표는
        보편 변형환 R과 헤케 환 <KatexMath math="\mathbb{T}" inline /> 사이의 전사 함수{' '}
        <KatexMath math="\varphi : R \twoheadrightarrow \mathbb{T}" inline />가{' '}
        <strong>
          동형사상(
          <KatexMath math="R\cong\mathbb{T}" inline />)
        </strong>
        임을 보이는 것입니다. 고등학교 함수 단원의 <strong>전사함수·일대일대응</strong> 개념으로 이
        증명의 아이디어를 이해해 봅니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 그림자(법 p)에서 실체(p-진 표현)를 복원하는 문제
        </Typography>
        <Typography>
          법 p 잔여 표현 <KatexMath math="\bar{\rho}_{E,p}" inline />는 원래의 p-진 갈루아 표현을
          소수 p로 나눈 나머지만 남긴 <strong>그림자</strong>와 같습니다. 같은 그림자를 만드는 실체
          (p-진 올림)는 여러 개가 있을 수 있습니다.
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
            <Typography variant="subtitle2">변형환 R (가능한 모든 실체)</Typography>
            <Typography variant="body2">
              법 p 그림자 <KatexMath math="\bar{\rho}_{E,p}" inline />를 만들 수 있는{' '}
              <strong>모든 준안정 갈루아 표현</strong>들의 집합을 대수적 환으로 묶은 것입니다.
              타원곡선 E도 이 안에 들어 있습니다.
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
            <Typography variant="subtitle2">헤케 환 𝕋 (모듈러 형식에서 온 실체)</Typography>
            <Typography variant="body2">
              같은 그림자를 만드는 표현들 중 <strong>실제로 모듈러 형식에서 온 표현</strong>들만
              모아 묶은 부분집합에 해당합니다.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 전사 함수에서 크기를 비교해 일대일 대응(R ≅ 𝕋) 증명하기
        </Typography>
        <Typography>
          고등학교 집합과 함수에서 유한집합 A에서 유한집합 B로 가는 <strong>전사 함수</strong>(공역
          B를 빠짐없이 덮는 함수)가 있을 때, 정의역의 크기와 공역의 크기가 같으면(또는{' '}
          <KatexMath math="|A|\le |B|" inline />
          이면) 그 함수는 반드시 <strong>일대일 대응</strong>이 됩니다.
        </Typography>
        <KatexMath math={EQ_10_1.surjectionVsIso} />
        <Typography>
          와일스의 수치 판정법과 테일러–와일스 패칭 방법은 바로 이 원리를 가환환에 적용한 것입니다.
          보조 소수들을 덧붙여 만든 극한 공간에서 변형환 R의 크기(셀머 군으로 측정)가 헤케 환{' '}
          <KatexMath math="\mathbb{T}" inline />의 크기(합동 모듈로 측정)보다 클 수 없음을 증명하여,
          두 환이 한 치의 오차도 없이 완전히 같은 환(
          <KatexMath math="R\cong\mathbb{T}" inline />
          )임을 결론짓습니다.
        </Typography>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 11-1. 4차·5차 방정식의 근의 공식과 가해군(S₄ vs A₅)
// ----------------------------------------------------------------------

const EQ_11_1 = {
  s4Chain:
    'S_4 \\supset A_4 \\supset V_4 \\supset C_2 \\supset \\{e\\}\\quad (\\text{이웃한 단계가 모두 소수 크기 }2, 3, 2, 2\\text{인 아벨군 · 가해군!})',
  a5Simple:
    'A_5\\text{ (원소 60개)}\\quad\\longrightarrow\\quad \\text{더 작은 정규부분군으로 쪼개지지 않는 비가해 단순군}',
};

const equationGroupRows = [
  {
    degree: '2차·3차·4차 방정식',
    group: '대칭군 S₂, S₃, S₄',
    solvable: '가해군 (Solvable · 소수 크기 단계로 분해 가능)',
    radicalFormula: '근의 공식 존재',
    fermatRole: 'p = 3에서 PGL₂(𝔽₃) ≅ S₄이므로 랭글랜즈–터널 정리 성립!',
  },
  {
    degree: '5차 이상 일반 방정식',
    group: 'S₅ 및 교대군 A₅ (크기 60)',
    solvable: '비가해군 (A₅가 더 이상 안 쪼개지는 단순군)',
    radicalFormula: '근의 공식 존재하지 않음 (아벨–갈루아 정리)',
    fermatRole: 'p = 5에서 PSL₂(𝔽₅) ≅ A₅이므로 랭글랜즈–터널 직접 적용 불가 (3–5 전환 필요)',
  },
];

export function FermatSubpageSolvableGroups() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-11" relatedIds={['ch-7-1', 'ch-10-1']} />

      <Typography>
        “2차, 3차, 4차 방정식은 근의 공식이 있는데, 왜 5차 방정식은 근의 공식이 없을까?”라는 유명한
        수학사 이야기를 들어본 적이 있을 것입니다. 놀랍게도 이 사실이{' '}
        <FermatLink to="ch-11">11장(와일스의 정리)</FermatLink>에서{' '}
        <strong>
          왜 p = 3에서는 랭글랜즈–터널 정리가 작동하고 p = 5에서는 3–5 전환이 필요한지
        </strong>
        를 결정하는 똑같은 이유입니다!
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 가해군(Solvable Group)이란 무엇인가?
        </Typography>
        <Typography>
          방정식을 거듭제곱근(
          <KatexMath math="\sqrt{\phantom{x}}, \sqrt[3]{\phantom{x}}" inline />
          )만 써서 푼다는 것은, 방정식 근들의 대칭군(갈루아 군)을 한 단계씩 더 작은 부분군으로
          쪼개어 내려갈 수 있다는 뜻입니다. 이처럼 아벨군(교환법칙이 성립하는 군) 단계들로 차근차근
          끝까지 분해되는 군을 <strong>가해군(Solvable Group · 풀 수 있는 군)</strong>이라고
          부릅니다.
        </Typography>
        <Typography>
          4개의 원소를 배열하는 대칭군 <KatexMath math="S_4" inline />
          (크기 <KatexMath math="4! = 24" inline />
          )는 다음과 같이 크기 24 → 12 → 4 → 2 → 1인 부분군 사슬로 예쁘게 분해되므로{' '}
          <strong>가해군</strong>입니다.
        </Typography>
        <KatexMath math={EQ_11_1.s4Chain} />
        <Typography>
          반면 5개의 원소 중 짝수 번 자리 바꿈한 것들의 모임인{' '}
          <strong>
            5차 교대군 <KatexMath math="A_5" inline />
          </strong>
          (크기 <KatexMath math="5!/2 = 60" inline />
          )는 마치 소수처럼 더 작은 정규부분군으로 전혀 쪼개지지 않는{' '}
          <strong>단순군(Simple Group)</strong>이어서 가해군이 아닙니다.
        </Typography>
        <KatexMath math={EQ_11_1.a5Simple} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 방정식의 근의 공식과 와일스의 p = 3 vs p = 5
        </Typography>
        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="4차 대칭군 S₄와 5차 교대군 A₅ 비교"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">구분</TableCell>
                <TableCell scope="col">대칭군</TableCell>
                <TableCell scope="col">가해군 여부</TableCell>
                <TableCell scope="col">방정식 해법</TableCell>
                <TableCell scope="col">와일스 증명에서의 역할</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {equationGroupRows.map(({ degree, group, solvable, radicalFormula, fermatRole }) => (
                <TableRow key={degree}>
                  <TableCell component="th" scope="row">
                    {degree}
                  </TableCell>
                  <TableCell>{group}</TableCell>
                  <TableCell>{solvable}</TableCell>
                  <TableCell>{radicalFormula}</TableCell>
                  <TableCell>{fermatRole}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 12-1. 리만 곡면의 종수(구멍 개수)와 모듈러 곡선 X₀(2)
// ----------------------------------------------------------------------

const EQ_12_1 = {
  dimensionGenusFormula:
    '\\dim_{\\mathbb{C}} S_2\\bigl(\\Gamma_0(N)\\bigr) = g\\bigl(X_0(N)\\bigr)',
  level2Zero:
    'g\\bigl(X_0(2)\\bigr) = 0 \\implies \\dim_{\\mathbb{C}} S_2\\bigl(\\Gamma_0(2)\\bigr) = 0 \\implies S_2\\bigl(\\Gamma_0(2)\\bigr) = \\{0\\}',
};

const genusByLevelRows = [
  {
    level: 'N = 1, 2, 3, 4, 5, 6, 7, 8, 9, 10',
    genus: 'g = 0 (구면 · 구멍 0개)',
    dim: '0차원 (신형식 없음)',
  },
  {
    level: 'N = 11, 14, 15, 17, 19, 20, 21',
    genus: 'g = 1 (원환면 · 도넛 구멍 1개)',
    dim: '1차원 (신형식 존재)',
  },
  { level: 'N = 22, 23, 26, 28, 29', genus: 'g = 2 (구멍 2개짜리 곡면)', dim: '2차원' },
];

export function FermatSubpageGenusAndModularCurve() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-12" relatedIds={['ch-6-1', 'ch-9-1']} />

      <Typography>
        <FermatLink to="ch-12">12장(최종 증명)</FermatLink>의 대단원은{' '}
        <strong>
          “모듈러 곡선 <KatexMath math="X_0(2)" inline />의 종수(genus)가 0이므로{' '}
          <KatexMath math="\dim S_2(\Gamma_0(2))=0" inline />
          이다”
        </strong>
        라는 한 줄로 마무리됩니다. 기하학에서 말하는 <strong>종수(구멍의 개수)</strong>가 무엇이고
        왜 모듈러 형식의 개수와 일치하는지 직관적으로 살펴봅니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 곡면의 종수(Genus, g): 도넛 구멍이 몇 개인가?
        </Typography>
        <Typography>
          위상수학에서 닫힌 곡면(리만 곡면)을 분류하는 가장 기본적인 숫자는 손잡이 또는{' '}
          <strong>구멍의 개수</strong>인 <strong>종수(genus, g)</strong>입니다.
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
            <Typography variant="subtitle2">종수 g = 0 (구면 · 축구공 모양)</Typography>
            <Typography variant="body2">
              구멍이 하나도 없는 매끈한 공 표면입니다. 구면 위에 그은 모든 닫힌 고리는 한 점으로
              오므려 없앨 수 있어, 구면 전체에서 어디서나 매끄럽고 0이 아닌 미분형식(벡터장/흐름)을
              만들 수 없습니다.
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
            <Typography variant="subtitle2">종수 g = 1 (원환면 · 도넛 모양)</Typography>
            <Typography variant="body2">
              가운데 구멍이 1개 뚫린 도넛 표면입니다. 구멍을 따라 한 바퀴 도는 방향으로는 어디서도
              멈추거나 뾰족해지지 않는 일정한 미분형식이 정확히 1가지(1차원) 존재합니다.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 모듈러 곡선 X₀(N)의 종수와 모듈러 형식의 차원
        </Typography>
        <Typography>
          복소상반평면 <KatexMath math="\mathcal{H}" inline />
          에서 합동 부분군 <KatexMath math="\Gamma_0(N)" inline />의 대칭 행렬로 옮겨지는 점들을
          모두 같은 점으로 이어 붙이면 닫힌 곡면인{' '}
          <strong>
            모듈러 곡선 <KatexMath math="X_0(N)" inline />
          </strong>
          이 만들어집니다. 가중치 2인 모듈러 첨점 형식 <KatexMath math="f(\tau)" inline />는 이 곡면
          위의 독립적인 미분형식과 정확히 1:1로 대응하므로 다음 공식이 성립합니다.
        </Typography>
        <KatexMath math={EQ_12_1.dimensionGenusFormula} />

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="레벨 N에 따른 모듈러 곡선 X₀(N)의 종수와 차원"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">모듈러 형식의 레벨 N</TableCell>
                <TableCell scope="col">모듈러 곡선 X₀(N)의 종수 g</TableCell>
                <TableCell scope="col">첨점 형식 공간 S₂(Γ₀(N))의 차원</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {genusByLevelRows.map(({ level, genus, dim }) => (
                <TableRow key={level}>
                  <TableCell component="th" scope="row">
                    {level}
                  </TableCell>
                  <TableCell>{genus}</TableCell>
                  <TableCell>{dim}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>

        <KatexMath math={EQ_12_1.level2Zero} />
        <Typography>
          표에서 보듯 유리수 타원곡선이 존재할 수 있는 가장 작은 레벨(도수)은 종수가 처음으로 1이
          되는 <strong>N = 11</strong>입니다. 프레이 곡선은 리베의 정리에 의해 구멍이 하나도 없는{' '}
          <strong>N = 2 (구면, g = 0)</strong>로 강제 추락했기 때문에 존재 자체가 불가능해지며,
          350년 난제였던 페르마의 마지막 정리가 증명됩니다!
        </Typography>
      </Box>
    </Box>
  );
}
