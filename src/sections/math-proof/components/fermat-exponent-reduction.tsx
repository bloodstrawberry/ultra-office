import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';

import { KatexMath } from 'src/components/katex/katex-math';

import { FermatLink, FermatSubpageCards } from './fermat-navigation-context';

const reductionExamples = [
  { exponent: 10, reducedExponent: 5, power: 2 },
  { exponent: 12, reducedExponent: 3, power: 4 },
  { exponent: 12, reducedExponent: 4, power: 3 },
  { exponent: 16, reducedExponent: 4, power: 4 },
  { exponent: 7, reducedExponent: 7, power: 1 },
];

export function FermatExponentReduction() {
  return (
    <Stack spacing={{ xs: 3, sm: 4 }} sx={{ '& p': { lineHeight: 1.8, wordBreak: 'keep-all' } }}>
      <Typography>
        지수가 3 이상인 어떤 반례가 있다고 가정해 봅시다. 먼저 세 수를 같은 수로 나눠도 등식이
        유지되는지 살펴봅니다. 그런 다음 각 거듭제곱을 묶어, 원래 반례가 있었다면 더 다루기 쉬운
        지수에도 반례가 생긴다는 것을 보이겠습니다.
      </Typography>

      <Stack component="section" spacing={1.25}>
        <Typography component="h3" variant="h6">
          세 수를 최대공약수로 나누기
        </Typography>
        <Typography>
          양의 정수 a, b, c가 같은 지수 n에 대해 등식을 만족한다고 가정합니다. 세 수의 최대공약수를
          d라고 하면, a = dx, b = dy, c = dz인 양의 정수 x, y, z를 얻습니다.
        </Typography>
        <KatexMath
          math={
            '\\begin{aligned}(dx)^n+(dy)^n&=(dz)^n\\\\d^n(x^n+y^n)&=d^n z^n\\\\x^n+y^n&=z^n\\end{aligned}'
          }
        />
        <Typography>
          각 밑에 들어 있는 d가 거듭제곱을 거치면 공통 인수 d의 n제곱이 됩니다. 양변을 이 인수로
          나누면 지수 n은 그대로이고 세 밑만 x, y, z로 바뀝니다. 만약 x, y, z에 1보다 큰 공약수 t가
          남았다면, 원래 세 수에 d × t라는 더 큰 공약수가 있었다는 뜻입니다. 따라서 새 해의
          최대공약수는 1입니다. 이런 해를 <strong>원시해</strong>라고 부릅니다.
        </Typography>

        <Typography component="h4" variant="subtitle2" sx={{ pt: 0.75 }}>
          예시 · (18, 24, 30)에서 (3, 4, 5)로
        </Typography>
        <Typography>
          실제 해가 있는 지수 2에서 계산해 봅시다. 18, 24, 30은 각각 6 × 3, 6 × 4, 6 × 5이고,
          최대공약수는 6입니다. 식 전체에서는 6이 제곱되어 공통 인수 36이 됩니다.
        </Typography>
        <KatexMath
          math={
            '\\begin{aligned}18^2+24^2&=30^2\\\\36(3^2+4^2)&=36\\cdot5^2\\\\9+16&=25\\end{aligned}'
          }
        />
        <Typography>
          양변을 36으로 나누면 밑이 6분의 1로 줄고, 3, 4, 5의 최대공약수는 1입니다. 지수 n에서 같은
          방법을 쓰면 밑은 d로, 식의 양변은 d의 n제곱으로 나눕니다.
        </Typography>

        <Stack component="section" spacing={1.25}>
          <Typography component="h4" variant="subtitle2" sx={{ pt: 0.75 }}>
            페르마 방정식의 원시해는 두 수씩 골라도 서로소입니다
          </Typography>
          <Typography>
            <FermatLink to="ch-2-1">두 수가 서로소</FermatLink>라는 말은 그 두 수의 최대공약수가
            1이라는 뜻입니다. 세 수가 <FermatLink to="ch-2-1">쌍마다 서로소</FermatLink>이려면
            가능한 세 쌍이 모두 이 조건을 만족해야 합니다. 예를 들어 6, 10, 15의 최대공약수는
            1이지만, 6과 10은 2를, 6과 15는 3을, 10과 15는 5를 함께 가집니다. 6과 10의 거듭제곱은
            짝수이고 15의 거듭제곱은 홀수이므로, 이 세 수로는 방정식의 양변을 같게 만들 수 없습니다.
          </Typography>

          <Stack component="section" spacing={1.25}>
            <Typography component="h5" variant="subtitle2">
              세 쌍의 최대공약수가 각각 1임을 증명하기
            </Typography>
            <Typography>
              <strong>앞에서 얻은 결론.</strong> 최대공약수로 나눠 얻은 세 양의 정수를 이 증명에서는
              다시 a, b, c라고 부릅니다. 이 세 수는 방정식을 만족하고, 세 수의 최대공약수(기호로{' '}
              <FermatLink to="ch-0">gcd</FermatLink>, 영어 Greatest Common Divisor의 약자)는 이미
              1입니다.
            </Typography>
            <KatexMath math={'a^n+b^n=c^n,\\quad \\gcd(a,b,c)=1'} />

            <Typography>
              <strong>이제 보일 것.</strong> a와 b, b와 c, c와 a를 각각 한 쌍으로 보면, 각 쌍의
              최대공약수도 1입니다.
            </Typography>
            <KatexMath math={'\\gcd(a,b)=\\gcd(b,c)=\\gcd(c,a)=1'} />

            <Typography component="h6" variant="subtitle2">
              a와 b의 최대공약수가 1인 이유
            </Typography>
            <Typography>
              a와 b의 최대공약수가 1보다 크다고 가정해 봅시다. 그러면 그 최대공약수의 소인수인 소수
              p를 하나 고를 수 있습니다. 예를 들어 최대공약수가 6이라면 p로 2나 3을 고를 수
              있습니다. p는 a와 b를 모두 나누므로, 어떤 양의 정수 u, v에 대해 a = pu, b = pv입니다.
            </Typography>
            <KatexMath
              math={
                '\\begin{aligned}c^n&=a^n+b^n\\\\&=(pu)^n+(pv)^n\\\\&=p^n(u^n+v^n)\\end{aligned}'
              }
            />
            <Typography>
              마지막 줄에서 cⁿ은 p의 배수입니다. 거듭제곱의 밑은 반복해서 곱하는 수이므로, cⁿ의 밑은
              c입니다. <FermatLink to="ch-2-1">산술의 기본정리와 유클리드 보조정리</FermatLink>에
              따라 c에 소인수 p가 없다면 c를 아무리 곱해도 p가 새로 생기지 않습니다. 따라서{' '}
              <strong>c도 p의 배수</strong>입니다.
            </Typography>
            <Typography>
              이제 p가 a, b, c를 모두 나눕니다. p는 1보다 크므로, 세 수의 최대공약수가 1이라는
              출발점과 모순됩니다. 따라서 a와 b의 최대공약수는 1입니다.
            </Typography>

            <Typography component="h6" variant="subtitle2">
              b와 c, c와 a에도 같은 논리 적용하기
            </Typography>
            <Typography>
              <strong>b와 c.</strong> 두 수에 공통인 소인수 p가 있다면 cⁿ과 bⁿ 모두 p의 배수입니다.
              아래 첫 식에 따라 그 차인 aⁿ도 p의 배수이므로 a도 p의 배수입니다.
            </Typography>
            <Typography>
              <strong>c와 a.</strong> 두 수에 공통인 소인수 p가 있다면 cⁿ과 aⁿ 모두 p의 배수입니다.
              아래 둘째 식에 따라 그 차인 bⁿ도 p의 배수이므로 b도 p의 배수입니다.
            </Typography>
            <KatexMath math={'\\begin{aligned}a^n&=c^n-b^n\\\\b^n&=c^n-a^n\\end{aligned}'} />
            <Box sx={{ px: 2, py: 1.5, borderRadius: 2, bgcolor: 'background.neutral' }}>
              <Typography>
                어느 쌍에서 시작해도 공통인 소수 p가 세 수 모두를 나누게 됩니다. 이는 세 수의
                최대공약수가 1이라는 조건과 모순이므로, <strong>세 쌍의 최대공약수는 모두 1</strong>
                입니다.
              </Typography>
            </Box>
          </Stack>

          <Typography component="h5" variant="subtitle2">
            예시 1 · 6과 8이 짝수일 때 세 번째 수도 짝수일까?
          </Typography>
          <Typography>
            계산을 보기 위해 지수 2를 사용합니다. 6과 8은 둘 다 2의 배수이므로 제곱한 36과 64도 2의
            배수입니다. 두 제곱의 합인 100도 짝수입니다.
          </Typography>
          <KatexMath math="6^2+8^2=36+64=100=10^2" />
          <Typography>
            따라서 100을 제곱으로 만드는 밑 10도 짝수여야 합니다. 홀수를 제곱하면 여전히 홀수이기
            때문입니다. 처음에 6과 8에서 확인한 공약수 2가 세 번째 수인 10에도 나타납니다. 그래서
            (6, 8, 10)의 최대공약수는 2입니다. 2로 나누어 얻은 원시해 (3, 4, 5)를 확인하면 3과 4,
            3과 5, 4와 5의 최대공약수가 모두 1입니다.
          </Typography>

          <Typography component="h5" variant="subtitle2">
            예시 2 · 등호 양쪽의 두 수가 3의 배수라면?
          </Typography>
          <Typography>
            이번에는 9² + 12² = 15²에서 9와 15를 고릅니다. 두 수가 등호의 양쪽에 있어도 9²을
            오른쪽으로 옮기면 두 제곱을 뺄 수 있습니다.
          </Typography>
          <KatexMath math="15^2-9^2=225-81=144=12^2" />
          <Typography>
            225와 81이 모두 3의 배수이므로 그 차인 144도 3의 배수입니다. 3의 배수인 완전제곱에서
            제곱하기 전의 밑에도 소인수 3이 들어 있으므로, 남은 수 12도 3으로 나누어떨어집니다.
          </Typography>

          <Typography component="h5" variant="subtitle2">
            예시 3 · 지수 3에서 세 번째 수가 가질 조건
          </Typography>
          <Typography>
            6³ + 9³ = z³을 만족하는 양의 정수 z가 있다고 가정해 봅시다. 6과 9가 모두 3의 배수이므로
            그 세제곱의 합인 945도 3의 배수입니다.
          </Typography>
          <KatexMath math="6^3+9^3=216+729=945=3\cdot315" />
          <Typography>
            그러면 z도 3의 배수여야 합니다. 소인수분해에서 z³은 같은 z를 세 번 곱한 것이므로, z에
            없는 소인수 3이 z³에 새로 생길 수 없기 때문입니다. 실제로 945는 9³과 10³ 사이에 있어 이
            예에서는 정수 z가 존재하지 않습니다. 여기서 얻은 것은{' '}
            <strong>해가 있다면 그 해가 만족해야 할 조건</strong>입니다.
          </Typography>

          <Typography component="h5" variant="subtitle2">
            공약수의 소인수 고르기와 거듭제곱 계산
          </Typography>

          <Typography component="h6" variant="subtitle2" sx={{ pt: 0.75 }}>
            예시 · 12와 18의 공약수 6에서 소수 3 고르기
          </Typography>
          <Typography>
            12는 6 × 2이고 18은 6 × 3이므로, 6은 두 수의 공약수입니다. 6은 2 × 3이므로 그 소인수인
            2와 3 중 하나를 고를 수 있습니다. 여기서는 p를 3으로 잡습니다. 12는 3 × 4이고 18은 3 ×
            6이므로, 고른 소수 3이 두 수를 모두 나눕니다.
          </Typography>
          <Typography>
            두 수를 제곱해도 각각 3을 인수로 꺼낼 수 있습니다. 예를 들어 12²은 (3 × 4) × (3 ×
            4)이므로, 3 하나를 꺼내면 나머지는 3 × 4 × 4 = 48입니다.
          </Typography>
          <KatexMath
            math={
              '\\begin{aligned}12^2=(3\\cdot4)^2&=3\\cdot48\\\\18^2=(3\\cdot6)^2&=3\\cdot108\\end{aligned}'
            }
          />
          <Typography>
            이제 18²을 3이 108개 있는 수로, 12²을 3이 48개 있는 수로 생각할 수 있습니다. 더하면 3이
            156개, 빼면 3이 60개 남습니다. 어느 쪽이든 3과 정수의 곱이므로 3으로 나누어떨어집니다.
          </Typography>
          <KatexMath
            math={
              '\\begin{aligned}18^2+12^2&=3(108+48)=3\\cdot156\\\\18^2-12^2&=3(108-48)=3\\cdot60\\end{aligned}'
            }
          />
          <Typography>
            일반적으로 같은 p의 배수 두 개를 pA, pB라고 쓰면, 합은 p(A + B)이고 차는 p(A − B)입니다.
            A와 B가 정수이면 A + B와 A − B도 정수이므로, 합과 차는 여전히 p의 배수입니다.
          </Typography>

          <Typography component="h6" variant="subtitle2" sx={{ pt: 0.75 }}>
            세제곱과 n제곱에서 p 묶기
          </Typography>
          <Typography>
            x와 y가 p의 배수라면 x = pa, y = pb로 쓸 수 있습니다. a와 b는 각각 x와 y를 p로 나눈 정수
            몫입니다. x를 세제곱하면 (pa)를 세 번 곱하므로 p도 세 번 곱해집니다. 그중 하나를 밖으로
            꺼내면 괄호 안에 p²이 남습니다.
          </Typography>
          <KatexMath
            math={
              '\\begin{aligned}x^3&=(pa)(pa)(pa)\\\\&=p^3a^3=p(p^2a^3)\\\\y^3&=p^3b^3=p(p^2b^3)\\end{aligned}'
            }
          />
          <Typography>
            이제 두 항 앞에 공통으로 p가 있으므로, 합과 차에서 p를 한 번씩 묶을 수 있습니다.
          </Typography>
          <KatexMath
            math={
              '\\begin{aligned}x^3+y^3&=p(p^2a^3)+p(p^2b^3)\\\\&=p\\bigl[p^2(a^3+b^3)\\bigr]\\\\[4pt]x^3-y^3&=p(p^2a^3)-p(p^2b^3)\\\\&=p\\bigl[p^2(a^3-b^3)\\bigr]\\end{aligned}'
            }
          />
          <Typography>
            같은 방법으로 (pa)를 n번 곱하면 각 (pa)에서 p를 하나씩 꺼내 pⁿ을 얻습니다. xⁿ = pⁿaⁿ, yⁿ
            = pⁿbⁿ을 대입한 뒤 p 한 개를 밖으로 꺼내면 다음과 같습니다. ±에서 +를 고르면 합이고, −를
            고르면 차입니다.
          </Typography>
          <KatexMath
            math={
              '\\begin{aligned}x^n\\pm y^n&=p^n(a^n\\pm b^n)\\\\&=p\\bigl[p^{n-1}(a^n\\pm b^n)\\bigr]\\end{aligned}'
            }
          />
          <Typography>
            대괄호 안의 값이 정수이므로, 합과 차는 둘 다 p의 배수입니다. pⁿ 전체를 묶을 수도 있지만,
            p로 나누어떨어진다는 것을 보이려면 p 한 개면 충분합니다.
          </Typography>
          <Typography>
            거듭제곱에서 <strong>밑</strong>은 반복해서 곱하는 수입니다. 12² = 12 × 12에서 밑은
            12이고 지수는 2입니다. 거듭제곱이 소수 p의 배수라면 밑도 p의 배수입니다. 여기서 p가
            소수라는 점이 필요합니다. 예를 들어 2² = 4는 4로 나누어떨어지지만, 밑 2는 4로
            나누어떨어지지 않습니다.
          </Typography>
        </Stack>
      </Stack>

      <Stack component="section" spacing={1.25}>
        <Typography component="h3" variant="h6">
          지수를 약수로 줄이기
        </Typography>
        <Typography>
          m이 n의 약수여서 n = m × k로 쓸 수 있다고 합시다. x의 n제곱을 x의 k제곱의 m제곱으로
          묶으면, 지수 n의 해에서 지수 m의 해를 얻습니다.
        </Typography>
        <KatexMath
          math={'\\begin{aligned}x^n+y^n&=z^n\\\\(x^k)^m+(y^k)^m&=(z^k)^m\\end{aligned}'}
        />
        <Typography>
          예를 들어 15 = 3 × 5입니다. 지수 15의 해 (x, y, z)가 있다고 가정하고, 세 밑을 5제곱한 뒤
          각각 다시 세제곱하면 원래 식과 정확히 같아집니다.
        </Typography>
        <KatexMath
          math={'\\begin{aligned}x^{15}+y^{15}&=z^{15}\\\\(x^5)^3+(y^5)^3&=(z^5)^3\\end{aligned}'}
        />
        <Typography>
          그러면 지수 3에는 (x의 5제곱, y의 5제곱, z의 5제곱)이라는 해가 생깁니다.{' '}
          <strong>
            지수 3의 해가 없다고 증명하면 지수 15의 해도 없다고 결론 내릴 수 있습니다.
          </strong>{' '}
          지수 15의 해가 없다는 사실만으로는 지수 3의 해를 배제할 수 없습니다. 지수 3의 임의의
          해에서 각 밑이 5제곱수라는 보장이 없기 때문입니다.
        </Typography>
        <Typography>
          세 밑을 같은 양의 정수 지수로 거듭제곱해도 각 밑을 나누는 소수는 그대로입니다. 따라서
          원시해로 시작하면, 지수를 줄여 얻는 해도 원시해입니다.
        </Typography>
      </Stack>

      <Stack component="section" spacing={1.25}>
        <Typography component="h3" variant="h6">
          왜 지수 4와 홀수 소수면 충분할까?
        </Typography>
        <Typography>3 이상의 정수 n을 소인수분해하면 다음 두 경우가 나옵니다.</Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
            gap: 1.5,
          }}
        >
          <Stack spacing={1} sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 2 }}>
            <Typography component="h4" variant="subtitle2">
              홀수 소인수가 있는 경우
            </Typography>
            <Typography variant="body2">
              그중 하나를 p라고 하면 p는 n의 약수입니다. 예를 들어 10 = 2 × 5에서는 세 밑을 제곱해
              지수 5로 줄일 수 있습니다.
            </Typography>
          </Stack>
          <Stack spacing={1} sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 2 }}>
            <Typography component="h4" variant="subtitle2">
              홀수 소인수가 없는 경우
            </Typography>
            <Typography variant="body2">
              n은 2의 거듭제곱입니다. n이 3 이상이면 4, 8, 16, … 중 하나이고, 모두 4로
              나누어떨어집니다. 예를 들어 16 = 4 × 4에서는 세 밑을 4제곱해 지수 4로 줄입니다.
            </Typography>
          </Stack>
        </Box>
        <Typography>
          12는 3과 4로 모두 나누어떨어집니다. 12 = 3 × 4로 묶으면 지수 3, 12 = 4 × 3으로 묶으면 지수
          4의 해를 얻습니다. 둘 중 한 지수에서 해가 없음을 보여도 지수 12를 배제할 수 있습니다. 이미
          7처럼 홀수 소수인 경우에는 그대로 다룹니다.
        </Typography>
        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="지수를 줄이는 예시"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">원래 지수 n</TableCell>
                <TableCell scope="col">묶은 뒤 지수 m</TableCell>
                <TableCell scope="col">각 밑의 변화</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reductionExamples.map(({ exponent, reducedExponent, power }) => (
                <TableRow key={exponent + '-' + reducedExponent}>
                  <TableCell component="th" scope="row">
                    {exponent}
                  </TableCell>
                  <TableCell>{reducedExponent}</TableCell>
                  <TableCell>{power === 1 ? '그대로' : power + '제곱'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
        <Typography>
          어떤 지수 n에서 반례가 있다면, 원시해로 바꾼 뒤 지수 4 또는 홀수 소수 지수의 원시해를 얻을
          수 있습니다. 따라서{' '}
          <strong>지수 4와 모든 홀수 소수 지수에서 원시해가 없음을 보이면</strong> 처음 가정한
          반례도 존재할 수 없습니다.
        </Typography>
      </Stack>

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
        <Box component="summary">확인 문제 · 지수 8을 4와 2로 각각 줄일 수 있을까요?</Box>
        <Typography variant="body2" sx={{ mt: 1 }}>
          둘 다 가능합니다. 8 = 4 × 2이므로 밑을 제곱하면 지수 4가 되고, 8 = 2 × 4이므로 밑을
          4제곱하면 지수 2가 됩니다.
        </Typography>
        <KatexMath
          math={
            '\\begin{aligned}(x^2)^4+(y^2)^4&=(z^2)^4\\\\(x^4)^2+(y^4)^2&=(z^4)^2\\end{aligned}'
          }
        />
        <Typography variant="body2">
          지수 4에서 해가 없음을 보이면 지수 8도 배제할 수 있습니다. 지수 2에서는 (3, 4, 5)처럼 해가
          이미 알려져 있습니다. 지수 2로 줄여서 모순을 얻으려면 세 밑이 모두 4제곱수인 해를 따로
          배제해야 합니다.
        </Typography>
      </Box>

      <FermatSubpageCards subpageIds={['ch-2-1']} />

      <Typography>
        <FermatLink to="ch-3">3장</FermatLink>에서는 <FermatLink to="ch-3-2">무한강하법</FermatLink>
        으로 지수 4에서 해가 없음을 증명합니다.
      </Typography>
    </Stack>
  );
}
