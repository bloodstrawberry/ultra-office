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
  fourthToSquare: '\\begin{aligned}x^4+y^4&=w^4\\\\x^4+y^4&=(w^2)^2=z^2\\end{aligned}',
  strongTheorem: 'x^4+y^4=z^2',
  pythagoreanAsSquare: '(x^2)^2+(y^2)^2=z^2',
  pythagoreanFormula: 'a=m^2-n^2,\\quad b=2mn,\\quad c=m^2+n^2',
  pythagoreanCheck:
    '\\begin{aligned}a^2+b^2&=(m^2-n^2)^2+(2mn)^2\\\\&=(m^4-2m^2n^2+n^4)+4m^2n^2\\\\&=m^4+2m^2n^2+n^4=(m^2+n^2)^2=c^2\\end{aligned}',
  step1Param: 'x^2=m^2-n^2,\\quad y^2=2mn,\\quad z=m^2+n^2',
  step2Pythagorean: 'x^2+n^2=m^2',
  step2Mod4: 'x^2\\equiv 1,\\quad m^2\\equiv 1\\pmod{4}\\implies n^2\\equiv 0\\pmod{4}',
  step2Param: 'x=u^2-v^2,\\quad n=2uv,\\quad m=u^2+v^2',
  step3Substitute:
    '\\begin{aligned}y^2&=2mn=2m(2uv)=4uv m\\\\\\left(\\frac{y}{2}\\right)^2&=uvm\\end{aligned}',
  step3Squares: 'u=x_1^2,\\quad v=y_1^2,\\quad m=z_1^2',
  step4NewSolution:
    '\\begin{aligned}m&=u^2+v^2\\\\z_1^2&=(x_1^2)^2+(y_1^2)^2\\\\x_1^4+y_1^4&=z_1^2\\end{aligned}',
  step4Inequality: '0<z_1\\le z_1^2=m<m^2+n^2=z',
  infiniteChain: 'z > z_1 > z_2 > z_3 > \\cdots > 0',
};

const pythagoreanExamples = [
  { m: 2, n: 1, a: 3, b: 4, c: 5 },
  { m: 3, n: 2, a: 5, b: 12, c: 13 },
  { m: 4, n: 1, a: 15, b: 8, c: 17 },
  { m: 4, n: 3, a: 7, b: 24, c: 25 },
];

