export type RichTextTag = 'b' | 'u' | 'i';

export type RichTextNode =
  | { type: 'text'; value: string }
  | { type: RichTextTag; children: RichTextNode[] };

const ALLOWED_TAGS = new Set<RichTextTag>(['b', 'u', 'i']);

/**
 * Parses a string containing allowlisted inline tags (<b>, <u>, <i>) into a safe React-renderable AST.
 * Any non-allowlisted tags are treated as literal plain text (no HTML injection / no dangerouslySetInnerHTML).
 */
export function parseRichTextToAst(input: string): RichTextNode[] {
  if (!input) return [];

  const rootChildren: RichTextNode[] = [];
  const stack: Array<{ tag: RichTextTag; children: RichTextNode[] }> = [];

  const appendText = (text: string) => {
    if (!text) return;
    const target = stack.length > 0 ? stack[stack.length - 1].children : rootChildren;
    const last = target[target.length - 1];
    if (last && last.type === 'text') {
      last.value += text;
    } else {
      target.push({ type: 'text', value: text });
    }
  };

  const tagRegex = /<\/?([a-zA-Z0-9]+)\s*>/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tagRegex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      appendText(input.slice(lastIndex, match.index));
    }

    const fullTag = match[0];
    const tagName = match[1].toLowerCase() as RichTextTag;
    const isClosing = fullTag.startsWith('</');

    if (!ALLOWED_TAGS.has(tagName)) {
      // Disallowed tag: preserve as literal text, never interpret as HTML
      appendText(fullTag);
      lastIndex = tagRegex.lastIndex;
      continue;
    }

    if (!isClosing) {
      stack.push({ tag: tagName, children: [] });
    } else {
      // Find matching open tag in stack
      let foundIndex = -1;
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tag === tagName) {
          foundIndex = i;
          break;
        }
      }
      if (foundIndex === -1) {
        // Unmatched closing tag -> literal text
        appendText(fullTag);
      } else {
        // Close any unclosed inner tags up to foundIndex
        while (stack.length > foundIndex) {
          const popped = stack.pop()!;
          const node: RichTextNode = { type: popped.tag, children: popped.children };
          const parent = stack.length > 0 ? stack[stack.length - 1].children : rootChildren;
          parent.push(node);
        }
      }
    }

    lastIndex = tagRegex.lastIndex;
  }

  if (lastIndex < input.length) {
    appendText(input.slice(lastIndex));
  }

  // Flush any unclosed open tags gracefully
  while (stack.length > 0) {
    const popped = stack.pop()!;
    const node: RichTextNode = { type: popped.tag, children: popped.children };
    const parent = stack.length > 0 ? stack[stack.length - 1].children : rootChildren;
    parent.push(node);
  }

  return rootChildren;
}

export function stripRichTextTags(input: string): string {
  return input.replace(/<\/?(b|u|i)\s*>/gi, '');
}
