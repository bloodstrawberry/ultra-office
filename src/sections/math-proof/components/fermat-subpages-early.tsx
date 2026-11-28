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
// 1-1. 디오판토스 방정식과 귀류법 기초
// ----------------------------------------------------------------------

const EQ_1_1 = {
  realVsInteger:
    '\\text{실수 해: }x=1,\\;y=\\sqrt[3]{7},\\;z=2\\implies 1^3+(\\sqrt[3]{7})^3=1+7=8=2^3',
  rationalEquiv:
    'a^n+b^n=c^n \\;\\Longleftrightarrow\\; \\left(\\frac{a}{c}\\right)^n+\\left(\\frac{b}{c}\\right)^n=1\\quad \\left(X=\\frac{a}{c},\\;Y=\\frac{b}{c}\\in\\mathbb{Q}_{>0}\\right)',
  sqrt2Proof:
    '\\sqrt{2}=\\frac{q}{p}\\;(\\gcd(p,q)=1)\\implies 2p^2=q^2\\implies 2\\mid q\\text{ 이고 }2\\mid p\\quad (\\text{모순!})',
};

export function FermatSubpageDiophantine() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-1" relatedIds={['ch-2', 'ch-2-1', 'ch-3-2']} />

      <Typography>
        고등학교 수학에서 방정식을 풀 때는 보통 해의 범위를 <strong>실수 전체</strong>나{' '}
        <strong>복소수 전체</strong>로 둡니다. 하지만 페르마의 마지막 정리는 해의 범위를{' '}
        <strong>양의 정수(자연수)</strong>로 제한합니다. 이 하위 페이지에서는 정수 해만 찾는{' '}
        <strong>디오판토스 방정식</strong>이 왜 특별한지, 그리고 무한히 많은 경우를 한 번에 증명하는{' '}
        <strong>귀류법</strong>이 어떻게 작동하는지 차근차근 살펴봅니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 실수 해는 무수히 많지만 정수 해는 하나도 없다?
        </Typography>
        <Typography>
          만약 <KatexMath math="x^3+y^3=z^3" inline />
          에서 x, y, z에 어떤 양의 실수든 넣어도 된다면 해를 찾는 일은 아주 쉽습니다. 예를 들어{' '}
          <KatexMath math="x=1, z=2" inline />로 정하면 <KatexMath math="y^3=2^3-1^3=7" inline />
          이므로 세제곱근 <KatexMath math="y=\sqrt[3]{7}\approx 1.9129" inline />를 넣으면 등식이
          완벽하게 성립합니다.
        </Typography>
        <KatexMath math={EQ_1_1.realVsInteger} />
        <Typography>
          하지만 <KatexMath math="\sqrt[3]{7}" inline />은 정수가 아닌 무리수입니다. 이처럼 미지수가{' '}
          <strong>정수(또는 유리수)</strong>인 해만 허용하는 다항 방정식을 고대 그리스 수학자
          디오판토스의 이름을 따서 <strong>디오판토스 방정식(Diophantine equation)</strong>이라고
          부릅니다.
        </Typography>
        <Typography>
          참고로 양의 정수 해 <KatexMath math="(a,b,c)" inline />를 찾는 문제는 양변을{' '}
          <KatexMath math="c^n" inline />
          으로 나누어 곡선 <KatexMath math="X^n+Y^n=1" inline /> 위의{' '}
          <strong>양의 유리수 점</strong> <KatexMath math="(X,Y)" inline />를 찾는 문제와 완전히
          같습니다. 분모의 최소공배수를 곱하면 유리수 해를 언제든 정수 해로 바꿀 수 있기 때문입니다.
        </Typography>
        <KatexMath math={EQ_1_1.rationalEquiv} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 귀류법(Proof by Contradiction)의 원리
        </Typography>
        <Typography>
          양의 정수는 1, 2, 3, …으로 끝없이 이어지므로, 컴퓨터로 백만 개나 일조 개의 조합을 대입해
          등식이 성립하지 않음을 확인하더라도 그다음 수에서 반례가 나올 가능성을 배제할 수 없습니다.
          이때 사용하는 가장 강력한 논리 도구가 고등학교 명제 단원에서 배우는{' '}
          <strong>귀류법</strong>입니다.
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
            gap: 1,
          }}
        >
          <Typography variant="subtitle2">귀류법의 3단계 구조</Typography>
          <Typography variant="body2">
            <strong>1단계 (결론 부정):</strong> 증명하고 싶은 명제(“해가 존재하지 않는다”)의 반대인
            “조건을 만족하는 해(반례)가 적어도 하나 존재한다”고 일단 가정합니다.
          </Typography>
          <Typography variant="body2">
            <strong>2단계 (논리 전개):</strong> 가정한 해가 반드시 만족해야 하는 대수적·기하학적
            성질들을 올바른 수학 정리들로 차례차례 이끌어냅니다.
          </Typography>
          <Typography variant="body2">
            <strong>3단계 (모순 도출):</strong> 끝내 “1 = 0”이나 “서로소인 두 수가 공약수 2를
            갖는다” 같은 불가능한 모순에 도달하면, 1단계의 가정이 틀렸으므로 원래 명제가 참이라고
            결론 내립니다.
          </Typography>
        </Box>
        <Typography>
          고등학교에서 배우는 가장 친숙한 귀류법 예시는 <strong>“√2는 유리수가 아니다”</strong>라는
          증명입니다. <KatexMath math="\sqrt{2}=q/p" inline /> (p, q는{' '}
          <FermatLink to="ch-2-1">서로소</FermatLink>인 자연수)라고 가정하면 양변을 제곱해{' '}
          <KatexMath math="2p^2=q^2" inline />을 얻고, 이로부터 p와 q가 둘 다 짝수라는 결론이 나와
          “p와 q의 최대공약수가 1”이라는 출발점과 모순됩니다.
        </Typography>
        <KatexMath math={EQ_1_1.sqrt2Proof} />
        <Typography>
          페르마의 마지막 정리의 현대 증명(<FermatLink to="ch-8">8장 프레이 곡선</FermatLink> ~{' '}
          <FermatLink to="ch-12">12장 최종 증명</FermatLink>) 역시 이와 똑같은 귀류법 구조를
          따릅니다. 반례 <KatexMath math="(a,b,c)" inline />가 존재한다고 가정한 뒤, 그 해로 만든{' '}
          <FermatLink to="ch-5">타원곡선</FermatLink>이 “레벨 2의 모듈러 형식에 대응해야 한다”는
          결론을 이끌어내지만, 실제로는 레벨 2에 그런 모듈러 형식이 존재하지 않아 모순이 되는
          것입니다.
        </Typography>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 2-1. 최대공약수, 서로소, 산술의 기본정리
