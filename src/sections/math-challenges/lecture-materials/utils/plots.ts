import type { LectureObject } from './deck';

import {
  parse,
  isSymbolNode,
  isConstantNode,
  isFunctionNode,
  isOperatorNode,
  isParenthesisNode,
} from 'mathjs';

const FUNCTIONS = new Set([
  'sin',
  'cos',
  'tan',
  'asin',
  'acos',
  'atan',
  'sqrt',
  'abs',
  'exp',
  'log',
  'log10',
  'floor',
  'ceil',
]);
const OPERATORS = new Set(['+', '-', '*', '/', '^', '%']);

export function graphPoints(object: LectureObject) {
  const { content, xMin, xMax, yMin, yMax } = object;
  if (xMax <= xMin || yMax <= yMin) throw new Error('축 최댓값을 최솟값보다 크게 입력하세요.');
  if (!Number.isFinite(xMax - xMin) || !Number.isFinite(yMax - yMin)) {
    throw new Error('축 범위가 너무 큽니다.');
  }
  if (content.length > 500) throw new Error('함수는 500자 이내로 입력하세요.');

  const expression = parse(content.replace(/^\s*y\s*=\s*/, ''));
  expression.traverse((node, path, parent) => {
    if (isParenthesisNode(node)) return;
    if (isConstantNode(node) && typeof node.value === 'number') return;
    if (isOperatorNode(node) && OPERATORS.has(node.op)) return;
    if (isFunctionNode(node) && isSymbolNode(node.fn) && FUNCTIONS.has(node.fn.name)) return;
    if (isSymbolNode(node)) {
      if (['x', 'pi', 'e'].includes(node.name)) return;
      if (path === 'fn' && isFunctionNode(parent) && FUNCTIONS.has(node.name)) return;
    }
    throw new Error('x, 숫자 또는 sin, sqrt 같은 지원 함수를 사용하세요.');
  });

  const compiled = expression.compile();
  return Array.from({ length: 321 }, (_, index) => {
    const x = xMin + ((xMax - xMin) * index) / 320;
    const y: unknown = compiled.evaluate({ x });
    return { x, y: typeof y === 'number' && Number.isFinite(y) ? y : null };
  });
}

export function chartRows(content: string) {
  const rows = content.split(/\r?\n/).filter((line) => line.trim());
  if (!rows.length || rows.length > 20) throw new Error('데이터를 1~20줄 입력하세요.');
  return rows.map((row) => {
    const [label, value, extra] = row.split(',').map((part) => part.trim());
    const number = Number(value);
    if (
      !label ||
      !value ||
      extra !== undefined ||
      !Number.isFinite(number) ||
      Math.abs(number) > 1e15
    ) {
      throw new Error('한 줄에 항목, 숫자 형식으로 입력하세요.');
    }
    return { label, value: number };
  });
}
