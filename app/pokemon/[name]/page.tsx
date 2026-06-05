'use client';

import { useEffect, useState } from 'react';
import {
  buildSearchEngine, buildResultList,
  loadSearchActions, loadSearchAnalyticsActions,
  loadQueryActions, loadFieldActions, Result
} from '@coveo/headless';
import Link from 'next/link';
import { use } from 'react';
import { typeEmoji, typeColors } from '../../../utils/pokemonType';

export default function PokemonDetail({ params }: { params: Promise<{ name: string }> }) {
  const { name } = use(params);
    //   const [result, setResult] = useState<any>(null); 
  const [result, setResult] = useState<Result | null>(null);


  useEffect(() => {
    const detailEngine = buildSearchEngine({
      configuration: {
        organizationId: process.env.NEXT_PUBLIC_COVEO_ORG_ID!,
        accessToken: process.env.NEXT_PUBLIC_COVEO_API_KEY!,
      },
    });

    const fieldActions = loadFieldActions(detailEngine);
    detailEngine.dispatch(
      fieldActions.registerFieldsToInclude([
            'pokemontype',
            'pokemongeneration',
            'pokemonimage',
            'pokemonnumber',
            'pokemonspecies',
            'pokemonheight',
            'pokemonweight',
            'pokemonabilities',
        ])
    );

    const queryActions = loadQueryActions(detailEngine);
    detailEngine.dispatch(queryActions.updateQuery({ q: name }));

    const resultList = buildResultList(detailEngine);
    const unsubscribe = resultList.subscribe(() => {
      const state = resultList.state;
      if (state.results.length > 0) setResult(state.results[0]);
    });

    const { executeSearch } = loadSearchActions(detailEngine);
    const { logInterfaceLoad } = loadSearchAnalyticsActions(detailEngine);
    detailEngine.dispatch(executeSearch(logInterfaceLoad()));

    return unsubscribe;
  }, [name]);

  if (!result) {
    return (
      <main style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: 'var(--text-muted)' }}>
          LOADING...
        </p>
      </main>
    );
  }


    const image = result.raw.pokemonimage as string;
    const types = result.raw.pokemontype as string[];
    const generation = result.raw.pokemongeneration as string;
    const cleanTitle = result.title.split(' Pokédex')[0];
    const primaryType = Array.isArray(types) ? types[0] : null;
    const primaryColor = primaryType ? typeColors[primaryType]?.bg ?? 'var(--red)' : 'var(--red)';
    const clickableUri = result.clickUri as string;
    const number = result.raw.pokemonnumber as string;
    const species = result.raw.pokemonspecies as string;
    const height = result.raw.pokemonheight as string;
    const weight = result.raw.pokemonweight as string;
    const abilities = result.raw.pokemonabilities as string | string[];

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)', padding: '32px 24px' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>

        <Link href="/" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            fontFamily: 'var(--font-pixel)', fontSize: '12px',
            color: 'var(--text-muted)', textDecoration: 'none',
            marginBottom: '24px', letterSpacing: '1px',
        }}>
            ← BACK TO SEARCH
        </Link>

        <div style={{
            background: 'var(--surface)',
            border: '3px solid var(--border)',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: `0 0 40px ${primaryColor}30`,
        }}>
            {/* Header band */}
            <div style={{
            background: primaryColor,
            padding: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            }}>
            <div>
                {number && (
                <p style={{
                    fontFamily: 'var(--font-pixel)', fontSize: '12px',
                    color: 'rgba(0,0,0,0.4)', margin: '0 0 6px',
                }}>
                    #{number}
                </p>
                )}
                <h1 style={{
                fontFamily: 'var(--font-pixel)', fontSize: '23px',
                color: 'white', margin: 0,
                textShadow: '2px 2px 0 rgba(0,0,0,0.2)',
                }}>
                {cleanTitle.toUpperCase()}
                </h1>
                {species && (
                <p style={{
                    fontFamily: 'var(--font-pixel)', fontSize: '12px',
                    color: 'rgba(255,255,255,0.8)', margin: '6px 0 0',
                    letterSpacing: '1px',
                }}>
                    {species.toUpperCase()}
                </p>
                )}
                <p style={{
                fontFamily: 'var(--font-pixel)', fontSize: '12px',
                color: 'rgba(255,255,255,0.6)', margin: '4px 0 0',
                }}>
                {generation?.toUpperCase()}
                </p>
            </div>
            {image && (
                <img src={image} alt={cleanTitle} style={{
                width: '120px', height: '120px',
                objectFit: 'contain', imageRendering: 'pixelated',
                filter: 'drop-shadow(4px 4px 0 rgba(0,0,0,0.2))',
                }} />
            )}
            </div>

            <div style={{ padding: '24px' }}>

            {/* Types */}
            <p style={{ fontFamily: 'var(--font-pixel)', fontSize: '12px', color: 'var(--text-muted)', letterSpacing: '2px', margin: '0 0 10px' }}>TYPE</p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                {Array.isArray(types) && types.map((type) => {
                const colors = typeColors[type] ?? { bg: '#888', text: '#fff' };
                return (
                    <span key={type} style={{
                    background: colors.bg, color: colors.text,
                    padding: '8px 14px', borderRadius: '6px',
                    fontFamily: 'var(--font-pixel)', fontSize: '13px',
                    boxShadow: '0 3px 0 rgba(0,0,0,0.3)',
                    }}>
                    {typeEmoji[type] ?? '❓'} {type.toUpperCase()}
                    </span>
                );
                })}
            </div>

            <div style={{ borderTop: '2px solid var(--border)', marginBottom: '20px' }} />

            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                {height && (
                <div style={{ background: 'var(--surface-2)', borderRadius: '8px', padding: '14px' }}>
                    <p style={{ fontFamily: 'var(--font-pixel)', fontSize: '12px', color: 'var(--text-muted)', margin: '0 0 6px', letterSpacing: '1px' }}>HEIGHT</p>
                    <p style={{ fontFamily: 'var(--font-pixel)', fontSize: '14px', color: 'var(--text)', margin: 0 }}>{height}</p>
                </div>
                )}
                {weight && (
                <div style={{ background: 'var(--surface-2)', borderRadius: '8px', padding: '14px' }}>
                    <p style={{ fontFamily: 'var(--font-pixel)', fontSize: '12px', color: 'var(--text-muted)', margin: '0 0 6px', letterSpacing: '1px' }}>WEIGHT</p>
                    <p style={{ fontFamily: 'var(--font-pixel)', fontSize: '14px', color: 'var(--text)', margin: 0 }}>{weight}</p>
                </div>
                )}
            </div>

            {/* Abilities */}
            {abilities && (
                <>
                <p style={{ fontFamily: 'var(--font-pixel)', fontSize: '12px', color: 'var(--text-muted)', letterSpacing: '2px', margin: '0 0 10px' }}>ABILITIES</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                    {(Array.isArray(abilities) ? abilities : [abilities]).map((ability) => (
                    <span key={ability} style={{
                        background: 'var(--surface-2)',
                        border: '2px solid var(--border)',
                        color: 'var(--text)',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-pixel)',
                        fontSize: '14px',
                    }}>
                        {ability}
                    </span>
                    ))}
                </div>
                </>
            )}

            <div style={{ borderTop: '2px solid var(--border)', marginBottom: '20px' }} />

            {/* Link */}
            <a href={clickableUri} target="_blank" rel="noopener noreferrer"
                style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'var(--red)', color: 'white',
                padding: '12px 20px', borderRadius: '8px',
                fontFamily: 'var(--font-pixel)', fontSize: '13px',
                textDecoration: 'none', letterSpacing: '1px',
                boxShadow: '0 3px 0 var(--red-dark)',
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >
                VIEW FULL POKÉDEX ENTRY →
            </a>
            </div>
        </div>
        </div>
    </main>
    );
}