import type { ReactNode } from 'react';

import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';

import { KatexMath } from 'src/components/katex/katex-math';

import { FermatLink } from './fermat-navigation-context';

const divisibilityRows: {
  id: string;
  symbol: ReactNode;
  reading: string;
  meaning: ReactNode;
  example: ReactNode;
}[] = [
  {
    id: 'power',
    symbol: <KatexMath math="a^n" inline />,
    reading: 'a의 n제곱 (거듭제곱)',
    meaning: (
      <>
        <strong>밑(base)</strong> a를 <strong>지수(exponent)</strong> n번 반복해 곱한 값. 지수법칙{' '}
        <KatexMath math="(a^k)^m=a^{km}" inline /> 성립 (<FermatLink to="ch-2">2장</FermatLink>)
      </>
    ),
    example: <KatexMath math="2^4 = 2\times 2\times 2\times 2 = 16" inline />,
  },
  {
    id: 'divides',
    symbol: <KatexMath math="d \mid a" inline />,
    reading: 'd가 a를 나눈다',
    meaning: (
      <>
        a를 d로 나누면 나머지가 0이다 (d는 a의 <strong>약수</strong>, a는 d의 <strong>배수</strong>,
        즉 <KatexMath math="a=dk" inline />인 정수 k가 존재)
      </>
    ),
    example: (
      <>
        <KatexMath math="3 \mid 12" inline />, <KatexMath math="2 \mid B" inline /> (B는 짝수)
      </>
    ),
  },
  {
    id: 'not-divides',
    symbol: <KatexMath math="d \nmid a" inline />,
    reading: 'd가 a를 나누지 않는다',
    meaning: 'a가 d로 나누어떨어지지 않고 나머지가 남는다',
    example: (
      <>
        <KatexMath math="5 \nmid 12" inline />, <KatexMath math="\ell \nmid N_E" inline />
      </>
    ),
  },
  {
    id: 'gcd',
    symbol: <KatexMath math="\gcd(a,b)" inline />,
    reading: 'a와 b의 최대공약수',
    meaning: (
      <>
        영어 <strong>G</strong>reatest <strong>C</strong>ommon <strong>D</strong>ivisor의 약자. 두
        (또는 세) 정수의 공통된 양의 약수 중 가장 큰 수 (<FermatLink to="ch-2">2장</FermatLink>,{' '}
        <FermatLink to="ch-2-1">2-1</FermatLink>)
      </>
    ),
    example: (
      <>
        <KatexMath math="\gcd(12,18)=6" inline />, <KatexMath math="\gcd(18,24,30)=6" inline />
      </>
    ),
  },
  {
    id: 'coprime',
    symbol: <KatexMath math="\gcd(a,b)=1" inline />,
    reading: '서로소 (Coprime)',
    meaning: (
      <>
        두 수의 공약수가 1뿐인 관계. 세 수에서 어느 두 수를 골라도 서로소이면{' '}
        <FermatLink to="ch-2-1">쌍마다 서로소</FermatLink>라고 함
      </>
    ),
    example: <KatexMath math="\gcd(3,4)=\gcd(4,5)=\gcd(5,3)=1" inline />,
  },
  {
    id: 'mod',
    symbol: <KatexMath math="a \equiv b \pmod{m}" inline />,
    reading: '법 m에 대해 a와 b는 합동',
    meaning: (
      <>
        <strong>mod</strong>는 modulo(‘~로 나눈 나머지 기준’)의 약자. a와 b를 양의 정수 m(
        <strong>법 · modulus</strong>)으로 나눈 나머지가 같다, 즉{' '}
        <KatexMath math="m\mid(a-b)" inline /> (<FermatLink to="ch-4-1">4-1</FermatLink>)
      </>
    ),
    example: (
      <>
        <KatexMath math="17 \equiv 2 \pmod{5}" inline />,{' '}
        <KatexMath math="8 \equiv -1 \pmod{9}" inline />
      </>
    ),
  },
  {
    id: 'valuation',
    symbol: <KatexMath math="v_\ell(n)" inline />,
    reading: '소수 ℓ의 지수 (ℓ-진 부치)',
    meaning: (
      <>
        정수 n을 소인수분해했을 때 소수 <KatexMath math="\ell" inline />이 곱해진 횟수(지수) (
        <FermatLink to="ch-8">8장</FermatLink>, <FermatLink to="ch-8-1">8-1</FermatLink>)
      </>
    ),
    example: <KatexMath math="72=2^3\cdot 3^2\implies v_2(72)=3,\;v_3(72)=2" inline />,
  },
  {
    id: 'rad',
    symbol: <KatexMath math="\operatorname{rad}(n)" inline />,
    reading: 'n의 근기 (Radical)',
    meaning: (
      <>
        영어 <strong>rad</strong>ical의 약자. n을 나누는 서로 다른 소인수들을 지수 없이{' '}
        <strong>한 번씩만 곱한 수</strong>(제곱 인수가 없는 수) (
        <FermatLink to="ch-5">5장</FermatLink>, <FermatLink to="ch-8">8장</FermatLink>)
      </>
    ),
    example: (
      <KatexMath math="\operatorname{rad}(72)=\operatorname{rad}(2^3\cdot 3^2)=2\cdot 3=6" inline />
    ),
  },
];

