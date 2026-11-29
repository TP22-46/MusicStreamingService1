import type { PokemonPageResponse, PokemonSummary } from './pokemon.types'

const names = [
  'bulbasaur', 'ivysaur', 'venusaur', 'charmander', 'charmeleon', 'charizard',
  'squirtle', 'wartortle', 'blastoise', 'caterpie', 'metapod', 'butterfree',
]

export const previewPage: PokemonPageResponse = {
  count: 27,
  next: '/pokemon/?limit=12&offset=12',
  previous: null,
  results: names.map((name, index) => ({
    name,
    url: 'https://pokeapi.co/api/v2/pokemon/' + (index + 1) + '/',
  })),
}

// Образцы для вёрстки. Страницы постепенно заменят их результатами RTK Query.
export const previewSummaries: readonly PokemonSummary[] = [
  { id: 1, name: 'bulbasaur', types: ['grass', 'poison'], hp: 45 },
  { id: 4, name: 'charmander', types: ['fire'], hp: 39 },
  { id: 7, name: 'squirtle', types: ['water'], hp: 44 },
]