export function FermatExponentFour() {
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
        <FermatLink to="ch-2">2장</FermatLink>에서 모든 3 이상의 지수는 <strong>지수 4</strong>와{' '}
        <strong>홀수 소수 지수</strong>로 줄일 수 있음을 확인했습니다. 이 장에서는 페르마 자신이
        유일하게 남긴 완전한 증명인 지수 4의 경우를 따라가 봅니다. 핵심 도구는{' '}
        <FermatLink to="ch-3-1">원시 피타고라스 수 매개변수 공식</FermatLink>과 양의 정수가 끝없이
        작아질 수 없다는 성질을 이용한 <FermatLink to="ch-3-2">무한강하법</FermatLink>입니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          더 강한 명제로 바꾸기
        </Typography>
        <Typography>
          우리가 배제해야 할 원래 방정식은 양의 정수 x, y, w에 대한{' '}
          <KatexMath math="x^4+y^4=w^4" inline />
          입니다. 그런데 우변의 네제곱을 제곱의 제곱으로 묶고 <KatexMath math="z=w^2" inline />
          으로 놓으면, 우변이 네제곱이 아니라 그냥 제곱인 방정식이 됩니다.
        </Typography>
        <KatexMath math={EQ.fourthToSquare} />
        <Typography>
          따라서 아래 방정식에 양의 정수 해 (x, y, z)가 없음을 증명하면, 원래의 지수 4 방정식에도
          해가 없다는 결론이 즉시 따라옵니다.
        </Typography>
        <Box
          sx={{
            py: 1.5,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            bgcolor: 'background.neutral',
            fontSize: { xs: '1rem', sm: '1.25rem' },
          }}
        >
          <KatexMath math={EQ.strongTheorem} />
        </Box>
        <Typography>
          왜 굳이 우변을 <KatexMath math="z^4" inline /> 대신 <KatexMath math="z^2" inline />
          으로 느슨하게 바꿀까요? 첫째, 좌변의 <KatexMath math="x^4" inline />과{' '}
          <KatexMath math="y^4" inline />을 각각 <KatexMath math="(x^2)^2" inline />과{' '}
          <KatexMath math="(y^2)^2" inline />
          으로 보면 식 전체가 <strong>피타고라스 방정식</strong> 형태가 됩니다. 둘째, 증명 마지막에
          새로 만들어지는 작은 해의 우변이 네제곱수가 아니라 제곱수 형태로 나오기 때문에, 귀납적
          강하를 반복하려면 처음부터 우변을 <KatexMath math="z^2" inline />
          으로 두어야 앞뒤가 정확히 맞물립니다.
        </Typography>
        <KatexMath math={EQ.pythagoreanAsSquare} />
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          원시 피타고라스 수의 매개변수 공식
        </Typography>
        <Typography>
          양의 정수 a, b, c가 <KatexMath math="a^2+b^2=c^2" inline />을 만족하고{' '}
          <KatexMath math="\gcd(a,b,c)=1" inline />일 때, 이를 <strong>원시 피타고라스 수</strong>
          라고 부릅니다. 홀수를 제곱하면 4로 나눈 나머지가 1이고 짝수를 제곱하면 0이므로, a와 b가 둘
          다 홀수이면 <KatexMath math="a^2+b^2" inline />을 4로 나눈 나머지가 2가 되어 제곱수{' '}
          <KatexMath math="c^2" inline />이 될 수 없습니다. 따라서 a와 b 중 하나는 홀수, 다른 하나는
          짝수이고, c는 홀수입니다.
        </Typography>
        <Typography>
          a를 홀수, b를 짝수라고 정하면, 아래 조건을 만족하는 양의 정수{' '}
          <KatexMath math="m > n > 0" inline />이 유일하게 존재합니다.
        </Typography>
        <KatexMath math={EQ.pythagoreanFormula} />
        <Typography>
          여기서 m과 n은 <strong>서로소</strong>(<KatexMath math="\gcd(m,n)=1" inline />
          )이고, 두 수 중 <strong>하나는 홀수, 다른 하나는 짝수</strong>입니다. 실제로 이 공식을
          제곱해 더하면 항상 <KatexMath math="c^2" inline />이 됩니다.
        </Typography>
        <KatexMath math={EQ.pythagoreanCheck} />

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="원시 피타고라스 수 생성 예시"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">m, n (서로소, 홀짝 다름)</TableCell>
                <TableCell scope="col">홀수 a = m² − n²</TableCell>
                <TableCell scope="col">짝수 b = 2mn</TableCell>
                <TableCell scope="col">빗변 c = m² + n²</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pythagoreanExamples.map(({ m, n, a, b, c }) => (
                <TableRow key={`${m}-${n}`}>
                  <TableCell component="th" scope="row">
                    m = {m}, n = {n}
                  </TableCell>
                  <TableCell>{a}</TableCell>
                  <TableCell>{b}</TableCell>
                  <TableCell>{c}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          한 해에서 더 작은 해를 이끌어내기 (4단계 강하)
        </Typography>
        <Typography>
          이제 <KatexMath math="x^4+y^4=z^2" inline />을 만족하는 양의 정수 해 (x, y, z)가
          존재한다고 가정해 봅시다. x와 y에 공통인 소인수 p가 있다면 <KatexMath math="p^4" inline />
          이 <KatexMath math="z^2" inline />을 나누어 <KatexMath math="p^2" inline />이 z를
          나누므로, x와 y는 p로, z는 <KatexMath math="p^2" inline />
          으로 나눌 수 있습니다. 따라서 처음부터 <KatexMath math="\gcd(x,y)=1" inline />인{' '}
          <strong>원시해</strong>를 잡을 수 있습니다.
        </Typography>

        <Box
          sx={{
            p: 2,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 1.25,
          }}
        >
          <Typography component="h4" variant="subtitle2">
            1단계 · 첫 번째 피타고라스 매개변수화
          </Typography>
          <Typography>
            <KatexMath math="(x^2, y^2, z)" inline />는 원시 피타고라스 수입니다. 대칭성에 의해{' '}
            <KatexMath math="x^2" inline />을 홀수, <KatexMath math="y^2" inline />을 짝수로 둘 수
            있습니다. 그러면 서로소이고 홀짝이 다른 양의 정수 <KatexMath math="m > n > 0" inline />
            에 대해 다음과 같이 쓸 수 있습니다.
          </Typography>
          <KatexMath math={EQ.step1Param} />
        </Box>

        <Box
          sx={{
            p: 2,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 1.25,
          }}
        >
          <Typography component="h4" variant="subtitle2">
            2단계 · 두 번째 피타고라스 매개변수화
          </Typography>
          <Typography>
            첫째 식 <KatexMath math="x^2=m^2-n^2" inline />을 이항하면 또 다른 피타고라스 방정식이
            나타납니다.
          </Typography>
          <KatexMath math={EQ.step2Pythagorean} />
          <Typography>
            <KatexMath math="\gcd(m,n)=1" inline />
            이므로 <KatexMath math="(x, n, m)" inline /> 역시 원시 피타고라스 수입니다. 여기서 x가
            홀수이므로, 만약 n도 홀수라면 <KatexMath math="m^2=x^2+n^2" inline />을 4로 나눈
            나머지가 2가 되어 모순입니다. 따라서 <strong>n이 짝수, m이 홀수</strong>입니다.
          </Typography>
          <KatexMath math={EQ.step2Mod4} />
          <Typography>
            이제 원시 피타고라스 수 <KatexMath math="(x, n, m)" inline />에 공식을 한 번 더
            적용하면, 서로소이고 홀짝이 다른 양의 정수 <KatexMath math="u > v > 0" inline />을
            얻습니다.
          </Typography>
          <KatexMath math={EQ.step2Param} />
        </Box>

        <Box
          sx={{
            p: 2,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 1.25,
          }}
        >
          <Typography component="h4" variant="subtitle2">
            3단계 · 서로소인 세 수의 곱이 제곱수임을 이용하기
          </Typography>
          <Typography>
            1단계의 <KatexMath math="y^2=2mn" inline />에 2단계의 <KatexMath math="n=2uv" inline />
            를 대입한 뒤 양변을 4로 나눕니다. (y가 짝수이므로 <KatexMath math="y/2" inline />는 양의
            정수입니다.)
          </Typography>
          <KatexMath math={EQ.step3Substitute} />
          <Typography>
            우변의 세 수 u, v, m은 쌍마다 서로소입니다. <KatexMath math="\gcd(u,v)=1" inline />
            이고, <KatexMath math="m=u^2+v^2" inline />
            이므로 u와 m의 공약수는 <KatexMath math="v^2" inline />도 나누어야 해서 1뿐이며,
            마찬가지로 v와 m의 최대공약수도 1이기 때문입니다.
          </Typography>
          <Typography>
            <strong>쌍마다 서로소인 양의 정수들의 곱이 제곱수이면, 각 수가 스스로 제곱수</strong>
            여야 합니다. 소인수분해에서 각 소인수가 u, v, m 중 오직 한 곳에만 들어 있으므로, 전체
            곱에서 지수가 짝수가 되려면 각 수 안에서도 지수가 짝수여야 하기 때문입니다. 따라서 양의
            정수 <KatexMath math="x_1, y_1, z_1" inline />에 대해 다음과 같이 쓸 수 있습니다.
          </Typography>
          <KatexMath math={EQ.step3Squares} />
        </Box>

        <Box
          sx={{
            p: 2,
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: 1.25,
          }}
        >
          <Typography component="h4" variant="subtitle2">
            4단계 · 더 작은 새 해의 탄생
          </Typography>
          <Typography>
            3단계의 <KatexMath math="u=x_1^2, v=y_1^2, m=z_1^2" inline />을 2단계의 관계식{' '}
            <KatexMath math="m=u^2+v^2" inline />에 그대로 대입합니다.
          </Typography>
          <KatexMath math={EQ.step4NewSolution} />
          <Typography>
            놀랍게도 <KatexMath math="(x_1, y_1, z_1)" inline />은 처음과 똑같은 방정식{' '}
            <KatexMath math="x^4+y^4=z^2" inline />의 또 다른 양의 정수 해입니다! 게다가 우변의 밑인{' '}
            <KatexMath math="z_1" inline />과 원래의 z를 비교하면 확실히 더 작아졌습니다.
          </Typography>
          <KatexMath math={EQ.step4Inequality} />
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          무한강하법과 모순
        </Typography>
        <Typography>
          만약 <KatexMath math="x^4+y^4=z^2" inline />을 만족하는 양의 정수 해 (x, y, z)가 단
          하나라도 존재한다면, 위 4단계 과정을 적용해 <KatexMath math="z_1 < z" inline />인 새 해{' '}
          <KatexMath math="(x_1, y_1, z_1)" inline />을 얻습니다. 이 새 해에 다시 같은 과정을
          적용하면 <KatexMath math="z_2 < z_1" inline />인 해{' '}
          <KatexMath math="(x_2, y_2, z_2)" inline />를 얻고, 이를 끝없이 반복할 수 있습니다.
        </Typography>
        <KatexMath math={EQ.infiniteChain} />
        <Box sx={{ px: 2, py: 1.5, borderRadius: 2, bgcolor: 'background.neutral' }}>
          <Typography>
            하지만 0보다 큰 정수는 유한 번만 줄어들 수 있습니다. (이를{' '}
            <FermatLink to="ch-3-2">자연수의 정렬 원리</FermatLink>라고도 부릅니다: 공집합이 아닌
            양의 정수 집합에는 가장 작은 원소가 반드시 존재합니다.) 끝없이 작아지는 양의 정수열은
            존재할 수 없으므로, 처음에 해가 존재한다는 가정 자체가 거짓입니다. 따라서{' '}
            <strong>
              <KatexMath math="x^4+y^4=z^2" inline /> 및 <KatexMath math="x^4+y^4=w^4" inline />은
              양의 정수 해를 갖지 않습니다.
            </strong>
          </Typography>
        </Box>
      </Box>

      <FermatSubpageCards subpageIds={['ch-3-1', 'ch-3-2']} />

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
          확인 문제 · 왜 처음부터 x⁴ + y⁴ = z⁴ 대신 x⁴ + y⁴ = z²을 증명했을까요?
        </Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          4단계에서 <KatexMath math="m=u^2+v^2" inline />에{' '}
          <KatexMath math="u=x_1^2, v=y_1^2, m=z_1^2" inline />을 대입했을 때 얻어지는 새 식은{' '}
          <KatexMath math="x_1^4+y_1^4=z_1^2" inline />
          입니다. 우변의 <KatexMath math="z_1^2" inline />은 제곱수일 뿐 네제곱수라는 보장이
          없습니다. 따라서 강하 과정을 다시 반복하려면 출발 명제의 우변도 네제곱수가 아닌 제곱수{' '}
          <KatexMath math="z^2" inline />
          이어야 논리가 닫힙니다.
        </Typography>
      </Box>

      <Typography>
        지수 4(그리고 모든 4의 배수 지수)가 해결되었습니다. <FermatLink to="ch-4">4장</FermatLink>
        에서는 가장 작은 홀수 소수인 지수 3을 아이젠슈타인 정수 위에서 증명합니다.
      </Typography>
    </Box>
  );
}
