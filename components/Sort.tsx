'use client';

import { useEffect, useState } from 'react';
import {
  buildSort,
  buildRelevanceSortCriterion,
  buildFieldSortCriterion,
  SortOrder,
} from '@coveo/headless';
import { engine } from './CoveoEngine';

const relevance = buildRelevanceSortCriterion();
const nameAZ = buildFieldSortCriterion('filename', SortOrder.Ascending);
const nameZA = buildFieldSortCriterion('filename', SortOrder.Descending);
const generationOldToNew = buildFieldSortCriterion('pokemongeneration', SortOrder.Ascending);
const generationNewToOld = buildFieldSortCriterion('pokemongeneration', SortOrder.Descending);
const sort = buildSort(engine, {
  initialState: { criterion: relevance },
});

const options = [
  { label: 'Relevance', criterion: relevance },
  { label: 'Name A → Z', criterion: nameAZ },
  { label: 'Name Z → A', criterion: nameZA },
  { label: 'Generation (Old to New)', criterion: generationOldToNew },
  { label: 'Generation (New to Old)', criterion: generationNewToOld },
];

export default function Sort() {
  const [state, setState] = useState(sort.state);

  useEffect(() => {
    const unsubscribe = sort.subscribe(() => setState(sort.state));
    return unsubscribe;
  }, []);

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-gray-500">Sort by:</span>
      <select
        style={{
            padding: '10px',
            marginLeft: '20px',
            backgroundColor: 'black',
            color: 'white'
        }}
        onChange={(e) => {
          const selected = options[Number(e.target.value)];
          sort.sortBy(selected.criterion);
        }}
      >
        {options.map((option, i) => (
          <option key={option.label} value={i}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}