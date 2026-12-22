import { Fragment } from 'react';

/**
 * Renders Vietnamese text containing optional `[[frac:a/b]]` tokens as clean stacked fractions.
 */
export function MathText({ text }: { text: string }) {
  const fracRegex = /\[\[frac:(\d+)\/(\d+)\]\]/g;
  const parts: Array<{ type: 'text'; value: string } | { type: 'frac'; num: string; den: string }> = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = fracRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }
    parts.push({ type: 'frac', num: match[1], den: match[2] });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return (
    <span className="math-text">
      {parts.map((part, idx) =>
        part.type === 'text' ? (
          <Fragment key={idx}>{part.value}</Fragment>
        ) : (
          <span
            key={idx}
            className="math-frac"
            aria-label={`${part.num} phần ${part.den}`}
          >
            <span className="math-frac-num">{part.num}</span>
            <span className="math-frac-den">{part.den}</span>
          </span>
        ),
      )}
    </span>
  );
}