// ----------------------------------------------------------------------

const EQ_2_1 = {
  primeFactorization: 'N = p_1^{e_1} p_2^{e_2} \\cdots p_k^{e_k}',
  powerFactorization: 'N^n = p_1^{n e_1} p_2^{n e_2} \\cdots p_k^{n e_k}',
  euclidLemma: 'p\\text{가 소수이고 }p\\mid ab \\implies p\\mid a\\;\\text{ 또는 }\\;p\\mid b',
};

export function FermatSubpageGcdAndPrimes() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-2" relatedIds={['ch-1-1', 'ch-3-1', 'ch-5-1']} />

      <Typography>
        <FermatLink to="ch-2">2장(원시해와 지수 줄이기)</FermatLink>과{' '}
        <FermatLink to="ch-3">3장(지수 4의 증명)</FermatLink>에서는 “두 수가 서로소이다”, “소수 p가{' '}
        <KatexMath math="c^n" inline />을 나누면 c도 나눈다”, “서로소인 수들의 곱이 제곱수이면 각
        수도 제곱수이다”라는 성질이 반복해서 쓰입니다. 이 성질들이 왜 빈틈없이 성립하는지
        중·고등학교 소인수분해에서 출발해 정리해 봅니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 전체 최대공약수 gcd(a, b, c) = 1과 ‘쌍마다 서로소’의 차이
        </Typography>
        <Typography>
          두 정수 a, b의 공통된 양의 약수 중 가장 큰 수를 <strong>최대공약수</strong>라고 하며{' '}
          <KatexMath math="\gcd(a,b)" inline />로 표기합니다.{' '}
          <KatexMath math="\gcd(a,b)=1" inline />일 때 두 수는 <strong>서로소(coprime)</strong>라고
          합니다.
        </Typography>
        <Typography>세 수 a, b, c를 다룰 때는 두 가지 개념을 명확히 구별해야 합니다.</Typography>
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
            <Typography variant="subtitle2">세 수 전체의 최대공약수가 1</Typography>
            <KatexMath math="\gcd(a,b,c)=1" />
            <Typography variant="body2">
              세 수를 <strong>동시에</strong> 나누는 1보다 큰 공약수가 없다는 뜻입니다. 예를 들어
              (6, 10, 15)는 세 수를 모두 나누는 소수가 없으므로{' '}
              <KatexMath math="\gcd(6,10,15)=1" inline />
              입니다.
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
            <Typography variant="subtitle2">쌍마다 서로소 (Pairwise Coprime)</Typography>
            <KatexMath math="\gcd(a,b)=\gcd(b,c)=\gcd(c,a)=1" />
            <Typography variant="body2">
              어느 두 수를 골라도 공약수가 1뿐이라는 훨씬 강한 조건입니다. (3, 4, 5)는 세 쌍 모두
              최대공약수가 1이므로 쌍마다 서로소입니다.
            </Typography>
          </Box>
        </Box>
        <Typography>
          <FermatLink to="ch-2">2장</FermatLink>에서 증명한 핵심 사실은 페르마 방정식{' '}
          <KatexMath math="a^n+b^n=c^n" inline />
          에서는 <KatexMath math="\gcd(a,b,c)=1" inline />
          이기만 하면 등식의 구조 때문에 자동으로 <strong>쌍마다 서로소</strong>가 된다는 점입니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 산술의 기본정리(유일 소인수분해)와 유클리드 보조정리
        </Typography>
        <Typography>
          2 이상의 모든 자연수 N은 소수들의 곱으로 나타낼 수 있으며, 곱하는 순서를 무시하면 그
          소인수분해 결과는 <strong>오직 한 가지뿐</strong>입니다. 이를{' '}
          <strong>산술의 기본정리(Fundamental Theorem of Arithmetic)</strong>라고 부릅니다.
        </Typography>
        <KatexMath math={EQ_2_1.primeFactorization} />
        <Typography>
          여기서 양변을 n제곱하면 지수법칙에 의해 원래 들어 있던 소인수{' '}
          <KatexMath math="p_1, \dots, p_k" inline />의 지수만 각각 n배로 늘어날 뿐, 원래 N에 없던
          새로운 소인수가 갑자기 생겨날 수는 없습니다.
        </Typography>
        <KatexMath math={EQ_2_1.powerFactorization} />
        <Typography>
          이 원리를 두 수의 곱에 적은 것이 바로 <strong>유클리드 보조정리</strong>입니다.
        </Typography>
        <KatexMath math={EQ_2_1.euclidLemma} />
        <Typography>
          여기서 p가 <strong>소수</strong>라는 조건이 결정적입니다. 예를 들어 합성수 6은{' '}
          <KatexMath math="4\times 9=36" inline />을 나누지만 4도 나누지 못하고 9도 나누지 못합니다
          (6의 소인수 2와 3이 4와 9에 나뉘어 들어 있기 때문입니다). 반면 소수 p는 더 이상 쪼개지지
          않으므로 <KatexMath math="c^n = c\times c\times\cdots\times c" inline />를 나누려면 반드시
          c 자체에 소인수 p가 들어 있어야 합니다.
        </Typography>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 3-1. 원시 피타고라스 수 공식의 유도
