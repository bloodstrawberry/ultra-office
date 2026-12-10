import type { LectureDeck, LectureSlide, LectureObject } from './deck';

import { createObject } from './deck';

const ACCENT = '#6ee7cb';
const COSINE = '#67e8f9';
const SINE = '#fcd34d';

type SlideRow = Pick<LectureObject, 'content' | 'y' | 'h'> & {
  kind: 'text' | 'equation';
} & Partial<Pick<LectureObject, 'fontSize' | 'color' | 'effect'>>;

function slide(slug: string, title: string, rows: SlideRow[]): LectureSlide {
  const id = `euler-${slug}`;
  return {
    id,
    background: '#101a34',
    objects: [
      {
        ...createObject('text', `${id}-title`),
        content: title,
        x: 5,
        y: 5,
        w: 90,
        h: 14,
        fontSize: 38,
      },
      ...rows.map((row, index) => ({
        ...createObject(row.kind, `${id}-${index + 1}`),
        x: 5,
        w: 90,
        fontSize: row.kind === 'equation' ? 36 : 24,
        color: row.kind === 'equation' ? '#f8fafc' : '#cbd5e1',
        ...row,
      })),
    ],
  };
}

export const EULER_IDENTITY_DECK: LectureDeck = {
  version: 1,
  title: '오일러 항등식의 증명',
  ratio: '16:9',
  slides: [
    slide('intro', '오일러 항등식의 증명', [
      {
        kind: 'equation',
        content: String.raw`\exp(\pi i)+1=0`,
        y: 28,
        h: 32,
        fontSize: 72,
        color: ACCENT,
      },
      {
        kind: 'text',
        content:
          '지수함수와 삼각함수를 미분해 멱급수로 전개하고,\n허수 단위 i를 대입해 세 함수를 연결합니다.',
        y: 65,
        h: 18,
        fontSize: 28,
      },
    ]),
    slide('coefficients', '미분으로 다항식의 계수 구하기', [
      {
        kind: 'text',
        content: '0에서 함수값과 N차까지의 도함숫값이 같은 다항식을 만듭니다.',
        y: 20,
        h: 12,
      },
      {
        kind: 'equation',
        content: String.raw`P_N(x)=\sum_{n=0}^{N} a_n x^n,\qquad P_N^{(n)}(0)=n!\,a_n`,
        y: 32,
        h: 25,
      },
      {
        kind: 'text',
        content: 'n번 미분한 뒤 x = 0을 넣으면 n차항의 기여만 남습니다.',
        y: 58,
        h: 11,
      },
      {
        kind: 'equation',
        content: String.raw`a_n=\frac{f^{(n)}(0)}{n!},\qquad P_N(x)=\sum_{n=0}^{N}\frac{f^{(n)}(0)}{n!}x^n`,
        y: 69,
        h: 26,
        color: ACCENT,
        effect: 'fade',
      },
    ]),
    slide('exp', '지수함수의 전개', [
      {
        kind: 'equation',
        content: String.raw`f(x)=\exp(x),\quad f'=f,\quad f(0)=1\quad\Rightarrow\quad f^{(n)}(0)=1`,
        y: 19,
        h: 15,
        fontSize: 29,
      },
      {
        kind: 'text',
        content: '몇 번 미분해도 같은 함수이므로 각 항의 계수는 1/n!입니다.',
        y: 36,
        h: 10,
      },
      {
        kind: 'equation',
        content: String.raw`\exp(x)=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\frac{x^4}{4!}+\cdots`,
        y: 48,
        h: 21,
      },
      {
        kind: 'equation',
        content: String.raw`\exp(x)=\sum_{n=0}^{\infty}\frac{x^n}{n!}`,
        y: 71,
        h: 24,
        color: ACCENT,
        effect: 'fade',
      },
    ]),
    slide('sin', '사인 함수의 전개', [
      {
        kind: 'equation',
        content: String.raw`f=\sin x,\qquad f'=\cos x,\qquad f''=-f`,
        y: 19,
        h: 15,
      },
      {
        kind: 'text',
        content: '0에서의 도함숫값은 0, 1, 0, −1 순서로 반복됩니다. 홀수차항만 남습니다.',
        y: 36,
        h: 10,
      },
      {
        kind: 'equation',
        content: String.raw`\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\frac{x^7}{7!}+\cdots`,
        y: 48,
        h: 21,
      },
      {
        kind: 'equation',
        content: String.raw`\sin x=\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n+1}}{(2n+1)!}`,
        y: 71,
        h: 24,
        color: SINE,
        effect: 'fade',
      },
    ]),
    slide('cos', '코사인 함수의 전개', [
      {
        kind: 'equation',
        content: String.raw`f=\cos x,\qquad f'=-\sin x,\qquad f''=-f`,
        y: 19,
        h: 15,
      },
      {
        kind: 'text',
        content: '0에서의 도함숫값은 1, 0, −1, 0 순서로 반복됩니다. 짝수차항만 남습니다.',
        y: 36,
        h: 10,
      },
      {
        kind: 'equation',
        content: String.raw`\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\frac{x^6}{6!}+\cdots`,
        y: 48,
        h: 21,
      },
      {
        kind: 'equation',
        content: String.raw`\cos x=\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n}}{(2n)!}`,
        y: 71,
        h: 24,
        color: COSINE,
        effect: 'fade',
      },
    ]),
    slide('remainder', '급수의 합이 원래 함수인 이유', [
      {
        kind: 'text',
        content: '고정된 실수 x에서 테일러의 나머지항 Rₙ(x) = f(x) − Pₙ(x)를 살펴봅니다.',
        y: 20,
        h: 11,
      },
      {
        kind: 'equation',
        content: String.raw`|R_N(x)|=\left|\frac{f^{(N+1)}(\xi)}{(N+1)!}x^{N+1}\right|\le M\frac{|x|^{N+1}}{(N+1)!}`,
        y: 33,
        h: 22,
        fontSize: 32,
        color: ACCENT,
      },
      {
        kind: 'text',
        content:
          'ξ는 0과 x 사이에 있습니다. 도함수 절댓값의 상한 M으로\n지수함수에는 exp(|x|), 사인과 코사인에는 1을 쓸 수 있습니다.',
        y: 57,
        h: 16,
      },
      {
        kind: 'text',
        content:
          '위 상한에서 이웃한 항의 비율은 |x|/(N+2)입니다.\n이 비율이 0으로 가므로 나머지도 0으로 갑니다. x = 0이면 나머지는 바로 0입니다.',
        y: 76,
        h: 17,
        effect: 'fade',
      },
    ]),
    slide('complex', '복소수 지수함수와 ix 대입', [
      {
        kind: 'equation',
        content: String.raw`\exp(z):=\sum_{n=0}^{\infty}\frac{z^n}{n!}\qquad(z\in\mathbb C)`,
        y: 19,
        h: 23,
        fontSize: 32,
      },
      {
        kind: 'text',
        content:
          '같은 급수로 지수함수를 복소수까지 확장합니다. z ≠ 0이면\n이웃한 항의 절댓값 비율 |z|/(n+1)이 0으로 가므로 절대수렴합니다.',
        y: 42,
        h: 15,
      },
      {
        kind: 'equation',
        content: String.raw`\exp(ix)=1+ix-\frac{x^2}{2!}-i\frac{x^3}{3!}+\frac{x^4}{4!}+\cdots`,
        y: 58,
        h: 19,
        fontSize: 33,
      },
      {
        kind: 'equation',
        content: String.raw`i^2=-1,\qquad i^{2n}=(-1)^n,\qquad i^{2n+1}=i(-1)^n`,
        y: 79,
        h: 12,
        color: ACCENT,
      },
    ]),
    slide('formula', '짝수차항과 홀수차항을 모으면', [
      {
        kind: 'text',
        content: '절대수렴하므로 항을 짝수차와 홀수차로 나누어 더할 수 있습니다.',
        y: 19,
        h: 11,
      },
      {
        kind: 'equation',
        content: String.raw`\exp(ix)=\underbrace{\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n}}{(2n)!}}_{\cos x}+i\,\underbrace{\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n+1}}{(2n+1)!}}_{\sin x}`,
        y: 31,
        h: 34,
        fontSize: 34,
      },
      {
        kind: 'equation',
        content: String.raw`\boxed{\exp(ix)=\cos x+i\sin x}`,
        y: 69,
        h: 22,
        fontSize: 46,
        color: ACCENT,
        effect: 'fade',
      },
    ]),
    slide('pi', 'x = π를 대입하면', [
      {
        kind: 'text',
        content: '단위원에서 π 라디안만큼 회전하면 좌표는 (−1, 0)입니다.',
        y: 20,
        h: 12,
      },
      {
        kind: 'equation',
        content: String.raw`\cos\pi=-1,\qquad \sin\pi=0`,
        y: 34,
        h: 15,
      },
      {
        kind: 'equation',
        content: String.raw`\exp(\pi i)=\cos\pi+i\sin\pi=-1`,
        y: 50,
        h: 15,
      },
      {
        kind: 'equation',
        content: String.raw`\boxed{\exp(\pi i)+1=0}`,
        y: 68,
        h: 24,
        fontSize: 55,
        color: ACCENT,
        effect: 'fade',
      },
    ]),
  ],
};
