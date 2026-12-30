import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatBilingualText } from '../src/utils/bilingual.ts';

describe('formatBilingualText', () => {
  it('splits newline-separated Hindi and English stems', () => {
    const stem = 'राजस्थान की राजधानी क्या है?\n<i>What is the capital of Rajasthan?</i>';
    assert.equal(formatBilingualText(stem, 'both'), stem);
    assert.equal(formatBilingualText(stem, 'hi'), 'राजस्थान की राजधानी क्या है?');
    assert.equal(formatBilingualText(stem, 'en'), '<i>What is the capital of Rajasthan?</i>');
  });

  it('splits slash-separated Hindi / English options', () => {
    const opt = 'जयपुर / Jaipur';
    assert.equal(formatBilingualText(opt, 'both'), opt);
    assert.equal(formatBilingualText(opt, 'hi'), 'जयपुर');
    assert.equal(formatBilingualText(opt, 'en'), 'Jaipur');
  });
});