// ----------------------------------------------------------------------

const EQ_3_1 = {
  factorRight:
    '\\begin{aligned}b^2 &= c^2 - a^2 = (c-a)(c+a)\\\\\\left(\\frac{b}{2}\\right)^2 &= \\left(\\frac{c-a}{2}\\right)\\left(\\frac{c+a}{2}\\right)\\end{aligned}',
  sumAndDiff:
    '\\left(\\frac{c+a}{2}\\right)+\\left(\\frac{c-a}{2}\\right)=c,\\quad \\left(\\frac{c+a}{2}\\right)-\\left(\\frac{c-a}{2}\\right)=a',
  squaresSet: '\\frac{c+a}{2}=m^2,\\quad \\frac{c-a}{2}=n^2\\quad (m>n>0,\\;\\gcd(m,n)=1)',
  solveABC: 'c = m^2+n^2,\\quad a = m^2-n^2,\\quad b = 2mn',
};

export function FermatSubpagePythagoreanFormula() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-3" relatedIds={['ch-2-1', 'ch-3-2']} />

      <Typography>
        <FermatLink to="ch-3">3장(지수 4의 증명)</FermatLink>에서는 원시 피타고라스 수{' '}
        <KatexMath math="a^2+b^2=c^2" inline /> (a는 홀수, b는 짝수)이 언제나{' '}
        <KatexMath math="a=m^2-n^2, b=2mn, c=m^2+n^2" inline /> 꼴로 표현된다는 사실을 두 번
        연속으로 적용했습니다. 고등학교 인수분해 공식인 합차 공식{' '}
        <KatexMath math="c^2-a^2=(c-a)(c+a)" inline />만 있으면 이 공식을 스스로 유도할 수 있습니다!
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1단계 · 합차 공식으로 인수분해하고 4로 나누기
        </Typography>
        <Typography>
          <KatexMath math="a^2+b^2=c^2" inline />
          에서 홀수인 <KatexMath math="a^2" inline />을 우변으로 이항하고 인수분해합니다. a와 c가 둘
          다 홀수이므로 <KatexMath math="c-a" inline />와 <KatexMath math="c+a" inline />는 둘 다
          짝수이고, b도 짝수이므로 양변을 4로 나눌 수 있습니다.
        </Typography>
        <KatexMath math={EQ_3_1.factorRight} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2단계 · 두 인수가 서로소임을 확인하기
        </Typography>
        <Typography>
          우변의 두 자연수 <KatexMath math="(c+a)/2" inline />와 <KatexMath math="(c-a)/2" inline />
          를 더하고 빼면 각각 c와 a가 나옵니다.
        </Typography>
        <KatexMath math={EQ_3_1.sumAndDiff} />
        <Typography>
          만약 두 수 <KatexMath math="(c+a)/2" inline />와 <KatexMath math="(c-a)/2" inline />에
          공약수 d가 있다면, 그 합인 c와 차인 a도 모두 d로 나누어떨어집니다. 하지만 원시 피타고라스
          수에서는 <KatexMath math="\gcd(a,c)=1" inline />
          이므로 <KatexMath math="d=1" inline />
          뿐입니다. 즉 우변의 두 괄호는 <strong>서로소</strong>입니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          3단계 · 각각의 인수를 제곱수로 놓고 a, b, c 구하기
        </Typography>
        <Typography>
          서로소인 두 자연수를 곱해서 제곱수 <KatexMath math="(b/2)^2" inline />이 되었으므로,{' '}
          <FermatLink to="ch-2-1">유일 소인수분해</FermatLink>에 의해 두 수가 각각 제곱수여야
          합니다.
        </Typography>
        <KatexMath math={EQ_3_1.squaresSet} />
        <Typography>
          이제 두 식을 더하고 빼서 c와 a를 구하고, <KatexMath math="(b/2)^2=m^2n^2" inline />
          에서 b를 구하면 피타고라스 수의 매개변수 공식이 완성됩니다.
        </Typography>
        <KatexMath math={EQ_3_1.solveABC} />
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 3-2. 자연수의 정렬 원리와 무한강하법
// ----------------------------------------------------------------------

