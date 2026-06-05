'use client';

import { useEffect, useState } from 'react';
import { buildFacet } from '@coveo/headless';
import { engine } from './CoveoEngine';
import { flightRouterStateSchema } from 'next/dist/server/app-render/types';

const typeFacet = buildFacet(engine, { options: { field: 'pokemontype', facetId: 'pokemontype' } });
const generationFacet = buildFacet(engine, { options: { field: 'pokemongeneration', facetId: 'pokemongeneration' } });

function FacetPanel({ title, state, facet }: {
  title: string;
  state: typeof typeFacet.state;
  facet: typeof typeFacet;
  }) 
  {


  if (!state.values.length) return null;

  const sortIt = [
    "Generation 1", "Generation 2", "Generation 3",
    "Generation 4", "Generation 5", "Generation 6",
    "Generation 7", "Generation 8", "Generation 9"
  ];

  function updateOrderedArray<T extends { value: string }>(array: T[], order: string[]): T[] {
    return [...array].sort(  // ← spread to avoid mutating read-only array
      (a, b) => order.indexOf(a.value) - order.indexOf(b.value)
    );
  }

  const isGeneration = state.facetId.toLowerCase() === "pokemongeneration";
  const displayValues = isGeneration
    ? updateOrderedArray([...state.values], sortIt)
    : state.values;

  return (
    <div style={{
      background: 'var(--surface)',
      border: '2px solid var(--border)',
      borderRadius: '10px',
      overflow: 'hidden',
      marginBottom: '16px',
    }}>
      <div style={{
        background: 'var(--red)',
        padding: '10px 14px',
      }}>
        <h3 style={{
          fontFamily: 'var(--font-pixel)',
          fontSize: '16px',
          color: 'white',
          margin: 0,
          letterSpacing: '1px',
        }}>
          {title.toUpperCase()}
        </h3>
      </div>
      <ul style={{ listStyle: 'none', padding: '8px', margin: 0 }}>
        {displayValues.map((value) => (
          <li key={value.value}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 8px',
              cursor: 'pointer',
              borderRadius: '6px',
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-2)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              <input
                type="checkbox"
                checked={value.state === 'selected'}
                onChange={() => facet.toggleSelect(value)}
                style={{ accentColor: 'var(--red)', width: '14px', height: '14px' }}
              />
              <span style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: '12px',
                color: value.state === 'selected' ? 'var(--yellow)' : 'var(--text)',
                flex: 1,
                letterSpacing: '0.5px',
              }}>
                {value.value.toUpperCase()}
              </span>
              <span style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: '12px',
                color: 'var(--text-muted)',
              }}>
                {value.numberOfResults}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Facets() {
  const [typeState, setTypeState] = useState(typeFacet.state);
  const [genState, setGenState] = useState(generationFacet.state);

  useEffect(() => {
    const u1 = typeFacet.subscribe(() => setTypeState(typeFacet.state));
    const u2 = generationFacet.subscribe(() => setGenState(generationFacet.state));
    return () => { u1(); u2(); };
  }, []);

  return (
    <div>
      <FacetPanel title="Type" state={typeState} facet={typeFacet} />
      <FacetPanel title="Generation" state={genState} facet={generationFacet} />
    </div>
  );
}