const numberSystemRows: {
  id: string;
  symbol: ReactNode;
  name: string;
  description: ReactNode;
}[] = [
  {
    id: 'N',
    symbol: <KatexMath math="\mathbb{N}" inline />,
    name: '자연수 (양의 정수)',
    description: (
      <>
        <KatexMath math="\{1, 2, 3, 4, \dots\}" inline /> (Natural numbers). 페르마의 마지막
        정리에서 해 <KatexMath math="a,b,c" inline />를 찾는 범위 (
        <FermatLink to="ch-1">1장</FermatLink>, <FermatLink to="ch-3-2">3-2</FermatLink>)
      </>
    ),
  },
  {
    id: 'Z',
    symbol: <KatexMath math="\mathbb{Z}" inline />,
    name: '정수 (Integers)',
    description: (
      <>
        <KatexMath math="\{\dots, -2, -1, 0, 1, 2, \dots\}" inline /> (독일어 Zahlen에서 유래).
        덧셈, 뺄셈, 곱셈이 닫혀 있는 가장 기본적인 정수환
      </>
    ),
  },
  {
    id: 'Q',
    symbol: <KatexMath math="\mathbb{Q}" inline />,
    name: '유리수 (Rational numbers)',
    description: (
      <>
        정수 분의 정수 <KatexMath math="b/a" inline /> (<KatexMath math="a\neq 0" inline />) 꼴의
        분수 전체 (Quotient에서 유래). 사칙연산이 모두 가능한 체(Field) (
        <FermatLink to="ch-1-1">1-1</FermatLink>)
      </>
    ),
  },
  {
    id: 'R-C',
    symbol: <KatexMath math="\mathbb{R},\;\mathbb{C}" inline />,
    name: '실수와 복소수',
    description: (
      <>
        수직선 위의 모든 실수 <KatexMath math="\mathbb{R}" inline />과 허수단위{' '}
        <KatexMath math="i=\sqrt{-1}" inline />을 포함한 복소수{' '}
        <KatexMath math="\mathbb{C}=\{x+iy\mid x,y\in\mathbb{R}\}" inline />
      </>
    ),
  },
  {
    id: 'Q-bar',
    symbol: <KatexMath math="\overline{\mathbb{Q}}" inline />,
    name: '대수적 수 전체 (유리수 대수적 폐체)',
    description: (
      <>
        유리수 계수 다항방정식 <KatexMath math="a_n x^n+\cdots+a_0=0" inline />의 해가 될 수 있는
        모든 복소수 근들의 집합 (<FermatLink to="ch-7">7장</FermatLink>,{' '}
        <FermatLink to="ch-7-1">7-1</FermatLink>)
      </>
    ),
  },
  {
    id: 'Z-omega',
    symbol: <KatexMath math="\mathbb{Z}[\omega],\;\mathbb{Z}[\zeta_p]" inline />,
    name: '아이젠슈타인 정수환 · 원분 정수환',
    description: (
      <>
        정수 <KatexMath math="\mathbb{Z}" inline />에 1의 세제곱근{' '}
        <KatexMath math="\omega=(-1+\sqrt{-3})/2" inline /> 또는 p제곱근{' '}
        <KatexMath math="\zeta_p=e^{2\pi i/p}" inline />를 덧붙여 확장한 수 체계 (
        <FermatLink to="ch-4">4장</FermatLink>, <FermatLink to="ch-4-2">4-2</FermatLink>,{' '}
        <FermatLink to="ch-5-1">5-1</FermatLink>)
      </>
    ),
  },
  {
    id: 'F-p',
    symbol: <KatexMath math="\mathbb{F}_p\;\text{또는}\;\mathbb{Z}/p\mathbb{Z}" inline />,
    name: '유한체 (법 p 나머지 체)',
    description: (
      <>
        소수 p로 나눈 나머지 <KatexMath math="\{0, 1, \dots, p-1\}" inline /> 위에서 사칙연산(역수를
        이용한 나눗셈 포함)을 하는 유한 수 체계 (<FermatLink to="ch-6-2">6-2</FermatLink>)
      </>
    ),
  },
  {
    id: 'Z-p',
    symbol: <KatexMath math="\mathbb{Z}_p" inline />,
    name: 'p-진 정수환 (p-adic integers)',
    description: (
      <>
        법 <KatexMath math="p, p^2, p^3, \dots" inline />에 대한 나머지 정보를 끝없이 이어 붙여 만든
        수 체계. 보통 정수 <KatexMath math="\mathbb{Z}" inline />를 부분집합으로 포함함 (
        <FermatLink to="ch-7-2">7-2</FermatLink>, <FermatLink to="ch-10">10장</FermatLink>)
      </>
    ),
  },
];

