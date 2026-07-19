"use client";

import React, { useState } from "react";

export function ExpandableText({ text, maxLines = 5 }: { text: string; maxLines?: number }) {
  const [expanded, setExpanded] = useState(false);

  if (!text) return null;

  return (
    <div>
      <p style={{
        color: '#334155',
        fontSize: '15px',
        lineHeight: '1.6',
        display: expanded ? 'block' : '-webkit-box',
        WebkitLineClamp: expanded ? 'unset' : maxLines,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }}>
        {text}
      </p>
      
      {text.length > (maxLines * 100) && (
        <button 
          onClick={() => setExpanded(!expanded)}
          style={{
            marginTop: '8px',
            color: '#4f46e5',
            fontWeight: '600',
            fontSize: '14px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0
          }}
        >
          {expanded ? "View Less" : "View More"}
        </button>
      )}
    </div>
  );
}
