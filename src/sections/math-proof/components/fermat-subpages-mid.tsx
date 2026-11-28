import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { KatexMath } from 'src/components/katex/katex-math';

import { FermatLink, FermatBackToChapter } from './fermat-navigation-context';

// ----------------------------------------------------------------------
// 5-1. 유일 소인수분해의 실패와 쿠머의 이상수
// ----------------------------------------------------------------------

const EQ_5_1 = {
  twoFactorizationsOf6: '6 = 2\\times 3 = (1+\\sqrt{-5})(1-\\sqrt{-5})',
  normInSqrtMinus5: 'N(a+b\\sqrt{-5})=(a+b\\sqrt{-5})(a-b\\sqrt{-5})=a^2+5b^2',
  normsOfFactors: 'N(2)=4,\\quad N(3)=9,\\quad N(1\\pm\\sqrt{-5})=1^2+5\\cdot 1^2=6',
  noNorm2Or3:
    'a^2+5b^2=2\\text{ 또는 }a^2+5b^2=3\\text{ 을 만족하는 정수 }a,b\\text{는 존재하지 않음}',
};

export function FermatSubpageUniqueFactorizationFailure() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-5" relatedIds={['ch-2-1', 'ch-4-2', 'ch-5-2']} />

      <Typography>
        보통 자연수에서는 6을 소인수분해하면 <KatexMath math="2\times 3" inline /> 한 가지뿐입니다.
        그래서 19세기 수학자들도 복소수를 덧붙인 원분 정수환{' '}
        <KatexMath math="\mathbb{Z}[\zeta_p]" inline />
        에서 소인수분해가 당연히 한 가지뿐일 것이라고 생각했습니다. 왜 어떤 수 체계에서는{' '}
        <strong>유일 소인수분해가 깨지는지</strong> 고등학교 복소수 계산만으로 직접 확인해 봅시다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 가장 유명한 반례: ℤ[√−5]에서 6을 두 가지로 쪼개기
        </Typography>
        <Typography>
          정수 a, b에 허수 <KatexMath math="\sqrt{-5}=\sqrt{5}i" inline />를 붙여 만든 수{' '}
          <KatexMath math="a+b\sqrt{-5}" inline />
          들의 집합을 생각해 봅시다. 이 집합 안에서 숫자 6은 합차 공식에 의해 전혀 다른 두 가지
          방법으로 분해됩니다!
        </Typography>
        <KatexMath math={EQ_5_1.twoFactorizationsOf6} />
        <Typography>
          혹시 <KatexMath math="2, 3, 1+\sqrt{-5}, 1-\sqrt{-5}" inline />가 아직 덜 쪼개진
          합성수여서 더 쪼개면 같아지는 것은 아닐까요? 이를 확인하기 위해{' '}
          <FermatLink to="ch-4-2">노름(절댓값의 제곱)</FermatLink>을 계산해 봅니다.
        </Typography>
        <KatexMath math={EQ_5_1.normInSqrtMinus5} />
        <KatexMath math={EQ_5_1.normsOfFactors} />
        <Typography>
          만약 <KatexMath math="1+\sqrt{-5}=\alpha\beta" inline />로 더 쪼개진다면, 양변의 노름을
          비교했을 때 <KatexMath math="N(\alpha)N(\beta)=6" inline />이 되어 노름이 2이거나 3인
          원소가 있어야 합니다. 하지만 제곱수 두 개로 만든 <KatexMath math="a^2+5b^2" inline />은
          절대 2나 3이 될 수 없습니다.
        </Typography>
        <KatexMath math={EQ_5_1.noNorm2Or3} />
        <Typography>
          따라서 <KatexMath math="2, 3, 1+\sqrt{-5}, 1-\sqrt{-5}" inline />는 모두 이 수 체계 안에서
          더 이상 쪼갤 수 없는 기약원소인데도, 6이 두 가지 다른 방법으로 분해됩니다. 그 결과{' '}
          <FermatLink to="ch-3">3장</FermatLink>이나 <FermatLink to="ch-4">4장</FermatLink>에서 썼던
          “서로소인 두 수의 곱이 거듭제곱수이면 각 인수도 거듭제곱수이다”라는 논리가 무너집니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 쿠머의 이상수(아이디얼)와 비정규 소수의 장벽
        </Typography>
        <Typography>
          에른스트 쿠머는 원분 정수환 <KatexMath math="\mathbb{Z}[\zeta_p]" inline />
          에서도 <KatexMath math="p=23" inline />
          부터 똑같은 현상이 발생함을 발견했습니다. 쿠머는 이를 해결하기 위해 눈에 보이는 수들을 한
          단계 더 쪼개는 가상의 수인 <strong>이상수(Ideal Numbers · 오늘날의 아이디얼)</strong>를
          도입하여, 유일 소인수분해가 실패하는 정도를 측정하는 <strong>유수(Class Number)</strong>를
          정의했습니다.
        </Typography>
        <Typography>
          쿠머는 유수가 p로 나누어떨어지지 않는 소수(정규 소수)들에 대해서는 페르마의 마지막 정리를
          증명하는 데 성공했지만, 37, 59, 67처럼 유수가 p의 배수가 되는 <strong>비정규 소수</strong>
          는 무한히 많이 존재하여 대수적 인수분해만으로는 모든 소수 p를 한꺼번에 정복할 수
          없었습니다.
        </Typography>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 5-2. 타원곡선 위 점들의 덧셈과 군(Group) 기초
