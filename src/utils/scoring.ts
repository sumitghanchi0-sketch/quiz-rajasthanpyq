import type {
  EvaluatedQuestion,
  ExamEvaluationResult,
  ExamPaper,
  PaletteStatus,
  QuestionResponse,
} from '../types/exam';

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function getPaletteStatus(response: QuestionResponse | undefined): PaletteStatus {
  if (!response || !response.visited) {
    return 'not_visited';
  }
  if (response.selectedIndex === 4) {
    return 'option_e';
  }
  if (response.selectedIndex !== null && response.selectedIndex >= 0 && response.selectedIndex <= 3) {
    return response.markedForReview ? 'answered_marked' : 'answered';
  }
  if (response.markedForReview) {
    return 'marked';
  }
  return 'not_answered';
}

export function evaluateExam(
  paper: ExamPaper,
  responses: Record<string, QuestionResponse>,
  timeTakenSeconds: number
): ExamEvaluationResult {
  const { positiveMarks, negativeMarkingEnabled, negativeMarks, deletedBonusEnabled } = paper.marking;
  const penalty = negativeMarkingEnabled ? Math.abs(negativeMarks) : 0;

  let totalScore = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let optionECount = 0;
  let skippedCount = 0;
  let deletedCount = 0;
  let bonusMarks = 0;
  let negativeDeducted = 0;

  const details: EvaluatedQuestion[] = paper.questions.map((question, index) => {
    const resp = responses[question.id];
    const selectedIndex = resp ? resp.selectedIndex : null;

    if (question.isDeleted || question.correctIndex === -1) {
      deletedCount++;
      const awarded = deletedBonusEnabled ? positiveMarks : 0;
      bonusMarks += awarded;
      totalScore += awarded;
      return {
        question,
        index,
        selectedIndex,
        status: 'deleted',
        marksAwarded: round2(awarded),
      };
    }

    // Option E (index 4): 0 marks, zero negative marking penalty even when negative marking is ON
    if (selectedIndex === 4) {
      optionECount++;
      return {
        question,
        index,
        selectedIndex,
        status: 'option_e',
        marksAwarded: 0,
      };
    }

    if (selectedIndex === null || selectedIndex === undefined || selectedIndex < 0 || selectedIndex > 3) {
      skippedCount++;
      return {
        question,
        index,
        selectedIndex: null,
        status: 'skipped',
        marksAwarded: 0,
      };
    }

    if (selectedIndex === question.correctIndex) {
      correctCount++;
      totalScore += positiveMarks;
      return {
        question,
        index,
        selectedIndex,
        status: 'correct',
        marksAwarded: round2(positiveMarks),
      };
    }

    wrongCount++;
    negativeDeducted += penalty;
    totalScore -= penalty;
    return {
      question,
      index,
      selectedIndex,
      status: 'wrong',
      marksAwarded: round2(-penalty),
    };
  });

  const attemptedCount = correctCount + wrongCount;
  const accuracyPercent =
    attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 1000) / 10 : 0;

  return {
    totalQuestions: paper.questions.length,
    maxMarks: round2(paper.questions.length * positiveMarks),
    totalScore: round2(totalScore),
    accuracyPercent,
    attemptedCount,
    correctCount,
    wrongCount,
    optionECount,
    skippedCount,
    deletedCount,
    bonusMarks: round2(bonusMarks),
    negativeDeducted: round2(negativeDeducted),
    timeTakenSeconds: Math.max(0, Math.floor(timeTakenSeconds)),
    details,
  };
}

export function formatDurationSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
