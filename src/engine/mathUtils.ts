import type { Question } from '../types/math';

export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick<T>(arr: readonly T[]): T {
  return arr[randInt(0, arr.length - 1)];
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

export function simplifyFraction(num: number, den: number): [number, number] {
  if (den === 0) return [num, 1];
  const sign = den < 0 ? -1 : 1;
  const g = gcd(num, den);
  return [(num * sign) / g, Math.abs(den) / g];
}

export function fracToken(num: number, den: number): string {
  return `[[frac:${num}/${den}]]`;
}

/**
 * Formats numbers in Vietnamese style:
 * - Decimals use comma `,`
 * - Integers >= 10000 use space thousands separator `12 500`
 */
export function formatVNNumber(value: number, maxDecimals = 2): string {
  const factor = Math.pow(10, maxDecimals);
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  const isNeg = rounded < 0;
  const abs = Math.abs(rounded);

  const raw = abs.toFixed(maxDecimals);
  const [intPartRaw, decPartRaw] = raw.split('.');
  const decPart = decPartRaw ? decPartRaw.replace(/0+$/, '') : '';

  const intPart =
    intPartRaw.length >= 5
      ? intPartRaw.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
      : intPartRaw;

  const sign = isNeg ? '-' : '';
  return decPart ? `${sign}${intPart},${decPart}` : `${sign}${intPart}`;
}

export function normalizeNumericString(raw: string): string {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) {
    return cleaned.toLowerCase();
  }
  const num = Number(cleaned);
  if (!Number.isFinite(num)) return cleaned.toLowerCase();
  // Normalize trailing decimal zeros so 2,50 === 2,5 === 2.5
  return String(Number(num.toFixed(6)));
}

export function normalizeAnswer(raw: string): string {
  const trimmed = raw.trim().replace(/\s+/g, ' ');
  if (trimmed.startsWith('[[frac:') && trimmed.endsWith(']]')) {
    return trimmed.replace(/\s+/g, '');
  }
  return normalizeNumericString(trimmed);
}

export function checkAnswer(userAnswer: string, question: Question): boolean {
  const userTrim = userAnswer.trim();
  if (!userTrim) return false;

  if (userTrim === question.correctAnswer) return true;

  const userNorm = normalizeAnswer(userTrim);
  const targetNorm = normalizeAnswer(question.correctAnswer);
  if (userNorm === targetNorm) return true;

  if (question.acceptedAnswers) {
    return question.acceptedAnswers.some(
      (ans) => ans.trim() === userTrim || normalizeAnswer(ans) === userNorm,
    );
  }
  return false;
}

export function makeNumericOptions(
  correct: number,
  min = 0,
  max = Number.POSITIVE_INFINITY,
  preferredOffsets: number[] = [1, -1, 2, -2, 3, -3, 5, -5, 10, -10],
): string[] {
  const values = new Set<number>([correct]);
  for (const offset of shuffle(preferredOffsets)) {
    if (values.size >= 4) break;
    const candidate = correct + offset;
    if (candidate >= min && candidate <= max && candidate !== correct) {
      values.add(candidate);
    }
  }
  let step = 1;
  while (values.size < 4) {
    if (correct + step <= max) values.add(correct + step);
    if (values.size < 4 && correct - step >= min) values.add(correct - step);
    step += 1;
  }
  return shuffle(Array.from(values).map((v) => formatVNNumber(v, 0)));
}

export function makeDecimalOptions(correct: number, decimals = 2): string[] {
  const scale = Math.pow(10, decimals);
  const round = (x: number) => Math.round((x + Number.EPSILON) * scale) / scale;
  const target = round(correct);
  const deltas = shuffle([
    0.1,
    -0.1,
    0.2,
    -0.2,
    0.5,
    -0.5,
    1,
    -1,
    decimals >= 2 ? 0.05 : 0.3,
    decimals >= 2 ? -0.05 : -0.3,
    decimals >= 2 ? 0.15 : 0.4,
    2,
  ]);
  const values = new Set<number>([target]);
  for (const d of deltas) {
    if (values.size >= 4) break;
    const c = round(target + d);
    if (c > 0 && c !== target) values.add(c);
  }
  let fallback = decimals >= 2 ? 0.01 : 0.1;
  while (values.size < 4) {
    const c = round(target + fallback);
    if (c > 0) values.add(c);
    fallback += decimals >= 2 ? 0.02 : 0.2;
  }
  return shuffle(Array.from(values).map((v) => formatVNNumber(v, decimals)));
}

/**
 * Generates 4 mathematically distinct fraction choices using cross-multiplication equivalence checks.
 */
export function makeFractionOptions(num: number, den: number): string[] {
  const [sNum, sDen] = simplifyFraction(num, den);
  const seenKey = new Set<string>([`${sNum}/${sDen}`]);
  const out: string[] = [fracToken(num, den)];

  const candidates: [number, number][] = [
    [num + 1, den],
    [Math.max(1, num - 1), den],
    [num, den + 1],
    [num, Math.max(2, den - 1)],
    [num + 2, den + 1],
    [num + 1, den + 2],
    [Math.max(1, num - 1), den + 1],
    [num + 2, den],
    [sNum + 1, sDen + 1],
    [sNum, sDen + 2],
    [sNum + 1, sDen],
    [sNum + 2, sDen + 3],
  ];

  for (const [cn, cd] of shuffle(candidates)) {
    if (out.length >= 4) break;
    if (cn <= 0 || cd <= 1) continue;
    const [sn, sd] = simplifyFraction(cn, cd);
    const key = `${sn}/${sd}`;
    if (!seenKey.has(key)) {
      seenKey.add(key);
      out.push(fracToken(sn, sd));
    }
  }

  let extra = 1;
  while (out.length < 4) {
    const [sn, sd] = simplifyFraction(extra, sDen + extra + 1);
    const key = `${sn}/${sd}`;
    if (!seenKey.has(key)) {
      seenKey.add(key);
      out.push(fracToken(sn, sd));
    }
    extra += 1;
  }

  return shuffle(out);
}