// ----------------------------------------------------------------------

const EQ_5_2 = {
  groupAxioms:
    '\\text{(1) 결합법칙 }(P+Q)+R=P+(Q+R),\\quad \\text{(2) 항등원 }P+\\mathcal{O}=P,\\quad \\text{(3) 역원 }P+(-P)=\\mathcal{O}',
  chordSlope:
    '\\text{두 점 }P(x_1,y_1),\\;Q(x_2,y_2)\\text{를 지나는 직선 }y=mx+k\\text{ 와 }y^2=x^3+ax+b\\text{ 의 연립:}',
  cubicVieta: 'x^3-(mx+k)^2+ax+b=0 \\implies x_1+x_2+x_3 = m^2',
};

export function FermatSubpageEllipticCurveGroup() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-5" relatedIds={['ch-5-1', 'ch-7-2']} />

      <Typography>
        <FermatLink to="ch-5">5장</FermatLink>과 <FermatLink to="ch-7">7장</FermatLink>에서는
        “타원곡선 위의 점들을 더한다”, “무한원점 <KatexMath math="\mathcal{O}" inline />가 항등원인
        아벨군을 이룬다”라는 표현이 등장합니다. 평면 위의 점 두 개를 어떻게 더한다는 것인지 고등학교
        해석기하학(직선과 삼차함수의 교점)으로 살펴봅니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 삼차곡선과 직선은 왜 세 점에서 만날까?
        </Typography>
        <Typography>
          타원곡선 방정식 <KatexMath math="y^2=x^3+ax+b" inline />는 y에 대한 이차식이므로{' '}
          <strong>x축에 대해 위아래로 대칭</strong>인 매끄러운 곡선입니다. 곡선 위의 두 유리수 점{' '}
          <KatexMath math="P(x_1, y_1)" inline />와 <KatexMath math="Q(x_2, y_2)" inline />를 이어
          직선 <KatexMath math="y=mx+k" inline />를 그어 봅시다(만약 <KatexMath math="P=Q" inline />
          이면 점 P에서의 <strong>접선</strong>을 긋습니다).
        </Typography>
        <KatexMath math={EQ_5_2.chordSlope} />
        <KatexMath math={EQ_5_2.cubicVieta} />
        <Typography>
          고등학교에서 배우는 삼차방정식의 <strong>근과 계수의 관계</strong>에 의해, 세 교점의
          x좌표의 합은 항상 <KatexMath math="x_1+x_2+x_3=m^2" inline />
          입니다! <KatexMath math="x_1, x_2" inline />와 기울기 m이 모두 유리수이므로, 세 번째 교점
          R의 x좌표인 <KatexMath math="x_3 = m^2-x_1-x_2" inline /> 역시{' '}
          <strong>반드시 유리수</strong>가 됩니다.
        </Typography>
        <Typography>
          이렇게 찾은 세 번째 교점 R을 x축에 대해 대칭이동시킨 점(y좌표의 부호만 바꾼 점)을{' '}
          <strong>P + Q</strong>라고 정의합니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 무한원점 O와 아벨군(Abelian Group)
        </Typography>
        <Typography>
          점 <KatexMath math="P(x, y)" inline />와 그 x축 대칭점인{' '}
          <KatexMath math="-P(x, -y)" inline />를 이으면 <strong>수직선</strong>이 됩니다. 수직선은
          곡선과 세 번째 점에서 만나지 않고 위아래 무한히 먼 곳에서 만난다고 생각하여, 이 가상의
          점을{' '}
          <strong>
            무한원점(Point at Infinity) <KatexMath math="\mathcal{O}" inline />
          </strong>
          라고 부릅니다.
        </Typography>
        <KatexMath math={EQ_5_2.groupAxioms} />
        <Typography>
          이 무한원점 <KatexMath math="\mathcal{O}" inline />가 바로 덧셈의{' '}
          <strong>0(항등원)</strong> 역할을 하며, 교환법칙 <KatexMath math="P+Q=Q+P" inline />
          까지 성립하는 대수 구조를 <strong>아벨군(가환군)</strong>이라고 부릅니다. 곡선에
          뾰족점(삼중근)이나 마디점(이중근)이 생기면 그 특이점에서는 접선을 유일하게 그을 수 없어 이
          점 덧셈 구조가 일부 깨지게 됩니다.
        </Typography>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 6-1. 복소상반평면, 2×2 행렬 변환과 푸리에 급수
