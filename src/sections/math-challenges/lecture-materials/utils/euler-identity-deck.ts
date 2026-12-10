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
        content: String.raw`e^{i\pi}+1=0`,
        y: 28,
        h: 32,
        fontSize: 72,
        color: ACCENT,
      },
      {
        kind: 'text',
        content:
          '지수함수와 삼각함수를 미분해 멱급수로 전개하고,\n허수 단위를 이용해 세 함수를 연결합니다.',
        y: 65,
        h: 18,
        fontSize: 28,
      },
    ]),
    slide('coefficients', '미분으로 다항식의 계수 구하기', [
      {
        kind: 'text',
        content: '원점에서 함수값과 필요한 차수까지의 도함숫값이 같은 다항식을 만듭니다.',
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
        content: '미분한 뒤 원점을 대입하면 미분한 횟수와 같은 차수의 항만 남습니다.',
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
        content: String.raw`f(x)=e^x,\qquad \frac{\mathrm{d}}{\mathrm{d}x}e^x=e^x,\qquad e^0=1`,
        y: 19,
        h: 17,
        fontSize: 30,
      },
      {
        kind: 'equation',
        content: String.raw`f^{(n)}(0)=1\qquad\Longrightarrow\qquad a_n=\frac{1}{n!}`,
        y: 36,
        h: 17,
        fontSize: 30,
      },
      {
        kind: 'equation',
        content: String.raw`e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\frac{x^4}{4!}+\cdots`,
        y: 53,
        h: 20,
      },
      {
        kind: 'equation',
        content: String.raw`e^x=\sum_{n=0}^{\infty}\frac{x^n}{n!}`,
        y: 73,
        h: 24,
        color: ACCENT,
        effect: 'fade',
      },
    ]),
    slide('sin', '사인 함수의 전개', [
      {
        kind: 'equation',
        content: String.raw`f(x)=\sin x,\quad f'(x)=\cos x,\quad f''(x)=-f(x)`,
        y: 19,
        h: 14,
        fontSize: 32,
      },
      {
        kind: 'equation',
        content: String.raw`\bigl(f(0),\ f'(0),\ f''(0),\ f^{(3)}(0)\bigr)=(0,\ 1,\ 0,\ -1)`,
        y: 33,
        h: 11,
        fontSize: 27,
      },
      {
        kind: 'text',
        content: '이 네 값이 반복되므로 홀수차항만 남습니다.',
        y: 44,
        h: 8,
      },
      {
        kind: 'equation',
        content: String.raw`\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\frac{x^7}{7!}+\cdots`,
        y: 52,
        h: 21,
      },
      {
        kind: 'equation',
        content: String.raw`\sin x=\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n+1}}{(2n+1)!}`,
        y: 73,
        h: 24,
        color: SINE,
        effect: 'fade',
      },
    ]),
    slide('cos', '코사인 함수의 전개', [
      {
        kind: 'equation',
        content: String.raw`f(x)=\cos x,\quad f'(x)=-\sin x,\quad f''(x)=-f(x)`,
        y: 19,
        h: 14,
        fontSize: 32,
      },
      {
        kind: 'equation',
        content: String.raw`\bigl(f(0),\ f'(0),\ f''(0),\ f^{(3)}(0)\bigr)=(1,\ 0,\ -1,\ 0)`,
        y: 33,
        h: 11,
        fontSize: 27,
      },
      {
        kind: 'text',
        content: '이 네 값이 반복되므로 짝수차항만 남습니다.',
        y: 44,
        h: 8,
      },
      {
        kind: 'equation',
        content: String.raw`\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\frac{x^6}{6!}+\cdots`,
        y: 52,
        h: 21,
      },
      {
        kind: 'equation',
        content: String.raw`\cos x=\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n}}{(2n)!}`,
        y: 73,
        h: 24,
        color: COSINE,
        effect: 'fade',
      },
    ]),
    slide('remainder', '급수의 합이 원래 함수인 이유', [
      {
        kind: 'text',
        content: '함수와 테일러 다항식의 차이를 나머지항으로 둡니다.',
        y: 19,
        h: 8,
      },
      {
        kind: 'equation',
        content: String.raw`R_N(x)=f(x)-P_N(x)\qquad (x\in\mathbb{R})`,
        y: 27,
        h: 11,
        fontSize: 30,
      },
      {
        kind: 'equation',
        content: String.raw`|R_N(x)|=\left|\frac{f^{(N+1)}(\xi)}{(N+1)!}x^{N+1}\right|\le M\frac{|x|^{N+1}}{(N+1)!}`,
        y: 38,
        h: 20,
        fontSize: 30,
        color: ACCENT,
      },
      {
        kind: 'equation',
        content: String.raw`\min(0,x)\le\xi\le\max(0,x),\quad M_{e^x}=e^{|x|},\quad M_{\sin}=M_{\cos}=1`,
        y: 58,
        h: 13,
        fontSize: 27,
      },
      {
        kind: 'text',
        content: '고정된 실수에서 오차 상한의 이웃한 항을 비교하면 나머지항이 사라집니다.',
        y: 71,
        h: 8,
      },
      {
        kind: 'equation',
        content: String.raw`\frac{|x|}{N+2}\longrightarrow 0\qquad\Longrightarrow\qquad R_N(x)\longrightarrow 0\quad(N\to\infty)`,
        y: 79,
        h: 17,
        fontSize: 28,
        effect: 'fade',
      },
    ]),
    slide('complex', '복소수로 확장한 지수함수', [
      {
        kind: 'equation',
        content: String.raw`e^z:=\sum_{n=0}^{\infty}\frac{z^n}{n!}\qquad(z\in\mathbb{C})`,
        y: 19,
        h: 22,
        fontSize: 32,
      },
      {
        kind: 'text',
        content: '이웃한 항의 절댓값 비율을 보면 급수의 절대수렴을 확인할 수 있습니다.',
        y: 41,
        h: 8,
      },
      {
        kind: 'equation',
        content: String.raw`\frac{|z|}{n+1}\longrightarrow 0\quad(n\to\infty,\ z\ne0)`,
        y: 49,
        h: 15,
        fontSize: 26,
      },
      {
        kind: 'equation',
        content: String.raw`z=ix\quad\Longrightarrow\quad e^{ix}=1+ix-\frac{x^2}{2!}-i\frac{x^3}{3!}+\frac{x^4}{4!}+\cdots`,
        y: 64,
        h: 20,
        fontSize: 29,
      },
      {
        kind: 'equation',
        content: String.raw`i^2=-1,\qquad i^{2n}=(-1)^n,\qquad i^{2n+1}=i(-1)^n`,
        y: 84,
        h: 13,
        fontSize: 33,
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
        content: String.raw`e^{ix}=\underbrace{\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n}}{(2n)!}}_{\textcolor{${COSINE}}{\cos x}}+i\,\underbrace{\sum_{n=0}^{\infty}(-1)^n\frac{x^{2n+1}}{(2n+1)!}}_{\textcolor{${SINE}}{\sin x}}`,
        y: 31,
        h: 34,
        fontSize: 34,
      },
      {
        kind: 'equation',
        content: String.raw`\boxed{e^{ix}=\cos x+i\sin x}`,
        y: 69,
        h: 22,
        fontSize: 46,
        color: ACCENT,
        effect: 'fade',
      },
    ]),
    slide('pi', '오일러 항등식 얻기', [
      {
        kind: 'text',
        content: '단위원을 반 바퀴 돌았을 때의 좌표를 오일러 공식에 대입합니다.',
        y: 20,
        h: 12,
      },
      {
        kind: 'equation',
        content: String.raw`x=\pi\qquad\Longrightarrow\qquad (\cos\pi,\ \sin\pi)=(-1,\ 0)`,
        y: 34,
        h: 15,
      },
      {
        kind: 'equation',
        content: String.raw`e^{i\pi}=\cos\pi+i\sin\pi=-1`,
        y: 50,
        h: 15,
      },
      {
        kind: 'equation',
        content: String.raw`\boxed{e^{i\pi}+1=0}`,
        y: 68,
        h: 24,
        fontSize: 55,
        color: ACCENT,
        effect: 'fade',
      },
    ]),
  ],
};

export async function restoreEulerIdentityExample(saved: LectureDeck): Promise<LectureDeck> {
  if (
    saved.slides[0].id !== 'euler-intro' ||
    saved.slides[0].objects[1]?.content !== String.raw`\exp(\pi i)+1=0` ||
    !globalThis.crypto?.subtle
  ) {
    return saved;
  }

  // Opening the original preset autosaved it. Upgrade that exact copy and preserve user edits.
  const originalPresetHash = 'dd2c41d7edd222b564b3c7410f686210fcc56c81ecbe98f1692f8b0f99e353e0';
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(JSON.stringify(saved))
  );
  const savedHash = Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0')
  ).join('');
  return savedHash === originalPresetHash ? EULER_IDENTITY_DECK : saved;
}
