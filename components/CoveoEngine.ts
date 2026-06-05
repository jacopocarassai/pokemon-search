import { 
  buildSearchEngine, 
  loadFieldActions,
  loadSearchActions, 
  loadSearchAnalyticsActions 
} from '@coveo/headless';

export const engine = buildSearchEngine({
  configuration: {
    organizationId: process.env.NEXT_PUBLIC_COVEO_ORG_ID!,
    accessToken: process.env.NEXT_PUBLIC_COVEO_API_KEY!,
    search: {
      pipeline: 'default',
    },
  },
});

// Register custom fields so they are returned in results
const fieldActions = loadFieldActions(engine);
engine.dispatch(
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

// Fire an initial query on page load so results appear immediately
const { executeSearch } = loadSearchActions(engine);
const { logInterfaceLoad } = loadSearchAnalyticsActions(engine);
engine.dispatch(executeSearch(logInterfaceLoad()));