// ----------------------------------------------------------------------

const EQ_6_1 = {
  sl2zDef:
    '\\mathrm{SL}_2(\\mathbb{Z})=\\left\\{\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\;\\middle|\\; a,b,c,d\\in\\mathbb{Z},\\;ad-bc=1\\right\\}',
  mobiusAction:
    '\\tau \\longmapsto \\frac{a\\tau+b}{c\\tau+d},\\quad \\operatorname{Im}\\!\\left(\\frac{a\\tau+b}{c\\tau+d}\\right)=\\frac{(ad-bc)\\operatorname{Im}(\\tau)}{|c\\tau+d|^2}=\\frac{\\operatorname{Im}(\\tau)}{|c\\tau+d|^2}>0',
  translationAndQ:
    '\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\cdot\\tau = \\frac{1\\cdot\\tau+1}{0\\cdot\\tau+1}=\\tau+1 \\implies f(\\tau+1)=f(\\tau)',
  eulerQ: 'q = e^{2\\pi i\\tau}=e^{2\\pi i(x+iy)}=e^{-2\\pi y}(\\cos 2\\pi x + i\\sin 2\\pi x)',
};

export function FermatSubpageMatricesAndFourier() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-6" relatedIds={['ch-6-2', 'ch-9-1', 'ch-12-1']} />

      <Typography>
        <FermatLink to="ch-6">6장(모듈러 형식)</FermatLink>에 등장하는 기호{' '}
        <KatexMath
          math="\mathcal{H}, \mathrm{SL}_2(\mathbb{Z}), \Gamma_0(N), q=e^{2\pi i\tau}"
          inline
        />
        는 대학교 1학년 미적분학과 기초 선형대수학의 개념들로 이루어져 있습니다. 각 기호가 뜻하는
        바를 하나씩 풀어 봅니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 행렬식이 1인 2×2 정수 행렬과 상반평면 변환
        </Typography>
        <Typography>
          2×2 행렬{' '}
          <KatexMath math="\bigl(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\bigr)" inline />
          에서 <KatexMath math="ad-bc" inline />를 <strong>행렬식(determinant)</strong>이라고
          합니다. 성분이 모두 정수이고 행렬식이 정확히 1인 행렬들의 모임을{' '}
          <KatexMath math="\mathrm{SL}_2(\mathbb{Z})" inline />
          라고 쓰며, 역행렬도 다시 정수 행렬이 됩니다.
        </Typography>
        <KatexMath math={EQ_6_1.sl2zDef} />
        <Typography>
          이 행렬을 복소수 <KatexMath math="\tau=x+iy" inline /> (허수부{' '}
          <KatexMath math="y>0" inline />
          )에 분수 함수 <KatexMath math="(a\tau+b)/(c\tau+d)" inline />로 작용시키면, 분모의
          유리화를 거쳐 계산한 새로운 복소수의 허수부도 항상 양수로 유지됩니다. 즉 상반평면{' '}
          <KatexMath math="\mathcal{H}" inline /> 안의 점을 다시 상반평면 안으로 옮기는 대칭
          변환입니다.
        </Typography>
        <KatexMath math={EQ_6_1.mobiusAction} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 왜 주기함수 <KatexMath math="f(\tau+1)=f(\tau)" inline />를{' '}
          <KatexMath math="q=e^{2\pi i\tau}" inline />의 거듭제곱 급수로 쓸까?
        </Typography>
        <Typography>
          행렬 <KatexMath math="\bigl(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\bigr)" inline />
          은 왼쪽 아래 성분이 <KatexMath math="c=0" inline />
          이므로 모든 레벨 N의 부분군 <KatexMath math="\Gamma_0(N)" inline />에 들어 있습니다. 이
          행렬이 하는 일은 <KatexMath math="\tau" inline />를 오른쪽으로 1만큼 평행이동시키는
          것입니다.
        </Typography>
        <KatexMath math={EQ_6_1.translationAndQ} />
        <Typography>
          오일러 공식 <KatexMath math="e^{i\theta}=\cos\theta+i\sin\theta" inline />에 의해 복소수
          지수함수 <KatexMath math="q=e^{2\pi i\tau}" inline />는 <KatexMath math="\tau" inline />가{' '}
          <KatexMath math="\tau+1" inline />로 바뀔 때 정확히 한 바퀴(
          <KatexMath math="2\pi" inline />
          )를 돌아 원래 값과 같아집니다.
        </Typography>
        <KatexMath math={EQ_6_1.eulerQ} />
        <Typography>
          따라서 주기가 1인 함수 <KatexMath math="f(\tau)" inline />는 새로운 변수 q에 대한 테일러
          멱급수 <KatexMath math="\sum_{n=1}^{\infty} c_n q^n" inline />
          으로 자연스럽게 전개할 수 있으며, 이를 모듈러 형식의 <strong>푸리에 급수(q-전개)</strong>
          라고 부릅니다.
        </Typography>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 6-2. 유한체 𝔽_ℓ 위의 방정식과 하세 부등식