const logicAndAlgebraRows: {
  id: string;
  symbol: ReactNode;
  meaning: ReactNode;
}[] = [
  {
    id: 'sum-prod',
    symbol: <KatexMath math="\sum_{n=1}^{\infty} a_n,\quad \prod_{\ell\mid N} \ell" inline />,
    meaning: (
      <>
        <KatexMath math="\sum" inline />
        (시그마)는 조건에 맞는 항들을 <strong>모두 더하라</strong>는 기호이고,{' '}
        <KatexMath math="\prod" inline />
        (파이)는 조건에 맞는 항들을 <strong>모두 곱하라</strong>는 기호입니다.
      </>
    ),
  },
  {
    id: 'set-size',
    symbol: <KatexMath math="\#S\;\text{또는}\;|S|" inline />,
    meaning: (
      <>
        유한집합 S의 <strong>원소의 개수(크기)</strong>입니다. 예컨대{' '}
        <KatexMath math="\#E(\mathbb{F}_5)=8" inline />은 유한체{' '}
        <KatexMath math="\mathbb{F}_5" inline /> 위에서 타원곡선 방정식을 만족하는 점이 8개라는
        뜻입니다 (<FermatLink to="ch-6">6장</FermatLink>).
      </>
    ),
  },
  {
    id: 'arrows',
    symbol: (
      <KatexMath math="f:A\to B,\quad x\mapsto y,\quad R\twoheadrightarrow\mathbb{T}" inline />
    ),
    meaning: (
      <>
        <KatexMath math="A\to B" inline />는 집합 A에서 B로 가는 함수,{' '}
        <KatexMath math="x\mapsto y" inline />
        는 원소 x를 y로 보낸다는 뜻입니다. 화살촉이 두 개인{' '}
        <KatexMath math="\twoheadrightarrow" inline />는 공역 전체를 빈틈없이 덮는{' '}
        <FermatLink to="ch-10-1">전사 함수(surjection)</FermatLink>를 뜻합니다.
      </>
    ),
  },
  {
    id: 'iso',
    symbol: <KatexMath math="A \cong B" inline />,
    meaning: (
      <>
        두 대수적 대상(군, 환, 벡터공간, 갈루아 표현)이 일대일 대응이면서 연산 구조까지 완전히
        똑같다는 <FermatLink to="ch-10-1">동형(isomorphism)</FermatLink> 기호입니다.
      </>
    ),
  },
  {
    id: 'complex-parts',
    symbol: (
      <KatexMath math="\operatorname{Re}(\tau),\;\operatorname{Im}(\tau),\;\bar{z},\;|z|" inline />
    ),
    meaning: (
      <>
        복소수 <KatexMath math="\tau=x+iy" inline />
        에서 <KatexMath math="\operatorname{Re}(\tau)=x" inline />는 <strong>실수부</strong>,{' '}
        <KatexMath math="\operatorname{Im}(\tau)=y" inline />는 <strong>허수부</strong>입니다.{' '}
        <KatexMath math="\bar{z}=x-iy" inline />는 켤레복소수,{' '}
        <KatexMath math="|z|=\sqrt{x^2+y^2}" inline />는 복소수의 절댓값입니다 (
        <FermatLink to="ch-6-1">6-1</FermatLink>). (단, <KatexMath math="\bar{\rho}_{E,p}" inline />
        에서 기호 위의 줄은 켤레복소수가 아니라 ‘법 p로 나눈 나머지 표현’을 뜻합니다.)
      </>
    ),
  },
  {
    id: 'trace-det',
    symbol: <KatexMath math="\operatorname{Tr}(M)=a+d,\quad \det(M)=ad-bc" inline />,
    meaning: (
      <>
        2×2 행렬{' '}
        <KatexMath math="M=\bigl(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\bigr)" inline />
        에서 <strong>Tr</strong>(Trace · 대각합)은 왼쪽 위와 오른쪽 아래 대각선 성분의 합{' '}
        <KatexMath math="a+d" inline />
        이고, <strong>det</strong>(Determinant · 행렬식)는 <KatexMath math="ad-bc" inline />
        입니다 (<FermatLink to="ch-7-1">7-1</FermatLink>).
      </>
    ),
  },
  {
    id: 'matrix-groups',
    symbol: (
      <KatexMath math="\mathrm{GL}_2,\;\mathrm{SL}_2,\;\mathrm{PGL}_2,\;\mathrm{PSL}_2" inline />
    ),
    meaning: (
      <>
        <strong>GL₂</strong>(일반선형군)는 역행렬이 존재하는 2×2 가역행렬들의 모임,{' '}
        <strong>SL₂</strong>(특수선형군)는 그중 행렬식이 1인 행렬들의 모임입니다 (
        <FermatLink to="ch-6-1">6-1</FermatLink>, <FermatLink to="ch-7-1">7-1</FermatLink>). 앞에{' '}
        <strong>P</strong>가 붙은 <KatexMath math="\mathrm{PGL}_2, \mathrm{PSL}_2" inline />는
        상수배 행렬을 같은 것으로 묶은 사영군입니다 (<FermatLink to="ch-11-1">11-1</FermatLink>).
      </>
    ),
  },
];

