import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { evaluateExam, getPaletteStatus } from '../src/utils/scoring.ts';
import type { ExamPaper, QuestionResponse } from '../src/types/exam.ts';

const basePaper: ExamPaper = {
  id: 'test-paper-1',
  title: 'Test Paper',
  category: 'mock',
  board: 'RSSB',
  examName: 'Patwari',
  durationMinutes: 60,
  hasOptionE: true,
  marking: {
    positiveMarks: 2,
    negativeMarkingEnabled: true,
    negativeMarks: 0.66,
    deletedBonusEnabled: true,
  },
  questions: [
    { id: 'q1', questionText: 'Q1', options: ['A', 'B', 'C', 'D'], correctIndex: 0 },
    { id: 'q2', questionText: 'Q2', options: ['A', 'B', 'C', 'D'], correctIndex: 1 },
    { id: 'q3', questionText: 'Q3', options: ['A', 'B', 'C', 'D'], correctIndex: 2 },
    { id: 'q4', questionText: 'Q4', options: ['A', 'B', 'C', 'D'], correctIndex: 3 },
    {
      id: 'q5',
      questionText: 'Q5 Deleted',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: -1,
      isDeleted: true,
    },
  ],
};

describe('evaluateExam scoring rules', () => {
  it('scores correct, wrong, Option E (0 penalty), skipped, and deleted (*) bonus accurately', () => {
    const responses: Record<string, QuestionResponse> = {
      q1: { selectedIndex: 0, markedForReview: false, visited: true }, // +2
      q2: { selectedIndex: 0, markedForReview: false, visited: true }, // -0.66
      q3: { selectedIndex: 4, markedForReview: false, visited: true }, // Option E -> 0
      q4: { selectedIndex: null, markedForReview: false, visited: true }, // Skipped -> 0
      q5: { selectedIndex: 1, markedForReview: false, visited: true }, // Deleted -> +2 bonus
    };

    const res = evaluateExam(basePaper, responses, 125);
    assert.equal(res.correctCount, 1);
    assert.equal(res.wrongCount, 1);
    assert.equal(res.optionECount, 1);
    assert.equal(res.skippedCount, 1);
    assert.equal(res.deletedCount, 1);
    assert.equal(res.bonusMarks, 2);
    assert.equal(res.negativeDeducted, 0.66);
    assert.equal(res.totalScore, 3.34);
    assert.equal(res.accuracyPercent, 50);
  });

  it('does not deduct marks when negativeMarkingEnabled is OFF', () => {
    const noNegPaper: ExamPaper = {
      ...basePaper,
      marking: {
        ...basePaper.marking,
        negativeMarkingEnabled: false,
        deletedBonusEnabled: false,
      },
    };
    const responses: Record<string, QuestionResponse> = {
      q1: { selectedIndex: 0, markedForReview: false, visited: true },
      q2: { selectedIndex: 3, markedForReview: false, visited: true },
    };
    const res = evaluateExam(noNegPaper, responses, 60);
    assert.equal(res.negativeDeducted, 0);
    assert.equal(res.bonusMarks, 0);
    assert.equal(res.totalScore, 2);
  });
});

describe('getPaletteStatus', () => {
  it('maps all OMR palette states correctly', () => {
    assert.equal(getPaletteStatus(undefined), 'not_visited');
    assert.equal(
      getPaletteStatus({ selectedIndex: null, markedForReview: false, visited: false }),
      'not_visited'
    );
    assert.equal(
      getPaletteStatus({ selectedIndex: null, markedForReview: false, visited: true }),
      'not_answered'
    );
    assert.equal(
      getPaletteStatus({ selectedIndex: 2, markedForReview: false, visited: true }),
      'answered'
    );
    assert.equal(
      getPaletteStatus({ selectedIndex: 4, markedForReview: false, visited: true }),
      'option_e'
    );
    assert.equal(
      getPaletteStatus({ selectedIndex: null, markedForReview: true, visited: true }),
      'marked'
    );
    assert.equal(
      getPaletteStatus({ selectedIndex: 1, markedForReview: true, visited: true }),
      'answered_marked'
    );
  });
});
