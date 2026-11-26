import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';

import { KatexMath } from 'src/components/katex/katex-math';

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

        <Typography component="h4" variant="subtitle2" sx={{ pt: 0.75 }}>
          페르마 방정식의 원시해는 두 수씩 골라도 서로소입니다
        </Typography>
        <Typography>
          세 수의 최대공약수가 1이어도, 세 수에서 두 수만 고르면 공약수가 있을 수 있습니다. 예를
          들어 6, 10, 15의 최대공약수는 1입니다. 6과 10은 2를, 6과 15는 3을, 10과 15는 5를 공약수로
          가집니다. 이 세 수를 순서대로 페르마 방정식에 넣으면 왼쪽은 짝수이고 오른쪽은 홀수여서
          등식이 성립할 수 없습니다.
        </Typography>
        <Typography>
          실제로 등식을 만족하는 원시해에서는 이야기가 달라집니다. 소수 p가 x와 y를 둘 다 나누면 x의
          n제곱과 y의 n제곱도 나누므로, 그 합인 z의 n제곱도 나눕니다. 소수가 거듭제곱을 나누면 밑의
          소인수여야 하므로 p는 z도 나눕니다. 그러면 p가 세 수의 공약수여서 원시해라는 가정과
          모순됩니다. x와 z가 공약수를 가지는 경우에는 y의 n제곱을 두 거듭제곱의 차로 쓰면 같은
          결론을 얻고, y와 z의 경우도 마찬가지입니다.
        </Typography>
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

      <Typography>3장에서는 무한강하법으로 지수 4에서 해가 없음을 증명합니다.</Typography>
    </Stack>
  );
}