const glossaryCards: {
  term: string;
  brief: string;
  targetId:
    | 'ch-1-1'
    | 'ch-2-1'
    | 'ch-3-1'
    | 'ch-3-2'
    | 'ch-4-1'
    | 'ch-4-2'
    | 'ch-5-1'
    | 'ch-5-2'
    | 'ch-6-1'
    | 'ch-6-2'
    | 'ch-7-1'
    | 'ch-7-2'
    | 'ch-8-1'
    | 'ch-9-1'
    | 'ch-10-1'
    | 'ch-11-1'
    | 'ch-12-1';
  linkText: string;
}[] = [
  {
    term: '디오판토스 방정식과 귀류법',
    brief:
      '정수(또는 유리수) 해만 찾는 다항 방정식과, 반례가 있다고 가정해 모순을 이끌어내는 증명법',
    targetId: 'ch-1-1',
    linkText: '1-1. 디오판토스 방정식과 귀류법 기초',
  },
  {
    term: '산술의 기본정리와 유클리드 보조정리',
    brief:
      '모든 자연수는 유일하게 소인수분해되며, 소수 p가 두 수의 곱 ab를 나누면 a 또는 b를 반드시 나눈다는 정리',
    targetId: 'ch-2-1',
    linkText: '2-1. 최대공약수, 서로소, 산술의 기본정리',
  },
  {
    term: '원시 피타고라스 수 매개변수 공식',
    brief:
      'a² + b² = c²의 서로소 자연수 해가 모두 a = m² − n², b = 2mn, c = m² + n²으로 만들어지는 이유',
    targetId: 'ch-3-1',
    linkText: '3-1. 원시 피타고라스 수 공식의 유도',
  },
  {
    term: '자연수의 정렬 원리와 무한강하법',
    brief:
      '양의 정수는 끝없이 작아질 수 없다는 성질을 이용해 더 작은 해를 반복 생성하여 모순을 보이는 방법',
    targetId: 'ch-3-2',
    linkText: '3-2. 자연수의 정렬 원리와 무한강하법',
  },
  {
    term: '복소수 세제곱근 ω와 합동식',
    brief: '세제곱해 1이 되는 복소수 ω(1 + ω + ω² = 0)와 나머지를 등식처럼 계산하는 mod 연산',
    targetId: 'ch-4-1',
    linkText: '4-1. 복소수 세제곱근 ω와 합동식(mod) 기초',
  },
  {
    term: '환(Ring) · 체(Field) · 군(Group) · 단원 · 노름',
    brief:
      '덧셈·곱셈이 닫힌 수 체계(환), 나눗셈까지 되는 체계(체), 대칭과 점 덧셈의 체계(군), 역수가 있는 원소(단원)',
    targetId: 'ch-4-2',
    linkText: '4-2. 정수환, 단원(Unit), 노름(Norm)의 뜻',
  },
  {
    term: '타원곡선 점들의 덧셈과 특이점(마디점·뾰족점)',
    brief:
      '삼차곡선과 직선의 세 교점으로 정의하는 점의 덧셈, 무한원점 O, 그리고 이중근·삼중근에서 생기는 특이점',
    targetId: 'ch-5-2',
    linkText: '5-2. 타원곡선 위 점들의 덧셈과 군 기초',
  },
  {
    term: '모듈러 형식 · 푸리에 급수 · 레벨 N',
    brief:
      '복소상반평면 위에서 2×2 행렬 변환에 대칭성을 갖는 정칙함수와 q = e^(2πiτ) 거듭제곱 급수',
    targetId: 'ch-6-1',
    linkText: '6-1. 복소상반평면, 2×2 행렬 변환과 푸리에 급수',
  },
  {
    term: '갈루아 군 · 비틀림점 · 기약과 가약 · 비분기',
    brief:
      '방정식 근의 대칭군을 타원곡선 p-비틀림점 E[p] 위의 2×2 행렬로 나타낸 갈루아 표현과 핵심 성질',
    targetId: 'ch-7-1',
    linkText: '7-1. 갈루아 군, 행렬 표현, 대각합과 기약성',
  },
  {
    term: '가해군(S₄ vs A₅)과 리만 곡면의 종수(Genus)',
    brief:
      '4차·5차 방정식의 근의 공식 유무와 직결되는 가해군 개념, 그리고 도넛 구멍 개수로 세는 모듈러 형식 차원',
    targetId: 'ch-11-1',
    linkText: '11-1. 4차·5차 방정식의 근의 공식과 가해군',
  },
];

