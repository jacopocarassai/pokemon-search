'use client';

import { useEffect, useState } from 'react';
import { buildPager } from '@coveo/headless';
import { engine } from './CoveoEngine';

const pager = buildPager(engine);

export default function Pager() {
  const [state, setState] = useState(pager.state);

  useEffect(() => {
    const unsubscribe = pager.subscribe(() => setState(pager.state));
    return unsubscribe;
  }, []);

  if (state.maxPage <= 1) return null;

const btnStyle = (active: boolean, disabled?: boolean) => ({
    fontFamily: 'var(--font-pixel)',
    fontSize: '15px',
    padding: '10px 14px',
    borderRadius: '6px',
    border: '2px solid',
    borderColor: active ? 'var(--red)' : 'var(--border)',
    background: active ? 'var(--red)' : 'var(--surface)',
    color: active ? 'white' : disabled ? 'var(--text-muted)' : 'var(--text)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    transition: 'all 0.15s',
    letterSpacing: '0.5px',
});

  return (
    <div style={{marginTop: '20px', gap: '10px', display: 'flex'}}>
        {state.currentPage > 1 && (
            <button
            onClick={() => pager.selectPage(1)}
            style={btnStyle(false)}
            >
            «
            </button>
        )}

        <button
            onClick={() => pager.previousPage()}
            disabled={!state.hasPreviousPage}
            style={btnStyle(false, !state.hasPreviousPage)}
        >
            ←
        </button>

        {state.currentPages.map((page) => (
            <button
            key={page}
            onClick={() => pager.selectPage(page)}
            style={btnStyle(page === state.currentPage)}
            >
            {page}
            </button>
        ))}

        <button
            onClick={() => pager.nextPage()}
            disabled={!state.hasNextPage}
            style={btnStyle(false, !state.hasNextPage)}
        >
            →
        </button>

        {state.currentPage < state.maxPage && (
            <button
            onClick={() => pager.selectPage(state.maxPage)}
            style={btnStyle(false)}
            >
            »
            </button>
        )}
    </div>
  );
}