// ----------------------------------------------------------------------

const EQ_6_2 = {
  finiteFieldDef:
    '\\mathbb{F}_\\ell = \\{0, 1, 2, \\dots, \\ell-1\\}\\quad (\\text{법 }\\ell\\text{에 대한 덧셈·뺄셈·곱셈·나눗셈})',
  hasseBound:
    '\\bigl|a_\\ell(E)\\bigr| = \\bigl|(\\ell+1)-\\#E(\\mathbb{F}_\\ell)\\bigr| \\le 2\\sqrt{\\ell}',
};

export function FermatSubpageFiniteFields() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-6" relatedIds={['ch-4-1', 'ch-6-1', 'ch-7-2']} />

      <Typography>
        실수나 유리수처럼 덧셈, 뺄셈, 곱셈, 그리고 0이 아닌 수로 나누는 나눗셈까지 사칙연산이 모두
        자유롭게 가능한 수 체계를 대수학에서 <strong>체(Field)</strong>라고 부릅니다. 원소가
        유한개뿐인 체도 존재할까요? 소수 <KatexMath math="\ell" inline />로 나눈 나머지들의 집합이
        바로 그 주인공인{' '}
        <strong>
          유한체 <KatexMath math="\mathbb{F}_\ell" inline />
        </strong>
        입니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 소수 ℓ로 나눈 나머지 세계에서는 나눗셈도 가능하다
        </Typography>
        <Typography>
          원소가 <KatexMath math="\ell" inline />
          개뿐인 집합 <KatexMath math="\mathbb{F}_\ell=\{0,1,\dots,\ell-1\}" inline />
          에서 두 수를 더하거나 곱한 뒤 <KatexMath math="\ell" inline />로 나눈 나머지를 취합니다.{' '}
          <KatexMath math="\ell" inline />이 <strong>소수</strong>이면 0이 아닌 모든 원소 a는{' '}
          <KatexMath math="\ell" inline />과 서로소이므로, 곱해서 나머지가 1이 되는 역수(
          <KatexMath math="ab\equiv 1\pmod{\ell}" inline />
          )가 항상 유일하게 존재합니다.
        </Typography>
        <KatexMath math={EQ_6_2.finiteFieldDef} />
        <Typography>
          예를 들어 <KatexMath math="\mathbb{F}_5=\{0,1,2,3,4\}" inline />
          에서 <KatexMath math="2\times 3=6\equiv 1\pmod{5}" inline />
          이므로 2의 역수는 3이고, 4의 역수는 4 자신(
          <KatexMath math="4\times 4=16\equiv 1" inline />
          )입니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 왜 타원곡선 점의 개수는 평균적으로 ℓ + 1개일까?
        </Typography>
        <Typography>
          <KatexMath math="\mathbb{F}_\ell" inline /> 위에서 타원곡선{' '}
          <KatexMath math="y^2=x^3+Ax+B" inline />의 해를 셀 때, x에 넣을 수 있는 값은{' '}
          <KatexMath math="0, 1, \dots, \ell-1" inline />의 <KatexMath math="\ell" inline />
          가지입니다. 각 x에 대해 우변의 값이:
        </Typography>
        <Box
          sx={{
            p: 2,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            bgcolor: 'background.neutral',
            display: 'flex',
            flexDirection: 'column',
            gap: 0.75,
          }}
        >
          <Typography variant="body2">
            • 0이 아닌 제곱수이면 <KatexMath math="\pm y" inline /> <strong>2개</strong>의 점이
            생깁니다 (절반의 확률).
          </Typography>
          <Typography variant="body2">
            • 제곱수가 아니면 해가 없어 <strong>0개</strong>의 점이 생깁니다 (절반의 확률).
          </Typography>
          <Typography variant="body2">
            • 0이면 <KatexMath math="y=0" inline /> <strong>1개</strong>의 점이 생깁니다.
          </Typography>
        </Box>
        <Typography>
          2개와 0개가 평균적으로 반반씩 나오므로 유한한 점은 약 <KatexMath math="\ell" inline />
          개가 나오고, 여기에 <FermatLink to="ch-5-2">무한원점</FermatLink>{' '}
          <KatexMath math="\mathcal{O}" inline /> 1개를 더한 <KatexMath math="\ell+1" inline />
          개가 기댓값이 됩니다. 실제 점의 개수와 기댓값의 차이인{' '}
          <KatexMath math="a_\ell(E)=(\ell+1)-\#E(\mathbb{F}_\ell)" inline />는 헬무트 하세(Hasse)가
          증명한 아래 부등식 범위를 절대 벗어나지 않습니다.
        </Typography>
        <KatexMath math={EQ_6_2.hasseBound} />
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 7-1. 갈루아 군, 행렬 표현, 대각합과 기약성
// ----------------------------------------------------------------------