export function FermatBasicMath() {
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
        페르마의 마지막 정리는 문제 자체는 초등학생도 이해할 수 있을 만큼 간단하지만, 그 증명
        과정에는 정수론·대수학·기하학·복소해석학의 다양한 기호와 용어가 등장합니다. 본문을 읽다가{' '}
        <KatexMath math="\gcd" inline />, <KatexMath math="\bmod" inline />,{' '}
        <KatexMath math="d\mid a" inline />, <KatexMath math="v_\ell(n)" inline />,{' '}
        <KatexMath math="\operatorname{rad}" inline />,{' '}
        <KatexMath math="\operatorname{Tr}" inline />,{' '}
        <KatexMath math="\mathrm{GL}_2(\mathbb{F}_p)" inline /> 같은 기호나 용어가 낯설 때 언제든 이{' '}
        <strong>0장. 기초수학</strong> 페이지에서 뜻을 확인하고 관련 해설 페이지로 바로 이동할 수
        있습니다.
      </Typography>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          1. 약수 · 배수 · 최대공약수(gcd) · 합동식(mod) 기호 총정리
        </Typography>
        <Typography>
          정수론에서 가장 자주 쓰이는 영문 약어와 기호들입니다. 특히{' '}
          <KatexMath math="\gcd" inline />
          (최대공약수), <KatexMath math="\bmod" inline />
          (나머지 연산), 세로줄 <KatexMath math="d\mid a" inline />
          (나누어떨어짐)는 모든 장에서 기본 언어로 사용됩니다.
        </Typography>

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="정수론 기초 기호와 약어 정리"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">기호 / 약어</TableCell>
                <TableCell scope="col">읽는 법</TableCell>
                <TableCell scope="col">정확한 뜻과 관련 장</TableCell>
                <TableCell scope="col">예시</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {divisibilityRows.map(({ id, symbol, reading, meaning, example }) => (
                <TableRow key={id}>
                  <TableCell component="th" scope="row" sx={{ whiteSpace: 'nowrap' }}>
                    {symbol}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{reading}</TableCell>
                  <TableCell>{meaning}</TableCell>
                  <TableCell>{example}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          2. 수 체계(Number Systems) 기호 사전
        </Typography>
        <Typography>
          겹선 글씨체(
          <KatexMath math="\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}, \mathbb{C}" inline />
          )로 쓰인 알파벳은 어떤 범위의 수들을 모아 놓은 집합인지를 나타냅니다. 방정식의 해를 어느
          수 체계에서 찾느냐에 따라 문제의 성질이 완전히 달라집니다.
        </Typography>

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="수 체계 기호 사전"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">기호</TableCell>
                <TableCell scope="col">이름</TableCell>
                <TableCell scope="col">설명 및 등장 위치</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {numberSystemRows.map(({ id, symbol, name, description }) => (
                <TableRow key={id}>
                  <TableCell component="th" scope="row" sx={{ whiteSpace: 'nowrap' }}>
                    {symbol}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{name}</TableCell>
                  <TableCell>{description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          3. 합·곱·함수·복소수·행렬(선형대수) 기호 사전
        </Typography>
        <Typography>
          5장 이후의 현대 증명(타원곡선, 모듈러 형식, 갈루아 표현)에서 쓰이는 기호와 행렬
          약어들입니다.
        </Typography>

        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflowX: 'auto' }}>
          <Table
            size="small"
            aria-label="논리·함수·복소수·행렬 기호 사전"
            sx={{
              '& th, & td': { px: { xs: 1.25, sm: 2 }, py: 1.25 },
              '& thead': { bgcolor: 'background.neutral' },
              '& tbody tr:last-child > *': { borderBottom: 0 },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell scope="col">기호 / 약어</TableCell>
                <TableCell scope="col">뜻과 직관적 설명</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {logicAndAlgebraRows.map(({ id, symbol, meaning }) => (
                <TableRow key={id}>
                  <TableCell component="th" scope="row" sx={{ whiteSpace: 'nowrap' }}>
                    {symbol}
                  </TableCell>
                  <TableCell>{meaning}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Box>

      <Box component="section" sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
        <Typography component="h3" variant="h6">
          4. 주제별 기초 개념 하위 페이지 한눈에 바로가기
        </Typography>
        <Typography>
          더 자세한 유도와 예시가 필요한 주제는 아래 카드의 링크를 클릭해 해당 기초 개념 하위
          페이지로 바로 이동할 수 있습니다.
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
            gap: 1.5,
          }}
        >
          {glossaryCards.map(({ term, brief, targetId, linkText }) => (
            <Box
              key={term}
              sx={{
                p: 2,
                border: 1,
                borderColor: 'divider',
                borderRadius: 2,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 1,
              }}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography variant="subtitle2" component="h4">
                  {term}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {brief}
                </Typography>
              </Box>
              <Box>
                <FermatLink to={targetId}>→ {linkText}</FermatLink>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Typography>
        기초 기호와 용어가 준비되었다면 이제 <FermatLink to="ch-1">1장. 정의와 소개</FermatLink>로
        이동해 페르마의 마지막 정리의 이야기와 증명을 본격적으로 시작해 보세요.
      </Typography>
    </Box>
  );
}
