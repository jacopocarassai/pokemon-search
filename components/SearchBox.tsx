'use client';

import { useEffect, useState, useRef } from 'react';
import { buildSearchBox, loadQueryActions, loadSearchActions, loadSearchAnalyticsActions } from '@coveo/headless';
import { engine } from './CoveoEngine';

const searchBox = buildSearchBox(engine, { options: { numberOfSuggestions: 5 } });

export default function SearchBox() {
  const [state, setState] = useState(searchBox.state);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = searchBox.subscribe(() => setState(searchBox.state));
    return unsubscribe;
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleClear = () => {
        searchBox.clear();
        const { updateQuery } = loadQueryActions(engine);
        const { executeSearch } = loadSearchActions(engine);
        const { logSearchboxSubmit } = loadSearchAnalyticsActions(engine);
        engine.dispatch(updateQuery({ q: '' }));
        engine.dispatch(executeSearch(logSearchboxSubmit()));
        setShowSuggestions(false);
    };

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        background: 'var(--surface)',
        border: '3px solid var(--border)',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 2px 0 rgba(0,0,0,0.5)',
        transition: 'border-color 0.2s',
      }}>
        <span style={{ padding: '0 12px', fontSize: '20px' }}>🔍</span>
        <input
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--text)',
            fontFamily: 'var(--font-pixel)',
            fontSize: '11px',
            padding: '16px 8px',
            letterSpacing: '1px',
          }}
          type="text"
          placeholder="SEARCH POKÉMON..."
          value={state.value}
          onChange={(e) => {
            searchBox.updateText(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              searchBox.submit();
              setShowSuggestions(false);
            }
        }}
        />
        {state.value && (
            <button
                onClick={handleClear}
                style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                padding: '0 12px',
                cursor: 'pointer',
                fontSize: '16px',
                lineHeight: 1,
                }}
            >
                ✕
            </button>
            )}
        <button
          onClick={() => { searchBox.submit(); setShowSuggestions(false); }}
          style={{
            background: 'var(--red)',
            border: 'none',
            color: 'white',
            padding: '16px 20px',
            cursor: 'pointer',
            fontFamily: 'var(--font-pixel)',
            fontSize: '9px',
            letterSpacing: '1px',
          }}
        >
          GO!
        </button>
      </div>

      {showSuggestions && state.suggestions.length > 0 && (
        <ul style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--surface)',
          border: '2px solid var(--border)',
          borderTop: 'none',
          borderRadius: '0 0 8px 8px',
          listStyle: 'none',
          padding: 0,
          margin: 0,
          zIndex: 10,
        }}>
          {state.suggestions.map((s) => (
            <li
              key={s.rawValue}
              onMouseDown={(e) => {
                e.preventDefault();
                searchBox.selectSuggestion(s.rawValue);
                setShowSuggestions(false);
              }}
              style={{
                padding: '12px 16px',
                cursor: 'pointer',
                fontFamily: 'var(--font-pixel)',
                fontSize: '9px',
                borderBottom: '1px solid var(--border)',
                color: 'var(--text-muted)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--surface-2)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              {s.rawValue}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}