const EQ_7_1 = {
  conjugateMap:
    '\\sigma(a+b\\sqrt{2}) = a-b\\sqrt{2}\\quad (\\text{유리수는 그대로 두고 }\\sqrt{2}\\text{와 }-\\sqrt{2}\\text{의 자리를 바꾸는 대칭})',
  traceAndDet:
    'M=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\implies \\operatorname{Tr}(M)=a+d,\\quad \\det(M)=ad-bc',
  reducibleVsIrreducible:
    '\\text{가약(Reducible): }\\rho(\\sigma)=\\begin{pmatrix}*&*\\\\0&*\\end{pmatrix}\\text{ 꼴로 모든 행렬을 동시에 상삼각화 가능}',
};

export function FermatSubpageGaloisAndMatrices() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-7" relatedIds={['ch-7-2', 'ch-9', 'ch-11-1']} />

      <Typography>
        <FermatLink to="ch-7">7장(갈루아 표현)</FermatLink>부터{' '}
        <FermatLink to="ch-11">11장(와일스의 정리)</FermatLink>까지 계속 등장하는{' '}
        <strong>갈루아 군</strong>, <strong>행렬의 대각합(Trace)</strong>, 그리고{' '}
        <strong>기약(irreducible) / 가약(reducible)</strong>의 뜻을 고등학교 방정식과 행렬 기초로
        명쾌하게 이해해 봅니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 갈루아 군(Galois Group): 방정식의 근들을 뒤섞는 대칭 변환
        </Typography>
        <Typography>
          유리수 계수 이차방정식 <KatexMath math="x^2-2=0" inline />의 두 근{' '}
          <KatexMath math="\sqrt{2}" inline />와 <KatexMath math="-\sqrt{2}" inline />는 유리수만
          가지고는 서로 구별할 수 없는 쌍둥이(켤레근)입니다. 유리수는 가만히 두고 두 근의 자리만
          바꾸는 변환 <KatexMath math="\sigma" inline />를 생각해 봅시다.
        </Typography>
        <KatexMath math={EQ_7_1.conjugateMap} />
        <Typography>
          이 변환 <KatexMath math="\sigma" inline />는 덧셈과 곱셈을 그대로 보존합니다. 이처럼
          유리수 계수 다항방정식들의 모든 대수적 근(
          <KatexMath math="\overline{\mathbb{Q}}" inline />
          )을 사칙연산을 보존하면서 서로 자리 바꿈하는 모든 대칭 변환들의 모임을{' '}
          <strong>
            절대 갈루아 군 <KatexMath math="G_{\mathbb{Q}}" inline />
          </strong>
          라고 부릅니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 2×2 행렬 표현과 대각합(Trace) · 행렬식(Determinant)
        </Typography>
        <Typography>
          추상적인 갈루아 대칭 <KatexMath math="\sigma" inline />를 눈으로 보고 계산하기 가장 좋은
          방법은 2차원 벡터공간에 작용시켜 <strong>2×2 가역행렬</strong>로 바꾸는 것입니다. 이를{' '}
          <strong>2차원 갈루아 표현</strong>이라고 합니다.
        </Typography>
        <KatexMath math={EQ_7_1.traceAndDet} />
        <Typography>
          선형대수학에서 기저(좌표축)를 바꾸더라도 행렬의 왼쪽 위와 오른쪽 아래를 더한{' '}
          <strong>
            대각합 <KatexMath math="\operatorname{Tr}(M)=a+d" inline />
          </strong>
          와{' '}
          <strong>
            행렬식 <KatexMath math="\det(M)=ad-bc" inline />
          </strong>
          는 절대 변하지 않는 고유한 불변량입니다. 바로 이 대각합 자리에 타원곡선의{' '}
          <KatexMath math="a_\ell(E)" inline />와 모듈러 형식의{' '}
          <KatexMath math="c_\ell(f)" inline />가 들어앉아 두 세계를 비교해 줍니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          3. 기약(Irreducible) 표현 vs 가약(Reducible) 표현
        </Typography>
        <Typography>
          2차원 평면에서 어떤 직선(1차원 부분공간) 하나가 모든 갈루아 행렬에 의해 다른 방향으로
          섞이지 않고 항상 자기 자신 위로만 옮겨진다면, 그 직선을 첫 번째 기저벡터로 잡았을 때 모든
          행렬의 왼쪽 아래 성분이 0인 상삼각행렬이 됩니다. 이처럼 1차원 조각으로 쪼개지는 표현을{' '}
          <strong>가약(reducible)</strong>이라고 하고, 어떤 직선도 고정되지 않고 2차원 전체가 하나로
          단단히 얽혀 있는 표현을 <strong>기약(irreducible)</strong>이라고 합니다.
        </Typography>
        <KatexMath math={EQ_7_1.reducibleVsIrreducible} />
        <Typography>
          <FermatLink to="ch-9">9장 리베의 정리</FermatLink>와{' '}
          <FermatLink to="ch-10">10장 모듈러성 올림 정리</FermatLink>는 표현이 1차원으로 쪼개지지
          않는 <strong>기약 표현</strong>일 때만 작동합니다.
        </Typography>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 7-2. 비틀림점 E[p], p-진 정수 ℤ_p와 프로베니우스
