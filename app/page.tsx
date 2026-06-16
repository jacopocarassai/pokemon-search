'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { buildQuerySummary } from '@coveo/headless';
import { engine } from '../components/CoveoEngine';

const SearchBox = dynamic(() => import('@/components/SearchBox'), { ssr: false });
const ResultList = dynamic(() => import('@/components/ResultList'), { ssr: false });
const Facets = dynamic(() => import('@/components/Facets'), { ssr: false });
const Pager = dynamic(() => import('@/components/Pager'), { ssr: false });
const Sort = dynamic(() => import('@/components/Sort'), { ssr: false });
const GeneratedAnswer = dynamic(() => import('@/components/GeneratedAnswer'), { ssr: false });

const querySummary = buildQuerySummary(engine);

export default function Home() {
  const [hasQuery, setHasQuery] = useState(false);

  useEffect(() => {
    const unsubscribe = querySummary.subscribe(() => {
      setHasQuery(querySummary.state.query.length > 0);
    });
    return unsubscribe;
  }, []);

  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Header */}
      <div style={{
        background: 'var(--red)',
        borderRadius: '12px',
        padding: '24px 32px',
        marginBottom: '32px',
        boxShadow: '0 4px 0 var(--red-dark), 0 8px 24px rgba(220,10,45,0.3)',
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}>
        <span style={{ fontSize: '40px' }}>🔴</span>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '18px',
            color: 'white',
            margin: 0,
            textShadow: '2px 2px 0 rgba(0,0,0,0.3)',
            letterSpacing: '1px'
          }}>
            POKÉDEX
          </h1>
          <p style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '8px',
            color: 'rgba(255,255,255,0.7)',
            margin: '6px 0 0',
            letterSpacing: '1px'
          }}>
            SEARCH SYSTEM v1.0
          </p>
        </div>
      </div>

      <SearchBox />

      <div style={{ display: 'flex', gap: '24px', marginTop: '24px' }}>
        <aside style={{
          width: '220px',
          flexShrink: 0,
          display: hasQuery ? 'block' : 'none'
        }}>
          <Facets />
        </aside>
        <section style={{ flex: 1 }}>
          {hasQuery && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
              <Sort />
            </div>
          )}
          <ResultList />
          <GeneratedAnswer />
          <Pager />
        </section>
      </div>
    </main>
  );
}