import React from 'react';
import { parseRichTextToAst, type RichTextNode } from '../utils/richText';

interface RichTextProps {
  text: string;
  className?: string;
}

function renderNodes(nodes: RichTextNode[], keyPrefix = 'rt'): React.ReactNode[] {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`;
    if (node.type === 'text') {
      return <React.Fragment key={key}>{node.value}</React.Fragment>;
    }
    if (node.type === 'b') {
      return (
        <strong key={key} className="font-bold text-slate-900">
          {renderNodes(node.children, key)}
        </strong>
      );
    }
    if (node.type === 'u') {
      return (
        <span key={key} className="underline decoration-slate-500 underline-offset-2">
          {renderNodes(node.children, key)}
        </span>
      );
    }
    return (
      <em key={key} className="italic text-slate-700">
        {renderNodes(node.children, key)}
      </em>
    );
  });
}

export const RichText: React.FC<RichTextProps> = ({ text, className = '' }) => {
  const ast = parseRichTextToAst(text);
  return (
    <span className={`whitespace-pre-line font-bilingual ${className}`}>
      {renderNodes(ast)}
    </span>
  );
};
