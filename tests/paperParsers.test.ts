import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  parseBulkQuestionsInput,
  recoverBalancedJsonObjects,
} from '../src/utils/paperParsers.ts';

describe('recoverBalancedJsonObjects', () => {
  it('recovers complete question objects from truncated JSON array', () => {
    const truncated = `\`\`\`json
[
  {"questionText": "Q1", "options": ["A", "B", "C", "D"], "correctIndex": 0},
  {"questionText": "Q2 {nested}", "options": ["A", "B", "C", "D"], "correctIndex": 2},
  {"questionText": "Q3 incomplete", "options": ["A", "B"`;

    const recovered = recoverBalancedJsonObjects(truncated);
    assert.equal(recovered.length, 2);
    assert.equal(recovered[0].questionText, 'Q1');
    assert.equal(recovered[1].correctIndex, 2);
  });
});

describe('parseBulkQuestionsInput', () => {
  it('parses CSV with Option E and deleted (*) answers', () => {
    const csv = [
      'questionText,optionA,optionB,optionC,optionD,optionE,correctAnswer,subject,explanation',
      '"<b>जयपुर</b> किसकी राजधानी है?",राजस्थान,गुजरात,मध्य प्रदेश,पंजाब,अनुत्तरित प्रश्न,A,Rajasthan GK,Jaipur is the capital',
      '"Deleted question demo",Opt1,Opt2,Opt3,Opt4,अनुत्तरित प्रश्न,*,Current Affairs,Bonus',
    ].join('\n');

    const parsed = parseBulkQuestionsInput(csv);
    assert.equal(parsed.questions.length, 2);
    assert.equal(parsed.detectedOptionE, true);
    assert.equal(parsed.questions[0].correctIndex, 0);
    assert.equal(parsed.questions[0].isDeleted, false);
    assert.equal(parsed.questions[1].isDeleted, true);
    assert.equal(parsed.questions[1].correctIndex, -1);
  });

  it('parses JSON array with matchTable and 5 options', () => {
    const json = JSON.stringify([
      {
        questionText: 'सुमेलित कीजिए',
        options: ['A-1', 'B-2', 'C-3', 'D-4', 'अनुत्तरित प्रश्न'],
        correctIndex: 1,
        matchTable: {
          leftHeader: 'सूची-I',
          rightHeader: 'सूची-II',
          rows: [{ left: 'A', right: '1' }],
        },
      },
    ]);
    const parsed = parseBulkQuestionsInput(json);
    assert.equal(parsed.questions.length, 1);
    assert.equal(parsed.detectedOptionE, true);
    assert.equal(parsed.questions[0].options.length, 4);
    assert.equal(parsed.questions[0].matchTable?.rows.length, 1);
  });
});
