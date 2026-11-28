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
  realFactorization: 'x^3+y^3=(x+y)(x^2-xy+y^2)',
  omegaDef: '\\omega=\\frac{-1+\\sqrt{-3}}{2},\\quad \\omega^2=\\frac{-1-\\sqrt{-3}}{2}',
  omegaIdentities: '\\omega^3=1,\\quad 1+\\omega+\\omega^2=0',
  linearFactorization: 'x^3+y^3=(x+y)(x+\\omega y)(x+\\omega^2 y)',
  eisensteinRing: '\\mathbb{Z}[\\omega]=\\{a+b\\omega\\mid a,b\\in\\mathbb{Z}\\}',
  normDef:
    '\\begin{aligned}N(a+b\\omega)&=(a+b\\omega)(a+b\\omega^2)\\\\&=a^2+ab(\\omega+\\omega^2)+b^2\\omega^3\\\\&=a^2-ab+b^2\\end{aligned}',
  normMultiplicative: 'N(\\alpha\\beta)=N(\\alpha)N(\\beta)',
  lambdaDef: '\\lambda=1-\\omega,\\quad N(\\lambda)=1^2-1(-1)+(-1)^2=3',
  threeAsLambda: '3=(1-\\omega)(1-\\omega^2)=-\\omega^2(1-\\omega)^2=-\\omega^2\\lambda^2',
  mod9Congruence: 'a\\equiv \\pm 1,\\pm 2,\\pm 4\\pmod{9}\\implies a^3\\equiv \\pm 1\\pmod{9}',
  mod9Impossible: '(\\pm 1)+(\\pm 1)+(\\pm 1)\\not\\equiv 0\\pmod{9}',
  eisensteinFermat: '\\alpha^3+\\beta^3+\\gamma^3=0',
  descentFactors:
    '\\begin{aligned}\\alpha^3+\\beta^3&=-\\gamma^3\\\\(\\alpha+\\beta)(\\alpha+\\omega\\beta)(\\alpha+\\omega^2\\beta)&=-u\\lambda^{3k}\\gamma_0^3\\end{aligned}',
  factorSumZero:
    '(\\alpha+\\beta)+\\omega(\\alpha+\\omega\\beta)+\\omega^2(\\alpha+\\omega^2\\beta)=(1+\\omega+\\omega^2)\\alpha+(1+\\omega^2+\\omega)\\beta=0',
  newCubeEquation: '\\alpha_1^3+\\beta_1^3+\\gamma_1^3=0',
};

const mod9Rows = [
  { remainder: '1 또는 8 (≡ ±1)', cubeCalc: '1³ = 1, 8³ = 512 = 9×57 − 1', cubeMod9: '±1' },
  { remainder: '2 또는 7 (≡ ±2)', cubeCalc: '2³ = 8 ≡ −1, 7³ = 343 = 9×38 + 1', cubeMod9: '∓1' },
  {
    remainder: '4 또는 5 (≡ ±4)',
    cubeCalc: '4³ = 64 = 9×7 + 1, 5³ = 125 = 9×14 − 1',
    cubeMod9: '±1',
  },
  { remainder: '0, 3, 6 (3의 배수)', cubeCalc: '0³ = 0, 3³ = 27 = 9×3', cubeMod9: '0' },
];