const EQ_3_2 = {
  descentSequence: 'z_0 > z_1 > z_2 > z_3 > \\cdots > 0\\quad (z_k\\in\\mathbb{N})',
  minimalElementContradiction:
    'S=\\{z\\in\\mathbb{N}\\mid x^4+y^4=z^2\\text{인 양의 정수 }x,y\\text{가 존재}\\}\\neq\\varnothing\\implies \\min S = z_0\\text{ 존재},\\quad z_1 < z_0\\text{ 이고 }z_1\\in S\\;(\\text{모순!})',
};

export function FermatSubpageInfiniteDescent() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-3" relatedIds={['ch-1-1', 'ch-3-1', 'ch-4']} />

      <Typography>
        고등학교 수열 단원에서 배우는 <strong>수학적 귀납법</strong>이 1에서 시작해 2, 3, 4, …로
        계단을 올라가는 방법이라면, 페르마가 즐겨 쓴{' '}
        <strong>무한강하법(Method of Infinite Descent)</strong>은 거꾸로 계단을 끝없이 내려가면
        언젠가 바닥(1)을 뚫고 내려가야 하므로 모순이 된다는 증명법입니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 왜 자연수는 끝없이 작아질 수 없을까?
        </Typography>
        <Typography>
          양의 실수(또는 유리수)는 <KatexMath math="1 > 1/2 > 1/4 > 1/8 > \cdots > 0" inline />
          처럼 0보다 크면서도 끝없이 작아지는 수열을 얼마든지 만들 수 있습니다. 하지만{' '}
          <strong>자연수(양의 정수)</strong>는 다릅니다. 예를 들어{' '}
          <KatexMath math="z_0 = 100" inline />
          에서 시작해 매 단계마다 적어도 1 이상 작아지는 자연수 수열을 만들면, 아무리 천천히 줄여도
          최대 100번 안에는 1에 도달해 더 이상 작아질 수 없습니다.
        </Typography>
        <KatexMath math={EQ_3_2.descentSequence} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 자연수의 정렬 원리(Well-Ordering Principle)로 표현하기
        </Typography>
        <Typography>
          무한강하법을 집합의 언어로 가장 엄밀하게 표현한 것이 <strong>자연수의 정렬 원리</strong>
          입니다:{' '}
          <em>
            “공집합이 아닌 모든 자연수 부분집합에는 반드시 가장 작은 원소(최솟값)가 존재한다.”
          </em>
        </Typography>
        <KatexMath math={EQ_3_2.minimalElementContradiction} />
        <Typography>
          만약 해가 하나라도 있다면 해들의 집합 S는 공집합이 아니므로 그중{' '}
          <KatexMath math="z" inline />
          가 가장 작은 최소 해 <KatexMath math="(x_0, y_0, z_0)" inline />를 고를 수 있습니다.
          그런데 강하 알고리즘을 한 번 돌리면 <KatexMath math="z_1 < z_0" inline />인 또 다른 해{' '}
          <KatexMath math="(x_1, y_1, z_1)" inline />이 튀어나와 “<KatexMath math="z_0" inline />가
          가장 작다”는 사실과 즉각 충돌합니다. 이 논리는{' '}
          <FermatLink to="ch-3">3장(지수 4)</FermatLink>뿐 아니라{' '}
          <FermatLink to="ch-4">4장(지수 3)</FermatLink>에서 <KatexMath math="\lambda" inline />의
          지수 k를 <KatexMath math="k-1" inline />로 줄일 때도 똑같이 작동합니다.
        </Typography>
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 4-1. 복소수 세제곱근 ω와 합동식(mod) 기초
// ----------------------------------------------------------------------

