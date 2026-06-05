'use client';

import { useEffect, useState } from 'react';
import { buildGeneratedAnswer } from '@coveo/headless';
import { engine } from './CoveoEngine';

const generatedAnswer = buildGeneratedAnswer(engine, {
  initialState: { isVisible: true },
});

export default function GeneratedAnswer() {
  const [state, setState] = useState(generatedAnswer.state);

  useEffect(() => {
    const unsubscribe = generatedAnswer.subscribe(() => {
      setState(generatedAnswer.state);
    });
    return unsubscribe;
  }, []);

  if (!state.isVisible) return null;
  if (!state.isLoading && !state.answer) return null;

  return (
    <div style={{
      background: 'var(--surface)',
      border: '2px solid var(--border)',
      borderLeft: `4px solid var(--yellow)`,
      borderRadius: '10px',
      padding: '20px 24px',
      marginBottom: '24px',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '12px',
      }}>
        <span style={{ fontSize: '16px' }}>✨</span>
        <p style={{
          fontFamily: 'var(--font-pixel)',
          fontSize: '7px',
          color: 'var(--yellow)',
          margin: 0,
          letterSpacing: '2px',
        }}>
          AI ANSWER
        </p>
      </div>

      {/* Answer text */}
      {state.isLoading && !state.answer ? (
        <p style={{
          fontFamily: 'var(--font-pixel)',
          fontSize: '8px',
          color: 'var(--text-muted)',
          margin: 0,
          letterSpacing: '1px',
        }}>
          GENERATING...
        </p>
      ) : (
        <p style={{
          color: 'var(--text)',
          fontSize: '14px',
          lineHeight: '1.7',
          margin: '0 0 16px',
          fontFamily: 'Courier New, monospace',
        }}>
          {state.answer}
        </p>
      )}

      {/* Citations */}
      {state.citations && state.citations.length > 0 && (
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
          <p style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '6px',
            color: 'var(--text-muted)',
            margin: '0 0 8px',
            letterSpacing: '2px',
          }}>
            SOURCES
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {state.citations.map((citation) => (
              
            <a key={citation.id}
                href={citation.uri}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: 'var(--font-pixel)',
                  fontSize: '7px',
                  color: 'var(--yellow)',
                  textDecoration: 'none',
                  background: 'var(--surface-2)',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  border: '1px solid var(--border)',
                }}
              >
                {citation.title?.split(' Pokédex')[0].toUpperCase() ?? 'SOURCE'}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}