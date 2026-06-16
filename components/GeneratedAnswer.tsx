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

  // Debug: log errors
  if (state.error) {
    console.error('RGA error:', state.error);
    return null;
  }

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
      marginTop: '20px'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '12px',
      }}>
        <span style={{ fontSize: '26px' }}>✨</span>
        <p style={{
          fontFamily: 'var(--font-pixel)',
          fontSize: '17px',
          color: 'var(--yellow)',
          margin: 0,
          letterSpacing: '2px',
        }}>
          AI ANSWER
        </p>
        {/* Streaming indicator */}
        {state.isStreaming && (
          <span style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '6px',
            color: 'var(--text-muted)',
            marginLeft: 'auto',
          }}>
            GENERATING...
          </span>
        )}
      </div>

      {/* Answer — shows while streaming too */}
      {state.isLoading && !state.answer ? (
        <p style={{
          fontFamily: 'var(--font-pixel)',
          fontSize: '8px',
          color: 'var(--text-muted)',
          margin: 0,
        }}>
          THINKING...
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
          {/* Blinking cursor while streaming */}
          {state.isStreaming && (
            <span style={{ animation: 'blink 1s step-end infinite' }}>▋</span>
          )}
        </p>
      )}

      {/* Citations — only after streaming completes */}
      {!state.isStreaming && state.citations && state.citations.length > 0 && (
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '12px' }}>
          <p style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '14px',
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
                onClick={() => generatedAnswer.logCitationClick(citation.id)}
                style={{
                  fontFamily: 'var(--font-pixel)',
                  fontSize: '13px',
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