const EQ_4_1 = {
  cubeRootEq: 't^3-1=(t-1)(t^2+t+1)=0',
  quadraticRoot:
    '\\omega=\\frac{-1+\\sqrt{1-4}}{2}=\\frac{-1+\\sqrt{-3}}{2}=\\cos 120^\\circ + i\\sin 120^\\circ',
  omegaPowers:
    '\\omega^2=\\frac{-1-\\sqrt{-3}}{2}=\\bar{\\omega},\\quad \\omega^3=1,\\quad 1+\\omega+\\omega^2=0',
  modDefinition:
    'a\\equiv b\\pmod{m} \\;\\Longleftrightarrow\\; m\\mid (a-b)\\quad (a\\text{와 }b\\text{를 }m\\text{으로 나눈 나머지가 같음})',
  modPowerExample: '8\\equiv -1\\pmod{9}\\implies 8^3\\equiv (-1)^3 = -1\\equiv 8\\pmod{9}',
};

const modArithmeticRules = [
  { rule: '덧셈·뺄셈', formula: 'a ≡ b, c ≡ d (mod m) ⟹ a ± c ≡ b ± d (mod m)' },
  { rule: '곱셈', formula: 'a ≡ b, c ≡ d (mod m) ⟹ ac ≡ bd (mod m)' },
  { rule: '거듭제곱', formula: 'a ≡ b (mod m) ⟹ a^k ≡ b^k (mod m)' },
];