// ----------------------------------------------------------------------

const EQ_7_2 = {
  pAdicExample:
    'x\\bmod 3 = 1,\\quad x\\bmod 9 = 4,\\quad x\\bmod 27 = 13,\\quad x\\bmod 81 = 40,\\;\\dots \\implies x\\in\\mathbb{Z}_3',
  frobeniusPower:
    '(x+y)^\\ell = x^\\ell + \\binom{\\ell}{1}x^{\\ell-1}y + \\cdots + y^\\ell \\equiv x^\\ell + y^\\ell\\pmod{\\ell}',
};

export function FermatSubpageTorsionAndPAdic() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-7" relatedIds={['ch-5-2', 'ch-6-2', 'ch-7-1']} />

      <Typography>
        <FermatLink to="ch-7">7장</FermatLink>에서 타원곡선의 갈루아 표현을 만들 때 등장하는 세 가지
        핵심 재료인{' '}
        <strong>
          p-비틀림점 <KatexMath math="E[p]" inline />
        </strong>
        ,{' '}
        <strong>
          p-진 정수 <KatexMath math="\mathbb{Z}_p" inline />
        </strong>
        , 그리고{' '}
        <strong>
          프로베니우스 원소 <KatexMath math="\mathrm{Frob}_\ell" inline />
        </strong>
        을 직관적으로 살펴봅니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 왜 p-비틀림점 E[p]는 p²개의 점을 가질까?
        </Typography>
        <Typography>
          복소수 범위에서 타원곡선의 점들을 모두 모으면 기하학적으로 도넛 표면(2차원 원환면) 모양이
          됩니다. 도넛의 가로 방향 원을 p등분하고 세로 방향 원을 p등분하면 격자점이 총{' '}
          <KatexMath math="p\times p=p^2" inline />개 생깁니다. 이 <KatexMath math="p^2" inline />
          개의 점들이 바로 p번 더하면 원점(
          <KatexMath math="\mathcal{O}" inline />
          )으로 돌아오는{' '}
          <strong>
            p-비틀림점 <KatexMath math="E[p]" inline />
          </strong>
          이며, 가로·세로 두 방향의 생성원 덕분에 <KatexMath math="\mathbb{F}_p" inline /> 위의
          2차원 좌표평면 <KatexMath math="\mathbb{F}_p^2" inline />와 똑같은 구조를 가집니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. p-진 정수 <KatexMath math="\mathbb{Z}_p" inline />란 무엇인가?
        </Typography>
        <Typography>
          <KatexMath math="E[p]" inline />만 보면 법 p로 나눈 나머지(
          <KatexMath math="\mathbb{F}_p" inline />) 정보만 얻지만,{' '}
          <KatexMath math="E[p^2], E[p^3], E[p^4], \dots" inline />를 차례로 함께 보면 법{' '}
          <KatexMath math="p^2, p^3, p^4, \dots" inline />에 대한 정밀한 나머지 정보를 끝없이 얻을
          수 있습니다. 이처럼 <KatexMath math="p^k" inline />
          으로 나눈 나머지들이 앞 단계와 모순 없이 끝없이 이어지는 수의 체계를{' '}
          <strong>
            p-진 정수환 <KatexMath math="\mathbb{Z}_p" inline />
          </strong>
          라고 부릅니다.
        </Typography>
        <KatexMath math={EQ_7_2.pAdicExample} />
        <Typography>
          모든 보통 정수 <KatexMath math="a\in\mathbb{Z}" inline />는 자연스럽게{' '}
          <KatexMath math="\mathbb{Z}_p" inline /> 안에 포함되므로,{' '}
          <KatexMath math="\mathbb{Z}_p" inline /> 행렬의 대각합을 구하면 법 p 나머지가 아니라 실제
          정수 <KatexMath math="a_\ell(E)" inline />를 온전히 복원할 수 있습니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          3. 프로베니우스 원소 <KatexMath math="\mathrm{Frob}_\ell" inline />: 소수 ℓ에서의 거듭제곱
          대칭
        </Typography>
        <Typography>
          고등학교 이항정리에서 <KatexMath math="(x+y)^\ell" inline />을 전개하면, 소수{' '}
          <KatexMath math="\ell" inline />에 대해 중간 항들의 이항계수{' '}
          <KatexMath math="\binom{\ell}{k}" inline />는 모두 <KatexMath math="\ell" inline />의
          배수여서 법 <KatexMath math="\ell" inline />
          에서 0이 됩니다!
        </Typography>
        <KatexMath math={EQ_7_2.frobeniusPower} />
        <Typography>
          즉 법 <KatexMath math="\ell" inline /> 세계에서는 각 수를 <KatexMath math="\ell" inline />
          제곱하는 함수 <KatexMath math="x\mapsto x^\ell" inline />이 덧셈과 곱셈을 모두 보존하는
          완벽한 갈루아 대칭이 됩니다. 절대 갈루아 군 <KatexMath math="G_{\mathbb{Q}}" inline />{' '}
          안에서 이 <KatexMath math="x\mapsto x^\ell" inline /> 대칭을 대표하는 원소가 바로{' '}
          <strong>
            프로베니우스 원소 <KatexMath math="\mathrm{Frob}_\ell" inline />
          </strong>
          입니다.
        </Typography>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 8-1. 소인수 지수 v_ℓ와 분기(Ramification)의 뜻
