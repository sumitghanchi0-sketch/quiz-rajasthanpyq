import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseRichTextToAst } from '../src/utils/richText.ts';

describe('parseRichTextToAst', () => {
  it('parses allowlisted <b>, <u>, and <i> tags including nested tags', () => {
    const ast = parseRichTextToAst('<b>Bold <u>Underlined</u></b> and <i>Italic</i>');
    assert.deepEqual(ast, [
      {
        type: 'b',
        children: [
          { type: 'text', value: 'Bold ' },
          { type: 'u', children: [{ type: 'text', value: 'Underlined' }] },
        ],
      },
      { type: 'text', value: ' and ' },
      { type: 'i', children: [{ type: 'text', value: 'Italic' }] },
    ]);
  });

  it('treats disallowed HTML tags as literal plain text (XSS-safe)', () => {
    const ast = parseRichTextToAst('Hello <script>alert(1)</script> <b>world</b>');
    assert.deepEqual(ast, [
      { type: 'text', value: 'Hello <script>alert(1)</script> ' },
      { type: 'b', children: [{ type: 'text', value: 'world' }] },
    ]);
  });

  it('handles unclosed tags gracefully', () => {
    const ast = parseRichTextToAst('<b>Unclosed bold');
    assert.deepEqual(ast, [
      { type: 'b', children: [{ type: 'text', value: 'Unclosed bold' }] },
    ]);
  });
});