export function FermatSubpageOmegaAndMod() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-4" relatedIds={['ch-4-2', 'ch-6-2']} />

      <Typography>
        고등학교 수학(상)의 삼차방정식 단원에서 <KatexMath math="x^3=1" inline />의 한 허근{' '}
        <KatexMath math="\omega" inline />
        (오메가)를 배웁니다. 이 친숙한 복소수 <KatexMath math="\omega" inline />와 나머지 연산을
        기호로 다루는 <strong>합동식(mod)</strong>이 바로{' '}
        <FermatLink to="ch-4">4장(지수 3의 증명)</FermatLink>을 움직이는 두 엔진입니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 1의 원시 세제곱근 ω의 대수적·기하학적 성질
        </Typography>
        <Typography>
          방정식 <KatexMath math="t^3=1" inline />을 이항해 인수분해하면 실근{' '}
          <KatexMath math="t=1" inline />과 이차방정식 <KatexMath math="t^2+t+1=0" inline />의 두
          허근이 나옵니다.
        </Typography>
        <KatexMath math={EQ_4_1.cubeRootEq} />
        <Typography>
          근의 공식으로 구한 한 허근을 <KatexMath math="\omega" inline />
          라고 하면, 복소평면에서는 반지름 1인 단위원 위의 점을 원점 중심으로{' '}
          <strong>120° 회전</strong>시킨 점입니다.
        </Typography>
        <KatexMath math={EQ_4_1.quadraticRoot} />
        <Typography>
          120°를 두 번 회전하면 240°(
          <KatexMath math="\omega^2=\bar{\omega}" inline />
          )가 되고, 세 번 회전하면 360°가 되어 제자리인 1(
          <KatexMath math="\omega^3=1" inline />
          )로 돌아옵니다. 또한 정삼각형의 세 꼭짓점 벡터{' '}
          <KatexMath math="1, \omega, \omega^2" inline />의 무게중심은 원점이므로 세 수의 합은
          정확히 0입니다.
        </Typography>
        <KatexMath math={EQ_4_1.omegaPowers} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 합동식 a ≡ b (mod m)을 등식처럼 다루는 법
        </Typography>
        <Typography>
          두 정수 a와 b를 양의 정수 m으로 나누었을 때 나머지가 같으면(즉{' '}
          <KatexMath math="a-b" inline />가 m의 배수이면),{' '}
          <strong>“법 m에 대하여 a와 b가 합동이다”</strong>
          라고 하고 다음과 같이 씁니다.
        </Typography>
        <KatexMath math={EQ_4_1.modDefinition} />

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="합동식의 기본 연산 규칙"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">연산</TableCell>
                <TableCell scope="col">성립하는 성질</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {modArithmeticRules.map(({ rule, formula }) => (
                <TableRow key={rule}>
                  <TableCell component="th" scope="row">
                    {rule}
                  </TableCell>
                  <TableCell>{formula}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>

        <Typography>
          합동식의 가장 편리한 점은 큰 나머지를 <strong>음수 나머지</strong>로 바꿔 계산할 수 있다는
          것입니다. 예를 들어 8을 9로 나눈 나머지는 <KatexMath math="8 = 9\times 1 - 1" inline />
          이므로 <KatexMath math="-1" inline />과 합동입니다. 덕분에{' '}
          <KatexMath math="8^3 = 512" inline />
          를 직접 계산하지 않고도 <KatexMath math="(-1)^3 = -1" inline />로 1초 만에 나머지를 구할
          수 있습니다!
        </Typography>
        <KatexMath math={EQ_4_1.modPowerExample} />
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------
// 4-2. 정수환, 단원(Unit), 노름(Norm)의 뜻
// ----------------------------------------------------------------------

const EQ_4_2 = {
  normComplex:
    'N(a+b\\omega)=|a+b\\omega|^2=(a+b\\omega)(a+b\\bar{\\omega})=a^2-ab+b^2\\in\\mathbb{Z}_{\\ge 0}',
  unitProof:
    '\\alpha\\beta=1\\implies N(\\alpha)N(\\beta)=N(1)=1\\implies N(\\alpha)=1\\quad (N(\\alpha)\\text{는 양의 정수이므로})',
  sixUnits:
    'a^2-ab+b^2=1\\text{ 의 정수 해}\\implies \\pm 1,\\;\\pm\\omega,\\;\\pm\\omega^2\\;(\\text{총 6개})',
};

export function FermatSubpageRingsAndUnits() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 3, sm: 4 },
        '& p': { lineHeight: 1.8, wordBreak: 'keep-all' },
      }}
    >
      <FermatBackToChapter chapterId="ch-4" relatedIds={['ch-4-1', 'ch-5-1']} />

      <Typography>
        보통 정수 <KatexMath math="\mathbb{Z}=\{\dots,-2,-1,0,1,2,\dots\}" inline />에 복소수{' '}
        <KatexMath math="\omega" inline />를 덧붙여 만든 아이젠슈타인 정수{' '}
        <KatexMath math="\mathbb{Z}[\omega]" inline />를 다룰 때 등장하는 <strong>환(Ring)</strong>,{' '}
        <strong>단원(Unit)</strong>, <strong>노름(Norm)</strong>이라는 대수학 용어를 쉽게 풀어
        봅니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 정수환(Ring of Integers)이란?
        </Typography>
        <Typography>
          덧셈, 뺄셈, 곱셈을 아무리 해도 그 결과가 다시 집합 안에 머무는 수 체계를{' '}
          <strong>환(Ring)</strong>이라고 부릅니다. 아이젠슈타인 정수{' '}
          <KatexMath math="a+b\omega" inline />
          끼리 곱할 때 <KatexMath math="\omega^2=-1-\omega" inline />
          를 대입하면 다시 <KatexMath math="c+d\omega" inline /> 꼴(c, d는 정수)로 정리되므로,{' '}
          <KatexMath math="\mathbb{Z}[\omega]" inline />는 덧셈·뺄셈·곱셈에 대해 닫혀 있는
          정수환입니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 노름(Norm): 복소수 정수의 크기를 보통 정수로 재는 자
        </Typography>
        <Typography>
          복소수는 대소 비교(
          <KatexMath math=">, <" inline />
          )를 할 수 없지만, 원점으로부터의 거리의 제곱(절댓값의 제곱)을 계산하면 언제나 0 이상의
          보통 정수가 나옵니다. 이를 <strong>노름(Norm)</strong>이라고 합니다.
        </Typography>
        <KatexMath math={EQ_4_2.normComplex} />
        <Typography>
          복소수 절댓값의 성질 <KatexMath math="|\alpha\beta|^2=|\alpha|^2|\beta|^2" inline />{' '}
          덕분에 노름은 언제나 곱셈을 보존합니다(
          <KatexMath math="N(\alpha\beta)=N(\alpha)N(\beta)" inline />
          ). 따라서 복소수 정수의 약수·배수 문제를 0 이상의 보통 정수의 약수·배수 문제로 바꿔서 풀
          수 있게 해 줍니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          3. 단원(Unit): 수 체계 안에서 곱셈 역수가 존재하는 원소
        </Typography>
        <Typography>
          보통 정수 <KatexMath math="\mathbb{Z}" inline />
          에서 곱해서 1이 되는 정수(즉 역수도 정수인 수)는 <KatexMath math="+1" inline />과{' '}
          <KatexMath math="-1" inline /> 두 개뿐입니다. 이처럼 정수환 안에서 곱셈 역원을 갖는 원소를{' '}
          <strong>단원(Unit)</strong>이라고 부르며, 소인수분해에서 부호{' '}
          <KatexMath math="\pm 1" inline />
          처럼 앞뒤에 자유롭게 붙을 수 있는 원소입니다.
        </Typography>
        <KatexMath math={EQ_4_2.unitProof} />
        <Typography>
          아이젠슈타인 정수에서 단원이 되려면 노름이 1이어야 합니다.{' '}
          <KatexMath math="a^2-ab+b^2=1" inline />을 만족하는 정수 쌍{' '}
          <KatexMath math="(a,b)" inline />를 모두 찾으면 단위원 위에 놓인 정육각형의 여섯 꼭짓점이
          나옵니다.
        </Typography>
        <KatexMath math={EQ_4_2.sixUnits} />
      </Box>
    </Box>
  );
}
