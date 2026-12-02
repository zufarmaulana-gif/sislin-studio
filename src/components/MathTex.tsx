import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTexProps {
  tex: string;
  block?: boolean;
  className?: string;
}

export const MathTex: React.FC<MathTexProps> = ({ tex, block = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        trust: false,
      });
    } catch {
      return tex;
    }
  }, [tex, block]);

  if (block) {
    return (
      <div
        className={`my-2 overflow-x-auto rounded-lg bg-[#111113] border border-white/[0.08] px-4 py-3 text-[#ededed] ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block align-baseline text-[#ededed] ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/** Cleanly render inline `code` and single-asterisk *emphasis* in plain non-math prose */
function renderPlainInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /`([^`\n]+?)`|\*([^*\n]+?)\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;
  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-r-${idx++}`}>
          {text.slice(lastIndex, match.index)}
        </React.Fragment>
      );
    }
    if (match[1] !== undefined) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${idx++}`}
          className="font-mono text-[12px] text-[#ededed] bg-[#232325] border border-white/[0.08] px-1 py-0.5 rounded"
        >
          {match[1]}
        </code>
      );
    } else if (match[2] !== undefined) {
      nodes.push(
        <span key={`${keyPrefix}-em-${idx++}`} className="text-[#ededed]">
          {match[2]}
        </span>
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }
  if (lastIndex < text.length) {
    nodes.push(
      <React.Fragment key={`${keyPrefix}-re-${idx++}`}>{text.slice(lastIndex)}</React.Fragment>
    );
  }
  return nodes;
}

function renderMathTokens(segment: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;
  while ((match = regex.exec(segment)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        ...renderPlainInline(segment.slice(lastIndex, match.index), `${keyPrefix}-t-${idx++}`)
      );
    }
    if (match[1] !== undefined) {
      nodes.push(<MathTex key={`${keyPrefix}-b-${idx++}`} tex={match[1].trim()} block />);
    } else if (match[2] !== undefined) {
      nodes.push(<MathTex key={`${keyPrefix}-i-${idx++}`} tex={match[2].trim()} />);
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < segment.length) {
    nodes.push(...renderPlainInline(segment.slice(lastIndex), `${keyPrefix}-e-${idx++}`));
  }
  return nodes;
}

/**
 * Renders prose with **bold** (including bold wrapping $math$), inline `code`, *emphasis*, inline $...$, and display $$...$$.
 */
export const RichMathText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const rendered = useMemo(() => {
    const out: React.ReactNode[] = [];
    const boldRegex = /\*\*([\s\S]+?)\*\*/g;
    let lastIdx = 0;
    let match: RegExpExecArray | null;
    let partIdx = 0;

    while ((match = boldRegex.exec(text)) !== null) {
      if (match.index > lastIdx) {
        out.push(...renderMathTokens(text.slice(lastIdx, match.index), `p${partIdx++}`));
      }
      out.push(
        <strong key={`bold-${partIdx}`} className="font-medium text-[#ededed]">
          {renderMathTokens(match[1], `b${partIdx++}`)}
        </strong>
      );
      lastIdx = boldRegex.lastIndex;
    }

    if (lastIdx < text.length) {
      out.push(...renderMathTokens(text.slice(lastIdx), `p${partIdx++}`));
    }
    return out;
  }, [text]);

  return <span className={className}>{rendered}</span>;
};
