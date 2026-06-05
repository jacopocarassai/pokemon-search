'use client';

import { useEffect, useState } from 'react';
import { buildResultList } from '@coveo/headless';
import { engine } from './CoveoEngine';
import Link from 'next/link';
import { typeColors, typeEmoji } from '@/utils/pokemonType';

const resultList = buildResultList(engine);

export default function ResultList() {
  const [state, setState] = useState(resultList.state);

  useEffect(() => {
    const unsubscribe = resultList.subscribe(() => setState(resultList.state));
    return unsubscribe;
  }, []);

  if (state.isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '48px', fontFamily: 'var(--font-pixel)', fontSize: '10px', color: 'var(--text-muted)' }}>
        LOADING...
      </div>
    );
  }

  const validResults = state.results.filter(r => r.raw.pokemontype);

  if (validResults.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '48px', fontFamily: 'var(--font-pixel)', fontSize: '10px', color: 'var(--text-muted)' }}>
        NO POKÉMON FOUND
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
      {validResults.map((result) => {
        const image = result.raw.pokemonimage as string;
        const types = result.raw.pokemontype as string[];
        const generation = result.raw.pokemongeneration as string;
        const uri = result.raw.clickableuri as string;
        const pokemonName = result.clickUri.split('/').pop();
        const cleanTitle = result.title.split(' Pokédex')[0];


        return (
          <Link href={`/pokemon/${pokemonName}`} key={result.uniqueId} style={{ textDecoration: 'none' }}>
            <div style={{
              background: 'var(--surface)',
              border: '2px solid var(--border)',
              borderRadius: '10px',
              overflow: 'hidden',
              display: 'flex',
              gap: '0',
              cursor: 'pointer',
              transition: 'border-color 0.15s, transform 0.15s',
              position: 'relative',
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--red)';
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
              }}
            >
              {/* Red accent stripe */}
              <div style={{
                width: '4px',
                background: Array.isArray(types) && types[0]
                  ? typeColors[types[0]]?.bg ?? 'var(--red)'
                  : 'var(--red)',
                flexShrink: 0
              }} />

              {/* Image */}
              <div style={{
                background: 'var(--surface-2)',
                padding: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '90px',
                flexShrink: 0,
              }}>
                {image ? (
                  <img src={image} alt={cleanTitle} style={{ width: '70px', height: '70px', objectFit: 'contain', imageRendering: 'pixelated' }} />
                ) : (
                  <span style={{ fontSize: '40px' }}>❓</span>
                )}
              </div>

              {/* Info */}
              <div style={{ padding: '14px 16px', flex: 1 }}>
                <h2 style={{
                  fontFamily: 'var(--font-pixel)',
                  fontSize: '16px',
                  color: 'var(--text)',
                  margin: '0 0 6px',
                  letterSpacing: '0.5px',
                }}>
                  {cleanTitle.toUpperCase()}
                </h2>
                <p style={{
                  fontFamily: 'var(--font-pixel)',
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  margin: '0 0 10px',
                  letterSpacing: '0.5px',
                }}>
                  {generation?.toUpperCase()}
                </p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {Array.isArray(types) && types.map((type) => {
                    const colors = typeColors[type] ?? { bg: '#888', text: '#fff' };
                    return (
                      <span key={type} style={{
                        background: colors.bg,
                        color: colors.text,
                        padding: '3px 8px',
                        borderRadius: '4px',
                        fontSize: '13px',
                        fontFamily: 'var(--font-pixel)',
                        fontWeight: 'bold',
                      }}>
                        {typeEmoji[type]} {type.toUpperCase()}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}