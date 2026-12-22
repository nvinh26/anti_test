import { describe, expect, it } from 'vitest';
import type { GradeLevel, Question } from '../types/math';
import { mathPromptToSpeechText } from '../utils/speech';
import { checkAnswer, simplifyFraction } from './mathUtils';
import {
  ALL_TOPIC_IDS,
  generateGradeExam,
  generatePreviewQuestion,
  generateQuestion,
  generateSpeedQuestion,
  generateTableQuiz,
  generateWorksheetQuestions,
} from './questionGenerator';

function parseFractionValue(token: string): number | null {
  const m = /^\[\[frac:(\d+)\/(\d+)\]\]$/.exec(token.trim());
  if (!m) return null;
  const num = Number(m[1]);
  const den = Number(m[2]);
  if (den === 0) return null;
  const [sn, sd] = simplifyFraction(num, den);
  return sn / sd;
}

describe('questionGenerator across all 20 topics', () => {
  it('contains exactly 20 curriculum topics (5 grades x 4 topics)', () => {
    expect(ALL_TOPIC_IDS).toHaveLength(20);
  });

  for (const topicId of ALL_TOPIC_IDS) {
    it(`generates 25 valid questions for ${topicId}`, () => {
      for (let i = 0; i < 25; i += 1) {
        const q = generateQuestion(topicId);
        expect(q.prompt.trim().length).toBeGreaterThan(0);
        expect(q.hint.trim().length).toBeGreaterThan(0);
        expect(q.explanation.trim().length).toBeGreaterThan(0);
        expect(q.correctAnswer.trim().length).toBeGreaterThan(0);
        expect(q.prompt).not.toContain('NaN');
        expect(q.correctAnswer).not.toContain('NaN');
        expect(q.correctAnswer.startsWith('-')).toBe(false);

        if (q.mode === 'choice') {
          expect(q.options).toBeDefined();
          expect(q.options).toHaveLength(4);
          expect(q.options).toContain(q.correctAnswer);

          // Unique raw strings
          expect(new Set(q.options).size).toBe(4);

          // If fraction options, ensure mathematically distinct values
          const fracVals = q.options!.map(parseFractionValue);
          if (fracVals.every((v) => v !== null)) {
            const distinctRounded = new Set(fracVals.map((v) => (v as number).toFixed(6)));
            expect(distinctRounded.size).toBe(4);
          }
        }

        if (q.mode === 'compare') {
          expect(q.options).toEqual(['<', '=', '>']);
          expect(['<', '=', '>']).toContain(q.correctAnswer);
        }

        expect(checkAnswer(q.correctAnswer, q)).toBe(true);
      }
    });
  }
});

describe('speed challenge and multiplication table quizzes', () => {
  it('generates valid 4-choice speed questions for grades 1..5', () => {
    const grades: GradeLevel[] = [1, 2, 3, 4, 5];
    for (const g of grades) {
      for (let i = 0; i < 15; i += 1) {
        const q = generateSpeedQuestion(g);
        expect(q.mode).toBe('choice');
        expect(q.options).toHaveLength(4);
        expect(q.options).toContain(q.correctAnswer);
      }
    }
  });

  it('generates valid table quizzes for tables 2..9', () => {
    for (let t = 2; t <= 9; t += 1) {
      const quiz = generateTableQuiz(t, 8);
      expect(quiz).toHaveLength(8);
      for (const q of quiz) {
        expect(q.options).toHaveLength(4);
        expect(q.options).toContain(q.correctAnswer);
        expect(checkAnswer(q.correctAnswer, q)).toBe(true);
      }
    }
  });

  it('generates visual 4-choice preview questions for grades 1..5', () => {
    const grades: GradeLevel[] = [1, 2, 3, 4, 5];
    for (const g of grades) {
      for (let i = 0; i < 10; i += 1) {
        const q = generatePreviewQuestion(g);
        expect(q.mode).toBe('choice');
        expect(q.visual.kind).not.toBe('none');
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.options).toContain(q.correctAnswer);
        expect(checkAnswer(q.correctAnswer, q)).toBe(true);
      }
    }
  });
});

describe('checkAnswer normalization', () => {
  const makeDummy = (correctAnswer: string, acceptedAnswers?: string[]): Question => ({
    id: 't1',
    topicId: 'test',
    grade: 5,
    mode: 'input',
    prompt: 'test',
    visual: { kind: 'none' },
    correctAnswer,
    acceptedAnswers,
    hint: 'h',
    explanation: 'e',
  });

  it('accepts comma and dot decimals interchangeably', () => {
    expect(checkAnswer('3,14', makeDummy('3.14'))).toBe(true);
    expect(checkAnswer('3.14', makeDummy('3,14'))).toBe(true);
  });

  it('ignores trailing decimal zeros', () => {
    expect(checkAnswer('2,50', makeDummy('2,5'))).toBe(true);
    expect(checkAnswer('4.0', makeDummy('4'))).toBe(true);
  });

  it('ignores spaces in thousands separators', () => {
    expect(checkAnswer('1 250', makeDummy('1250'))).toBe(true);
    expect(checkAnswer('1250', makeDummy('1 250'))).toBe(true);
  });

  it('rejects wrong and empty answers', () => {
    expect(checkAnswer('', makeDummy('12'))).toBe(false);
    expect(checkAnswer('13', makeDummy('12'))).toBe(false);
  });
});

describe('grade exam, worksheet generator, and Vietnamese TTS formatter', () => {
  it('generates balanced 10-question exams covering all 4 topics for grades 1..5', () => {
    const grades: GradeLevel[] = [1, 2, 3, 4, 5];
    for (const g of grades) {
      const exam = generateGradeExam(g, 10);
      expect(exam).toHaveLength(10);
      const distinctTopics = new Set(exam.map((q) => q.topicId));
      expect(distinctTopics.size).toBe(4);
      for (const q of exam) {
        expect(q.grade).toBe(g);
        expect(checkAnswer(q.correctAnswer, q)).toBe(true);
      }
    }
  });

  it('generates worksheet question sets for whole grade and single topic', () => {
    const mixed = generateWorksheetQuestions(3, 'all', 15);
    expect(mixed).toHaveLength(15);
    const single = generateWorksheetQuestions(4, 'g4-fractions-intro', 10);
    expect(single).toHaveLength(10);
    expect(single.every((q) => q.topicId === 'g4-fractions-intro')).toBe(true);
  });

  it('formats fractions, arithmetic operators, and units into natural Vietnamese speech text', () => {
    const text = mathPromptToSpeechText('Tính: [[frac:3/4]] + [[frac:1/2]] = ? (12 cm²)');
    expect(text).toContain('3 phần 4');
    expect(text).toContain('1 phần 2');
    expect(text).toContain('cộng');
    expect(text).toContain('bằng');
    expect(text).toContain('bao nhiêu');
    expect(text).toContain('xen ti mét vuông');
    expect(text).not.toContain('[[frac:');
  });
});