// ----------------------------------------------------------------------

const EQ_8_1 = {
  valuationExamples: '72 = 2^3\\times 3^2 \\implies v_2(72)=3,\\quad v_3(72)=2,\\quad v_5(72)=0',
  weierstrassScaling:
    "x = u^2 x',\\; y = u^3 y' \\implies \\Delta' = u^{-12}\\Delta\\quad (u=2\\text{ 일 때 }2^{-12}\\cdot 16(ABC)^{2p}=2^{-8}(ABC)^{2p})",
  unramifiedCondition:
    'v_\\ell(\\Delta_E)=2p\\cdot v_\\ell(ABC)\\text{ 가 }p\\text{의 배수} \\implies \\bar{\\rho}_{E,p}\\text{ 는 소수 }\\ell\\text{에서 비분기(unramified)}',
};

export function FermatSubpageValuationAndRamification() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-8" relatedIds={['ch-5', 'ch-9', 'ch-9-1']} />

      <Typography>
        <FermatLink to="ch-8">8장(프레이 곡선)</FermatLink>과{' '}
        <FermatLink to="ch-9">9장(리베의 정리)</FermatLink>에서 결정적인 역할을 하는 기호{' '}
        <KatexMath math="v_\ell(\Delta_E)" inline />, 최소 판별식의{' '}
        <KatexMath math="2^{-8}" inline />, 그리고{' '}
        <strong>분기(ramification) / 비분기(unramified)</strong>의 뜻을 쉽게 정리합니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 소인수 지수 함수(ℓ-진 부치) <KatexMath math="v_\ell(n)" inline />
          이란?
        </Typography>
        <Typography>
          정수 n을 소인수분해했을 때 소수 <KatexMath math="\ell" inline />이 몇 번 곱해져 있는지를
          나타내는 지수를 <KatexMath math="v_\ell(n)" inline />
          이라고 씁니다. 유리수에서도 분자의 지수에서 분모의 지수를 뺀 값으로 똑같이 정의됩니다.
        </Typography>
        <KatexMath math={EQ_8_1.valuationExamples} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 왜 최소 판별식 <KatexMath math="\Delta_E" inline /> 앞에{' '}
          <KatexMath math="2^{-8}" inline />이 붙을까?
        </Typography>
        <Typography>
          원래 프레이 곡선 <KatexMath math="y^2=x(x-A^p)(x+B^p)" inline />의 판별식은{' '}
          <KatexMath math="\Delta=16(ABC)^{2p}=2^4(ABC)^{2p}" inline />
          입니다. 그런데 타원곡선 방정식에서 좌표를 <KatexMath math="x=u^2 x', y=u^3 y'" inline />
          으로 치환하면 곡선의 모양은 똑같은 채로 판별식만 <KatexMath math="u^{12}" inline />
          으로 나누어집니다.
        </Typography>
        <KatexMath math={EQ_8_1.weierstrassScaling} />
        <Typography>
          <KatexMath math="A\equiv -1\pmod{4}" inline />
          이고 B가 짝수일 때는 <KatexMath math="u=2" inline />를 넣어 좌표를{' '}
          <KatexMath math="x=4x', y=8y'+4x'" inline />
          으로 바꾸어도 방정식의 모든 계수가 여전히 정수로 유지됩니다! 이때 판별식이{' '}
          <KatexMath math="2^{12}" inline />
          으로 나누어져 <KatexMath math="2^4 / 2^{12} = 2^{-8}" inline />이 남게 되는 것입니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          3. 분기(Ramification)와 비분기(Unramified)의 직관적 뜻
        </Typography>
        <Typography>
          이차방정식 <KatexMath math="x^2-D=0" inline />의 두 근{' '}
          <KatexMath math="\pm\sqrt{D}" inline />
          를 소수 <KatexMath math="\ell" inline />로 나눈 나머지 세계에서 볼 때,{' '}
          <KatexMath math="\ell" inline />이 D를 나누지 않으면 두 근이 서로 다른 채로 남아 대칭성이
          매끄럽게 유지됩니다(<strong>비분기</strong>). 반면 <KatexMath math="\ell" inline />이
          판별식 D를 나누면 법 <KatexMath math="\ell" inline />
          에서 두 근이 0 하나로 겹쳐 버리는 퇴화가 일어납니다(<strong>분기</strong>).
        </Typography>
        <KatexMath math={EQ_8_1.unramifiedCondition} />
        <Typography>
          타원곡선의 p-비틀림점 <KatexMath math="E[p]" inline />
          에서도 원래는 판별식 <KatexMath math="\Delta_E" inline />를 나누는 소수{' '}
          <KatexMath math="\ell" inline />
          마다 분기가 일어나야 하지만, <KatexMath math="\Delta_E" inline />가 완벽한{' '}
          <strong>p제곱수</strong>(<KatexMath math="v_\ell(\Delta_E)" inline />가 p의 배수)이면
          p제곱근을 취할 때 분기가 상쇄되어 법 p 잔여 표현{' '}
          <KatexMath math="\bar{\rho}_{E,p}" inline />가 소수 <KatexMath math="\ell" inline />
          에서 <strong>비분기</strong>가 됩니다.
        </Typography>
      </Box>
    </Box>
  );
}
