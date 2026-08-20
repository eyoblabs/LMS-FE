"use client";

import React from "react";

type RangeTuple = readonly [number, number];

interface HighlightedTextProps {
  text: string;
  indices?: readonly RangeTuple[];
}

export const HighlightedText = ({ text, indices }: HighlightedTextProps) => {
  if (!indices || indices.length === 0) return <>{text}</>;

  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  for (const [start, end] of indices) {
    if (start > cursor) nodes.push(text.slice(cursor, start));
    nodes.push(
      <mark key={`${start}-${end}`} className="bg-[#F1DFAF] text-[#292907] rounded-xs px-0.5">
        {text.slice(start, end + 1)}
      </mark>
    );
    cursor = end + 1;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}