export function FermatExponentThree() {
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
        지수 4를 해결했으므로 이제 홀수 소수 지수들만 남았습니다. 그중 가장 작은 지수 3의 방정식{' '}
        <KatexMath math="x^3+y^3=z^3" inline />은 레온하르트 오일러가 1770년에 증명했고, 이후 카를
        프리드리히 가우스가 복소수 평면의 격자점인 <strong>아이젠슈타인 정수</strong>를 도입해
        인수분해의 구조를 한눈에 드러냈습니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          세제곱의 합을 일차식들로 쪼개기
        </Typography>
        <Typography>
          보통 정수 범위에서는 세제곱의 합을 인수분해하면 일차식 하나와 이차식 하나로 멈춥니다.
        </Typography>
        <KatexMath math={EQ.realFactorization} />
        <Typography>
          이차식 <KatexMath math="x^2-xy+y^2" inline />
          까지 일차식들의 곱으로 완전히 분해하려면, 세제곱해서 1이 되는 복소수(
          <FermatLink to="ch-4-1">1의 원시 세제곱근 ω</FermatLink>){' '}
          <KatexMath math="\omega" inline />를 도입해야 합니다.
        </Typography>
        <KatexMath math={EQ.omegaDef} />
        <Typography>
          <KatexMath math="\omega" inline />는 방정식 <KatexMath math="t^2+t+1=0" inline />의
          근이므로 다음 두 항등식을 만족합니다.
        </Typography>
        <KatexMath math={EQ.omegaIdentities} />
        <Typography>
          이를 이용하면 <KatexMath math="x^2-xy+y^2=(x+\omega y)(x+\omega^2 y)" inline />가 되어,
          세제곱의 합이 대칭적인 세 일차식의 곱으로 깔끔하게 분해됩니다.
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
          <KatexMath math={EQ.linearFactorization} />
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          아이젠슈타인 정수와 노름(Norm)
        </Typography>
        <Typography>
          정수 a, b와 <KatexMath math="\omega" inline />로 만든 수{' '}
          <KatexMath math="a+b\omega" inline /> 전체의 집합을{' '}
          <FermatLink to="ch-4-2">아이젠슈타인 정수환</FermatLink>
          이라고 부릅니다.
        </Typography>
        <KatexMath math={EQ.eisensteinRing} />
        <Typography>
          보통 정수의 절댓값 역할을 대신하기 위해, 각 아이젠슈타인 정수에 켤레 복소수를 곱한{' '}
          <FermatLink to="ch-4-2">노름(Norm)</FermatLink>을 정의합니다.
        </Typography>
        <KatexMath math={EQ.normDef} />
        <Typography>
          노름은 항상 0 이상의 보통 정수이며, 두 아이젠슈타인 정수를 곱한 값의 노름은 각 노름의 곱과
          같습니다.
        </Typography>
        <KatexMath math={EQ.normMultiplicative} />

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
              단원(Unit)과 유일 인수분해
            </Typography>
            <Typography variant="body2">
              노름이 1인 원소는 역수를 가지는 <FermatLink to="ch-4-2">단원(Unit)</FermatLink>
              입니다. <KatexMath math="a^2-ab+b^2=1" inline />을 풀면{' '}
              <KatexMath math="\pm 1, \pm\omega, \pm\omega^2" inline />의 6개가 나오며, 이 6개는
              모두 어떤 단원의 세제곱(
              <KatexMath math="(\pm 1)^3=\pm 1" inline /> 또는 <KatexMath math="\omega" inline />{' '}
              배수 조정)으로 다룰 수 있습니다. 또한 <KatexMath math="\mathbb{Z}[\omega]" inline />는
              나눗셈 정리가 성립하여 보통 정수처럼{' '}
              <FermatLink to="ch-2-1">유일 소인수분해</FermatLink>가 가능합니다.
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
              핵심 소수 λ = 1 − ω
            </Typography>
            <Typography variant="body2">
              보통 소수 3은 아이젠슈타인 정수에서 더 이상 소수가 아닙니다.{' '}
              <KatexMath math="\lambda=1-\omega" inline />로 놓으면 노름이 3인 소수 원소가 되고, 3은
              단원 <KatexMath math="-\omega^2" inline />과 <KatexMath math="\lambda^2" inline />의
              곱으로 분해됩니다.
            </Typography>
            <KatexMath math={EQ.lambdaDef} />
            <KatexMath math={EQ.threeAsLambda} />
          </Box>
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          왜 세 수 중 하나는 반드시 3(또는 λ)의 배수여야 할까?
        </Typography>
        <Typography>
          정수 해 <KatexMath math="x^3+y^3=z^3" inline />을 대칭적인 모양인{' '}
          <KatexMath math="x^3+y^3+(-z)^3=0" inline />
          으로 써 봅시다. <FermatLink to="ch-4-1">합동식(mod) 연산</FermatLink>을 이용하면 3의
          배수가 아닌 정수를 세제곱해서 9로 나누었을 때 나머지가 항상{' '}
          <strong>+1 또는 −1(즉 8)</strong>뿐임을 쉽게 확인할 수 있습니다.
        </Typography>
        <KatexMath math={EQ.mod9Congruence} />

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="법 9에 대한 세제곱 나머지"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">9로 나눈 나머지 a</TableCell>
                <TableCell scope="col">세제곱 계산 a³</TableCell>
                <TableCell scope="col">a³을 9로 나눈 나머지</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {mod9Rows.map(({ remainder, cubeCalc, cubeMod9 }) => (
                <TableRow key={remainder}>
                  <TableCell component="th" scope="row">
                    {remainder}
                  </TableCell>
                  <TableCell>{cubeCalc}</TableCell>
                  <TableCell>{cubeMod9}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>

        <Typography>
          만약 x, y, z 중 어느 것도 3의 배수가 아니라면, 세 세제곱을 9로 나눈 나머지는 각각 +1 또는
          −1입니다. 하지만 +1과 −1 세 개를 어떻게 더해도(±3 또는 ±1) 9의 배수인 0을 만들 수
          없습니다.
        </Typography>
        <KatexMath math={EQ.mod9Impossible} />
        <Typography>
          따라서 원시해에서는 세 수 중 정확히 하나가 3의 배수이며, 아이젠슈타인 정수 위에서의
          일반화된 방정식 <KatexMath math="\alpha^3+\beta^3+\gamma^3=0" inline />
          에서도 똑같은 원리로 세 원소 중 하나는 소수 <KatexMath math="\lambda=1-\omega" inline />로
          나누어떨어져야 합니다.
        </Typography>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          λ의 지수를 줄이는 무한강하법
        </Typography>
        <Typography>
          아이젠슈타인 정수 <KatexMath math="\alpha, \beta, \gamma" inline />가 쌍마다 서로소이고
          방정식 <KatexMath math={EQ.eisensteinFermat} inline />을 만족한다고 가정합시다. 세 수 중{' '}
          <KatexMath math="\lambda" inline />의 배수인 것을 <KatexMath math="\gamma" inline />로
          두고, <KatexMath math="\gamma" inline />에 들어 있는 <KatexMath math="\lambda" inline />의
          정확한 거듭제곱 지수를 <KatexMath math="k \ge 1" inline />
          이라고 합시다(
          <KatexMath math="\gamma=\lambda^k\gamma_0" inline />,{' '}
          <KatexMath math="\lambda\nmid\gamma_0" inline />
          ). 그러면 실제로는 <KatexMath math="k \ge 2" inline />가 되며, 좌변을 세 일차식으로 분해할
          수 있습니다.
        </Typography>
        <KatexMath math={EQ.descentFactors} />

        <Typography>
          좌변의 세 인수 <KatexMath math="\alpha+\beta" inline />,{' '}
          <KatexMath math="\alpha+\omega\beta" inline />,{' '}
          <KatexMath math="\alpha+\omega^2\beta" inline />의 두 수씩의 차는{' '}
          <KatexMath math="(1-\omega)\beta=\lambda\beta" inline /> 형태이므로, 세 인수의 공통
          소인수는 오직 <KatexMath math="\lambda" inline />
          뿐입니다. 우변 전체에 <KatexMath math="\lambda^{3k}" inline />이 들어 있고 세 인수 중 두
          개는 <KatexMath math="\lambda" inline />를 딱 한 개씩만 가지므로, 나머지 한 인수가{' '}
          <KatexMath math="\lambda^{3k-2}" inline />을 가져갑니다.
        </Typography>
        <Typography>
          유일 소인수분해에 의해 세 인수는 각각 (단원) × (<KatexMath math="\lambda" inline />{' '}
          거듭제곱) × (세제곱수) 꼴이 됩니다. 여기에 다음의 항등식을 결합합니다.
        </Typography>
        <KatexMath math={EQ.factorSumZero} />
        <Typography>
          세 인수를 위 항등식에 대입하고 양변을 <KatexMath math="\lambda" inline />로 약분한 뒤
          정리하면, 다시 똑같은 모양의 세제곱 방정식을 얻습니다.
        </Typography>
        <KatexMath math={EQ.newCubeEquation} />
        <Box sx={{ px: 2, py: 1.5, borderRadius: 2, bgcolor: 'background.neutral' }}>
          <Typography>
            새로 얻은 해에서 <KatexMath math="\lambda" inline />의 배수인 항{' '}
            <KatexMath math="\gamma_1" inline />은 <KatexMath math="\lambda" inline />를 정확히{' '}
            <strong>k − 1개</strong>만 인수로 가집니다. 즉 <KatexMath math="\lambda" inline />의
            지수가 <KatexMath math="k \to k-1 \to k-2 \to \cdots" inline />로 한 단계씩 줄어듭니다.
            유한한 자연수 지수 k가 끝없이 줄어들 수는 없으므로 모순이 발생하며,{' '}
            <strong>지수 3의 페르마 방정식은 양의 정수 해를 갖지 않습니다.</strong>
          </Typography>
        </Box>
      </Box>

      <FermatSubpageCards subpageIds={['ch-4-1', 'ch-4-2']} />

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
          확인 문제 · 아이젠슈타인 정수에서 1 + ω + ω² = 0은 왜 성립할까요?
        </Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          <KatexMath math="\omega^3-1=0" inline />을 인수분해하면{' '}
          <KatexMath math="(\omega-1)(\omega^2+\omega+1)=0" inline />
          입니다. <KatexMath math="\omega" inline />는 1이 아닌 복소수 세제곱근이므로{' '}
          <KatexMath math="\omega-1 \neq 0" inline />
          이고, 따라서 두 번째 인수인 <KatexMath math="1+\omega+\omega^2=0" inline />이 반드시
          성립합니다.
        </Typography>
      </Box>

      <Typography>
        지수 3처럼 원분 정수환의 유일 소인수분해를 쓰는 방법은 모든 소수 지수로 확장되지 못했습니다.{' '}
        <FermatLink to="ch-5">5장</FermatLink>에서는 이 한계를 넘어 현대 증명의 주인공이 된
        타원곡선과 준안정성을 살펴봅니다.
      </Typography>
    </Box>
  );
}
